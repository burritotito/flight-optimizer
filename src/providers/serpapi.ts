/**
 * SerpApi REST adapter: google_flights_calendar (date grid), google_flights (exact-date itineraries)
 * and google_flights booking options (booking_token). Third-party access to Google Flights data,
 * not an official Google or airline API.
 *
 * Schemas follow SerpApi's published docs (checked 2026-12-01):
 *  - calendar:  prices[] { outbound_date, return_date?, price, low_price? }
 *  - flights:   best_flights[] + other_flights[] { flights[]{departure_airport{id,time}, arrival_airport{id,time},
 *               duration, airline, flight_number, extensions}, layovers[]{id,duration}, total_duration, price,
 *               extensions, booking_token }  — times are airport-local "YYYY-MM-DD HH:mm".
 *  - booking:   booking_options[] { separate_tickets, together{book_with, airline, price, baggage_prices, ...} }, baggage_prices
 *  - account:   account.json { total_searches_left, plan_searches_left, this_month_usage, this_hour_searches,
 *               account_rate_limit_per_hour, searches_per_month }  — free, not counted toward quota.
 * NOTE: `bags` in google_flights is CARRY-ON bags, not checked bags. Checked baggage stays unknown
 * unless a seller's booking options state it. No live call with a real key has been made by the author.
 */
import { nowUtc } from '../domain/dates.js';
import { toMinor } from '../domain/money.js';
import type { CalendarQuote, FlightProvider, FlightQuote, LegQuery, SearchResult, SearchStatus, SellerQuote } from '../domain/types.js';
import { redact } from '../util/redact.js';
import { backoffMs, sleep } from '../util/sleep.js';
import { log } from '../util/log.js';
import { buildQuote, emptyResult } from './base.js';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

export const SERPAPI_MCP_URL = 'https://mcp.serpapi.com/mcp';

export interface SerpApiAccount {
  totalSearchesLeft: number | null;
  planSearchesLeft: number | null;
  thisMonthUsage: number | null;
  thisHourSearches: number | null;
  hourlyLimit: number | null;
  searchesPerMonth: number | null;
  planName: string | null;
}

/** Called before every metered request; throws to refuse (budget exhausted). */
export type MeterGate = (engine: string, label: string) => Promise<void>;

export interface SerpApiOptions {
  /**
   * Auth modes:
   *  - 'query' (default, local): documented REST auth, api_key query parameter from SERPAPI_API_KEY.
   *  - 'mcp' (cloud): SerpApi's hosted MCP server (mcp.serpapi.com/mcp), which accepts `Authorization: Bearer`.
   *    The key is never handled by this process: it is injected by the environment's network-secret proxy,
   *    or sent from SERPAPI_API_KEY as a Bearer header if set. The Account API is NOT available via MCP,
   *    so quota cannot be verified in this mode.
   *  - 'proxy': REST with an injected credential (SerpApi REST does not accept headers; kept for completeness).
   */
  apiKey?: string;
  mcpUrl?: string;
  authMode?: 'query' | 'proxy' | 'mcp';
  gl: string;
  hl: string;
  baseUrl?: string;
  timeoutMs?: number;
  maxRetries?: number;
  gate?: MeterGate;
  fetchImpl?: typeof fetch;
}

const CABIN: Record<LegQuery['cabin'], number> = { economy: 1, premium_economy: 2, business: 3, first: 4 };
/** SerpApi `stops`: 0 any, 1 nonstop only, 2 one stop or fewer, 3 two stops or fewer. */
export function serpStops(maxStops: number): number {
  return maxStops <= 0 ? 1 : maxStops === 1 ? 2 : maxStops === 2 ? 3 : 0;
}

export class SerpApiProvider implements FlightProvider {
  readonly id = 'serpapi' as const;
  readonly capabilities = { calendar: true, dateRange: false, baggageFilter: false, bookingOptions: true };
  private base: string;
  private fetchImpl: typeof fetch;
  private mcp: Client | null = null;

  constructor(private opts: SerpApiOptions) {
    if ((opts.authMode ?? 'query') === 'query' && !opts.apiKey) throw new Error('SERPAPI_API_KEY is not set (or use authMode mcp in the cloud)');
    this.base = opts.baseUrl ?? 'https://serpapi.com';
    this.fetchImpl = opts.fetchImpl ?? fetch;
  }

  get authMode() {
    return this.opts.authMode ?? 'query';
  }

  async close(): Promise<void> {
    await this.mcp?.close().catch(() => undefined);
    this.mcp = null;
  }

  private async getViaMcp(params: Record<string, string>, label: string): Promise<HttpOutcome> {
    const startedAt = Date.now();
    const maxRetries = this.opts.maxRetries ?? 2;
    for (let attempt = 0; ; attempt++) {
      try {
        if (!this.mcp) {
          const headers: Record<string, string> = {};
          // Prefer proxy-injected credentials; only send our own header if a key is present in env.
          if (this.opts.apiKey) headers.Authorization = `Bearer ${this.opts.apiKey}`;
          const c = new Client({ name: 'asia-flight-optimizer', version: '0.1.0' });
          await c.connect(new StreamableHTTPClientTransport(new URL(this.opts.mcpUrl ?? SERPAPI_MCP_URL), { requestInit: { headers } }));
          this.mcp = c;
        }
        const r = await this.mcp.callTool({ name: 'search', arguments: { params, mode: 'complete' } }, undefined, { timeout: this.opts.timeoutMs ?? 120_000 });
        return mcpToOutcome(r as McpLikeResult, startedAt);
      } catch (e) {
        const msg = redact((e as Error).message ?? String(e), [this.opts.apiKey]);
        const status: SearchStatus = /401|403|unauthori/i.test(msg) ? 'auth_failure' : /429/.test(msg) ? 'rate_limited' : /timeout|timed out/i.test(msg) ? 'timeout' : 'network_error';
        if ((status === 'timeout' || status === 'network_error') && attempt < maxRetries) {
          await this.close();
          const ms = backoffMs(attempt, 3000, 60_000);
          log.warn(`SerpApi MCP ${label}: ${status}; retry in ${Math.round(ms / 1000)}s`);
          await sleep(ms);
          continue;
        }
        return { status, error: msg, startedAt };
      }
    }
  }

  /** Account API: free and not counted toward the monthly quota (per SerpApi docs). */
  async account(): Promise<{ status: SearchStatus; account?: SerpApiAccount; error?: string }> {
    if (this.authMode === 'mcp')
      return { status: 'error', error: 'quota not verifiable: the SerpApi MCP server exposes no Account API; check https://serpapi.com/dashboard or run `npm run preflight` locally with SERPAPI_API_KEY' };
    const r = await this.get('/account.json', {}, false, 'account');
    if (r.status !== 'ok') return { status: r.status, error: r.error };
    const j = r.json as Record<string, unknown>;
    const n = (k: string) => (typeof j[k] === 'number' ? (j[k] as number) : null);
    return {
      status: 'ok',
      account: {
        totalSearchesLeft: n('total_searches_left'),
        planSearchesLeft: n('plan_searches_left'),
        thisMonthUsage: n('this_month_usage'),
        thisHourSearches: n('this_hour_searches'),
        hourlyLimit: n('account_rate_limit_per_hour'),
        searchesPerMonth: n('searches_per_month'),
        planName: typeof j.plan_name === 'string' ? j.plan_name : null,
      },
    };
  }

  calendarParams(q: LegQuery): Record<string, string> {
    if (q.origins.length !== 1 || q.destinations.length !== 1) throw new Error('Calendar API: use exact airport pairs (multi-airport support is not documented)');
    return {
      engine: 'google_flights_calendar',
      departure_id: q.origins[0],
      arrival_id: q.destinations[0],
      type: '2',
      date_range_start: q.dateFrom,
      date_range_end: q.dateTo,
      currency: q.currency,
      hl: this.opts.hl,
      gl: this.opts.gl,
      adults: String(q.adults),
      travel_class: String(CABIN[q.cabin]),
      stops: String(serpStops(q.maxStops)),
      ...(q.noCache ? { no_cache: 'true' } : {}),
    };
  }

  flightsParams(q: LegQuery): Record<string, string> {
    if (q.dateFrom !== q.dateTo) throw new Error('google_flights needs one exact outbound date');
    return {
      engine: 'google_flights',
      departure_id: q.origins.join(','),
      arrival_id: q.destinations.join(','),
      type: '2',
      outbound_date: q.dateFrom,
      currency: q.currency,
      hl: this.opts.hl,
      gl: this.opts.gl,
      adults: String(q.adults),
      travel_class: String(CABIN[q.cabin]),
      stops: String(serpStops(q.maxStops)),
      sort_by: '2',
      ...(q.maxDurationHours ? { max_duration: String(Math.round(q.maxDurationHours * 60)) } : {}),
      ...(q.cabinBags > 0 ? { bags: String(q.cabinBags) } : {}), // carry-on only
      ...(q.noCache ? { no_cache: 'true' } : {}),
    };
  }

  async searchCalendar(q: LegQuery): Promise<SearchResult<CalendarQuote>> {
    const params = this.calendarParams(q);
    const res = emptyResult<CalendarQuote>('serpapi', 'google_flights_calendar', q, nowUtc(), true);
    const r = await this.get('/search.json', params, true, `calendar ${params.departure_id}-${params.arrival_id}`);
    return parseCalendar(r, q, res);
  }

  async searchItineraries(q: LegQuery): Promise<SearchResult<FlightQuote>> {
    const params = this.flightsParams(q);
    const res = emptyResult<FlightQuote>('serpapi', 'google_flights', q, nowUtc(), true);
    const r = await this.get('/search.json', params, true, `flights ${params.departure_id}-${params.arrival_id} ${params.outbound_date}`);
    return parseFlights(r, q, res);
  }

  async getBookingOptions(quote: FlightQuote): Promise<SearchResult<SellerQuote>> {
    const res = emptyResult<SellerQuote>('serpapi', 'google_flights_booking', { fingerprint: quote.fingerprint, currency: quote.price.currency }, nowUtc(), true);
    const token = quote.providerRefs.bookingToken;
    if (!token) {
      res.status = 'rejected_input';
      res.errors.push('quote has no booking_token');
      return res;
    }
    const params = {
      engine: 'google_flights',
      departure_id: quote.origin,
      arrival_id: quote.destination,
      type: '2',
      outbound_date: (quote.departLocal ?? '').slice(0, 10),
      currency: quote.price.currency,
      hl: this.opts.hl,
      gl: this.opts.gl,
      booking_token: token,
    };
    const r = await this.get('/search.json', params, true, `booking ${quote.origin}-${quote.destination}`);
    return parseBooking(r, res);
  }

  private async get(path: string, params: Record<string, string>, metered: boolean, label: string): Promise<HttpOutcome> {
    if (metered && this.opts.gate) await this.opts.gate(params.engine ?? path, label);
    if (this.authMode === 'mcp') return this.getViaMcp(params, label);
    const url = new URL(path, this.base);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    if (this.opts.apiKey && (this.opts.authMode ?? 'query') === 'query') url.searchParams.set('api_key', this.opts.apiKey);
    const maxRetries = this.opts.maxRetries ?? 2;
    const startedAt = Date.now();
    for (let attempt = 0; ; attempt++) {
      let status: SearchStatus = 'error';
      let error = '';
      let retryAfterMs: number | null = null;
      try {
        const resp = await this.fetchImpl(url, { signal: AbortSignal.timeout(this.opts.timeoutMs ?? 90_000), headers: { accept: 'application/json' } });
        const text = await resp.text();
        let json: unknown = null;
        try {
          json = JSON.parse(text);
        } catch {
          /* handled below */
        }
        const apiError = json && typeof json === 'object' ? (json as { error?: string }).error : undefined;
        if (resp.ok && json && !apiError) return { status: 'ok', json, startedAt };
        const ra = resp.headers.get('retry-after');
        retryAfterMs = ra && /^\d+$/.test(ra) ? Number(ra) * 1000 : null;
        status = classifySerpError(resp.status, apiError ?? text.slice(0, 200));
        error = redact(`HTTP ${resp.status}: ${apiError ?? text.slice(0, 200)}`, [this.opts.apiKey]);
        if (status === 'no_results') return { status, json, error, startedAt };
      } catch (e) {
        const msg = redact((e as Error).message ?? String(e), [this.opts.apiKey]);
        status = /timeout|aborted/i.test(msg) ? 'timeout' : 'network_error';
        error = msg;
      }
      // Retry only transient failures; never retry auth, quota or rejected input. A 429 on the free plan means the hourly cap: stop.
      const transient = status === 'timeout' || status === 'network_error' || (status === 'error' && /HTTP 5\d\d/.test(error));
      if (transient && attempt < maxRetries) {
        const ms = retryAfterMs ?? backoffMs(attempt, 3000, 60_000);
        log.warn(`SerpApi ${label}: ${status}; retry in ${Math.round(ms / 1000)}s`);
        await sleep(ms);
        continue;
      }
      return { status, error, startedAt };
    }
  }
}

export interface McpLikeResult {
  isError?: boolean;
  content?: unknown;
  structuredContent?: unknown;
}

/** Parse a SerpApi MCP `search` result: JSON lives in structuredContent.result (string) or the text content. */
export function mcpToOutcome(r: McpLikeResult, startedAt: number): HttpOutcome {
  const content = Array.isArray(r.content) ? (r.content as { type?: string; text?: string }[]) : [];
  const text = content.filter((c) => c.type === 'text').map((c) => c.text ?? '').join('\n');
  const sc = r.structuredContent as { result?: unknown } | undefined;
  const raw = typeof sc?.result === 'string' ? sc.result : text;
  let json: unknown = null;
  try {
    json = JSON.parse(raw.replace(/^\s*Error:\s*/, ''));
  } catch {
    /* not JSON */
  }
  const apiError = json && typeof json === 'object' ? (json as { error?: string }).error : undefined;
  if (!r.isError && json && !apiError) return { status: 'ok', json, startedAt };
  const msg = apiError ?? text.slice(0, 300);
  const status = classifySerpError(/unauthori|invalid api key|api key/i.test(msg) ? 401 : 0, msg);
  return { status, json: json ?? undefined, error: redact(`MCP: ${msg}`), startedAt };
}

interface HttpOutcome {
  status: SearchStatus;
  json?: unknown;
  error?: string;
  startedAt: number;
}

export function classifySerpError(http: number, message: string): SearchStatus {
  const m = message.toLowerCase();
  if (/hasn't returned any results|no results|returned no results/.test(m)) return 'no_results';
  if (http === 401 || /invalid api key|api key/.test(m)) return 'auth_failure';
  if (/run out of searches|out of searches|plan.*(limit|exceeded)|account.*(limit|exceeded)|credits/.test(m)) return 'quota_exhausted';
  if (http === 429 || /throughput|rate limit|too many requests|per hour/.test(m)) return 'rate_limited';
  if (http === 400 || /unsupported|invalid|missing/.test(m)) return 'rejected_input';
  return 'error';
}

function applyMeta<T>(r: HttpOutcome, res: SearchResult<T>): Record<string, unknown> | null {
  if (r.status !== 'ok' || !r.json || typeof r.json !== 'object') {
    res.status = r.status === 'ok' ? 'invalid_response' : r.status;
    if (r.error) res.errors.push(r.error);
    return null;
  }
  const j = r.json as Record<string, unknown>;
  const meta = (j.search_metadata ?? {}) as Record<string, unknown>;
  res.providerSearchId = typeof meta.id === 'string' ? meta.id : null;
  // SerpApi serves identical queries from a 1h cache for free. A created_at well before our request means a cache hit.
  const created = typeof meta.created_at === 'string' ? Date.parse(meta.created_at.replace(' UTC', 'Z').replace(' ', 'T')) : NaN;
  res.cache = Number.isFinite(created) ? (created < r.startedAt - 60_000 ? 'hit' : 'miss') : 'unknown';
  if (Number.isFinite(created)) res.observedAt = new Date(created).toISOString().replace('.000Z', 'Z');
  if (typeof meta.status === 'string' && meta.status !== 'Success') {
    res.status = 'error';
    res.errors.push(`search_metadata.status=${meta.status}`);
    return null;
  }
  return j;
}

export function parseCalendar(r: HttpOutcome, q: LegQuery, res: SearchResult<CalendarQuote>): SearchResult<CalendarQuote> {
  const j = applyMeta(r, res);
  if (!j) return res;
  const sp = (j.search_parameters ?? {}) as Record<string, unknown>;
  if (sp.currency && String(sp.currency).toUpperCase() !== q.currency) {
    res.status = 'invalid_response';
    res.errors.push(`currency mismatch: requested ${q.currency}, got ${String(sp.currency)}`);
    return res;
  }
  if (sp.departure_id && sp.departure_id !== q.origins[0]) res.errors.push(`departure_id echoed as ${String(sp.departure_id)}`);
  const prices = Array.isArray(j.prices) ? j.prices : null;
  if (!prices) {
    res.status = 'invalid_response';
    res.errors.push('calendar response has no prices[] array');
    return res;
  }
  for (const p of prices as Record<string, unknown>[]) {
    const date = typeof p.outbound_date === 'string' ? p.outbound_date : null;
    const price = typeof p.price === 'number' ? p.price : null;
    if (!date || price === null) continue; // missing = unknown, never zero
    if (date < q.dateFrom || date > q.dateTo) continue; // out-of-range observations are ignored
    res.observations.push({
      provider: 'serpapi',
      synthetic: false,
      role: q.role,
      origin: q.origins[0],
      destination: q.destinations[0],
      date,
      price: { minor: toMinor(price), currency: q.currency },
      lowPrice: p.low_price === true,
      observedAt: res.observedAt,
      priceStatus: 'calendar_estimate',
    });
  }
  res.resultCount = res.observations.length;
  res.status = res.resultCount ? 'ok' : 'no_results';
  return res;
}

const SELF_TRANSFER = /self[- ]?transfer|separate tickets|you'?ll need to (re-?)?check/i;

export function parseFlights(r: HttpOutcome, q: LegQuery, res: SearchResult<FlightQuote>): SearchResult<FlightQuote> {
  const j = applyMeta(r, res);
  if (!j) return res;
  const meta = (j.search_metadata ?? {}) as Record<string, unknown>;
  const gfUrl = typeof meta.google_flights_url === 'string' ? meta.google_flights_url : null;
  const groups = [
    ...(Array.isArray(j.best_flights) ? (j.best_flights as Record<string, unknown>[]) : []),
    ...(Array.isArray(j.other_flights) ? (j.other_flights as Record<string, unknown>[]) : []),
  ];
  let skipped = 0;
  for (const g of groups) {
    const segs = Array.isArray(g.flights) ? (g.flights as Record<string, unknown>[]) : [];
    const price = typeof g.price === 'number' ? g.price : null;
    if (!segs.length || price === null) {
      skipped++;
      continue;
    }
    const dep = (s: Record<string, unknown>) => (s.departure_airport ?? {}) as { id?: string; time?: string };
    const arr = (s: Record<string, unknown>) => (s.arrival_airport ?? {}) as { id?: string; time?: string };
    const first = segs[0];
    const last = segs[segs.length - 1];
    if (!dep(first).id || !arr(last).id) {
      skipped++;
      continue;
    }
    const layovers = Array.isArray(g.layovers) ? (g.layovers as Record<string, unknown>[]) : [];
    let airportChange = false;
    for (let k = 0; k < segs.length - 1; k++) if (arr(segs[k]).id !== dep(segs[k + 1]).id) airportChange = true;
    const texts = [
      ...(Array.isArray(g.extensions) ? g.extensions : []),
      ...segs.flatMap((s) => (Array.isArray(s.extensions) ? s.extensions : [])),
      ...layovers.flatMap((l) => Object.values(l).filter((v) => typeof v === 'string')),
    ].map(String);
    const selfTransfer = texts.some((t) => SELF_TRANSFER.test(t)) ? 'reported' : 'not_reported';
    const flightNumbers = segs.map((s) => (typeof s.flight_number === 'string' ? s.flight_number : '')).filter(Boolean);
    const carriers = [...new Set(segs.map((s) => (typeof s.airline === 'string' ? s.airline : '')).filter(Boolean))];
    const via = segs.slice(0, -1).map((s, k) => ({
      airport: arr(s).id!,
      layoverMinutes: typeof layovers[k]?.duration === 'number' ? (layovers[k].duration as number) : null,
    }));
    const bagTexts = texts.filter((t) => /bag|luggage|baggage/i.test(t));
    res.observations.push(
      buildQuote({
        provider: 'serpapi',
        synthetic: false,
        role: q.role,
        origin: dep(first).id!,
        destination: arr(last).id!,
        departLocal: dep(first).time ?? null,
        arriveLocal: arr(last).time ?? null,
        durationMinutes: typeof g.total_duration === 'number' ? g.total_duration : null,
        via,
        segments: segs.map((s) => ({
          from: dep(s).id ?? '?',
          to: arr(s).id ?? '?',
          departLocal: dep(s).time?.replace(' ', 'T') ?? null,
          arriveLocal: arr(s).time?.replace(' ', 'T') ?? null,
          flightNumber: typeof s.flight_number === 'string' ? s.flight_number : null,
          carrier: typeof s.airline === 'string' ? s.airline : null,
        })),
        carriers,
        flightNumbers,
        price: { minor: toMinor(price), currency: q.currency },
        baggage: {
          status: 'unknown',
          checkedBagsPriced: 0,
          weightKg: null,
          feeMinor: null,
          notes: ['Google Flights search price; checked-bag allowance/fee not reported', ...bagTexts],
        },
        selfTransfer,
        airportChangeWithinLeg: airportChange,
        observedAt: res.observedAt,
        links: gfUrl ? [{ label: 'Google Flights results (from SerpApi metadata)', url: gfUrl, kind: 'provider_results' }] : [],
        providerRefs: { bookingToken: typeof g.booking_token === 'string' ? g.booking_token : undefined, searchId: res.providerSearchId ?? undefined },
      }),
    );
  }
  if (skipped) res.errors.push(`${skipped} itineraries skipped (missing price or airports)`);
  res.resultCount = res.observations.length;
  res.status = res.resultCount ? 'ok' : 'no_results';
  return res;
}

export function parseBooking(r: HttpOutcome, res: SearchResult<SellerQuote>): SearchResult<SellerQuote> {
  const j = applyMeta(r, res);
  if (!j) return res;
  const globalBag = Array.isArray(j.baggage_prices) ? (j.baggage_prices as unknown[]).map(String) : [];
  const opts = Array.isArray(j.booking_options) ? (j.booking_options as Record<string, unknown>[]) : [];
  for (const o of opts) {
    const t = (o.together ?? o.departing ?? {}) as Record<string, unknown>;
    const bag = Array.isArray(t.baggage_prices) ? (t.baggage_prices as unknown[]).map(String) : [];
    res.observations.push({
      provider: 'serpapi',
      seller: typeof t.book_with === 'string' ? t.book_with : 'unknown seller',
      price: typeof t.price === 'number' ? { minor: toMinor(t.price), currency: String((res.query as { currency?: string }).currency ?? 'EUR') } : null,
      separateTickets: o.separate_tickets === true,
      isAirline: t.airline === true,
      baggageNotes: [...bag, ...globalBag],
      observedAt: res.observedAt,
      priceStatus: 'seller_options_observed',
    });
  }
  res.resultCount = res.observations.length;
  res.status = res.resultCount ? 'ok' : 'no_results';
  return res;
}
