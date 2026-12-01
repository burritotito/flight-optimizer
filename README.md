# Asia Flight Optimizer

Read-only CLI that looks for cheaper **Amsterdam (AMS) / Eindhoven (EIN) → Tokyo (NRT/HND)** trips by pricing two
separate one-way tickets with a **1–3 night stopover in Asia** (mainland China first, then Seoul, Taipei, Hong Kong),
and compares them with conventional through-tickets. See [SPEC.md](SPEC.md) for the full brief.

It never books, never pays, never stores passport data. Every price is an *observed search result*, labelled with
its provider, timestamp and status — not a checkout-confirmed fare.

## How it works

1. **Plan** every route deterministically from `config/default.yaml`: baseline AMS/EIN→Tokyo, leg A origin→each
   stopover city, leg B each stopover city→Tokyo (shared by both origins, queried once).
2. **FlightList MCP** (free): one query per route over the whole date window; if the provider's top-10 cap
   truncates it (`flights_found` > 10), the window is re-queried **day by day**. Airports are resolved with
   `search_locations` first. Rate limits → capped exponential backoff, then the provider is halted (no evasion).
3. **SerpApi** (metered, optional): free Account-API preflight → budget = min(220, searches_left − 30) →
   calendar grid over exact airport pairs → exact-date `google_flights` searches for the most promising
   (route, date) pairs, round-robin across cities → refresh + booking options for finalists.
4. **Join** leg A's *actual* arrival to leg B's departure using airport time zones (Luxon/IANA): local-night
   count 1–3, 18–96 h gap (+ buffer on airport change, e.g. PVG→SHA), Tokyo arrival by the deadline,
   ≤ 1 connection per leg, no provider-reported self-transfers, same currency only.
5. **Rank** two ways — observed airfare and estimated trip cost (airfare + bags + positioning + hotel +
   local transport) — and separate *main* (luggage cost known on both legs) from *incomplete/risky*.
6. **Refresh** the finalists' legs and recompute; disappeared fares become `unavailable`, failed refreshes `stale`.
7. **Report** Markdown + JSON + CSV with coverage (every query, truncation, failures, what was not searched).

## Setup — macOS / VS Code

Requires Node.js ≥ 22.13 (Node 24 LTS recommended; uses the built-in `node:sqlite`, so no native builds).

```bash
brew install node@24        # or use nvm: nvm install 24
```

```bash
git clone https://github.com/burritotito/flight-optimizer.git && cd flight-optimizer
```

```bash
npm install
```

```bash
npm test
```

Open the folder in VS Code; use the integrated terminal, the **Run and Debug** configurations in
`.vscode/launch.json`, or **Terminal → Run Task** (`.vscode/tasks.json`).

### Optional: SerpApi key (local)

```bash
cp .env.example .env        # then put SERPAPI_API_KEY=... in .env (never commit it)
```

```bash
npm run preflight           # free: checks FlightList reachability and your SerpApi quota
```

## Commands

```bash
npm run scan -- --mode fixture                 # synthetic data, offline, clearly labelled
```

```bash
npm run scan -- --mode flightlist --dry-run    # print the plan, no calls
```

```bash
npm run scan -- --mode flightlist              # live FlightList scan (free)
```

```bash
npm run scan -- --mode hybrid --dry-run        # plan + free SerpApi quota preflight
```

```bash
npm run scan -- --mode hybrid --allow-metered --max-metered-requests 220   # spends free SerpApi credits
```

```bash
npm run report                                 # re-print latest report (output/latest.md)
```

```bash
npm run export -- --format csv                 # latest live scan as CSV (or --format json)
```

Other flags: `--config path.yaml`, `--max-flightlist-calls N`, `--no-refresh`, `--serpapi-auth query|mcp`,
`--unverified-quota-cap N` (MCP only, see below).

Outputs go to `output/scan-<runId>.{md,json,csv}`; the request cache, price history and run ledger live in
`data/optimizer.sqlite`. An interrupted scan can be resumed by re-running the same command: identical queries
within `*_cache_ttl_hours` are served from the local cache instead of the provider.

## Claude Code cloud environment

* Outbound hosts needed: `www.flightlist.io`, `mcp.serpapi.com` (and `serpapi.com` only for REST).
  `npm` scripts set `NODE_USE_ENV_PROXY=1` so Node's `fetch` uses the sandbox HTTPS proxy (harmless locally).
* SerpApi's REST API only accepts the key as an `api_key` **query parameter**, so a header-injected network
  secret cannot authenticate it. In the cloud, store the key as a **network secret for `mcp.serpapi.com`**
  (`Authorization: Bearer …`) and use SerpApi's hosted MCP server:

  ```bash
  SERPAPI_AUTH=mcp npm run scan -- --mode hybrid --allow-metered --unverified-quota-cap 150
  ```

  The MCP server has no Account API, so **the remaining quota cannot be checked from the cloud**. The scanner
  refuses metered calls in MCP mode unless you pass `--unverified-quota-cap N` after checking your dashboard
  (https://serpapi.com/dashboard). Locally, with `SERPAPI_API_KEY` in `.env`, the quota is checked automatically.

## Configuration

Everything user-adjustable is in `config/default.yaml` (validated with Zod at start-up): dates, Tokyo arrival
deadline, origins, stopover cities and airports, nights/hours, bags, hotel/transport/food estimates, origin
positioning (EIN is `null` = not set → shown as partial cost), provider limits, and the SerpApi budget split.
Monitoring is disabled; no scheduler is installed.

## Reading the results

* **Status** per price: `search_observed`, `recently_refreshed`, `stale`, `unavailable`, `calendar_estimate`, …
* **Baggage**: FlightList prices are returned for a search *with 1 checked + 1 cabin bag* (`included_per_search_filter`),
  but the weight allowance isn't reported — confirm 23 kg at checkout. Google Flights (SerpApi) search results don't
  include checked-bag info, so those legs get an *estimated* bag fee and land in the incomplete list.
* **Separate tickets**: leg B isn't protected if leg A is late. Verify both legs, bags and entry rules before buying either.
* Coverage shows what was searched, truncated, failed or skipped. A missing result is not proof no flight exists,
  and the ranking is never a global minimum.

## Layout

```
config/default.yaml        editable assumptions
src/config.ts              Zod schema + config hash
src/domain/                types, airports + IANA zones, dates (DST-safe), money (minor units)
src/providers/             flightlist (MCP SDK), serpapi (REST + hosted MCP), fixture (synthetic)
src/search/                planner, scan orchestration, join, rank, budget ledger/limiter
src/db/repository.ts       SQLite (node:sqlite): runs, request ledger/cache, append-only price observations
src/report/report.ts       Markdown / CSV / JSON
tests/                     unit + integration tests, synthetic fixtures in real provider shapes
```
