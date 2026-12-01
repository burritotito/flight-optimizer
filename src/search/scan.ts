import { randomUUID } from 'node:crypto';
import type { Config } from '../config.js';
import { allOrigins, configHash, enabledCities } from '../config.js';
import { airport } from '../domain/airports.js';
import { addDays, daysBetween, eachDate, localDateAt, nowUtc } from '../domain/dates.js';
import type { Baseline, CalendarQuote, Combination, FlightProvider, FlightQuote, LegQuery, SearchResult, SellerQuote } from '../domain/types.js';
import { Repository } from '../db/repository.js';
import { FlightListProvider } from '../providers/flightlist.js';
import { FixtureProvider } from '../providers/fixture.js';
import { SerpApiProvider, type SerpApiAccount } from '../providers/serpapi.js';
import { isFatal } from '../providers/base.js';
import { log } from '../util/log.js';
import { BudgetExceededError, MeteredBudget, planBudget, type MeterCategory } from './budget.js';
import { cityIndex, evaluateBaselines, joinLegs, type JoinOutcome } from './join.js';
import { onwardWindow, planRouteTasks, taskQuery, type RouteTask } from './planner.js';
import { applySavings, diverseTop, splitAndRank } from './rank.js';

export type ScanMode = 'fixture' | 'flightlist' | 'serpapi' | 'hybrid';

export interface ScanOptions {
  mode: ScanMode;
  dryRun: boolean;
  allowMetered: boolean;
  maxMetered?: number;
  maxFlightListCalls?: number;
  skipRefresh?: boolean;
  serpapiAuth?: 'query' | 'proxy' | 'mcp';
  /** Only for MCP mode, where the Account API is unavailable: explicit user-chosen cap when quota cannot be verified. */
  unverifiedQuotaCap?: number;
}

export interface CoverageEntry {
  provider: string;
  engine: string;
  task: string;
  role: string;
  city: string | null;
  route: string;
  window: string;
  status: string; // ok | no_results | error statuses | not_run_budget | not_run_halted | unresolved_location | skipped_*
  results: number;
  totalAvailable: number | null;
  truncated: boolean;
  cache: string;
  note?: string;
}

export interface ProviderStatus {
  provider: string;
  state: 'used' | 'disabled' | 'not_configured' | 'unreachable' | 'halted' | 'dry_run' | 'not_authorised';
  detail: string;
  calls: number;
  cacheHits: number;
  successfulCalls: number;
}

export interface Verification {
  leg: string;
  flightlistEur: number;
  serpapiSameItineraryEur: number | null;
  serpapiCheapestOnRouteDateEur: number | null;
  status: string;
}

export interface ScanOutput {
  verification?: Verification[];
  runId: string;
  mode: ScanMode;
  synthetic: boolean;
  configHash: string;
  startedAt: string;
  finishedAt: string;
  combos: Combination[];
  joinStats: Omit<JoinOutcome, 'combinations'>;
  baselines: Baseline[];
  ranked: ReturnType<typeof splitAndRank>;
  coverage: CoverageEntry[];
  providers: ProviderStatus[];
  serpapi: { account: SerpApiAccount | null; budget: ReturnType<MeteredBudget['summary']> | null; preflight: string };
  calendar: CalendarQuote[];
  refresh: { attempted: number; refreshed: number; changedPrice: number; unavailable: number; stale: number; notes: string[] };
  sellerOptions: { legId: string; fingerprint: string; options: SellerQuote[] }[];
  quotesSeen: { leg_a: number; leg_b: number; baseline: number };
  dryRunPlan?: string[];
}

interface Ctx {
  cfg: Config;
  repo: Repository;
  runId: string;
  coverage: CoverageEntry[];
  quotes: Map<string, FlightQuote>; // by id
}

const routeLabel = (q: LegQuery) => `${q.origins.join(',')}→${q.destinations.join(',')}`;

function addQuotes(ctx: Ctx, list: FlightQuote[]) {
  for (const q of list) ctx.quotes.set(q.id, q);
  ctx.repo.saveQuotes(ctx.runId, list);
}

export async function runScan(cfg: Config, opts: ScanOptions, repo: Repository): Promise<ScanOutput> {
  const runId = `${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '')}-${randomUUID().slice(0, 6)}`;
  const startedAt = nowUtc();
  const ctx: Ctx = { cfg, repo, runId, coverage: [], quotes: new Map() };
  const providers: ProviderStatus[] = [];
  const calendar: CalendarQuote[] = [];
  const out: Partial<ScanOutput> = { serpapi: { account: null, budget: null, preflight: 'not run' }, sellerOptions: [] };
  const dryRunPlan: string[] = [];
  if (!opts.dryRun) repo.startRun(runId, opts.mode, configHash(cfg), startedAt);

  const tasks = planRouteTasks(cfg);

  // ---------- Fixture mode: synthetic, no network ----------
  if (opts.mode === 'fixture') {
    const fx = new FixtureProvider();
    for (const t of tasks) await runTaskSimple(ctx, fx, t);
    providers.push({ provider: 'fixture', state: 'used', detail: 'SYNTHETIC data only; no real provider calls', calls: fx.calls, cacheHits: 0, successfulCalls: fx.calls });
  }

  // ---------- FlightList (free) ----------
  let flightList: FlightListProvider | null = null;
  if (opts.mode === 'flightlist' || opts.mode === 'hybrid') {
    if (!cfg.providers.flightlist_enabled) {
      providers.push({ provider: 'flightlist', state: 'disabled', detail: 'providers.flightlist_enabled=false', calls: 0, cacheHits: 0, successfulCalls: 0 });
    } else if (opts.dryRun) {
      const days = daysBetween(cfg.trip.departure_start, cfg.trip.departure_end) + 1;
      const ow = onwardWindow(cfg);
      const bDays = daysBetween(ow.from, ow.to) + 1;
      let worst = 0;
      for (const t of tasks) worst += 1 + (cfg.providers.flightlist_split_truncated_windows ? (t.role === 'leg_b' ? bDays : days) : 0);
      dryRunPlan.push(
        `FlightList: ${tasks.length} route tasks (${tasks.filter((t) => t.role === 'baseline').length} baseline, ${tasks.filter((t) => t.role === 'leg_a').length} leg A, ${tasks.filter((t) => t.role === 'leg_b').length} leg B); ` +
          `1 window query each, split per day only if truncated: ${tasks.length}–${worst} calls (cap ${opts.maxFlightListCalls ?? cfg.providers.flightlist_max_calls_per_run}) + ~${new Set(tasks.flatMap((t) => [...t.origins, ...t.destinations])).size} location lookups (cached 30 days). Free; no metered cost.`,
      );
      for (const t of tasks) dryRunPlan.push(`  ${t.key.padEnd(24)} ${t.origins.join(',')}→${t.destinations.join(',')} ${t.dateFrom}..${t.dateTo} max_stops=${t.maxStops}`);
      providers.push({ provider: 'flightlist', state: 'dry_run', detail: 'planned only', calls: 0, cacheHits: 0, successfulCalls: 0 });
    } else {
      flightList = new FlightListProvider({ url: cfg.providers.flightlist_url, minIntervalMs: cfg.providers.flightlist_min_interval_ms });
      const st = await runFlightList(ctx, flightList, tasks, opts.maxFlightListCalls ?? cfg.providers.flightlist_max_calls_per_run);
      providers.push(st);
    }
  }

  // ---------- SerpApi (metered) ----------
  let serp: SerpApiProvider | null = null;
  let budget: MeteredBudget | null = null;
  if (opts.mode === 'serpapi' || opts.mode === 'hybrid') {
    const r = await runSerpApi(ctx, opts, calendar, dryRunPlan);
    providers.push(r.status);
    out.serpapi = { account: r.account, budget: r.budget?.summary() ?? null, preflight: r.preflight };
    out.verification = r.verification;
    serp = r.provider;
    budget = r.budget;
  }

  // ---------- Join, baseline, rank ----------
  let { combos, join, baselines } = evaluate(ctx);

  // ---------- Refresh finalists (Phase E) ----------
  const refresh: ScanOutput['refresh'] = { attempted: 0, refreshed: 0, changedPrice: 0, unavailable: 0, stale: 0, notes: [] };
  if (!opts.dryRun && !opts.skipRefresh && opts.mode !== 'fixture' && combos.length) {
    await refreshFinalists(ctx, combos, flightList, serp, budget, refresh, out as ScanOutput);
    ({ combos, join, baselines } = evaluate(ctx));
    if (budget) out.serpapi!.budget = budget.summary();
  } else if (opts.mode === 'fixture') {
    refresh.notes.push('fixture mode: no refresh');
  }
  await flightList?.close();
  await serp?.close();

  const ranked = splitAndRank(combos);
  const all = [...ctx.quotes.values()];
  const result: ScanOutput = {
    runId,
    mode: opts.mode,
    synthetic: opts.mode === 'fixture',
    configHash: configHash(cfg),
    startedAt,
    finishedAt: nowUtc(),
    combos,
    joinStats: { rejections: join.rejections, pairsConsidered: join.pairsConsidered },
    baselines,
    ranked,
    coverage: ctx.coverage,
    providers,
    serpapi: out.serpapi!,
    calendar,
    refresh,
    sellerOptions: out.sellerOptions!,
    quotesSeen: {
      leg_a: all.filter((q) => q.role === 'leg_a').length,
      leg_b: all.filter((q) => q.role === 'leg_b').length,
      baseline: all.filter((q) => q.role === 'baseline').length,
    },
    dryRunPlan: opts.dryRun ? dryRunPlan : undefined,
    verification: out.verification ?? [],
  };
  if (!opts.dryRun) {
    repo.saveCombinations(runId, combos);
    repo.finishRun(runId, 'finished', result.finishedAt, {
      coverage: summarizeCoverage(ctx.coverage),
      providers,
      serpapi: result.serpapi,
      combos: combos.length,
    });
  }
  return result;
}

function evaluate(ctx: Ctx) {
  return evaluateQuoteSet(ctx.cfg, [...ctx.quotes.values()]);
}

/** Join + baseline + savings over any set of observed quotes (used by scans and by preliminary reports). */
export function evaluateQuoteSet(cfg: Config, all: FlightQuote[]) {
  const ctx = { cfg };
  const a = all.filter((q) => q.role === 'leg_a');
  const b = all.filter((q) => q.role === 'leg_b');
  const base = all.filter((q) => q.role === 'baseline' || (q.role === 'leg_a' && ctx.cfg.trip.destination_airports.includes(q.destination)));
  const join = joinLegs(a, b, ctx.cfg);
  const baselines = evaluateBaselines(dedupeQuotes(base), ctx.cfg).valid;
  applySavings(join.combinations, baselines);
  return { combos: join.combinations, join, baselines };
}

/** Same itinerary from the same provider observed several times: keep the latest observation. */
function dedupeQuotes(qs: FlightQuote[]): FlightQuote[] {
  const m = new Map<string, FlightQuote>();
  for (const q of qs) {
    const k = `${q.provider}|${q.fingerprint}|${q.price.minor}`;
    const p = m.get(k);
    if (!p || p.observedAt < q.observedAt) m.set(k, q);
  }
  return [...m.values()];
}

async function runTaskSimple(ctx: Ctx, p: FlightProvider, t: RouteTask) {
  const q = taskQuery(ctx.cfg, t);
  const r = await p.searchItineraries(q);
  record(ctx, t, q, r, p.id);
  addQuotes(ctx, r.observations);
}

function record(ctx: Ctx, t: RouteTask | null, q: LegQuery, r: SearchResult<unknown>, provider: string, note?: string, params?: unknown) {
  ctx.repo.recordRequest(ctx.runId, t?.key ?? q.role, params ?? { provider, engine: r.engine, q }, r);
  ctx.coverage.push({
    provider,
    engine: r.engine,
    task: t?.key ?? q.role,
    role: q.role,
    city: t?.city ?? null,
    route: routeLabel(q),
    window: q.dateFrom === q.dateTo ? q.dateFrom : `${q.dateFrom}..${q.dateTo}`,
    status: r.status,
    results: r.resultCount,
    totalAvailable: r.totalAvailable,
    truncated: r.possibleTruncation,
    cache: r.cache,
    note: note ?? (r.errors.length ? r.errors.join('; ').slice(0, 300) : undefined),
  });
}

// ======================= FlightList =======================

async function runFlightList(ctx: Ctx, fl: FlightListProvider, tasks: RouteTask[], maxCalls: number): Promise<ProviderStatus> {
  const cfg = ctx.cfg;
  const status: ProviderStatus = { provider: 'flightlist', state: 'used', detail: '', calls: 0, cacheHits: 0, successfulCalls: 0 };
  const ttl = cfg.providers.flightlist_cache_ttl_hours;
  try {
    await fl.connect();
    log.info(`FlightList MCP connected; tools: ${fl.toolNames.join(', ')}`);
  } catch (e) {
    status.state = 'unreachable';
    status.detail = `could not connect: ${(e as Error).message}`;
    log.error(`FlightList: ${status.detail}`);
    for (const t of tasks) ctx.coverage.push(notRun(t, 'unreachable', status.detail));
    return status;
  }

  // Resolve every airport via search_locations (SPEC: do not assume arbitrary IATA strings are accepted).
  const codes = [...new Set(tasks.flatMap((t) => [...t.origins, ...t.destinations]))];
  const resolved = new Map<string, string | null>();
  for (const c of codes) {
    const params = { tool: 'search_locations', query: c };
    const hit = ctx.repo.cached<{ id: string | null }>('flightlist', 'search_locations', params, 24 * 30, new Date());
    if (hit?.observations[0]?.id) {
      resolved.set(c, hit.observations[0]?.id ?? null);
      continue;
    }
    const r = await fl.resolveAirport(c, cfg.trip.locale, airport(c)?.city);
    status.calls++;
    resolved.set(c, r.id);
    const sr: SearchResult<{ id: string | null }> = {
      provider: 'flightlist', engine: 'search_locations', query: params, observedAt: nowUtc(), status: r.status, resultCount: r.id ? 1 : 0,
      totalAvailable: null, possibleTruncation: false, cache: 'miss', metered: false, providerSearchId: null, errors: r.error ? [r.error] : [], observations: [{ id: r.id }],
    };
    ctx.repo.recordRequest(ctx.runId, `loc:${c}`, params, sr);
    if (isFatal(r.status)) {
      status.state = 'halted';
      status.detail = `location lookup ${r.status}: ${r.error}`;
      for (const t of tasks) ctx.coverage.push(notRun(t, 'not_run_halted', status.detail));
      return status;
    }
  }
  const unresolved = codes.filter((c) => !resolved.get(c));
  if (unresolved.length) log.warn(`FlightList could not resolve: ${unresolved.join(', ')} (routes using only these are skipped)`);

  let halted: string | null = null;
  const callsLeft = () => maxCalls - status.calls;
  const exec = async (t: RouteTask, q: LegQuery, note?: string): Promise<SearchResult<FlightQuote> | null> => {
    const params = { tool: 'search_flights', q: { ...q, role: undefined } };
    const hit = ctx.repo.cached<FlightQuote>('flightlist', 'search_flights', params, ttl, new Date());
    if (hit) {
      // Re-tag role for this task (the same physical search can serve different roles).
      hit.observations = hit.observations.map((o) => ({ ...o, role: q.role }));
      hit.query = q;
      status.cacheHits++;
      record(ctx, t, q, hit, 'flightlist', note ? `${note}; local cache` : 'local cache');
      return hit;
    }
    if (halted) {
      ctx.coverage.push({ ...notRun(t, 'not_run_halted', halted), route: routeLabel(q), window: `${q.dateFrom}..${q.dateTo}` });
      return null;
    }
    if (callsLeft() <= 0) {
      ctx.coverage.push({ ...notRun(t, 'not_run_budget', `flightlist_max_calls_per_run=${maxCalls} reached`), route: routeLabel(q), window: `${q.dateFrom}..${q.dateTo}` });
      return null;
    }
    status.calls++;
    const r = await fl.searchItineraries(q);
    ctx.repo.recordRequest(ctx.runId, t.key, params, r);
    ctx.coverage.push({
      provider: 'flightlist', engine: r.engine, task: t.key, role: q.role, city: t.city, route: routeLabel(q),
      window: q.dateFrom === q.dateTo ? q.dateFrom : `${q.dateFrom}..${q.dateTo}`, status: r.status, results: r.resultCount,
      totalAvailable: r.totalAvailable, truncated: r.possibleTruncation, cache: 'miss', note: note ?? (r.errors.join('; ') || undefined),
    });
    if (r.status === 'ok' || r.status === 'no_results') status.successfulCalls++;
    if (isFatal(r.status)) {
      halted = `${r.status}: ${r.errors.join('; ')}`;
      log.error(`FlightList halted (${halted}). Remaining FlightList tasks are reported as not run; no evasion attempted.`);
    }
    return r;
  };

  let i = 0;
  for (const t of tasks) {
    i++;
    const origins = t.origins.filter((c) => resolved.get(c));
    const dests = t.destinations.filter((c) => resolved.get(c));
    if (!origins.length || !dests.length) {
      ctx.coverage.push(notRun(t, 'unresolved_location', `unresolved: ${[...t.origins, ...t.destinations].filter((c) => !resolved.get(c)).join(',')}`));
      continue;
    }
    const tt = { ...t, origins, destinations: dests };
    const q = taskQuery(cfg, tt);
    log.info(`[FlightList ${i}/${tasks.length}] ${t.key} ${q.dateFrom}..${q.dateTo} (calls ${status.calls}/${maxCalls})`);
    const r = await exec(tt, q);
    if (!r) continue;
    addQuotes(ctx, r.observations);
    if (r.possibleTruncation && cfg.providers.flightlist_split_truncated_windows && q.dateFrom !== q.dateTo) {
      // Top-10 cap hides coverage: re-query each day individually.
      for (const d of eachDate(q.dateFrom, q.dateTo)) {
        const dq = taskQuery(cfg, tt, d, d);
        const dr = await exec(tt, dq, `day split of truncated window (${r.resultCount}/${r.totalAvailable ?? '?'})`);
        if (dr) addQuotes(ctx, dr.observations);
      }
    }
  }
  status.detail = halted
    ? `halted: ${halted}`
    : `${status.calls} live calls (${status.successfulCalls} successful), ${status.cacheHits} local cache hits${unresolved.length ? `; unresolved airports: ${unresolved.join(', ')}` : ''}`;
  if (halted) status.state = 'halted';
  return status;
}

function notRun(t: RouteTask, status: string, note: string): CoverageEntry {
  return {
    provider: 'flightlist', engine: 'search_flights', task: t.key, role: t.role, city: t.city, route: `${t.origins.join(',')}→${t.destinations.join(',')}`,
    window: `${t.dateFrom}..${t.dateTo}`, status, results: 0, totalAvailable: null, truncated: false, cache: 'n/a', note,
  };
}

// ======================= SerpApi =======================

async function runSerpApi(ctx: Ctx, opts: ScanOptions, calendar: CalendarQuote[], plan: string[]) {
  const cfg = ctx.cfg;
  const pc = cfg.providers;
  const res = {
    status: { provider: 'serpapi', state: 'used', detail: '', calls: 0, cacheHits: 0, successfulCalls: 0 } as ProviderStatus,
    account: null as SerpApiAccount | null,
    budget: null as MeteredBudget | null,
    provider: null as SerpApiProvider | null,
    preflight: '',
    verification: [] as Verification[],
  };
  const key = process.env.SERPAPI_API_KEY?.trim();
  const envAuth = process.env.SERPAPI_AUTH;
  const authMode = opts.serpapiAuth ?? (envAuth === 'mcp' || envAuth === 'proxy' ? envAuth : 'query');
  if (!pc.serpapi_enabled && opts.mode !== 'serpapi' && !opts.allowMetered) {
    res.status.state = 'disabled';
    res.status.detail = 'providers.serpapi_enabled=false (pass --allow-metered with a key to use it)';
    res.preflight = res.status.detail;
    return res;
  }
  if (authMode === 'query' && !key) {
    res.status.state = 'not_configured';
    res.status.detail = 'SERPAPI_API_KEY not set (.env) and --serpapi-auth mcp not chosen: SerpApi skipped, no fallback data used';
    res.preflight = res.status.detail;
    return res;
  }
  const tasks = serpCalendarTasks(cfg);
  if (opts.dryRun) {
    plan.push(`SerpApi: ${tasks.length} calendar requests (exact airport pairs) planned; exact-date allocation ${pc.serpapi_allocation.exact}, refresh ${pc.serpapi_allocation.refresh}; run cap = min(${pc.max_metered_requests_per_run}, searches_left − ${pc.reserve_requests}).`);
  }
  let budget: MeteredBudget | null = null;
  const provider = new SerpApiProvider({
    apiKey: authMode === 'mcp' ? undefined : key, // MCP: credential injected by the network-secret proxy
    authMode,
    gl: cfg.trip.market.toLowerCase(),
    hl: cfg.trip.locale,
    gate: async (engine, label) => {
      if (!budget) throw new BudgetExceededError('no budget');
      await budget.acquire(budget.category, label);
    },
  });
  // Preflight: Account API is free and does not count toward quota.
  const acct = await provider.account();
  if ((acct.status !== 'ok' || !acct.account) && authMode === 'mcp' && opts.unverifiedQuotaCap !== undefined && opts.unverifiedQuotaCap > 0) {
    acct.status = 'ok';
    acct.account = { totalSearchesLeft: null, planSearchesLeft: null, thisMonthUsage: null, thisHourSearches: null, hourlyLimit: null, searchesPerMonth: null, planName: null };
    log.warn(`SerpApi quota NOT verified (MCP has no Account API); using explicit --unverified-quota-cap ${opts.unverifiedQuotaCap}`);
  }
  if (acct.status !== 'ok' || !acct.account) {
    res.status.state = acct.status === 'auth_failure' ? 'not_configured' : authMode === 'mcp' ? 'halted' : 'unreachable';
    res.status.detail = `account preflight failed (${acct.status}): ${acct.error ?? ''}`.trim() + (authMode === 'mcp' ? ' — no metered calls made. Pass --unverified-quota-cap N only after checking the dashboard.' : '');
    res.preflight = res.status.detail;
    log.error(`SerpApi ${res.status.detail}`);
    await provider.close();
    return res;
  }
  res.account = acct.account;
  const bp = planBudget({
    maxPerRun: pc.max_metered_requests_per_run,
    reserve: pc.reserve_requests,
    monthlyLimit: pc.serpapi_monthly_limit,
    hourlyLimit: pc.serpapi_hourly_limit,
    allocation: pc.serpapi_allocation,
    accountSearchesLeft: acct.account.totalSearchesLeft ?? (opts.unverifiedQuotaCap !== undefined ? opts.unverifiedQuotaCap + pc.reserve_requests : null),
    accountHourlyLimit: acct.account.hourlyLimit,
    thisHourSearches: acct.account.thisHourSearches,
    cliCap: opts.maxMetered,
  });
  res.preflight = `account: plan=${acct.account.planName ?? '?'}, searches_left=${acct.account.totalSearchesLeft ?? '?'}, this_month_usage=${acct.account.thisMonthUsage ?? '?'}, this_hour=${acct.account.thisHourSearches ?? '?'}, hourly_limit=${acct.account.hourlyLimit ?? '?'}; ${bp.source}`;
  log.info(`SerpApi preflight: ${res.preflight}`);
  if (opts.dryRun || !opts.allowMetered) {
    res.status.state = opts.dryRun ? 'dry_run' : 'not_authorised';
    res.status.detail = opts.dryRun ? `planned only; ${res.preflight}` : `metered calls need --allow-metered; ${res.preflight}`;
    plan.push(`SerpApi preflight: ${res.preflight}`);
    return res;
  }
  if (bp.runCap <= 0) {
    res.status.state = 'halted';
    res.status.detail = `no metered budget available (${bp.source})`;
    return res;
  }
  budget = new MeteredBudget(bp);
  res.budget = budget;
  res.provider = provider;

  let halted: string | null = null;
  const call = async <T>(cat: MeterCategory, label: string, fn: () => Promise<SearchResult<T>>, t: RouteTask | null, q: LegQuery): Promise<SearchResult<T> | null> => {
    const params = { serp: label, q: { ...q, role: undefined } };
    const engine = cat === 'calendar' ? 'google_flights_calendar' : 'google_flights';
    const local = ctx.repo.cached<T>('serpapi', engine, params, pc.serpapi_cache_ttl_hours, new Date());
    if (local && !q.noCache) {
      res.status.cacheHits++;
      local.observations = local.observations.map((o) => ({ ...(o as object), role: q.role }) as T);
      record(ctx, t, q, local, 'serpapi', 'local cache', params);
      return local;
    }
    if (halted) return null;
    budget!.category = cat;
    let r: SearchResult<T>;
    try {
      r = await fn();
    } catch (e) {
      if (e instanceof BudgetExceededError) {
        ctx.coverage.push({ provider: 'serpapi', engine, task: t?.key ?? label, role: q.role, city: t?.city ?? null, route: routeLabel(q), window: `${q.dateFrom}..${q.dateTo}`, status: 'not_run_budget', results: 0, totalAvailable: null, truncated: false, cache: 'n/a', note: e.message });
        return null;
      }
      throw e;
    }
    res.status.calls++;
    if (r.cache === 'hit') budget!.refund(cat);
    if (r.status === 'ok' || r.status === 'no_results') res.status.successfulCalls++;
    record(ctx, t, q, r, 'serpapi', undefined, params);
    if (isFatal(r.status)) {
      halted = `${r.status}: ${r.errors.join('; ')}`;
      log.error(`SerpApi halted (${halted}); no retries or evasion.`);
    }
    return r;
  };

  // Phase 1 — calendar grid over exact airport pairs.
  // Alternate origins (EIN) only where FlightList observed a viable itinerary for that route.
  const [primaryOrigin] = allOrigins(cfg);
  const seen = [...ctx.quotes.values()];
  const viableAlt = (t: RouteTask) =>
    t.origins[0] === primaryOrigin ||
    t.role === 'leg_b' ||
    seen.some((q) => q.origin === t.origins[0] && q.role === t.role && (t.role === 'baseline' ? cfg.trip.destination_airports.includes(q.destination) : cityIndex(cfg).get(q.destination)?.city === t.city));
  const inScope = (t: RouteTask) => t.role === 'baseline' || t.priority <= pc.serpapi_calendar_max_priority;
  const calTasks = tasks.filter((t) => viableAlt(t) && inScope(t));
  for (const t of tasks.filter((x) => inScope(x) && !viableAlt(x)))
    ctx.coverage.push({ provider: 'serpapi', engine: 'google_flights_calendar', task: t.key, role: t.role, city: t.city, route: `${t.origins[0]}→${t.destinations[0]}`, window: `${t.dateFrom}..${t.dateTo}`, status: 'skipped_no_viable_route', results: 0, totalAvailable: null, truncated: false, cache: 'n/a', note: 'FlightList found no itinerary for this alternate-origin route' });
  log.info(`SerpApi: ${calTasks.length} calendar requests planned (${tasks.length - calTasks.length} alternate-origin routes skipped as non-viable); cap ${Math.min(budget.categoryCap('calendar'), bp.runCap)}`);
  for (const t of calTasks) {
    const q = taskQuery(cfg, t);
    const r = await call('calendar', `cal ${t.key}`, () => provider.searchCalendar!(q), t, q);
    if (r?.observations.length) {
      calendar.push(...(r.observations as CalendarQuote[]));
      ctx.repo.saveCalendar(ctx.runId, r.observations as CalendarQuote[]);
    }
    if (halted) break;
  }

  // Phase 1b — independent verification of the cheapest FlightList combinations (exact leg route + date).
  if (!halted && budget.remaining('exact') > 0) {
    const flCombos = evaluateQuoteSet(cfg, [...ctx.quotes.values()].filter((q) => q.provider === 'flightlist')).combos;
    const top = diverseTop([...flCombos].sort((x, y) => x.travelCostMinor - y.travelCostMinor), pc.serpapi_verify_top_combinations, 2);
    const legs = new Map<string, FlightQuote>();
    for (const c of top) for (const l of [c.legA, c.legB]) legs.set(`${l.role}|${l.origin}|${l.destination}|${l.departLocal?.slice(0, 10)}`, l);
    log.info(`SerpApi: verifying ${top.length} cheapest FlightList combinations via ${legs.size} exact-date searches`);
    for (const [, l] of legs) {
      if (budget.remaining('exact') <= 0 || halted) break;
      const date = l.departLocal!.slice(0, 10);
      const t: RouteTask = {
        key: `VERIFY:${l.origin}>${l.destination}`, role: l.role, city: cityIndex(cfg).get(l.role === 'leg_a' ? l.destination : l.origin)?.city ?? null, priority: 0,
        origins: [l.origin], destinations: [l.destination], dateFrom: date, dateTo: date,
        maxStops: cfg.trip.max_internal_connections_per_leg,
        maxDurationHours: l.role === 'leg_b' ? cfg.trip.max_regional_elapsed_hours : cfg.trip.max_longhaul_elapsed_hours,
      };
      const q = taskQuery(cfg, t);
      const r = await call('exact', `verify ${t.key} ${date}`, () => provider.searchItineraries(q), t, q);
      if (!r) continue;
      addQuotes(ctx, r.observations as FlightQuote[]);
      const match = (r.observations as FlightQuote[]).find((o) => o.fingerprint === l.fingerprint);
      const cheapest = (r.observations as FlightQuote[]).reduce<FlightQuote | null>((m, o) => (!m || o.price.minor < m.price.minor ? o : m), null);
      res.verification.push({
        leg: `${l.origin}→${l.destination} ${l.departLocal} ${l.flightNumbers.join('+')}`,
        flightlistEur: l.price.minor / 100,
        serpapiSameItineraryEur: match ? match.price.minor / 100 : null,
        serpapiCheapestOnRouteDateEur: cheapest ? cheapest.price.minor / 100 : null,
        status: r.status,
      });
    }
  }

  // Phase 2 — exact-date itineraries for the most promising (route, date) pairs.
  if (!halted) {
    const exact = prioritiseExact(cfg, calendar, [...ctx.quotes.values()]);
    const exactCap = () => budget!.remaining('exact');
    log.info(`SerpApi: ${exact.a.length} leg-A, ${exact.b.length} leg-B, ${exact.base.length} baseline exact-date candidates; exact budget ${exactCap()}`);
    // Interleave: baseline first (cheap, needed for savings), then alternate A and B so neither side starves.
    const order: { kind: 'a' | 'b' | 'base'; origin: string[]; dest: string[]; date: string; city: string | null }[] = [];
    order.push(...exact.base.slice(0, 3));
    const n = Math.max(exact.a.length, exact.b.length);
    for (let k = 0; k < n; k++) {
      if (exact.a[k]) order.push(exact.a[k]);
      if (exact.b[k]) order.push(exact.b[k]);
    }
    for (const item of order) {
      if (exactCap() <= 0 || halted) break;
      const role = item.kind === 'a' ? 'leg_a' : item.kind === 'b' ? 'leg_b' : 'baseline';
      const t: RouteTask = {
        key: `${item.kind.toUpperCase()}x:${item.origin.join(',')}>${item.dest.join(',')}`,
        role, city: item.city, priority: 0, origins: item.origin, destinations: item.dest, dateFrom: item.date, dateTo: item.date,
        maxStops: role === 'baseline' ? cfg.trip.baseline_max_stops : cfg.trip.max_internal_connections_per_leg,
        maxDurationHours: role === 'leg_b' ? cfg.trip.max_regional_elapsed_hours : cfg.trip.max_longhaul_elapsed_hours,
      };
      const q = taskQuery(cfg, t);
      const r = await call('exact', `exact ${t.key} ${item.date}`, () => provider.searchItineraries(q), t, q);
      if (r) addQuotes(ctx, r.observations as FlightQuote[]);
    }
  }
  if (halted) {
    res.status.state = 'halted';
  }
  res.status.detail = `${res.status.calls} calls (${res.status.successfulCalls} successful), ${res.status.cacheHits} local cache hits${halted ? `; halted: ${halted}` : ''}; budget used ${budget.total}/${bp.runCap}`;
  return res;
}

export function serpCalendarTasks(cfg: Config): RouteTask[] {
  const t = cfg.trip;
  const cities = enabledCities(cfg).sort((a, b) => a.priority - b.priority);
  const ow = onwardWindow(cfg);
  const [primary, ...alts] = allOrigins(cfg);
  const mk = (role: RouteTask['role'], o: string, d: string, city: string | null, prio: number): RouteTask => ({
    key: `${role === 'leg_a' ? 'A' : role === 'leg_b' ? 'B' : 'BASE'}:${o}>${d}`,
    role, city, priority: prio, origins: [o], destinations: [d],
    dateFrom: role === 'leg_b' ? ow.from : t.departure_start,
    dateTo: role === 'leg_b' ? ow.to : t.departure_end,
    maxStops: role === 'baseline' ? t.baseline_max_stops : t.max_internal_connections_per_leg,
    maxDurationHours: role === 'leg_b' ? t.max_regional_elapsed_hours : t.max_longhaul_elapsed_hours,
  });
  const out: RouteTask[] = [];
  for (const d of t.destination_airports) out.push(mk('baseline', primary, d, null, 0));
  for (const p of [...new Set(cities.map((c) => c.priority))]) {
    for (const c of cities.filter((x) => x.priority === p)) for (const a of c.airports) out.push(mk('leg_a', primary, a, c.city, p));
    for (const c of cities.filter((x) => x.priority === p)) for (const a of c.airports) for (const d of t.destination_airports) out.push(mk('leg_b', a, d, c.city, p));
  }
  for (const o of alts) {
    for (const d of t.destination_airports) out.push(mk('baseline', o, d, null, 0));
    for (const c of cities) for (const a of c.airports) out.push(mk('leg_a', o, a, c.city, c.priority));
  }
  return out;
}

/**
 * Calendar pairing heuristic (SPEC §6 pseudocode). Produces ranked exact-date requests with per-city caps.
 * Uses calendar minima as priorities only — never as lower bounds. FlightList leg-A arrivals (actual times)
 * are used to derive exact leg-B dates where available.
 */
export function prioritiseExact(cfg: Config, cal: CalendarQuote[], quotes: FlightQuote[]) {
  const t = cfg.trip;
  const cities = cityIndex(cfg);
  const offsets = cfg.providers.serpapi_arrival_offset_days;
  const nights: number[] = [];
  for (let n = Math.max(1, t.stopover_nights_min); n <= t.stopover_nights_max; n++) nights.push(n);
  const bCal = new Map<string, number>(); // city|date -> min price
  for (const c of cal.filter((x) => x.role === 'leg_b')) {
    const city = cities.get(c.origin)?.city;
    if (!city) continue;
    const k = `${city}|${c.date}`;
    bCal.set(k, Math.min(bCal.get(k) ?? Infinity, c.price.minor));
  }
  // Also count FlightList leg-B observations as B price evidence.
  for (const q of quotes.filter((x) => x.role === 'leg_b' && x.departLocal)) {
    const city = cities.get(q.origin)?.city;
    if (!city) continue;
    const k = `${city}|${q.departLocal!.slice(0, 10)}`;
    bCal.set(k, Math.min(bCal.get(k) ?? Infinity, q.price.minor));
  }
  type Cand = { kind: 'a' | 'b' | 'base'; origin: string[]; dest: string[]; date: string; city: string | null; score: number };
  const aC: Cand[] = [];
  for (const c of cal.filter((x) => x.role === 'leg_a')) {
    const city = cities.get(c.destination)?.city;
    if (!city) continue;
    let best = Infinity;
    for (const off of offsets) for (const n of nights) best = Math.min(best, bCal.get(`${city}|${addDays(c.date, off + n)}`) ?? Infinity);
    if (best === Infinity) continue;
    aC.push({ kind: 'a', origin: [c.origin], dest: [c.destination], date: c.date, city, score: c.price.minor + best });
  }
  // B candidates: from actual A arrivals (any provider), else calendar-paired dates.
  const bScore = new Map<string, Cand>();
  const aArrivals: { city: string; arrDate: string; price: number }[] = [];
  for (const q of quotes.filter((x) => x.role === 'leg_a' && x.arriveUtc)) {
    const city = cities.get(q.destination);
    if (city) aArrivals.push({ city: city.city, arrDate: localDateAt(q.arriveUtc!, q.destination)!, price: q.price.minor });
  }
  for (const c of cal.filter((x) => x.role === 'leg_a')) {
    const city = cities.get(c.destination)?.city;
    if (city) for (const off of offsets) aArrivals.push({ city, arrDate: addDays(c.date, off), price: c.price.minor });
  }
  const cityAirports = new Map(enabledCities(cfg).map((c) => [c.city, c.airports]));
  for (const a of aArrivals) {
    for (const n of nights) {
      const d = addDays(a.arrDate, n);
      if (t.arrival_deadline && d > t.arrival_deadline) continue;
      const bp = bCal.get(`${a.city}|${d}`);
      if (bp === undefined) continue;
      const k = `${a.city}|${d}`;
      const score = a.price + bp;
      if (!bScore.has(k) || bScore.get(k)!.score > score)
        bScore.set(k, { kind: 'b', origin: cityAirports.get(a.city)!, dest: t.destination_airports, date: d, city: a.city, score });
    }
  }
  const capPerCity = (list: Cand[]) => {
    const seen = new Set<string>();
    const per = new Map<string, number>();
    const out: Cand[] = [];
    for (const c of list.sort((x, y) => x.score - y.score || x.date.localeCompare(y.date))) {
      const k = `${c.kind}|${c.origin.join(',')}|${c.dest.join(',')}|${c.date}`;
      if (seen.has(k)) continue;
      const n = per.get(c.city ?? '') ?? 0;
      if (n >= cfg.providers.serpapi_max_exact_per_city) continue;
      seen.add(k);
      per.set(c.city ?? '', n + 1);
      out.push(c);
    }
    // Round-robin across cities so one hub cannot consume the budget.
    const byCity = new Map<string, Cand[]>();
    for (const c of out) (byCity.get(c.city ?? '') ?? byCity.set(c.city ?? '', []).get(c.city ?? '')!).push(c);
    const rr: Cand[] = [];
    const lists = [...byCity.values()].sort((x, y) => x[0].score - y[0].score);
    for (let i = 0; rr.length < out.length; i++) for (const l of lists) if (l[i]) rr.push(l[i]);
    return rr;
  };
  const base: Cand[] = cal
    .filter((x) => x.role === 'baseline')
    .sort((x, y) => x.price.minor - y.price.minor)
    .map((c) => ({ kind: 'base' as const, origin: [c.origin], dest: t.destination_airports, date: c.date, city: null, score: c.price.minor }));
  const baseUniq = base.filter((c, i) => base.findIndex((d) => d.origin[0] === c.origin[0] && d.date === c.date) === i);
  return { a: capPerCity(aC), b: capPerCity([...bScore.values()]), base: baseUniq };
}

// ======================= Refresh =======================

async function refreshFinalists(
  ctx: Ctx,
  combos: Combination[],
  fl: FlightListProvider | null,
  serp: SerpApiProvider | null,
  budget: MeteredBudget | null,
  rep: ScanOutput['refresh'],
  out: ScanOutput,
) {
  const cfg = ctx.cfg;
  const ranked = splitAndRank(combos);
  const finalists = diverseTop([...ranked.travel.main, ...ranked.travel.incomplete].sort((a, b) => a.travelCostMinor - b.travelCostMinor), cfg.providers.flightlist_refresh_finalists, 3);
  const legs = new Map<string, FlightQuote>();
  for (const c of finalists) for (const l of [c.legA, c.legB]) legs.set(l.id, l);
  // Group legs by (provider, exact route, date) so each refresh query is made once.
  const groups = new Map<string, FlightQuote[]>();
  for (const l of legs.values()) {
    const k = `${l.provider}|${l.role}|${l.origin}|${l.destination}|${l.departLocal?.slice(0, 10)}`;
    (groups.get(k) ?? groups.set(k, []).get(k)!).push(l);
  }
  log.info(`Refreshing ${legs.size} legs of ${finalists.length} finalists in ${groups.size} queries`);
  for (const [, ls] of groups) {
    const l0 = ls[0];
    const date = l0.departLocal!.slice(0, 10);
    const t: RouteTask = {
      key: `REFRESH:${l0.origin}>${l0.destination}`, role: l0.role, city: null, priority: 0, origins: [l0.origin], destinations: [l0.destination],
      dateFrom: date, dateTo: date,
      maxStops: l0.role === 'baseline' ? cfg.trip.baseline_max_stops : cfg.trip.max_internal_connections_per_leg,
      maxDurationHours: l0.role === 'leg_b' ? cfg.trip.max_regional_elapsed_hours : cfg.trip.max_longhaul_elapsed_hours,
    };
    const q = { ...taskQuery(cfg, t), noCache: true };
    let r: SearchResult<FlightQuote> | null = null;
    rep.attempted += ls.length;
    if (l0.provider === 'flightlist' && fl) {
      r = await fl.searchItineraries(q);
      record(ctx, t, q, r, 'flightlist', 'finalist refresh');
    } else if (l0.provider === 'serpapi' && serp && budget && budget.remaining('refresh') > 0) {
      try {
        budget.category = 'refresh'; // charged once, by the provider gate
        r = await serp.searchItineraries({ ...q, noCache: true });
        record(ctx, t, q, r, 'serpapi', 'finalist refresh');
      } catch (e) {
        if (!(e instanceof BudgetExceededError)) throw e;
      }
    }
    for (const l of ls) {
      if (!r || (r.status !== 'ok' && r.status !== 'no_results')) {
        mark(ctx, l, 'stale', 'refresh failed or not attempted (budget/provider) — price is from the original observation');
        rep.stale++;
        continue;
      }
      const match = r.observations.find((o) => o.fingerprint === l.fingerprint);
      if (match) {
        const updated: FlightQuote = { ...match, role: l.role, priceStatus: 'recently_refreshed' };
        if (updated.price.minor !== l.price.minor) {
          rep.changedPrice++;
          rep.notes.push(`${l.origin}→${l.destination} ${l.departLocal}: ${l.price.minor / 100} → ${updated.price.minor / 100} ${l.price.currency}`);
        }
        ctx.quotes.delete(l.id);
        addQuotes(ctx, [updated]);
        rep.refreshed++;
      } else if (r.possibleTruncation) {
        mark(ctx, l, 'stale', 'not in refreshed top results (list truncated) — could not re-confirm');
        rep.stale++;
      } else {
        mark(ctx, l, 'unavailable', 'no longer returned by the provider on refresh');
        rep.unavailable++;
      }
    }
  }
  // Selected booking options (seller offers) for SerpApi finalist legs, within the refresh allocation.
  if (serp && budget) {
    for (const c of finalists) {
      for (const l of [c.legA, c.legB]) {
        const cur = [...ctx.quotes.values()].find((x) => x.fingerprint === l.fingerprint && x.provider === 'serpapi' && x.providerRefs.bookingToken);
        if (!cur || budget.remaining('refresh') <= 0 || out.sellerOptions.some((s) => s.fingerprint === cur.fingerprint)) continue;
        budget.category = 'refresh';
        let r: SearchResult<SellerQuote>;
        try {
          r = await serp.getBookingOptions(cur);
        } catch (e) {
          if (e instanceof BudgetExceededError) break;
          throw e;
        }
        ctx.repo.recordRequest(ctx.runId, 'booking_options', { fingerprint: cur.fingerprint }, r);
        out.sellerOptions.push({ legId: cur.id, fingerprint: cur.fingerprint, options: r.observations });
      }
    }
  }
}

function mark(ctx: Ctx, l: FlightQuote, status: 'stale' | 'unavailable', why: string) {
  const q = ctx.quotes.get(l.id);
  if (q) ctx.quotes.set(l.id, { ...q, priceStatus: status, warnings: [...q.warnings, why] });
}

export function summarizeCoverage(cov: CoverageEntry[]) {
  const by: Record<string, Record<string, number>> = {};
  for (const c of cov) {
    const k = `${c.provider}/${c.role}`;
    by[k] ??= {};
    by[k][c.status] = (by[k][c.status] ?? 0) + 1;
    if (c.truncated) by[k].truncated = (by[k].truncated ?? 0) + 1;
  }
  return by;
}
