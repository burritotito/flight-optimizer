import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { stableStringify } from '../config.js';
import { redact } from '../util/redact.js';
import type { CalendarQuote, Combination, FlightQuote, SearchResult } from '../domain/types.js';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS scan_runs (
  id TEXT PRIMARY KEY, mode TEXT NOT NULL, config_hash TEXT NOT NULL, status TEXT NOT NULL,
  started_at TEXT NOT NULL, finished_at TEXT, summary_json TEXT
);
CREATE TABLE IF NOT EXISTS search_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT, run_id TEXT NOT NULL, provider TEXT NOT NULL, engine TEXT NOT NULL,
  role TEXT, label TEXT, params_hash TEXT NOT NULL, params_json TEXT NOT NULL, requested_at TEXT NOT NULL,
  status TEXT NOT NULL, cache TEXT NOT NULL, metered INTEGER NOT NULL, result_count INTEGER, total_available INTEGER,
  truncated INTEGER NOT NULL DEFAULT 0, errors TEXT, payload_json TEXT
);
CREATE INDEX IF NOT EXISTS idx_req_hash ON search_requests(provider, engine, params_hash, requested_at);
CREATE INDEX IF NOT EXISTS idx_req_run ON search_requests(run_id);
CREATE TABLE IF NOT EXISTS calendar_quotes (
  id INTEGER PRIMARY KEY AUTOINCREMENT, run_id TEXT NOT NULL, provider TEXT NOT NULL, origin TEXT NOT NULL,
  destination TEXT NOT NULL, date TEXT NOT NULL, price_minor INTEGER NOT NULL, currency TEXT NOT NULL,
  observed_at TEXT NOT NULL, synthetic INTEGER NOT NULL
);
-- Append-only price observations; old evidence is never overwritten.
CREATE TABLE IF NOT EXISTS price_observations (
  id TEXT NOT NULL, run_id TEXT NOT NULL, provider TEXT NOT NULL, fingerprint TEXT NOT NULL, role TEXT NOT NULL,
  origin TEXT NOT NULL, destination TEXT NOT NULL, depart_local TEXT, arrive_local TEXT, depart_utc TEXT, arrive_utc TEXT,
  price_minor INTEGER NOT NULL, currency TEXT NOT NULL, price_status TEXT NOT NULL, observed_at TEXT NOT NULL,
  synthetic INTEGER NOT NULL, quote_json TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_obs_fp ON price_observations(fingerprint, observed_at);
CREATE TABLE IF NOT EXISTS combinations (
  run_id TEXT NOT NULL, signature TEXT NOT NULL, origin TEXT NOT NULL, city TEXT NOT NULL,
  airfare_minor INTEGER NOT NULL, travel_minor INTEGER NOT NULL, status TEXT NOT NULL, complete INTEGER NOT NULL,
  json TEXT NOT NULL, PRIMARY KEY (run_id, signature)
);
CREATE TABLE IF NOT EXISTS alerts (
  signature TEXT NOT NULL, amount_minor INTEGER NOT NULL, status TEXT NOT NULL, notified_at TEXT
);
`;

export interface RequestRow {
  provider: string;
  engine: string;
  role: string | null;
  label: string | null;
  params_hash: string;
  requested_at: string;
  status: string;
  cache: string;
  metered: number;
  result_count: number | null;
  total_available: number | null;
  truncated: number;
  errors: string | null;
}

export function paramsHash(params: unknown): string {
  return createHash('sha256').update(stableStringify(params)).digest('hex').slice(0, 24);
}

export class Repository {
  readonly db: DatabaseSync;
  constructor(path: string) {
    if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
    this.db = new DatabaseSync(path);
    this.db.exec('PRAGMA journal_mode = WAL;');
    this.db.exec(SCHEMA);
  }

  startRun(id: string, mode: string, configHash: string, startedAt: string) {
    this.db
      .prepare('INSERT INTO scan_runs (id, mode, config_hash, status, started_at) VALUES (?, ?, ?, ?, ?)')
      .run(id, mode, configHash, 'running', startedAt);
  }

  finishRun(id: string, status: string, finishedAt: string, summary: unknown) {
    this.db
      .prepare('UPDATE scan_runs SET status = ?, finished_at = ?, summary_json = ? WHERE id = ?')
      .run(status, finishedAt, redact(JSON.stringify(summary)), id);
  }

  latestRun(): { id: string; mode: string; config_hash: string; status: string; started_at: string; finished_at: string | null; summary_json: string | null } | undefined {
    return this.db.prepare('SELECT * FROM scan_runs ORDER BY started_at DESC LIMIT 1').get() as never;
  }

  recordRequest<T>(runId: string, label: string, params: unknown, r: SearchResult<T>) {
    this.db
      .prepare(
        `INSERT INTO search_requests (run_id, provider, engine, role, label, params_hash, params_json, requested_at, status, cache,
          metered, result_count, total_available, truncated, errors, payload_json) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      )
      .run(
        runId,
        r.provider,
        r.engine,
        (r.query as { role?: string }).role ?? null,
        label,
        paramsHash(params),
        redact(stableStringify(params)),
        r.observedAt,
        r.status,
        r.cache,
        r.metered && r.cache !== 'hit' ? 1 : 0,
        r.resultCount,
        r.totalAvailable,
        r.possibleTruncation ? 1 : 0,
        r.errors.length ? redact(r.errors.join(' | ')) : null,
        r.status === 'ok' || r.status === 'no_results' ? redact(JSON.stringify(r)) : null,
      );
  }

  /** Most recent successful response for identical canonical params within the TTL. */
  cached<T>(provider: string, engine: string, params: unknown, ttlHours: number, now: Date): SearchResult<T> | null {
    if (ttlHours <= 0) return null;
    const since = new Date(now.getTime() - ttlHours * 3600_000).toISOString();
    const row = this.db
      .prepare(
        `SELECT payload_json FROM search_requests WHERE provider = ? AND engine = ? AND params_hash = ? AND requested_at >= ?
         AND payload_json IS NOT NULL AND cache != 'hit' ORDER BY requested_at DESC LIMIT 1`,
      )
      .get(provider, engine, paramsHash(params), since) as { payload_json: string } | undefined;
    if (!row) return null;
    const r = JSON.parse(row.payload_json) as SearchResult<T>;
    return { ...r, cache: 'hit' };
  }

  saveCalendar(runId: string, quotes: CalendarQuote[]) {
    const st = this.db.prepare(
      'INSERT INTO calendar_quotes (run_id, provider, origin, destination, date, price_minor, currency, observed_at, synthetic) VALUES (?,?,?,?,?,?,?,?,?)',
    );
    for (const q of quotes) st.run(runId, q.provider, q.origin, q.destination, q.date, q.price.minor, q.price.currency, q.observedAt, q.synthetic ? 1 : 0);
  }

  saveQuotes(runId: string, quotes: FlightQuote[]) {
    const st = this.db.prepare(
      `INSERT INTO price_observations (id, run_id, provider, fingerprint, role, origin, destination, depart_local, arrive_local,
        depart_utc, arrive_utc, price_minor, currency, price_status, observed_at, synthetic, quote_json) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    );
    for (const q of quotes) {
      const safe = { ...q, providerRefs: { searchId: q.providerRefs.searchId } }; // tokens are not persisted
      st.run(q.id, runId, q.provider, q.fingerprint, q.role, q.origin, q.destination, q.departLocal, q.arriveLocal, q.departUtc, q.arriveUtc,
        q.price.minor, q.price.currency, q.priceStatus, q.observedAt, q.synthetic ? 1 : 0, redact(JSON.stringify(safe)));
    }
  }

  saveCombinations(runId: string, combos: Combination[]) {
    const st = this.db.prepare(
      `INSERT OR REPLACE INTO combinations (run_id, signature, origin, city, airfare_minor, travel_minor, status, complete, json)
       VALUES (?,?,?,?,?,?,?,?,?)`,
    );
    for (const c of combos)
      st.run(runId, c.signature, c.origin, c.city, c.airfareMinor, c.travelCostMinor, c.status, c.costComplete && c.luggageComplete ? 1 : 0, redact(JSON.stringify(c)));
  }

  requestsForRun(runId: string): RequestRow[] {
    return this.db
      .prepare(
        'SELECT provider, engine, role, label, params_hash, requested_at, status, cache, metered, result_count, total_available, truncated, errors FROM search_requests WHERE run_id = ? ORDER BY id',
      )
      .all(runId) as unknown as RequestRow[];
  }

  meteredCount(provider: string, sinceIso: string): number {
    const r = this.db
      .prepare('SELECT COUNT(*) AS n FROM search_requests WHERE provider = ? AND metered = 1 AND requested_at >= ?')
      .get(provider, sinceIso) as { n: number };
    return r.n;
  }

  priceHistory(fingerprint: string): { observed_at: string; price_minor: number; provider: string; price_status: string }[] {
    return this.db
      .prepare('SELECT observed_at, price_minor, provider, price_status FROM price_observations WHERE fingerprint = ? ORDER BY observed_at')
      .all(fingerprint) as never;
  }

  /** Latest live (non-synthetic) observation per provider+fingerprint+role since `sinceIso`. */
  recentQuotes(sinceIso: string): FlightQuote[] {
    const rows = this.db
      .prepare('SELECT quote_json FROM price_observations WHERE synthetic = 0 AND observed_at >= ? ORDER BY observed_at')
      .all(sinceIso) as { quote_json: string }[];
    const m = new Map<string, FlightQuote>();
    for (const r of rows) {
      const q = JSON.parse(r.quote_json) as FlightQuote;
      m.set(`${q.provider}|${q.role}|${q.fingerprint}`, q);
    }
    return [...m.values()];
  }

  requestsSince(sinceIso: string): (RequestRow & { run_id: string })[] {
    return this.db
      .prepare(
        'SELECT run_id, provider, engine, role, label, params_hash, requested_at, status, cache, metered, result_count, total_available, truncated, errors FROM search_requests WHERE requested_at >= ? ORDER BY id',
      )
      .all(sinceIso) as never;
  }

  close() {
    this.db.close();
  }
}
