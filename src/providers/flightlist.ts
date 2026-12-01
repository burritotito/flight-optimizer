/**
 * FlightList MCP adapter (https://www.flightlist.io/mcp), via the official MCP TypeScript SDK.
 *
 * Verified against the live server on 2026-12-01 (tools/list + sample calls):
 *  - tools: search_locations, search_flights, route_facts
 *  - search_flights structuredContent: { search, currency, flights_found, prices_fetched_at, flights[], see_all_url }
 *    flights[]: { price, currency, from{airport,city}, to{airport,city},
 *                 outbound{ departs, arrives, duration_minutes, stops, via[{airport,city,layover_minutes}], airlines[], flights[] },
 *                 book_url }
 *  - departs/arrives are airport-local wall-clock times without an offset ("2026-12-25T10:20").
 *  - tool errors: { isError: true, content[text], _meta["io.flightlist/outcome"] }
 * The response does NOT report baggage weight or self-transfer; we record what we requested instead.
 */
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { z } from 'zod';
import { nowUtc } from '../domain/dates.js';
import { toMinor } from '../domain/money.js';
import type { FlightProvider, FlightQuote, LegQuery, SearchResult, SearchStatus } from '../domain/types.js';
import { backoffMs, sleep } from '../util/sleep.js';
import { log } from '../util/log.js';
import { buildQuote, emptyResult } from './base.js';

const FlightSchema = z.object({
  price: z.number(),
  currency: z.string(),
  from: z.object({ airport: z.string(), city: z.string().optional() }),
  to: z.object({ airport: z.string(), city: z.string().optional() }),
  outbound: z.object({
    departs: z.string(),
    arrives: z.string().nullable().optional(),
    duration_minutes: z.number().nullable().optional(),
    stops: z.number(),
    via: z.array(z.object({ airport: z.string(), city: z.string().optional(), layover_minutes: z.number().nullable().optional() })).optional(),
    airlines: z.array(z.string()).optional(),
    flights: z.array(z.string()).optional(),
  }),
  book_url: z.string().optional(),
});

const SearchSchema = z.object({
  search: z.string().optional(),
  currency: z.string().optional(),
  flights_found: z.number().optional(),
  prices_fetched_at: z.string().optional(),
  flights: z.array(z.unknown()).default([]),
  see_all_url: z.string().optional(),
});

const LocationsSchema = z.object({
  places: z.array(z.object({ id: z.string(), name: z.string(), type: z.string(), country: z.string().optional() })),
});

export const FLIGHTLIST_PAGE_SIZE = 10;

export interface FlightListOptions {
  url: string;
  minIntervalMs: number;
  maxRetries?: number;
  timeoutMs?: number;
}

export class FlightListProvider implements FlightProvider {
  readonly id = 'flightlist' as const;
  readonly capabilities = { calendar: false, dateRange: true, baggageFilter: true, bookingOptions: false };
  private client: Client | null = null;
  private lastCallAt = 0;
  toolNames: string[] = [];

  constructor(private opts: FlightListOptions) {}

  async connect(): Promise<void> {
    if (this.client) return;
    const client = new Client({ name: 'asia-flight-optimizer', version: '0.1.0' });
    const transport = new StreamableHTTPClientTransport(new URL(this.opts.url));
    await client.connect(transport);
    const tools = await client.listTools();
    this.toolNames = tools.tools.map((t) => t.name);
    for (const needed of ['search_locations', 'search_flights']) {
      if (!this.toolNames.includes(needed)) throw new Error(`FlightList MCP does not expose ${needed}; tools: ${this.toolNames.join(', ')}`);
    }
    this.client = client;
  }

  async close(): Promise<void> {
    await this.client?.close().catch(() => undefined);
    this.client = null;
  }

  private async callTool(name: string, args: Record<string, unknown>): Promise<{ status: SearchStatus; result?: Awaited<ReturnType<Client['callTool']>>; error?: string }> {
    await this.connect();
    const maxRetries = this.opts.maxRetries ?? 4;
    for (let attempt = 0; ; attempt++) {
      const wait = this.lastCallAt + this.opts.minIntervalMs - Date.now();
      if (wait > 0) await sleep(wait);
      this.lastCallAt = Date.now();
      try {
        const result = await this.client!.callTool({ name, arguments: args }, undefined, { timeout: this.opts.timeoutMs ?? 90_000 });
        if (result.isError) {
          const text = textOf(result);
          const outcome = String((result._meta as Record<string, unknown> | undefined)?.['io.flightlist/outcome'] ?? '');
          const status = classifyToolError(outcome, text);
          if (status === 'rate_limited' && attempt < maxRetries) {
            const ms = backoffMs(attempt, 5000, 60_000);
            log.warn(`FlightList rate limited; backing off ${Math.round(ms / 1000)}s (attempt ${attempt + 1}/${maxRetries})`);
            await sleep(ms);
            continue;
          }
          return { status, result, error: `${outcome || 'tool_error'}: ${text}` };
        }
        return { status: 'ok', result };
      } catch (e) {
        const err = e as Error & { code?: number };
        const httpCode = typeof err.code === 'number' ? err.code : undefined;
        const msg = err.message ?? String(e);
        const status: SearchStatus =
          httpCode === 429 || /429|rate.?limit|too many/i.test(msg)
            ? 'rate_limited'
            : httpCode === 401 || httpCode === 403
              ? 'auth_failure'
              : /timed? ?out|timeout/i.test(msg)
                ? 'timeout'
                : /fetch failed|ENOTFOUND|ECONNRESET|ECONNREFUSED|socket/i.test(msg)
                  ? 'network_error'
                  : 'error';
        const transient = status === 'rate_limited' || status === 'timeout' || status === 'network_error' || (httpCode !== undefined && httpCode >= 500);
        if (transient && attempt < maxRetries) {
          const ms = backoffMs(attempt, status === 'rate_limited' ? 5000 : 2000, 60_000);
          log.warn(`FlightList ${status} (${msg.slice(0, 120)}); retry in ${Math.round(ms / 1000)}s`);
          if (status === 'network_error' || /session/i.test(msg)) await this.close();
          await sleep(ms);
          continue;
        }
        return { status, error: msg };
      }
    }
  }

  /**
   * Resolve an IATA code to a FlightList place id; returns null if the provider does not know it.
   * Code search is fuzzy (e.g. "CAN" ranks Canada/Cancún first), so a city-name lookup is the fallback.
   */
  async resolveAirport(iata: string, locale = 'en', cityName?: string): Promise<{ id: string | null; status: SearchStatus; error?: string }> {
    let last: { id: string | null; status: SearchStatus; error?: string } = { id: null, status: 'no_results' };
    for (const query of [iata, ...(cityName && cityName !== iata ? [cityName] : [])]) {
      const r = await this.callTool('search_locations', { query, locale });
      if (r.status !== 'ok' || !r.result) return { id: null, status: r.status, error: r.error };
      const parsed = LocationsSchema.safeParse(r.result.structuredContent);
      if (!parsed.success) return { id: null, status: 'invalid_response', error: 'search_locations: unexpected structuredContent' };
      const hit = parsed.data.places.find((p) => p.type === 'airport' && p.id.toUpperCase() === iata.toUpperCase());
      if (hit) return { id: hit.id, status: 'ok' };
      last = { id: null, status: 'no_results', error: `no airport ${iata} in results for "${query}"` };
    }
    return last;
  }

  async searchItineraries(q: LegQuery): Promise<SearchResult<FlightQuote>> {
    const args = flightListArgs(q);
    const res = emptyResult<FlightQuote>('flightlist', 'search_flights', q, nowUtc(), false);
    const r = await this.callTool('search_flights', args);
    res.observedAt = nowUtc();
    if (r.status !== 'ok' || !r.result) {
      res.status = r.status;
      res.errors.push(r.error ?? 'unknown error');
      return res;
    }
    return parseFlightListSearch(r.result.structuredContent, q, res, r.result);
  }
}

export function flightListArgs(q: LegQuery): Record<string, unknown> {
  const a: Record<string, unknown> = {
    from: q.origins.join(','),
    to: q.destinations.join(','),
    trip: 'one_way',
    depart_from: q.dateFrom,
    depart_to: q.dateTo,
    adults: q.adults,
    cabin: q.cabin,
    checked_bags: q.checkedBags,
    cabin_bags: q.cabinBags,
    max_stops: q.maxStops,
    sort: 'price',
    currency: q.currency,
    locale: q.locale,
  };
  if (q.maxDurationHours) a.max_duration_hours = Math.min(60, Math.ceil(q.maxDurationHours));
  if (q.departTime) a.depart_time = q.departTime;
  return a;
}

/** Pure parser (unit-tested with fixtures). */
export function parseFlightListSearch(
  structured: unknown,
  q: LegQuery,
  res: SearchResult<FlightQuote>,
  raw?: unknown,
): SearchResult<FlightQuote> {
  const parsed = SearchSchema.safeParse(structured);
  if (!parsed.success) {
    res.status = 'invalid_response';
    res.errors.push('search_flights: structuredContent missing or unexpected' + (raw ? ` (text: ${textOf(raw).slice(0, 200)})` : ''));
    return res;
  }
  const s = parsed.data;
  const observedAt = s.prices_fetched_at ? new Date(s.prices_fetched_at).toISOString().replace('.000Z', 'Z') : res.observedAt;
  res.observedAt = observedAt;
  let skipped = 0;
  for (const f of s.flights) {
    const p = FlightSchema.safeParse(f);
    if (!p.success) {
      skipped++;
      continue;
    }
    const fl = p.data;
    const via = (fl.outbound.via ?? []).map((v) => ({ airport: v.airport, layoverMinutes: v.layover_minutes ?? null }));
    const carriers = fl.outbound.airlines ?? [];
    const flightNumbers = fl.outbound.flights ?? [];
    const warnings: string[] = [];
    const uniqueCarriers = new Set(flightNumbers.map((x) => x.replace(/\s+/g, '').slice(0, 2)));
    if (uniqueCarriers.size > 1)
      warnings.push('multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying');
    res.observations.push(
      buildQuote({
        provider: 'flightlist',
        synthetic: false,
        role: q.role,
        origin: fl.from.airport,
        destination: fl.to.airport,
        departLocal: fl.outbound.departs,
        arriveLocal: fl.outbound.arrives ?? null,
        durationMinutes: fl.outbound.duration_minutes ?? null,
        via,
        carriers,
        flightNumbers,
        price: { minor: toMinor(fl.price), currency: fl.currency.toUpperCase() },
        baggage: {
          status: q.checkedBags > 0 ? 'included_per_search_filter' : 'unknown',
          checkedBagsPriced: q.checkedBags,
          weightKg: null,
          feeMinor: q.checkedBags > 0 ? 0 : null,
          notes:
            q.checkedBags > 0
              ? [`price returned for a search with ${q.checkedBags} checked + ${q.cabinBags} cabin bag(s); weight allowance not reported`]
              : ['no checked bag requested'],
        },
        selfTransfer: 'unknown',
        observedAt,
        links: [
          ...(fl.book_url ? [{ label: 'FlightList (books via Kiwi.com)', url: fl.book_url, kind: 'provider_booking' as const }] : []),
          ...(s.see_all_url ? [{ label: 'FlightList all results for this search', url: s.see_all_url, kind: 'provider_results' as const }] : []),
        ],
        warnings,
      }),
    );
  }
  if (skipped) res.errors.push(`${skipped} flight entries did not match the expected schema and were skipped`);
  res.resultCount = res.observations.length;
  res.totalAvailable = s.flights_found ?? null;
  res.possibleTruncation = s.flights_found !== undefined ? s.flights_found > s.flights.length : s.flights.length >= FLIGHTLIST_PAGE_SIZE;
  res.status = res.resultCount > 0 ? 'ok' : skipped ? 'invalid_response' : 'no_results';
  return res;
}

function textOf(r: unknown): string {
  const content = (r as { content?: unknown } | null)?.content;
  const c = Array.isArray(content) ? content : [];
  return c
    .filter((x): x is { type: string; text: string } => !!x && typeof x === 'object' && (x as { type?: string }).type === 'text')
    .map((x) => x.text)
    .join('\n');
}

export function classifyToolError(outcome: string, text: string): SearchStatus {
  const s = `${outcome} ${text}`.toLowerCase();
  if (/rate|too many|limit|busy|throttl|slow down/.test(s)) return 'rate_limited';
  if (/invalid|recognis|recogniz|not valid|must be/.test(s)) return 'rejected_input';
  if (/timeout|timed out/.test(s)) return 'timeout';
  return 'error';
}
