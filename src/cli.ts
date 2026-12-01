#!/usr/bin/env node
/**
 * Asia Flight Optimizer CLI (read-only; never books or pays).
 *   scan     --mode fixture|flightlist|serpapi|hybrid [--dry-run] [--allow-metered] [--max-metered-requests N]
 *            [--max-flightlist-calls N] [--no-refresh] [--config path] [--serpapi-auth query|mcp]
 *            [--unverified-quota-cap N]   (MCP only: cap when the quota cannot be verified; check your dashboard first)
 *   prelim   [--hours 12]  preliminary report from cached observations (no provider calls; safe during a scan)
 *   report   re-print the latest saved report
 *   export   --format csv|json  (writes the latest scan export to stdout)
 *   preflight  check provider reachability and SerpApi quota (free calls only)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadConfig, type Config } from './config.js';
import { Repository } from './db/repository.js';
import { evaluateQuoteSet, runScan, type ScanMode, type ScanOutput } from './search/scan.js';
import { applySavings, splitAndRank } from './search/rank.js';
import { configHash } from './config.js';
import { renderMarkdown, toCsv, toJson } from './report/report.js';
import { ScanLock } from './util/lock.js';
import { log } from './util/log.js';
import { FlightListProvider } from './providers/flightlist.js';
import { SerpApiProvider } from './providers/serpapi.js';

function loadEnvFile() {
  const p = resolve('.env');
  if (existsSync(p)) {
    try {
      process.loadEnvFile(p);
    } catch (e) {
      log.warn(`could not read .env: ${(e as Error).message}`);
    }
  }
}

function args(argv: string[]) {
  const out: Record<string, string | boolean> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const [k, v] = a.slice(2).split('=');
    if (v !== undefined) out[k] = v;
    else if (argv[i + 1] && !argv[i + 1].startsWith('--')) out[k] = argv[++i];
    else out[k] = true;
  }
  return out;
}

async function main() {
  loadEnvFile();
  const [cmd = 'help', ...rest] = process.argv.slice(2);
  const a = args(rest);
  const cfgPath = String(a.config ?? 'config/default.yaml');
  const cfg: Config = loadConfig(cfgPath);
  const dataDir = resolve(cfg.output.data_dir);
  const outDir = resolve(cfg.output.output_dir);

  if (cmd === 'scan') {
    const mode = String(a.mode ?? 'fixture') as ScanMode;
    if (!['fixture', 'flightlist', 'serpapi', 'hybrid'].includes(mode)) throw new Error(`unknown --mode ${mode}`);
    const dryRun = a['dry-run'] === true;
    const lock = new ScanLock(dataDir);
    if (!dryRun) lock.acquire();
    const onSignal = () => {
      lock.release();
      log.warn('Interrupted. Completed requests are cached; rerun the same command to resume.');
      process.exit(130);
    };
    process.on('SIGINT', onSignal);
    process.on('SIGTERM', onSignal);
    const repo = new Repository(join(dataDir, mode === 'fixture' ? 'fixture.sqlite' : 'optimizer.sqlite'));
    let r: Awaited<ReturnType<typeof runScan>>;
    try {
      r = await runScan(cfg, {
        mode,
        dryRun,
        allowMetered: a['allow-metered'] === true,
        maxMetered: a['max-metered-requests'] !== undefined ? Number(a['max-metered-requests']) : undefined,
        maxFlightListCalls: a['max-flightlist-calls'] !== undefined ? Number(a['max-flightlist-calls']) : undefined,
        skipRefresh: a['no-refresh'] === true,
        serpapiAuth: a['serpapi-auth'] as 'query' | 'mcp' | undefined,
        unverifiedQuotaCap: a['unverified-quota-cap'] !== undefined ? Number(a['unverified-quota-cap']) : undefined,
      }, repo).catch((e) => {
        // Mark the run failed so the ledger never shows a crashed run as "running"; observations already saved stay usable.
        const row = repo.latestRun();
        if (row?.status === 'running') repo.finishRun(row.id, 'failed', new Date().toISOString(), { error: (e as Error).message });
        throw e;
      });
      if (dryRun) {
        console.log(['# Dry run — no provider search calls made', '', ...(r.dryRunPlan ?? []), '', ...r.providers.map((p) => `- ${p.provider}: ${p.state} — ${p.detail}`)].join('\n'));
        return;
      }
      mkdirSync(outDir, { recursive: true });
      const md = renderMarkdown(r, cfg);
      const base = join(outDir, `scan-${r.runId}${r.synthetic ? '-SYNTHETIC' : ''}`);
      writeFileSync(`${base}.md`, md);
      writeFileSync(`${base}.json`, toJson(r));
      writeFileSync(`${base}.csv`, toCsv(r));
      writeFileSync(join(outDir, r.synthetic ? 'latest-fixture.md' : 'latest.md'), md);
      console.log(md);
      log.info(`\nSaved: ${base}.md / .json / .csv`);
    } finally {
      repo.close();
      if (!dryRun) lock.release();
    }
    return;
  }

  if (cmd === 'prelim') {
    // Preliminary report from cached observations; makes NO provider calls and is safe while a scan runs.
    const hours = Number(a.hours ?? 12);
    const since = new Date(Date.now() - hours * 3600_000).toISOString();
    const repo = new Repository(join(dataDir, 'optimizer.sqlite'));
    try {
      const quotes = repo.recentQuotes(since);
      const reqs = repo.requestsSince(since);
      const { combos, join: j, baselines } = evaluateQuoteSet(cfg, quotes);
      const now = new Date().toISOString();
      const r: ScanOutput = {
        runId: `prelim-${now.slice(0, 16).replace(/[:T]/g, '')}`, mode: 'hybrid', synthetic: false, configHash: configHash(cfg), startedAt: since, finishedAt: now,
        combos, joinStats: { rejections: j.rejections, pairsConsidered: j.pairsConsidered }, baselines, ranked: splitAndRank(combos),
        coverage: reqs.filter((x) => x.engine !== 'search_locations').map((x) => ({
          provider: x.provider, engine: x.engine, task: x.label ?? '', role: x.role ?? '', city: null, route: x.label ?? '', window: x.requested_at.slice(0, 16),
          status: x.status, results: x.result_count ?? 0, totalAvailable: x.total_available, truncated: !!x.truncated, cache: x.cache, note: x.errors ?? undefined,
        })),
        providers: [...new Set(quotes.map((q) => q.provider))].map((p) => ({ provider: p, state: 'used' as const, detail: `PRELIMINARY: cached observations from the last ${hours} h; scan may still be running; finalists not yet refreshed`, calls: reqs.filter((x) => x.provider === p).length, cacheHits: 0, successfulCalls: 0 })),
        serpapi: { account: null, budget: null, preflight: 'n/a (preliminary report from cache)' }, calendar: [],
        refresh: { attempted: 0, refreshed: 0, changedPrice: 0, unavailable: 0, stale: 0, notes: ['preliminary: no refresh yet'] }, sellerOptions: [],
        quotesSeen: { leg_a: quotes.filter((q) => q.role === 'leg_a').length, leg_b: quotes.filter((q) => q.role === 'leg_b').length, baseline: quotes.filter((q) => q.role === 'baseline').length },
      };
      applySavings(combos, baselines);
      mkdirSync(outDir, { recursive: true });
      const md = renderMarkdown(r, cfg).replace('# Asia Flight Optimizer', '# PRELIMINARY — Asia Flight Optimizer');
      writeFileSync(join(outDir, 'preliminary.md'), md);
      writeFileSync(join(outDir, 'preliminary.csv'), toCsv(r));
      console.log(md);
    } finally {
      repo.close();
    }
    return;
  }

  if (cmd === 'report') {
    const p = join(outDir, a.fixture ? 'latest-fixture.md' : 'latest.md');
    if (!existsSync(p)) throw new Error(`no report yet at ${p}; run a scan first`);
    console.log(readFileSync(p, 'utf8'));
    return;
  }

  if (cmd === 'export') {
    const fmt = String(a.format ?? 'csv');
    const files = existsSync(outDir) ? readdirSync(outDir).filter((f) => f.startsWith('scan-') && f.endsWith(`.${fmt}`) && !f.includes('SYNTHETIC')).sort() : [];
    if (!files.length) throw new Error(`no ${fmt} export found in ${outDir}; run a live scan first`);
    console.log(readFileSync(join(outDir, files[files.length - 1]), 'utf8'));
    return;
  }

  if (cmd === 'preflight') {
    console.log(`Config ${cfgPath} OK. Node ${process.version}.`);
    const fl = new FlightListProvider({ url: cfg.providers.flightlist_url, minIntervalMs: 0 });
    try {
      await fl.connect();
      console.log(`FlightList MCP: reachable; tools = ${fl.toolNames.join(', ')}`);
    } catch (e) {
      console.log(`FlightList MCP: NOT reachable (${(e as Error).message})`);
    } finally {
      await fl.close();
    }
    const key = process.env.SERPAPI_API_KEY?.trim();
    if (key) {
      const s = new SerpApiProvider({ apiKey: key, gl: cfg.trip.market.toLowerCase(), hl: cfg.trip.locale });
      const acct = await s.account();
      console.log(acct.account ? `SerpApi REST (query key): OK; ${JSON.stringify(acct.account)}` : `SerpApi REST: ${acct.status} ${acct.error ?? ''}`);
    } else {
      console.log('SerpApi REST: SERPAPI_API_KEY not set (local .env). In the cloud, use --serpapi-auth mcp with a network secret for mcp.serpapi.com.');
    }
    return;
  }

  console.log(readFileSync(new URL(import.meta.url)).toString().split('*/')[0]);
}

main().catch((e) => {
  log.error((e as Error).message);
  process.exit(1);
});
