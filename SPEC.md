# Asia Flight Optimizer
## Research brief, agent playbook and implementation specification for Claude / Claude Code

**Version:** 1.1 — AMS/EIN one-shot scan · **Research date:** 1 December 2026 · **Status:** implementation brief, not a deployed or live-tested flight scanner.

## 0. Read this first

**Latest user instructions (override older examples):** Amsterdam Schiphol (AMS) is the preferred origin; Eindhoven (EIN) is the only alternate origin. Do not expand to other European airports without explicit permission. Prioritize a single comprehensive outbound scan now rather than recurring monitoring or UI development. Use both FlightList and SerpApi when credentials/access are available. The user is willing to run one full scan, but has not authorized a paid subscription or charges. Use the existing free quota only after checking remaining balance and estimated request usage, with a maximum of 220 fresh metered calls and a 30-call reserve on a full 250-call allowance. Reduce the cap if the account has already used credits. Keep recurring monitoring disabled. The December 20–29 departure window, December 31 Tokyo arrival deadline, baggage and stopover constraints are editable working assumptions, not newly confirmed dates. January return remains optional and must not consume the outbound scan budget unless requested.

Build a personal, read-only flight discovery and monitoring tool that finds cheaper ways to get from Europe to Tokyo by independently pricing flights through Asian cities. It must not depend on a conventional travel search engine's choice of connecting airports. The primary use case is a December 2026 outbound trip, optionally followed by a January 2027 return. The tool should remain reusable for future journeys.

**Decision:** integrate both FlightList MCP and SerpApi, behind interchangeable provider adapters. FlightList is the free discovery path; SerpApi's Google Flights Calendar API is the systematic date-grid path, with its flight-detail and booking-option APIs used selectively. The sources are different search channels, not necessarily independent underlying airline inventory. Final purchase verification is always a human action on the airline or selected seller's checkout page. Do not book automatically, store passport data, use fare locks, or spend money on behalf of the user.

Start with a working CLI and testable optimizer, then execute one comprehensive budget-bounded live scan. The dashboard and monitoring are optional later work. Do not spend most of the implementation time on UI or AI features. The optimization is deterministic; an LLM is useful for configuring searches and explaining results, not for inventing fares or joining itineraries by intuition.

**Research limitation:** documentation and published pricing were checked on the date above. No authenticated API call, live route benchmark, MCP connection, or checkout was executed for this specification. Validate all response schemas, quotas, provider terms and actual results before claiming a provider works better in practice.

---

## 1. Problem and success criteria

The traveler is willing to visit another city for one to three days if the combined airfare is materially lower. Mainland China is preferred for the stopover; Korea, Taiwan and Hong Kong are alternatives. A recent search displayed a €548 Amsterdam–Tokyo itinerary on an OTA before showing much higher checkout prices. Therefore, provenance, freshness, and the difference between an advertised fare and a purchasable fare are central requirements.

A successful scan must:

1. Enumerate explicitly selected intermediate cities, even if an existing search engine does not recommend them.
2. Compare independent one-way tickets and a conventional through-ticket baseline for equivalent dates.
3. Join the second flight to the **actual arrival** of the first, not its departure date. Account for overnight travel, time zones, airport changes and baggage collection.
4. Return the best *observed* valid combinations, with individual flights, dates, cost breakdown, provider, time observed, luggage information and links.
5. Quantify coverage: which routes and dates were queried, returned usable data, were rate limited, failed, or were not inspected.
6. Mark uncertain costs and preliminary estimates rather than present them as verified deals.
7. Refresh high-value shortlists before alerting, within an explicitly bounded request budget.
8. Allow users to adjust dates, airports, luggage, hotel estimates, price thresholds and monitoring frequency without modifying code.

Non-goals: global exhaustive airfare coverage, guaranteed fare availability, hidden-city ticketing, automated purchases, CAPTCHA bypass, reverse engineering private endpoints, high-volume scraping of consumer websites, building a travel agency, or guaranteeing visa eligibility.

## 2. Initial configuration (editable assumptions)

The departure window below is an initial proposal based on the user's example searches for 24 and 27 December; it is not a hard user-confirmed requirement. Keep it editable and permit a Tokyo arrival deadline independent of European departure dates.

```yaml
trip:
  origin_airports: [AMS]
  optional_origin_airports: [EIN] # only alternate; include in full scan
  destination_airports: [NRT, HND]
  departure_start: '2026-12-20'
  departure_end: '2026-12-29'
  arrival_deadline: '2026-12-31'
  optional_return_start: '2027-01-10'
  optional_return_end: '2027-01-31'
  adults: 1
  cabin: economy
  currency: EUR
  market: NL
  carry_on_required: true
  checked_bags: 1
  desired_checked_bag_kg: 23
  stopover_nights_min: 1
  stopover_nights_max: 3
  min_stopover_hours: 18
  max_stopover_hours: 96
  allow_stopover_airport_change: true
  allow_same_day_separate_tickets: false
  max_longhaul_elapsed_hours: 32
  max_regional_elapsed_hours: 12
  max_internal_connections_per_leg: 1
  preferred_stopover_region: mainland_china
budget:
  alert_airfare_eur: 550
  alert_total_trip_eur: 650
  optional_roundtrip_airfare_eur: 950
  hotel_nightly_estimate_eur: 30
  local_transport_estimate_eur: 25
  food_daily_estimate_eur: 15
providers:
  flightlist_enabled: true
  serpapi_enabled: false # enable after setting a key
  serpapi_monthly_limit: 250
  serpapi_hourly_limit: 50
  max_metered_requests_per_run: 220 # one-time comprehensive free-tier scan
  reserve_requests: 30
monitoring:
  enabled: false
  timezone: Europe/Amsterdam
  proposed_interval_hours: 6
  min_price_drop_eur: 40
  alert_cooldown_hours: 12
```

A night means the difference between local calendar dates in the stopover city. Elapsed hours are a separate constraint. A one-night stop with 12 hours between flights is rejected by the default 18-hour minimum; a three-night stay of 95 hours can pass. Define these controls explicitly in the UI. Never silently change them to manufacture a cheaper result.

### Stopover airport catalog

| Priority | City | Primary codes | Notes |
|---|---|---|---|
| 1 | Beijing | PEK, PKX | Different airports; account for transfers |
| 1 | Shanghai | PVG, SHA | Different airports; account for transfers |
| 1 | Xiamen | XMN | Include even if other engines omit it |
| 1 | Guangzhou | CAN | Include regional onward options |
| 1 | Shenzhen | SZX | Do not automatically combine with Hong Kong |
| 1 | Chengdu | TFU, CTU | Different airports |
| 1 | Chongqing | CKG | Candidate, not a claim of flight availability |
| 1 | Hangzhou | HGH | Candidate |
| 1 | Qingdao | TAO | Candidate |
| 2 | Seoul | ICN, GMP | ICN first; airport changes optional |
| 2 | Taipei | TPE, TSA | TPE first; airport changes optional |
| 2 | Hong Kong | HKG | Separate entry jurisdiction |
| Optional | Nanjing, Fuzhou, Wuhan, Xi'an, Kunming | NKG, FOC, WUH, XIY, KMG | Expand only after budget check |
| Optional | Osaka, Nagoya | KIX, NGO | Japan entry alternatives; rail/flight to Tokyo is a separate extension |

Eindhoven positioning must include the incremental ground travel and any overnight costs. Show AMS and EIN results separately as well as overall, prefer AMS when costs are similar, and do not assume any specific ground transport fare. Do not merge cities simply because they are nearby.

## 3. Provider research and decisions

### 3.1 FlightList MCP — first-pass discovery, free

Official documentation [R1–R3] describes a remote MCP service with no account or key. Its search supports date intervals up to 180 days, location IDs, passenger and baggage preferences, stop counts and currency. It returns ten matches, a result count, retrieval time and links. Shared rate limiting exists; the public docs do not specify a numeric per-minute allowance. The booking partner is Kiwi.com.

**Advantages:** low setup cost, flexible region and airport queries, bag-count filters, actual candidate itineraries rather than only date prices.

**Limitations:** a single cheapest-ten query can hide valid date/airport combinations; no guarantee every airline is included; downstream Kiwi pricing can change. One broad query is not proof of exhaustive coverage. No advertised SLA for this personal workflow; verify whether unattended polling and local caching are permitted before enabling them. Respect the shared limit and back off rather than distribute traffic to evade it.

**Claude Code setup (in the project folder):**

```sh
claude mcp add --transport http flightlist https://www.flightlist.io/mcp
claude mcp list
claude
# Inside Claude Code: /mcp
```

For Claude's chat interface, use the official FlightList Claude guide [R3] to add the remote connector, if supported by the account. Upload this Markdown file as context. In chat-only mode use the manual run prompt in section 12; it is not an autonomous always-on service.

**MCP tools to discover:** `search_locations`, `search_flights`, `route_facts`. Resolve city and airport IDs using `search_locations`; do not assume arbitrary IATA strings are accepted where provider IDs are needed. Query the actual MCP `tools/list` schema and inspect a small response before implementing the parser.

Illustrative `search_flights` arguments (replace location placeholders with resolved IDs):

```json
{
  "from": "<resolved AMS id>",
  "to": "<resolved Xiamen id>",
  "trip": "one_way",
  "depart_from": "2026-12-24",
  "depart_to": "2026-12-27",
  "adults": 1,
  "cabin": "economy",
  "checked_bags": 1,
  "cabin_bags": 1,
  "max_stops": 1,
  "sort": "price",
  "currency": "EUR",
  "locale": "en"
}
```

The installed Claude MCP connector is for the assistant. A standalone application must connect to the MCP endpoint using its own SDK client (or explicitly import saved tool results); registering the connector does not create an app API. Prefer the official TypeScript MCP SDK [R10]; select a released version, pin it, and implement against that version's transport, client and validation docs. Inspect structured content first, then documented text results if necessary; never parse rendered cards as the primary data contract. Handle errors from both protocol and tool results.

**Coverage strategy:** run city-specific searches, split saturated date windows into smaller intervals if budget permits, and query exact dates for promising legs. Use `route_facts` for historical context only, never as current fare evidence. If ten results return, mark possible truncation. No results may mean missing inventory or a failed search, not proof no flight exists.

### 3.2 SerpApi — systematic calendar grid and detailed verification

Official documentation [R4–R7] describes third-party access to Google Flights search data, not an official Google booking API. Use three layers:

- `google_flights_calendar`: one-way price observations across a date range; no full itinerary/actual arrival time. Useful for efficient candidate discovery.
- `google_flights`: date-specific flight itineraries, airline/segment details and fare observations; inspect both `best_flights` and `other_flights` rather than only the featured results.
- Booking options via `google_flights` with `booking_token` or documented selected-flight parameters: seller options and available baggage information. May require another billed request. Neither this nor a fresh search guarantees the final checkout price.

Pricing verified at [R7]: free 250 searches/month and 50 throughput/hour; Starter $25/month for 1,000 and 200/hour; Developer $75/month for 5,000 and 1,000/hour. Prices in USD and may change. Calendar and flight API docs describe a one-hour cache for identical parameters; cached hits do not count toward the monthly search allowance. `no_cache=true` requests a new result from the provider, not an airline fare guarantee. Do not conflate provider freshness with seller checkout verification.

**Recommendation:** integrate a direct REST adapter rather than require an extra Claude plugin in the running app. Keep the key server-side in `.env`, never the browser or a committed file. Use the same key across adapters only where explicitly applicable. Do not upgrade or buy credits automatically.

Example documented request shape (the dates and airports are examples, not checked fares):

```sh
curl -sS -G 'https://serpapi.com/search' \
  --data-urlencode 'engine=google_flights_calendar' \
  --data-urlencode 'departure_id=AMS' \
  --data-urlencode 'arrival_id=XMN' \
  --data-urlencode 'type=2' \
  --data-urlencode 'date_range_start=2026-12-20' \
  --data-urlencode 'date_range_end=2026-12-29' \
  --data-urlencode 'currency=EUR' \
  --data-urlencode 'hl=en' \
  --data-urlencode 'gl=nl' \
  --data-urlencode 'adults=1' \
  --data-urlencode 'travel_class=1' \
  --data-urlencode 'stops=2' \
  --data-urlencode "api_key=$SERPAPI_API_KEY"
```

Parse the documented `prices[]` array (`outbound_date`, `price`, optional `low_price`). Missing dates are unknown. Verify returned parameters, currency, route and date bounds. Do not assume a location ID for all Tokyo airports or comma-separated airport support in the Calendar API; use validated location kgmids if appropriate or exact airport pairs. Note that `stops=2` means one stop or fewer in SerpApi, not two stops.

```sh
curl -sS -G 'https://serpapi.com/search' \
  --data-urlencode 'engine=google_flights' \
  --data-urlencode 'departure_id=XMN' \
  --data-urlencode 'arrival_id=NRT' \
  --data-urlencode 'type=2' \
  --data-urlencode 'outbound_date=2026-12-29' \
  --data-urlencode 'currency=EUR' \
  --data-urlencode 'hl=en' \
  --data-urlencode 'gl=nl' \
  --data-urlencode 'adults=1' \
  --data-urlencode 'travel_class=1' \
  --data-urlencode 'sort_by=2' \
  --data-urlencode "api_key=$SERPAPI_API_KEY"
```

For finalists use booking options [R6] where available. `bags` in the detailed flight API filters **carry-on bags**, not checked bags. Do not mark a 23 kg bag included merely because one bag was requested or because a seller returns a generic baggage policy. Inspect allowance, weight, cost and fare brand for the exact offer and both tickets. Unknown weight or price remains unknown. Preserve seller-specific quote provenance.

### 3.3 Alternatives (not required in MVP)

| Provider | Use | Decision |
|---|---|---|
| SerpApi Google Travel Explore / Deals | Broad or natural-language discovery | Optional later; ranking is not exhaustive. Do not replace deterministic route enumeration. See R8–R9. |
| Skyscanner partner APIs | Indicative date prices and live flight pricing | Strong potential if approved. Access requires partnership approval; not a dependency for this personal project. See R11. |
| Duffel | Airline offer search, reprice and booking infrastructure | Not ideal for a search-only monitor; published search-to-book constraints and excess-search fees. No need to create bookings. See R12–R13. |
| Kiwi directly | Compare the same seller if necessary | Not an independent check on FlightList's booking ecosystem. No automated fare locks. |
| Airline websites / Trip.com / Google Flights UI | Human final comparison and checkout verification | Essential; do not automatically scrape or circumvent protections. |
| Side-trip / FlyHop / PanFlights / AirWander | Consumer-facing routing tools | Useful optional comparison. Side-trip returned few and expensive routes in the user's test; not evidence of its universal performance. |

No provider has been empirically proven best for AMS–East Asia here. Evaluate them using the benchmark below. Do not add unofficial scrapers solely to avoid fees. Review provider terms for automated use, retention, caching and redistribution before enabling background operation.

---

## 4. Architecture

Recommended stack for a local Mac app: Node.js 24 LTS (or current supported LTS), TypeScript, SQLite, Vitest, Zod, a small server such as Fastify, and optionally Vite + React. Use an IANA-time-zone-aware date library (e.g. Luxon) and a maintained airport/time-zone dataset; pin dependencies. A Python equivalent is acceptable, but choose one stack and avoid parallel implementations.

```text
CLI / optional local dashboard
        |
Scan planner ---- budget ledger / retry policy / cancellation
        |
Provider adapters: FlightList MCP | SerpApi REST | fixture provider
        |
Raw observations -> validated normalization -> SQLite/cache
        |
Calendar shortlist -> exact flight discovery -> time-aware join
        |
Price + baggage + lodging + positioning -> ranking / risk labels
        |
Selective refresh -> human checkout links -> optional alert
```

Suggested repository:

```text
CLAUDE.md                     concise persistent project instructions
SPEC.md                       this file
.env.example                  placeholders only
.gitignore                    .env, private data, logs, database
config/default.yaml
src/domain/{types,airports,dates,money}.ts
src/providers/{base,flightlist,serpapi,fixture}.ts
src/search/{planner,calendar,join,rank,verify,budget}.ts
src/db/{schema,migrations,repository}.ts
src/alerts/{rules,notifier}.ts
src/cli.ts
src/server.ts                 optional
web/                         optional Vite dashboard
tests/{unit,integration,fixtures}/
README.md
```

Adapter contracts (internal, not claimed provider schemas):

```ts
interface FlightProvider {
  id: string;
  capabilities: {
    calendar: boolean;
    dateRange: boolean;
    baggageFilter: boolean;
    bookingOptions: boolean;
  };
  searchItineraries(q: LegQuery): Promise<SearchResult<FlightQuote>>;
  searchCalendar?(q: LegQuery): Promise<SearchResult<CalendarQuote>>;
  getBookingOptions?(q: FlightQuote): Promise<SearchResult<SellerQuote>>;
}
```

Each `SearchResult` includes provider, normalized query, observedAt UTC, provider search ID if supplied, response status, result count, possible truncation, cache status (known/unknown), errors, and observations. Distinguish no results, timeout, invalid response, auth failure, quota exhaustion and rate limit. Do not fall back silently to fixture data in live mode.

## 5. Data and evidence model

Use integer minor currency units, EUR for all normal searches, and explicit currency codes. If converting currencies, persist the original amount, FX rate, source and timestamp. Never add amounts of different currencies directly.

Minimum entities:

| Table | Key fields |
|---|---|
| airports | IATA, city/group, country, timezone, optional coordinates |
| scan_runs | ID, config hash, status, started/finished, coverage summary, budget |
| search_requests | ID, run ID, provider, engine, canonical params hash, times, status, quota charge estimate |
| calendar_quotes | route, outbound local date, amount, currency, provider, observed timestamp |
| itineraries | canonical flight signature, segments, departure/arrival UTC, local timestamps, airport IDs, duration |
| flight_quotes | itinerary ID, provider/seller, total fare, tax status, baggage fields, observed timestamp, links, provider IDs |
| combinations | both quote IDs, stopover duration, cost breakdown, constraints, freshness, confidence |
| price_observations | append-only quotes over time; do not overwrite old fare evidence |
| alerts | combination signature, amount, status, notification timestamp |

Fingerprint itineraries from ordered airport pairs, operating/marketing carrier and flight numbers where known, and scheduled local departure dates/times. Codeshares may refer to the same physical flight; preserve seller/brand distinctions and never combine a price from one fare brand with baggage from another. A missing flight number lowers match confidence. Keep raw samples only as allowed by provider terms; strip secrets, session tokens and unnecessary sensitive data. Use a configurable retention period, e.g. 30 days for permitted normalized observations and shorter for raw payloads.

Price status vocabulary:

- `calendar_estimate`: date-level price, no exact flight confirmed.
- `search_observed`: actual itinerary seen in a provider result.
- `recently_refreshed`: matched itinerary refreshed successfully.
- `seller_options_observed`: seller offer retrieved, not purchased.
- `checkout_user_confirmed`: user manually confirmed actual payment-page total, with timestamp.
- `stale`, `unavailable`, `unknown`: explicit failure states.

Never label an API response as "guaranteed", "ticketed" or "checkout confirmed". Freshness on a two-ticket combination is limited by its older leg. Keep links with explicit source labels and never invent a provider deep link.

## 6. Search and join algorithm

### Phase A — baseline

Find conventional through-ticket itineraries from configured European origins to NRT/HND for the same departure window and Tokyo arrival deadline. Include connecting flights, not just nonstop flights. Also record cheapest baseline with 23 kg baggage if confirmed. Compare like-for-like: same date flexibility, baggage requirements and origin positioning costs. Optional round-trip baseline for January return should be separately identified; never compare a one-way price directly to a round-trip price.

### Phase B — broad discovery

Run FlightList across each stopover city for the Europe → city window, then each city → Tokyo across a wider onward window. Start with AMS only; other origins are a second pass. Group airports only using provider-supported IDs and report any top-ten truncation. For onward window use arrival possibilities, stopover rules and the destination deadline; a conservative initial range can extend beyond the last European departure by up to the configured long-haul duration plus stopover maximum, capped by the deadline if present. Don't restrict leg B to the same calendar days as leg A.

For SerpApi, fetch calendar prices for each selected route pair in both directions. Store the date grid. Use the date minima as prioritization heuristics, not strict mathematical lower bounds: data may be stale, baggage unknown, and the minimum on a date may be an unsuitable flight.

### Phase C — resolve specific flights

Select a diverse shortlist of city/date pairs, including each preferred city where budget permits; don't allow one city to consume all requests. Obtain real leg A schedules on candidate dates (FlightList details where available, SerpApi exact-date searches as needed). For each returned A itinerary, derive eligible B departure dates using the actual destination-local arrival. Fetch B options for those dates; cache identical route/date/filter requests across all A candidates.

### Phase D — deterministic join

```text
for each actual leg A quote:
  reject if A doesn't reach a selected stopover city
  for each allowed local night count (1, 2, 3):
    B_date = local_arrival_date(A, stopover_zone) + night_count
    for each actual leg B quote departing stopover city on B_date:
      reject mismatching city/country or incompatible airport policy
      convert segment local times to UTC using airport time zones
      gap = B.departure_utc - A.arrival_utc
      reject negative gap, gap < min_hours, gap > max_hours
      reject if onward arrival Tokyo is after configured deadline
      reject if any internal segment or stopover violates routing constraints
      flag any airport change and estimated ground travel costs
      flag separate tickets, entry requirements and unknown baggage
      calculate airfare and complete/partial trip cost
      store combination with both quote IDs and observations
rank, deduplicate equivalent offers, retain seller alternatives
```

Do not infer the final arrival time from the first segment. Resolve local timestamps at each airport. Handle DST ambiguity, date-line crossing and overnight connections; invalid or missing timestamps must block a confirmed join. Do not accidentally allow an earlier departure from a different airport. Airport changes require an additional configurable transport buffer and estimate. Within each flight ticket flag provider-reported self-transfers; reject by default unless user explicitly allows them.

A pure calendar-only pair may be displayed as a **potential route** but cannot pass confirmed timing checks. If B has no results, do not set its price to zero. Retain the candidate as incomplete or omit it with a stated reason.

### Phase E — rank and verify

Maintain two rankings: cheapest observed airfare and cheapest estimated door-to-door cost. Prefer valid, recent, luggage-complete routes in the main view. Show incomplete or risky routes separately; do not hide them or pretend they are complete. No arbitrary AI scoring. Use stable tie-breaks (total cost, freshness, elapsed travel, number of transfers, stable ID).

Refresh shortlisted legs, ideally in the same scan close together in time. Recompute the combination from the newly matched itineraries and prices. If price or itinerary changes, update the result and retain history. If a candidate disappears, show unavailable, not the old fare as current. On refresh failure, label stale and avoid a verified-deal alert. Request booking options only for finalists when within budget.

### Pseudocode for calendar prioritization

```text
A = calendar(origin, hub, departure_window)
B = calendar(hub, Tokyo, generous_onward_window)
for each A.date with observed price:
  for each plausible arrival-day offset (e.g. 0..2 initially):
    for each allowed night count:
      candidate_B_date = A.date + offset + nights
      if observed B.price exists:
        enqueue pair with tentative sum + cost estimates
# shortlist across cities, then resolve real flight times as above
```

This is heuristic pruning. Offset 0..2 is a suggested initial range, not a universal guarantee; derive a conservative expansion from configured duration and time-zone difference, or expand if uncertain. Never describe a truncated shortlist as the absolute global minimum.

---

## 7. Cost calculation and realistic savings

```text
Airfare = fare A + fare B
Required extras = checked bag A/B + required cabin bag A/B + mandatory fees not already included
Travel cost = airfare + required extras + origin positioning + stopover lodging + stopover transport
Optional full budget = travel cost + incremental food + destination airport transfer
Savings = equivalent baseline total - stopover travel total
```

Avoid double-counting fees already included. Hotel cost is number of nights times an editable estimate. Food is incremental versus the alternative, or shown separately. Ground transport estimates must not be presented as live quotes. Avoid ranking an unknown bag price as free. A regional low-cost carrier may offer only a personal item; 20 kg and 23 kg are not equivalent unless user accepts the difference.

Illustrative (synthetic) example: AMS → XMN €320 + XMN → NRT €100 + regional bag €45 + 2 hotel nights €60 + local transport €25 = €550. A comparable €680 through-ticket would save €130 before any other incremental expenses. These numbers are test fixtures only, not current prices.

## 8. API quota and scheduling economics

The major benefit of calendars is that one route query yields many date observations. For this one-time scan, use AMS and EIN, 12 stopover city groups (17 individual airport codes in section 2), and NRT/HND. Assuming city-group support is validated, two origins, 12 hub groups and a Tokyo group need 2*12 + 12 + 2 = 38 calendar requests including baselines. Exact airports instead require 2*17 + 17*2 + 2*2 = 72 requests. AMS-only would require 17 + 34 + 2 = 53. These are counts of initial calendar requests, not a guarantee of returned flights; detailed itineraries, baggage, booking options and retries cost extra. Avoid repeated querying of shared hub-to-Tokyo legs. Extend onward date ranges to include all valid stopovers, bounded by the arrival deadline.

**One-shot scan budget:** SerpApi currently advertises 250 searches/month and 50 throughput/hour on its free plan [R7]. Do not run scheduled rescans or buy credits. Use FlightList discovery and a small live smoke test, then survey all selected exact airport pairs with calendars if supported, then resolve the most promising date pairs into actual flights. Keep the 30-call reserve intact. If exact-date candidates exceed the remaining quota, use ranked batches and report the incomplete coverage; a full calendar survey does not imply exhaustive itinerary verification. Throttle to the provider's limit, check balance before and during the run, and support pause/resume. Do not ask for approval for each free-tier query once the user has authorized the bounded scan; do ask before paid charges.

Suggested one-run workflow (assuming an unused free account):

| Allocation | Maximum fresh metered calls |
|---|---:|
| Initial calendar survey (AMS + EIN, all exact hub airports) | 72 |
| Exact-date itinerary resolution and benchmark | 110 |
| Shortlist refresh and selected booking options | 28 |
| Diagnostics / retries | 10 |
| Maximum for this run | 220 |
| Unused reserve | 30 |
| Total allowance | 250 |

Treat this as a ceiling, not a promise of sufficient coverage. Use a rolling daily budget and an hourly limiter; never launch a 60-call burst on a 50/hour plan. Preserve a reserve; use a request ledger, canonical cache keys, and provider account balance if available through a documented endpoint. Assume cache misses consume quota until confirmed otherwise. Retry only transient errors, honor `Retry-After`, apply capped exponential backoff and jitter, and stop on authentication or quota failures. Do not retry a rejected input indefinitely.

Monitoring policy: initially manual scans; if terms permit, FlightList can do a modest periodic search on the shortlist, and SerpApi refreshes a few high-value routes within the remaining budget. Full rescans are manual or infrequent. Deduplicate work across runs, cap concurrency (start at 1 for FlightList, 2 for SerpApi and respect actual limits), and prevent overlapping jobs. Alert only on meaningful price changes or crossing a configured threshold, using an itinerary/date signature to suppress duplicates. On macOS, a local scheduled process works only while the computer is available; document sleep behavior. Optional deployment to a cloud scheduler is a later explicit decision, not a promise of background operation.

## 9. Provider benchmark (before declaring a winner)

Run a small controlled benchmark: same currency, passenger, cabin, baggage target, dates, stop policy and origin/destination. Use AMS→XMN, AMS→PVG, AMS→ICN, XMN→NRT, PVG→HND, ICN→NRT, AMS→NRT baseline. Pick three dates in the user window, including 24 and 27 Dec where applicable. Use budget guards, and record any deviations in baggage filtering.

For each provider measure:

- availability of usable flight numbers and complete departure/arrival times;
- date coverage and top-ten truncation;
- lowest observed price and baggage certainty;
- result overlap using itinerary fingerprints;
- request count, latency, failures, rate limits and data age;
- discrepancy after a refresh, and user-confirmed checkout price for a small sample where practical.

Use a small human checkout sample without purchasing. Report the two providers side by side, including missing routes, and recommend the better discovery/verification role based on measured outcomes. Do not treat price differences across fare brands as evidence of deception. Do not assume that two metasearch engines have independent inventories.

## 10. UI and user workflow

Build CLI first. Optional local dashboard should be minimal, dense enough to compare itineraries, neutral off-white/dark text, no decorative widgets. Main controls: date windows, arrival deadline, origin airports, stopover cities, nights, baggage weight, budget and provider mode. Search coverage summary and API balance must be visible before a run. Show cancel, refresh and export CSV/JSON.

Each itinerary card/table row must display:

- first departure and arrival (local time and airport), airline/flight number and fare;
- stopover city, actual duration, hotel nights, airport change if applicable;
- second departure and Tokyo arrival, airline/flight number and fare;
- separate-ticket warning, baggage status on both legs;
- airfare, extras, hotel, positioning, full or partial cost and comparable baseline savings;
- source and timestamp for each price, confidence/status, refresh outcome;
- links for each leg, seller options or airline website when available, with link type clearly labeled.

Filters: mainland China preferred (not mandatory), luggage confirmed, total price, maximum travel duration, Tokyo arrival deadline, origin airport, stopover length, independent source observations. Do not show a "Book both" action in MVP. Provide direct manual links for individual tickets and a checklist to check both before paying for either.

Exports should retain timestamps, local and UTC times, prices, currency, quote statuses and coverage summary. Include configuration hash and provider errors. Do not export keys or cookies. Never expose a server beyond localhost by default.

## 11. Travel and purchase constraints

Separate tickets normally do not guarantee onward protection if the first flight is delayed. The intentional 1–3 night stopover reduces but does not eliminate risk. Verify both tickets are available before buying either; recheck luggage, fare rules, airports, local entry eligibility and transit rules for every intermediate country. Compare the total with a single-ticket journey. Consider refundable/changeable fares if uncertainty is costly. Never infer visa eligibility from nationality alone or promise entry.

The Chinese embassy in the Netherlands published a 30-day visa exemption for eligible ordinary Dutch passport holders through 31 December 2026 [R14]. This is a dated notice, not proof of the rules for January 2027 or any subsequent extension; check the current official source for actual entry dates and itinerary, including any transit on the first ticket. Store a rule-check date and mark unverified by default. Hong Kong, Taiwan, Korea and Japan have their own rules. A tourist traveling one way may need proof of onward travel; check carrier and official entry requirements. Do not use deceptive onward bookings.

## 12. Ready-to-use prompts for Claude

### A. Claude chat / immediate manual scan (no development required)

Attach this Markdown, enable FlightList connector if available, then paste:

> Use the attached Asia Flight Optimizer specification as context. Run a read-only discovery search, not a software build. Start from AMS (preferred) and EIN (alternate) and search the departure dates 20–29 December 2026, arriving in Tokyo by 31 December if possible. Check ordinary connecting tickets first, then each listed mainland Chinese city individually plus Seoul, Taipei and Hong Kong. Search independently priced one-way flights. Allow 1–3 local nights between the actual arrival of leg A and departure of leg B, at least 18 hours and no more than 96 hours. Include one checked bag targeting 23 kg on each leg; mark weight/cost unknown if unavailable. Currency EUR, one adult economy. Use actual flight times to join. Search narrower date ranges when the ten-result cap hides coverage. Respect provider limits and stop if throttled. Rank the best 20 observed complete routes by airfare and estimated trip cost separately, with actual flight numbers/dates/times, separate prices, baggage status, source links and observation times. Include baseline comparison and a report of what you did not search. Refresh a small shortlist before presenting it if possible. Never invent results or claim checkout confirmation. Do not expand origins beyond AMS/EIN. Report Eindhoven positioning costs separately. No booking or paid actions.

### B. Claude Code — implement the scanner

Create a fresh folder, save this file as `SPEC.md`, open Claude Code there and paste:

> Read SPEC.md completely. Build a local, read-only Asia Flight Optimizer according to the specification. First inspect the environment and produce an implementation plan with any assumptions, exact SDK versions, provider terms/limits and request budget. Then implement the CLI, normalized schema, deterministic join/ranking algorithm, fixture provider, tests, and FlightList MCP adapter. Use the official MCP tools/list response to verify schemas; do not fabricate MCP response fields. Implement SerpApi as an optional REST adapter with calendar, detailed search and selective booking options; use the documented `prices` array and validated exact-flight responses. Keep keys in .env and never log or commit them. Do not incur any charges without my explicit consent. After fixture tests, benchmark and dry-run, use the authorized one-time free-tier scan with FlightList and SerpApi when a key is available, capped at 220 fresh calls or remaining quota minus 30, whichever is lower. Output the best verified-to-search-stage combinations and coverage immediately; do not build a dashboard before this first run. Implement quota limits and freshness labels before enabling any live monitoring. Run unit and integration tests. If the core works, add a small local dashboard and optional alert scheduler. Give me exact commands to run it and a README. Do not pretend a provider was tested if no real call succeeded. Stop before any purchases, paid plan upgrades, deployment or background monitoring activation. If something is unavailable, report the limitation and keep the adapter optional rather than inventing data.

### C. Persistent CLAUDE.md (copy into project root after setup)

```markdown
# Project instructions
Read SPEC.md before changing the optimizer. This is a local read-only flight discovery tool.
- No booking, price-lock purchase, automatic paid upgrades, secret disclosure or CAPTCHA bypass.
- Use real provider observations only in live mode; fixtures must be conspicuously synthetic.
- Respect provider access terms, request budgets and rate limits.
- Join using actual arrival timestamps and airport time zones; never departure-date shortcuts.
- Keep baggage uncertainty, fee inclusion, currency, source and observation time explicit.
- Never label search/booking-option results as guaranteed checkout prices.
- Maintain coverage reporting and tests for edge cases. Keep adapters independent.
- Implement the CLI and deterministic tests before optional UI or automation.
- Require explicit user opt-in for paid searches, scheduled monitoring and external notifications.
```

## 13. Implementation milestones and acceptance tests

### M0 — setup and source verification

Check Node/npm/Claude versions, gitignore, documented connector access and SDK. Use the project folder opened in VS Code; run shell commands in the integrated terminal and launch Claude Code there. Create configuration validator, `.env.example`, fixture schema. No live paid requests. For optional SerpApi set the environment locally:

```sh
mkdir -p ~/Projects/flight-optimizer
cd ~/Projects/flight-optimizer
# Save this Markdown here as SPEC.md.
claude mcp add --transport http flightlist https://www.flightlist.io/mcp
# Optional: create a .env file locally, never commit it:
# SERPAPI_API_KEY=your_key_here
claude
```

Use an environment loader in the app; do not rely on the Claude MCP plugin to inject credentials. Keep a `.env.example` with a blank key and a clear instruction to activate the provider only when ready.

### M1 — deterministic core

Implement validation, airports/time zones, money, local-date night calculation, join, ranking, fixtures and unit tests. Proposed CLI (commands to build, not currently installed):

```sh
npm install
npm test
npm run scan -- --mode fixture
npm run scan -- --mode flightlist --dry-run
npm run scan -- --mode flightlist --config config/default.yaml
npm run scan -- --mode hybrid --dry-run
npm run scan -- --mode hybrid --max-metered-requests 220 --allow-metered # only after free quota preflight; flag is proposed CLI interface
npm run export -- --format csv
```

### M2 — live FlightList

Discover tools, resolve a few locations, run one small search, inspect response shape and parser. Confirm whether rate limits and usage terms allow proposed scanning; test error handling. Add date range splitting and coverage ledger. If connector cannot be reached, keep fixtures working and state the blocker.

### M3 — SerpApi

Implement calendar parser, exact-date flight parser, booking-option parser, cache and budget preflight. Use sanitized official examples and synthetic fixtures; only execute a small real smoke test with user authorization and a valid key. Verify search location IDs and currency. Measure provider overlap and costs. Do not depend on a paid subscription for core use.

### M4 — usable results

CLI and optional dashboard with filterable table, export, details, coverage, price history and shortlist refresh. Include incomplete results separately. Test empty, partial, rate-limited and stale states. Accessibility: keyboard navigation, clear labels and responsive layout.

### M5 — optional alerts

Local notification or configurable channel (user opt-in). Persist schedule and last alert. No automatic external messages unless authorized. Document how to stop, how quotas reset, and behavior after sleep/restart.

### Required tests

| Test | Expected outcome |
|---|---|
| A departs Dec 24 and arrives Dec 25; B leaves Dec 26 | One local night; pass only if elapsed-hour limit passes |
| B leaves before A lands | Reject |
| A arrives 23:30, B leaves 06:00 next day | One night but 6.5 hours; reject |
| A arrives PVG and B leaves SHA | Flag airport change; apply transfer policy/buffer/cost |
| A arrives XMN and B departs CAN | Reject unless explicit additional ground leg modeled (not MVP) |
| December/January date boundary | Correct local dates, not string or UTC shortcuts |
| DST ambiguous/nonexistent local time | Resolve explicitly or flag invalid |
| Missing arrival date/time | Calendar candidate only; not a complete route |
| Unknown checked bag cost/weight | No zero-cost assumption; status incomplete |
| Fare already includes bag | Do not add fee twice |
| Different currencies | Reject sum unless converted with recorded FX |
| FlightList returns 10 of many | Coverage flags truncation; split if budget permits |
| Calendar date missing | Unknown, not zero price or unavailable proof |
| API returns featured and other itineraries | Parse both and retain valid cheaper options |
| Provider returns stale price after refresh failure | Mark stale; no verified alert |
| Same flight, different seller and fare brand | Preserve alternatives, never mix baggage and price |
| User sets Tokyo deadline Dec 31 | Reject any later arrival in Tokyo local date |
| Quota exhausted / 429 | Stop or defer per policy; no evasion |
| Duplicate overlapping scans | Lock prevents duplicate requests |
| Fixture mode | Clear synthetic label, no real provider calls |
| No key or no MCP network | Graceful error; no invented fallback prices |
| Secret in request URL | Logs and exports redact it |

Definition of done: tests pass; at least one successful observed live result per enabled provider (or explicit untested status); scan coverage is visible; no invalid overnight joins; no unknown baggage silently priced as free; budget enforced; user can reproduce top results with links and timestamps. Do not claim global optimality.

---

## 14. Source register and verification notes

All provider capabilities and published prices were researched on 1 December 2026; re-open before implementation because schemas, service terms and tariffs change. The architecture, thresholds, heuristics and schedules in this brief are recommendations, not provider guarantees. The source links are included so Claude can verify rather than rely on summaries.

- R1 — FlightList MCP protocol, tools, limits and booking partner: https://www.flightlist.io/documentation/mcp-server/
- R2 — FlightList general AI documentation: https://www.flightlist.io/documentation/
- R3 — FlightList Claude setup: https://www.flightlist.io/documentation/claude/
- R4 — SerpApi Google Flights Calendar API, parameters, `prices` schema and cache: https://serpapi.com/google-flights-calendar-api
- R5 — SerpApi Google Flights API, detailed search, carry-on filtering and tokens: https://serpapi.com/google-flights-api
- R6 — SerpApi Google Flights Booking Options API: https://serpapi.com/google-flights-booking-options
- R7 — SerpApi current plans and throughput: https://serpapi.com/pricing
- R8 — SerpApi Google Travel Explore API: https://serpapi.com/google-travel-explore-api
- R9 — SerpApi Google Flights Deals API: https://serpapi.com/google-flights-deals-api
- R10 — Official MCP TypeScript SDK and Claude Code MCP: https://github.com/modelcontextprotocol/typescript-sdk ; https://code.claude.com/docs/en/mcp
- R11 — Skyscanner API partner authentication and usage: https://developers.skyscanner.net/docs/getting-started/authentication ; https://developers.skyscanner.net/docs/getting-started/usage-guidelines
- R12 — Duffel pricing / search-to-book policy: https://duffel.com/pricing ; https://help.duffel.com/hc/en-gb/articles/360019684099-Is-there-any-limit-to-how-many-searches-I-can-make
- R13 — Duffel offer refresh limitations: https://duffel.com/docs/api/offers
- R14 — Chinese embassy in Netherlands, dated visa exemption notice: https://nl.china-embassy.gov.cn/eng/ls/zytz/202511/t20251104_11746916.htm

## 15. Final decision

Start with FlightList because it is free and immediately accessible to Claude. Build the optimizer independently from the data provider. Integrate SerpApi from the outset as an optional adapter because calendar search and seller detail solve different problems from FlightList's top-ten discovery output. Do not pay for a subscription until a small benchmark establishes that it adds usable coverage or verification value. Run an AMS-only, China-first search before expanding airport scope. Spend API requests on identifying actual, feasible two-ticket routes rather than refreshing every possible city/date continuously. Always distinguish an observed price from an actual bookable price.
