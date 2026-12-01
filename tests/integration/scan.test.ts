import { describe, expect, it } from 'vitest';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Repository } from '../../src/db/repository.js';
import { runScan, prioritiseExact, serpCalendarTasks } from '../../src/search/scan.js';
import { planRouteTasks, onwardWindow } from '../../src/search/planner.js';
import { MeteredBudget, planBudget, BudgetExceededError } from '../../src/search/budget.js';
import { ScanLock } from '../../src/util/lock.js';
import { renderMarkdown, toCsv } from '../../src/report/report.js';
import { emptyResult } from '../../src/providers/base.js';
import { cfg } from '../helpers.js';

const c = cfg();

describe('fixture scan end-to-end', () => {
  it('produces ranked, synthetic-labelled combinations and coverage with no network', async () => {
    const repo = new Repository(':memory:');
    const r = await runScan(c, { mode: 'fixture', dryRun: false, allowMetered: false }, repo);
    expect(r.synthetic).toBe(true);
    expect(r.combos.length).toBeGreaterThan(0);
    expect(r.combos.every((k) => k.flags[0].startsWith('SYNTHETIC'))).toBe(true);
    // Every valid combo respects the constraints.
    for (const k of r.combos) {
      expect(k.nights).toBeGreaterThanOrEqual(1);
      expect(k.nights).toBeLessThanOrEqual(3);
      expect(k.gapHours).toBeGreaterThanOrEqual(18);
      expect(k.gapHours).toBeLessThanOrEqual(96);
      expect(k.legB.arriveLocal!.slice(0, 10) <= '2026-12-31').toBe(true);
    }
    // Main ranking is sorted by airfare.
    const af = r.ranked.airfare.main.map((k) => k.airfareMinor);
    expect([...af].sort((a, b) => a - b)).toEqual(af);
    expect(r.baselines.length).toBeGreaterThan(0);
    const md = renderMarkdown(r, c);
    expect(md).toContain('SYNTHETIC FIXTURE DATA');
    expect(toCsv(r).split('\n')[0]).toContain('config_hash');
    repo.close();
  });

  it('dry run makes no provider calls and plans every route', async () => {
    const repo = new Repository(':memory:');
    const r = await runScan(c, { mode: 'hybrid', dryRun: true, allowMetered: false }, repo);
    expect(r.dryRunPlan!.join('\n')).toMatch(/FlightList: 38 route tasks/);
    expect(r.coverage).toHaveLength(0);
    repo.close();
  });

  it('SerpApi without key: graceful skip, no invented data', async () => {
    const prev = process.env.SERPAPI_API_KEY;
    delete process.env.SERPAPI_API_KEY;
    const repo = new Repository(':memory:');
    const r = await runScan(cfg((x) => (x.providers.flightlist_enabled = false)), { mode: 'hybrid', dryRun: false, allowMetered: true }, repo);
    expect(r.providers.find((p) => p.provider === 'serpapi')!.state).toBe('not_configured');
    expect(r.combos).toHaveLength(0);
    if (prev) process.env.SERPAPI_API_KEY = prev;
    repo.close();
  });
});

describe('planning', () => {
  it('route tasks: AMS first, EIN baseline + leg A only (shared B legs not duplicated)', () => {
    const t = planRouteTasks(c);
    expect(t[0].key).toBe('BASE:AMS>TYO');
    expect(t.filter((x) => x.role === 'leg_b')).toHaveLength(12);
    expect(t.filter((x) => x.key.startsWith('A:EIN'))).toHaveLength(12);
  });
  it('onward window extends beyond departures, capped by deadline', () => {
    expect(onwardWindow(c)).toEqual({ from: '2026-12-21', to: '2026-12-31' });
  });
  it('SerpApi calendar plan uses exact airport pairs: AMS+EIN, 17 hubs ≈ 72 requests', () => {
    expect(serpCalendarTasks(c)).toHaveLength(2 * 2 + 17 + 17 * 2 + 17);
  });
  it('calendar pairing is heuristic, per-city capped, and never pairs a missing B date', () => {
    const cal = [
      { provider: 'fixture', synthetic: true, role: 'leg_a', origin: 'AMS', destination: 'XMN', date: '2026-12-24', price: { minor: 30000, currency: 'EUR' }, lowPrice: false, observedAt: 'x', priceStatus: 'calendar_estimate' },
      { provider: 'fixture', synthetic: true, role: 'leg_b', origin: 'XMN', destination: 'NRT', date: '2026-12-27', price: { minor: 9000, currency: 'EUR' }, lowPrice: false, observedAt: 'x', priceStatus: 'calendar_estimate' },
      { provider: 'fixture', synthetic: true, role: 'leg_a', origin: 'AMS', destination: 'PVG', date: '2026-12-24', price: { minor: 20000, currency: 'EUR' }, lowPrice: false, observedAt: 'x', priceStatus: 'calendar_estimate' },
    ] as const;
    const p = prioritiseExact(c, cal as never, []);
    expect(p.a.map((x) => x.dest[0])).toEqual(['XMN']); // PVG has no B evidence
    expect(p.b[0].date).toBe('2026-12-27');
  });
});

describe('budget and safety', () => {
  const plan = (left: number | null, cli?: number) =>
    planBudget({ maxPerRun: 220, reserve: 30, monthlyLimit: 250, hourlyLimit: 50, allocation: { calendar: 72, exact: 110, refresh: 28, diagnostics: 10 }, accountSearchesLeft: left, accountHourlyLimit: 50, thisHourSearches: 0, cliCap: cli });
  it('cap = min(220, remaining − 30); unknown balance → 0', () => {
    expect(plan(250).runCap).toBe(220);
    expect(plan(100).runCap).toBe(70);
    expect(plan(20).runCap).toBe(0);
    expect(plan(null).runCap).toBe(0);
    expect(plan(250, 5).runCap).toBe(5);
  });
  it('quota exhausted → refuses further metered calls', async () => {
    const b = new MeteredBudget(plan(32), () => 0, async () => {});
    await b.acquire('calendar', 'x');
    await b.acquire('calendar', 'y');
    await expect(b.acquire('calendar', 'z')).rejects.toBeInstanceOf(BudgetExceededError);
  });
  it('hourly limiter waits instead of bursting', async () => {
    let now = 0;
    const waits: number[] = [];
    const p = { ...plan(250), hourlyLimit: 2 };
    const b = new MeteredBudget(p, () => now, async (ms) => {
      waits.push(ms);
      now += ms;
    });
    await b.acquire('calendar', '1');
    await b.acquire('calendar', '2');
    await b.acquire('calendar', '3');
    expect(waits.length).toBe(1);
    expect(waits[0]).toBeGreaterThan(3_500_000);
  });
  it('refresh/booking calls are charged once, to the refresh category, even when exact is exhausted (regression)', async () => {
    const { SerpApiProvider } = await import('../../src/providers/serpapi.js');
    const b = new MeteredBudget({ ...plan(250), allocation: { calendar: 0, exact: 0, refresh: 2, diagnostics: 0 } }, () => 0, async () => {});
    const fetchImpl = (async () => new Response(JSON.stringify({ search_metadata: { status: 'Success' }, booking_options: [] }), { status: 200 })) as unknown as typeof fetch;
    const p = new SerpApiProvider({ apiKey: 'k123456789', gl: 'nl', hl: 'en', fetchImpl, gate: async (_e, label) => b.acquire(b.category, label) });
    b.category = 'refresh';
    const quote = { origin: 'HKG', destination: 'NRT', departLocal: '2026-12-27T01:10', price: { minor: 1, currency: 'EUR' }, fingerprint: 'f', providerRefs: { bookingToken: 't' } };
    await p.getBookingOptions(quote as never);
    expect(b.usedIn('refresh')).toBe(1);
    expect(b.total).toBe(1);
  });
  it('scan lock prevents overlapping scans', () => {
    const dir = mkdtempSync(join(tmpdir(), 'lock-'));
    const l1 = new ScanLock(dir);
    l1.acquire();
    expect(() => new ScanLock(dir).acquire()).toThrow(/Another scan is running/);
    l1.release();
    new ScanLock(dir).acquire();
  });
  it('request cache: identical params served locally within TTL', () => {
    const repo = new Repository(':memory:');
    const r = emptyResult('flightlist', 'search_flights', { a: 1 }, new Date().toISOString(), false);
    r.status = 'no_results';
    repo.recordRequest('run', 'x', { p: 1 }, r);
    expect(repo.cached('flightlist', 'search_flights', { p: 1 }, 1, new Date())?.cache).toBe('hit');
    expect(repo.cached('flightlist', 'search_flights', { p: 2 }, 1, new Date())).toBeNull();
    repo.close();
  });
});
