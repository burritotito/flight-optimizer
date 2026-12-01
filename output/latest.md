# Asia Flight Optimizer — scan 2026-12-01185750-23861b

Mode **hybrid** · started 2026-12-01T18:57:51.005Z · finished 2026-12-01T18:59:38.194Z · config 582375d910578427

Trip: AMS/EIN → NRT/HND · depart 2026-12-20..2026-12-29 · arrive Tokyo by 2026-12-31 · 1–3 nights, 18–96 h · 1 checked bag (target 23 kg) · EUR

> Prices are **observed search results**, not checkout-confirmed fares. Two separate tickets: verify both legs (fare, baggage, entry rules) on the seller pages before buying either. Nothing was booked.

## Providers

- **flightlist**: used — 0 live calls (0 successful), 340 local cache hits
- **serpapi**: used — 11 calls (11 successful), 90 local cache hits; budget used 9/9
- SerpApi preflight: account: plan=?, searches_left=?, this_month_usage=?, this_hour=?, hourly_limit=?; min(max_per_run 220, searches_left 188 - reserve 30, --max-metered-requests 9) = 9
- SerpApi budget: {"runCap":9,"used":9,"byCategory":{"calendar":5,"exact":4,"refresh":0,"diagnostics":0},"refundedCacheHits":2,"source":"min(max_per_run 220, searches_left 188 - reserve 30, --max-metered-requests 9) = 9"}

## Independent verification of FlightList legs (SerpApi / Google Flights)

| leg | FlightList € | SerpApi same itinerary € | SerpApi cheapest on route/date € | status |
|---|---|---|---|---|
| AMS→HKG 2026-12-24T20:35 CZ 346+CZ 5009 | 334 | not found | 643 | ok |
| HKG→NRT 2026-12-27T01:10 GK 28 | 204 | 156 | 135 | ok |
| HKG→NRT 2026-12-28T01:10 GK 28 | 188 | 141 | 135 | ok |
| AMS→ICN 2026-12-27T15:05 QR 274+QR 858 | 504 | 515 | 515 | ok |
| ICN→NRT 2026-12-29T17:05 LJ 271 | 124 | 126 | 100 | ok |
| AMS→PVG 2026-12-25T15:05 QR 274+QR 872 | 497 | 508 | 508 | ok |
| PVG→HND 2026-12-27T21:35 HO 1385 | 179 | 165 | 125 | ok |
| AMS→PVG 2026-12-24T15:05 QR 274+QR 872 | 473 | 476 | 476 | ok |
| AMS→PKX 2026-12-27T15:05 QR 274+QR 892 | 497 | 508 | 508 | ok |
| PKX→HND 2026-12-29T09:45 CZ 647 | 218 | 256 | 256 | ok |
| AMS→PKX 2026-12-28T15:05 QR 274+QR 892 | 476 | 476 | 476 | ok |
| PKX→HND 2026-12-30T09:45 CZ 647 | 244 | 256 | 256 | ok |
| AMS→XMN 2026-12-28T20:35 CZ 346+CZ 8875 | 511 | 662 | 532 | ok |
| XMN→NRT 2026-12-31T09:20 MF 815 | 241 | 225 | 225 | ok |

_Different sellers/fare brands can legitimately differ; Google Flights search prices exclude checked bags, FlightList prices include 1 requested bag._

## Baseline (conventional through-tickets)

- AMS: AMS 2026-12-24 20:35 → NRT 2026-12-26 06:20 | CZ 346 + CZ 5009 + GK 28 via PKX,HKG | €603 | flightlist @ 2026-12-01T17:36:34Z [search_observed] | bag: included_per_search_filter → travel cost €603
- AMS: AMS 2026-12-27 21:40 → HND 2026-12-29 13:35 | CZ 308 + CZ 385 via CAN | €604 | flightlist @ 2026-12-01T17:36:38Z [search_observed] | bag: included_per_search_filter → travel cost €604
- AMS: AMS 2026-12-28 17:05 → NRT 2026-12-29 20:55 | MU 230 + MU 271 via PVG | €614 | flightlist @ 2026-12-01T17:36:54Z [search_observed] | bag: included_per_search_filter → travel cost €614
- EIN: EIN 2026-12-20 15:00 → NRT 2026-12-21 22:15 | FR 5815 + TW 406 + TW 247 via FCO,ICN | €843 | flightlist @ 2026-12-01T17:48:28Z [search_observed] | bag: included_per_search_filter → travel cost €843 (positioning not set)
- EIN: EIN 2026-12-25 07:00 → NRT 2026-12-26 22:15 | HV 6787 + TW 408 + TW 247 via BCN,ICN | €866 | flightlist @ 2026-12-01T17:48:43Z [search_observed] | bag: included_per_search_filter → travel cost €866 (positioning not set)
- EIN: EIN 2026-12-20 15:00 → NRT 2026-12-21 20:35 | FR 5815 + TW 406 + TW 249 via FCO,ICN | €870 | flightlist @ 2026-12-01T17:48:28Z [search_observed] | bag: included_per_search_filter → travel cost €870 (positioning not set)

## Top 20 by observed airfare (luggage cost known on both legs)

### 1. AMS → Seoul (1 night, 22 h) → NRT — airfare €611, est. trip €666

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 15:15 → NRT 2026-12-29 17:40 | LJ 263 nonstop | €107 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-63
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €107; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €612, flightlist €612, serpapi €623, serpapi €623, serpapi €622, flightlist €612, flightlist €612, flightlist €611

### 2. AMS → Seoul (3 nights, 70 h) → NRT — airfare €618, est. trip €733

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 15:15 → NRT 2026-12-29 17:40 | LJ 263 nonstop | €107 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 91 h · status **recently_refreshed** · freshness 2026-12-01T18:58:36Z
- Savings vs cheapest valid through-ticket from AMS: €-130
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €107; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 3 hotel night(s) in Seoul (estimate) €90; local transport in Seoul (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €624, flightlist €624, flightlist €623, flightlist €619, flightlist €619

### 3. AMS → Seoul (2 nights, 39.5 h) → NRT — airfare €619, est. trip €704

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 08:45 → NRT 2026-12-31 11:20 | YP 731 nonstop | €139 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-101
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €139; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €619

### 4. AMS → Seoul (2 nights, 39.5 h) → NRT — airfare €626, est. trip €711

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 08:45 → NRT 2026-12-28 11:20 | YP 731 nonstop | €115 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-108
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €115; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €631

### 5. AMS → Seoul (1 night, 23.8 h) → NRT — airfare €628, est. trip €683

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 17:05 → NRT 2026-12-29 19:25 | LJ 271 nonstop | €124 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-80
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €124; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €630, flightlist €630, serpapi €641, serpapi €641, serpapi €639, flightlist €630, flightlist €630, flightlist €628

### 6. AMS → Seoul (2 nights, 39 h) → NRT — airfare €628, est. trip €713

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 08:15 → NRT 2026-12-31 10:45 | LJ 5217 nonstop | €148 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-110
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €148; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €628

### 7. AMS → Seoul (2 nights, 38.3 h) → NRT — airfare €633, est. trip €718

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 07:30 → NRT 2026-12-28 09:55 | LJ 211 nonstop | €122 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 59 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-115
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €122; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €638

### 8. AMS → Seoul (1 night, 22 h) → NRT — airfare €634, est. trip €689

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 15:15 → NRT 2026-12-27 17:40 | LJ 263 nonstop | €123 | flightlist @ 2026-12-01T18:58:42Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **recently_refreshed** · freshness 2026-12-01T18:58:39Z
- Savings vs cheapest valid through-ticket from AMS: €-86
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €123; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €639

### 9. AMS → Seoul (3 nights, 62.3 h) → NRT — airfare €634, est. trip €749

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 07:30 → NRT 2026-12-29 09:55 | LJ 211 nonstop | €123 | flightlist @ 2026-12-01T17:47:08Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 83 h · status **search_observed** · freshness 2026-12-01T17:47:08Z
- Savings vs cheapest valid through-ticket from AMS: €-146
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €123; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 3 hotel night(s) in Seoul (estimate) €90; local transport in Seoul (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €642, flightlist €642, flightlist €639, flightlist €637, flightlist €637

### 10. AMS → Seoul (3 nights, 63 h) → NRT — airfare €634, est. trip €749

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 08:15 → NRT 2026-12-29 10:45 | LJ 5217 nonstop | €123 | flightlist @ 2026-12-01T17:47:08Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 84 h · status **search_observed** · freshness 2026-12-01T17:47:08Z
- Savings vs cheapest valid through-ticket from AMS: €-146
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €123; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 3 hotel night(s) in Seoul (estimate) €90; local transport in Seoul (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €642, flightlist €642, flightlist €639, flightlist €637, flightlist €637

### 11. AMS → Seoul (2 nights, 37.5 h) → NRT — airfare €634, est. trip €729

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** GMP 2026-12-30 06:45 → NRT 2026-12-30 13:40 | ZE 201 + KE 2125 via CJU | €130 | flightlist @ 2026-12-01T17:47:10Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:45:49Z · **airport change**
- Savings vs cheapest valid through-ticket from AMS: €-126
- Costs: fare A AMS→ICN €504; fare B GMP→NRT €130; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; airport change ICN→GMP (estimate) €10; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=GMP&to=NRT&depart_from=2026-12-30&depart_to=2026-12-30&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · AIRPORT CHANGE in Seoul: arrive ICN, depart GMP (+3h buffer applied) · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg B: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: serpapi €645, flightlist €634

### 12. AMS → Seoul (3 nights, 71.8 h) → NRT — airfare €635, est. trip €750

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 17:05 → NRT 2026-12-29 19:25 | LJ 271 nonstop | €124 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 92 h · status **recently_refreshed** · freshness 2026-12-01T18:58:36Z
- Savings vs cheapest valid through-ticket from AMS: €-147
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €124; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 3 hotel night(s) in Seoul (estimate) €90; local transport in Seoul (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €642, flightlist €642, flightlist €640, flightlist €637, flightlist €637

### 13. AMS → Seoul (2 nights, 36.9 h) → NRT — airfare €635, est. trip €730

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** GMP 2026-12-30 06:10 → NRT 2026-12-30 13:40 | WE 6501 + KE 2125 via CJU | €131 | flightlist @ 2026-12-01T17:47:10Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:45:49Z · **airport change**
- Savings vs cheapest valid through-ticket from AMS: €-127
- Costs: fare A AMS→ICN €504; fare B GMP→NRT €131; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; airport change ICN→GMP (estimate) €10; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=GMP&to=NRT&depart_from=2026-12-30&depart_to=2026-12-30&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · AIRPORT CHANGE in Seoul: arrive ICN, depart GMP (+3h buffer applied) · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg B: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: serpapi €646, flightlist €635

### 14. AMS → Seoul (2 nights, 37.1 h) → NRT — airfare €636, est. trip €731

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** GMP 2026-12-30 06:20 → NRT 2026-12-30 13:40 | TW 701 + KE 2125 via CJU | €132 | flightlist @ 2026-12-01T17:47:10Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:45:49Z · **airport change**
- Savings vs cheapest valid through-ticket from AMS: €-128
- Costs: fare A AMS→ICN €504; fare B GMP→NRT €132; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; airport change ICN→GMP (estimate) €10; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=GMP&to=NRT&depart_from=2026-12-30&depart_to=2026-12-30&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · AIRPORT CHANGE in Seoul: arrive ICN, depart GMP (+3h buffer applied) · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg B: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: serpapi €647, flightlist €636

### 15. AMS → Seoul (2 nights, 37.2 h) → NRT — airfare €636, est. trip €731

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** GMP 2026-12-30 06:25 → NRT 2026-12-30 13:40 | 7C 101 + KE 2125 via CJU | €132 | flightlist @ 2026-12-01T17:47:10Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:45:49Z · **airport change**
- Savings vs cheapest valid through-ticket from AMS: €-128
- Costs: fare A AMS→ICN €504; fare B GMP→NRT €132; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; airport change ICN→GMP (estimate) €10; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=GMP&to=NRT&depart_from=2026-12-30&depart_to=2026-12-30&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · AIRPORT CHANGE in Seoul: arrive ICN, depart GMP (+3h buffer applied) · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg B: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: serpapi €647, flightlist €636

### 16. AMS → Seoul (2 nights, 37.6 h) → NRT — airfare €636, est. trip €731

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** GMP 2026-12-30 06:50 → NRT 2026-12-30 13:40 | TW 703 + KE 2125 via CJU | €132 | flightlist @ 2026-12-01T17:47:10Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:45:49Z · **airport change**
- Savings vs cheapest valid through-ticket from AMS: €-128
- Costs: fare A AMS→ICN €504; fare B GMP→NRT €132; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; airport change ICN→GMP (estimate) €10; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=GMP&to=NRT&depart_from=2026-12-30&depart_to=2026-12-30&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · AIRPORT CHANGE in Seoul: arrive ICN, depart GMP (+3h buffer applied) · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg B: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: serpapi €647, flightlist €636

### 17. AMS → Seoul (2 nights, 38.3 h) → NRT — airfare €636, est. trip €721

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 07:30 → NRT 2026-12-31 09:55 | LJ 211 nonstop | €156 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 59 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-118
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €156; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €636

### 18. AMS → Seoul (2 nights, 38.8 h) → NRT — airfare €636, est. trip €721

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 08:05 → NRT 2026-12-31 10:45 | LJ 235 nonstop | €156 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-118
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €156; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €636

### 19. AMS → Seoul (2 nights, 38.1 h) → NRT — airfare €638, est. trip €733

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** GMP 2026-12-30 07:20 → NRT 2026-12-30 13:40 | ZE 271 + KE 2125 via CJU | €134 | flightlist @ 2026-12-01T17:47:10Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:45:49Z · **airport change**
- Savings vs cheapest valid through-ticket from AMS: €-130
- Costs: fare A AMS→ICN €504; fare B GMP→NRT €134; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; airport change ICN→GMP (estimate) €10; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=GMP&to=NRT&depart_from=2026-12-30&depart_to=2026-12-30&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · AIRPORT CHANGE in Seoul: arrive ICN, depart GMP (+3h buffer applied) · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg B: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: serpapi €649, flightlist €638

### 20. AMS → Seoul (2 nights, 40.5 h) → NRT — airfare €639, est. trip €724

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 09:45 → NRT 2026-12-28 12:15 | LJ 5215 nonstop | €128 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 61 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-121
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €128; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €644


## Top 20 by estimated trip cost (airfare + bags + positioning + hotel + local transport)

### 1. AMS → Seoul (1 night, 22 h) → NRT — airfare €611, est. trip €666

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 15:15 → NRT 2026-12-29 17:40 | LJ 263 nonstop | €107 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-63
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €107; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €612, flightlist €612, serpapi €623, serpapi €623, serpapi €622, flightlist €612, flightlist €612, flightlist €611

### 2. AMS → Seoul (1 night, 23.8 h) → NRT — airfare €628, est. trip €683

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 17:05 → NRT 2026-12-29 19:25 | LJ 271 nonstop | €124 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-80
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €124; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €630, flightlist €630, serpapi €641, serpapi €641, serpapi €639, flightlist €630, flightlist €630, flightlist €628

### 3. AMS → Seoul (1 night, 22 h) → NRT — airfare €634, est. trip €689

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 15:15 → NRT 2026-12-27 17:40 | LJ 263 nonstop | €123 | flightlist @ 2026-12-01T18:58:42Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **recently_refreshed** · freshness 2026-12-01T18:58:39Z
- Savings vs cheapest valid through-ticket from AMS: €-86
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €123; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €639

### 4. AMS → Seoul (1 night, 24 h) → NRT — airfare €642, est. trip €697

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 17:15 → NRT 2026-12-27 19:40 | ZG 44 nonstop | €131 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 45 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-94
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €131; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €647

### 5. AMS → Seoul (1 night, 23.8 h) → NRT — airfare €643, est. trip €698

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 17:05 → NRT 2026-12-27 19:25 | LJ 271 nonstop | €132 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-95
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €132; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €648

### 6. AMS → Seoul (1 night, 23.1 h) → NRT — airfare €644, est. trip €699

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 16:20 → NRT 2026-12-27 18:40 | 7C 1109 nonstop | €133 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-96
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €133; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €649

### 7. AMS → Seoul (1 night, 22.3 h) → NRT — airfare €646, est. trip €701

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 15:30 → NRT 2026-12-27 17:55 | TW 245 nonstop | €135 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-98
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €651

### 8. AMS → Seoul (1 night, 22.3 h) → NRT — airfare €646, est. trip €701

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 15:35 → NRT 2026-12-27 18:10 | BX 265 nonstop | €135 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-98
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €651

### 9. AMS → Seoul (1 night, 25.7 h) → NRT — airfare €647, est. trip €702

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 18:55 → NRT 2026-12-27 21:25 | KE 705 nonstop | €136 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 46 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-99
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €136; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €652

### 10. AMS → Seoul (2 nights, 39.5 h) → NRT — airfare €619, est. trip €704

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 08:45 → NRT 2026-12-31 11:20 | YP 731 nonstop | €139 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-101
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €139; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €619

### 11. AMS → Seoul (2 nights, 39.5 h) → NRT — airfare €626, est. trip €711

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 08:45 → NRT 2026-12-28 11:20 | YP 731 nonstop | €115 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-108
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €115; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €631

### 12. AMS → Seoul (2 nights, 39 h) → NRT — airfare €628, est. trip €713

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 08:15 → NRT 2026-12-31 10:45 | LJ 5217 nonstop | €148 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-110
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €148; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €628

### 13. AMS → Seoul (1 night, 23.8 h) → NRT — airfare €659, est. trip €714

- **Leg A:** AMS 2026-12-24 15:05 → ICN 2026-12-25 17:15 | QR 274 + QR 858 via DOH | €575 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-26 17:05 → NRT 2026-12-26 19:25 | LJ 271 nonstop | €84 | flightlist @ 2026-12-01T17:46:38Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-111
- Costs: fare A AMS→ICN €575; fare B ICN→NRT €84; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-26&depart_to=2026-12-26&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €659, flightlist €659, flightlist €659

### 14. AMS → Seoul (2 nights, 38.3 h) → NRT — airfare €633, est. trip €718

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 07:30 → NRT 2026-12-28 09:55 | LJ 211 nonstop | €122 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 59 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-115
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €122; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €638

### 15. AMS → Seoul (2 nights, 38.3 h) → NRT — airfare €636, est. trip €721

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 07:30 → NRT 2026-12-31 09:55 | LJ 211 nonstop | €156 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 59 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-118
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €156; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €636

### 16. AMS → Seoul (2 nights, 38.8 h) → NRT — airfare €636, est. trip €721

- **Leg A:** AMS 2026-12-28 15:05 → ICN 2026-12-29 17:15 | QR 274 + QR 858 via DOH | €480 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-31 08:05 → NRT 2026-12-31 10:45 | LJ 235 nonstop | €156 | flightlist @ 2026-12-01T17:47:11Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-118
- Costs: fare A AMS→ICN €480; fare B ICN→NRT €156; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €636

### 17. AMS → Seoul (1 night, 22 h) → NRT — airfare €667, est. trip €722

- **Leg A:** AMS 2026-12-24 15:05 → ICN 2026-12-25 17:15 | QR 274 + QR 858 via DOH | €575 | flightlist @ 2026-12-01T17:45:22Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-26 15:15 → NRT 2026-12-26 17:40 | LJ 263 nonstop | €92 | flightlist @ 2026-12-01T17:46:38Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:45:22Z
- Savings vs cheapest valid through-ticket from AMS: €-119
- Costs: fare A AMS→ICN €575; fare B ICN→NRT €92; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-26&depart_to=2026-12-26&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €667, flightlist €667, flightlist €667

### 18. AMS → Seoul (2 nights, 40.5 h) → NRT — airfare €639, est. trip €724

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 09:45 → NRT 2026-12-28 12:15 | LJ 5215 nonstop | €128 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 61 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-121
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €128; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €644

### 19. AMS → Seoul (2 nights, 38.8 h) → NRT — airfare €642, est. trip €727

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 08:05 → NRT 2026-12-28 10:45 | LJ 235 nonstop | €131 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-124
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €131; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €647

### 20. AMS → Seoul (2 nights, 42.3 h) → NRT — airfare €643, est. trip €728

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-28 11:30 → NRT 2026-12-28 14:10 | 7C 1129 nonstop | €132 | flightlist @ 2026-12-01T17:47:07Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:47:07Z
- Savings vs cheapest valid through-ticket from AMS: €-125
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €132; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €648


## Diverse shortlist (max 2 per stopover city, by trip cost)

### 1. AMS → Seoul (1 night, 22 h) → NRT — airfare €611, est. trip €666

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 15:15 → NRT 2026-12-29 17:40 | LJ 263 nonstop | €107 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-63
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €107; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €612, flightlist €612, serpapi €623, serpapi €623, serpapi €622, flightlist €612, flightlist €612, flightlist €611

### 2. AMS → Seoul (1 night, 23.8 h) → NRT — airfare €628, est. trip €683

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 17:05 → NRT 2026-12-29 19:25 | LJ 271 nonstop | €124 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-80
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €124; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €630, flightlist €630, serpapi €641, serpapi €641, serpapi €639, flightlist €630, flightlist €630, flightlist €628

### 3. AMS → Shanghai (1 night, 22.5 h) → NRT — airfare €669, est. trip €739

- **Leg A:** AMS 2026-12-28 20:35 → SHA 2026-12-30 11:10 | CZ 346 + CZ 8879 via PKX | €455 | flightlist @ 2026-12-01T18:58:51Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** PVG 2026-12-31 09:40 → NRT 2026-12-31 13:40 | CA 929 nonstop | €214 | flightlist @ 2026-12-01T18:58:54Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 57 h · status **recently_refreshed** · freshness 2026-12-01T18:58:51Z · **airport change**
- Savings vs cheapest valid through-ticket from AMS: €-136
- Costs: fare A AMS→SHA €455; fare B PVG→NRT €214; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Shanghai (estimate) €30; local transport in Shanghai (estimate) €25; airport change SHA→PVG (estimate) €15; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=SHA&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=PVG&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · AIRPORT CHANGE in Shanghai: arrive SHA, depart PVG (+3h buffer applied) · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Shanghai (mainland_china) unverified — check official sources for your passport and dates

### 4. AMS → Shanghai (1 night, 18.4 h) → HND — airfare €695, est. trip €750

- **Leg A:** AMS 2026-12-24 15:05 → PVG 2026-12-25 22:00 | QR 274 + QR 872 via DOH | €473 | flightlist @ 2026-12-01T17:37:42Z [search_observed] | bag: included_per_search_filter
- **Leg B:** PVG 2026-12-26 16:25 → HND 2026-12-26 22:50 | KE 890 + KE 751 via ICN | €222 | flightlist @ 2026-12-01T17:42:00Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 48 h · status **search_observed** · freshness 2026-12-01T17:37:42Z
- Savings vs cheapest valid through-ticket from AMS: €-147
- Costs: fare A AMS→PVG €473; fare B PVG→HND €222; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Shanghai (estimate) €30; local transport in Shanghai (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=PVG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=PVG&to=HND&depart_from=2026-12-26&depart_to=2026-12-26&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Shanghai (mainland_china) unverified — check official sources for your passport and dates
- Also seen: serpapi €698, flightlist €695

### 5. AMS → Beijing (1 night, 19 h) → HND — airfare €717, est. trip €772

- **Leg A:** AMS 2026-12-28 15:05 → PKX 2026-12-29 14:45 | QR 274 + QR 892 via DOH | €473 | flightlist @ 2026-12-01T18:59:15Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** PKX 2026-12-30 09:45 → HND 2026-12-30 14:05 | CZ 647 nonstop | €244 | flightlist @ 2026-12-01T18:59:18Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 39 h · status **recently_refreshed** · freshness 2026-12-01T18:59:15Z
- Savings vs cheapest valid through-ticket from AMS: €-169
- Costs: fare A AMS→PKX €473; fare B PKX→HND €244; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Beijing (estimate) €30; local transport in Beijing (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=PKX&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=PKX&to=HND&depart_from=2026-12-30&depart_to=2026-12-30&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Beijing (mainland_china) unverified — check official sources for your passport and dates
- Also seen: flightlist €732, flightlist €732, serpapi €732, serpapi €732, serpapi €720, flightlist €729, flightlist €729, flightlist €720

### 6. AMS → Beijing (1 night, 19 h) → HND — airfare €720, est. trip €775

- **Leg A:** AMS 2026-12-27 15:05 → PKX 2026-12-28 14:45 | QR 274 + QR 892 via DOH | €497 | flightlist @ 2026-12-01T17:37:16Z [search_observed] | bag: included_per_search_filter
- **Leg B:** PKX 2026-12-29 09:45 → HND 2026-12-29 14:05 | CZ 647 nonstop | €223 | flightlist @ 2026-12-01T18:59:12Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 39 h · status **search_observed** · freshness 2026-12-01T17:37:16Z
- Savings vs cheapest valid through-ticket from AMS: €-172
- Costs: fare A AMS→PKX €497; fare B PKX→HND €223; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Beijing (estimate) €30; local transport in Beijing (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=PKX&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=PKX&to=HND&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Beijing (mainland_china) unverified — check official sources for your passport and dates
- Also seen: flightlist €753, flightlist €753, serpapi €764, serpapi €764, serpapi €731, flightlist €753, flightlist €753, flightlist €720

### 7. AMS → Chengdu (1 night, 20.3 h) → NRT — airfare €848, est. trip €903

- **Leg A:** AMS 2026-12-28 20:35 → CTU 2026-12-30 11:10 | CZ 346 + CZ 6161 via PKX | €511 | flightlist @ 2026-12-01T17:39:26Z [search_observed] | bag: included_per_search_filter
- **Leg B:** CTU 2026-12-31 07:30 → NRT 2026-12-31 18:10 | CA 4503 + CA 919 via PVG | €337 | flightlist @ 2026-12-01T17:43:46Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 62 h · status **search_observed** · freshness 2026-12-01T17:39:26Z
- Savings vs cheapest valid through-ticket from AMS: €-300
- Costs: fare A AMS→CTU €511; fare B CTU→NRT €337; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Chengdu (estimate) €30; local transport in Chengdu (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=CTU&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=CTU&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Chengdu (mainland_china) unverified — check official sources for your passport and dates

### 8. AMS → Xiamen (1 night, 19.9 h) → HND — airfare €853, est. trip €908

- **Leg A:** AMS 2026-12-28 20:35 → XMN 2026-12-30 11:30 | CZ 346 + CZ 8877 via PKX | €508 | flightlist @ 2026-12-01T17:38:19Z [search_observed] | bag: included_per_search_filter
- **Leg B:** XMN 2026-12-31 07:25 → HND 2026-12-31 19:50 | CA 1802 + CA 421 via PEK | €345 | flightlist @ 2026-12-01T17:42:49Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:38:19Z
- Savings vs cheapest valid through-ticket from AMS: €-305
- Costs: fare A AMS→XMN €508; fare B XMN→HND €345; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Xiamen (estimate) €30; local transport in Xiamen (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=XMN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=XMN&to=HND&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Xiamen (mainland_china) unverified — check official sources for your passport and dates
- Also seen: serpapi €877, flightlist €853

### 9. AMS → Xiamen (1 night, 21 h) → HND — airfare €853, est. trip €908

- **Leg A:** AMS 2026-12-28 20:35 → XMN 2026-12-30 11:30 | CZ 346 + CZ 8877 via PKX | €508 | flightlist @ 2026-12-01T17:38:19Z [search_observed] | bag: included_per_search_filter
- **Leg B:** XMN 2026-12-31 08:30 → HND 2026-12-31 19:50 | CA 4639 + CA 421 via PEK | €345 | flightlist @ 2026-12-01T17:42:49Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 63 h · status **search_observed** · freshness 2026-12-01T17:38:19Z
- Savings vs cheapest valid through-ticket from AMS: €-305
- Costs: fare A AMS→XMN €508; fare B XMN→HND €345; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Xiamen (estimate) €30; local transport in Xiamen (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=XMN&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=XMN&to=HND&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Xiamen (mainland_china) unverified — check official sources for your passport and dates
- Also seen: serpapi €877, flightlist €853

### 10. AMS → Hangzhou (1 night, 21.6 h) → NRT — airfare €868, est. trip €923

- **Leg A:** AMS 2026-12-28 20:35 → HGH 2026-12-30 10:35 | CZ 346 + CZ 8855 via PKX | €512 | flightlist @ 2026-12-01T17:39:58Z [search_observed] | bag: included_per_search_filter
- **Leg B:** HGH 2026-12-31 08:10 → NRT 2026-12-31 20:50 | HX 129 + HX 630 via HKG | €356 | flightlist @ 2026-12-01T17:44:45Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 64 h · status **search_observed** · freshness 2026-12-01T17:39:58Z
- Savings vs cheapest valid through-ticket from AMS: €-320
- Costs: fare A AMS→HGH €512; fare B HGH→NRT €356; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Hangzhou (estimate) €30; local transport in Hangzhou (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HGH&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=HGH&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Hangzhou (mainland_china) unverified — check official sources for your passport and dates
- Also seen: flightlist €868

### 11. AMS → Hangzhou (1 night, 22.8 h) → NRT — airfare €873, est. trip €928

- **Leg A:** AMS 2026-12-28 20:35 → HGH 2026-12-30 10:35 | CZ 346 + CZ 8855 via PKX | €512 | flightlist @ 2026-12-01T17:39:58Z [search_observed] | bag: included_per_search_filter
- **Leg B:** HGH 2026-12-31 09:25 → NRT 2026-12-31 21:30 | CA 149 + MM 628 via TPE | €361 | flightlist @ 2026-12-01T17:44:45Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 65 h · status **search_observed** · freshness 2026-12-01T17:39:58Z
- Savings vs cheapest valid through-ticket from AMS: €-325
- Costs: fare A AMS→HGH €512; fare B HGH→NRT €361; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Hangzhou (estimate) €30; local transport in Hangzhou (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HGH&depart_from=2026-12-28&depart_to=2026-12-28&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=HGH&to=NRT&depart_from=2026-12-31&depart_to=2026-12-31&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Hangzhou (mainland_china) unverified — check official sources for your passport and dates · leg B: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: flightlist €873

### 12. AMS → Taipei (1 night, 23.6 h) → NRT — airfare €882, est. trip €937

- **Leg A:** AMS 2026-12-24 14:30 → TPE 2026-12-25 17:40 | TK 1958 + TK 24 via IST | €734 | flightlist @ 2026-12-01T17:46:03Z [search_observed] | bag: included_per_search_filter
- **Leg B:** TPE 2026-12-26 17:15 → NRT 2026-12-26 21:30 | MM 628 nonstop | €148 | flightlist @ 2026-12-01T17:47:37Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 47 h · status **search_observed** · freshness 2026-12-01T17:46:03Z
- Savings vs cheapest valid through-ticket from AMS: €-334
- Costs: fare A AMS→TPE €734; fare B TPE→NRT €148; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Taipei (estimate) €30; local transport in Taipei (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=TPE&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=TPE&to=NRT&depart_from=2026-12-26&depart_to=2026-12-26&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Taipei (taiwan) unverified — check official sources for your passport and dates


## Alternate origin EIN (top 5 by trip cost; positioning cost shown separately)

### 1. EIN → Seoul (1 night, 24.4 h) → NRT — airfare €873, est. trip €928 (partial)

- **Leg A:** EIN 2026-12-20 15:00 → ICN 2026-12-21 14:50 | FR 5815 + TW 406 via FCO | €782 | flightlist @ 2026-12-01T17:50:17Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-22 15:15 → NRT 2026-12-22 17:40 | LJ 263 nonstop | €91 | flightlist @ 2026-12-01T17:46:38Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:46:38Z
- Savings vs cheapest valid through-ticket from EIN: €-85
- Costs: fare A EIN→ICN €782; fare B ICN→NRT €91; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to EIN (not set — add your own estimate in config) unknown; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=EIN&to=ICN&depart_from=2026-12-20&depart_to=2026-12-20&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-22&depart_to=2026-12-22&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · PARTIAL COST: origin positioning not set · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg A: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: flightlist €873, flightlist €873, flightlist €873

### 2. EIN → Seoul (1 night, 26.3 h) → NRT — airfare €873, est. trip €928 (partial)

- **Leg A:** EIN 2026-12-20 15:00 → ICN 2026-12-21 14:50 | FR 5815 + TW 406 via FCO | €782 | flightlist @ 2026-12-01T17:50:17Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-22 17:05 → NRT 2026-12-22 19:25 | LJ 271 nonstop | €91 | flightlist @ 2026-12-01T17:46:38Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:46:38Z
- Savings vs cheapest valid through-ticket from EIN: €-85
- Costs: fare A EIN→ICN €782; fare B ICN→NRT €91; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to EIN (not set — add your own estimate in config) unknown; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=EIN&to=ICN&depart_from=2026-12-20&depart_to=2026-12-20&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-22&depart_to=2026-12-22&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · PARTIAL COST: origin positioning not set · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg A: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: flightlist €873, flightlist €873, flightlist €873

### 3. EIN → Seoul (1 night, 19 h) → NRT — airfare €892, est. trip €947 (partial)

- **Leg A:** EIN 2026-12-20 15:00 → ICN 2026-12-21 14:50 | FR 5815 + TW 406 via FCO | €782 | flightlist @ 2026-12-01T17:50:17Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-22 09:50 → NRT 2026-12-22 12:15 | 7C 1183 nonstop | €110 | flightlist @ 2026-12-01T17:46:44Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 37 h · status **search_observed** · freshness 2026-12-01T17:46:44Z
- Savings vs cheapest valid through-ticket from EIN: €-104
- Costs: fare A EIN→ICN €782; fare B ICN→NRT €110; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to EIN (not set — add your own estimate in config) unknown; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=EIN&to=ICN&depart_from=2026-12-20&depart_to=2026-12-20&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-22&depart_to=2026-12-22&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · PARTIAL COST: origin positioning not set · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg A: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: flightlist €892

### 4. EIN → Seoul (1 night, 24 h) → NRT — airfare €895, est. trip €950 (partial)

- **Leg A:** EIN 2026-12-20 15:00 → ICN 2026-12-21 14:50 | FR 5815 + TW 406 via FCO | €782 | flightlist @ 2026-12-01T17:50:17Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-22 14:50 → NRT 2026-12-22 17:15 | 7C 1107 nonstop | €113 | flightlist @ 2026-12-01T17:46:44Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 42 h · status **search_observed** · freshness 2026-12-01T17:46:44Z
- Savings vs cheapest valid through-ticket from EIN: €-107
- Costs: fare A EIN→ICN €782; fare B ICN→NRT €113; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to EIN (not set — add your own estimate in config) unknown; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=EIN&to=ICN&depart_from=2026-12-20&depart_to=2026-12-20&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-22&depart_to=2026-12-22&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · PARTIAL COST: origin positioning not set · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg A: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: flightlist €895

### 5. EIN → Seoul (2 nights, 41.9 h) → NRT — airfare €874, est. trip €959 (partial)

- **Leg A:** EIN 2026-12-20 15:00 → ICN 2026-12-21 14:50 | FR 5815 + TW 406 via FCO | €782 | flightlist @ 2026-12-01T17:50:17Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-23 08:45 → NRT 2026-12-23 11:20 | YP 731 nonstop | €92 | flightlist @ 2026-12-01T17:46:38Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 60 h · status **search_observed** · freshness 2026-12-01T17:46:38Z
- Savings vs cheapest valid through-ticket from EIN: €-116
- Costs: fare A EIN→ICN €782; fare B ICN→NRT €92; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to EIN (not set — add your own estimate in config) unknown; 2 hotel night(s) in Seoul (estimate) €60; local transport in Seoul (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=EIN&to=ICN&depart_from=2026-12-20&depart_to=2026-12-20&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-23&depart_to=2026-12-23&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · PARTIAL COST: origin positioning not set · entry rules for Seoul (korea) unverified — check official sources for your passport and dates · leg A: multi-carrier itinerary: FlightList/Kiwi does not report whether this is one ticket or a self-transfer; check before buying
- Also seen: flightlist €874, flightlist €874, flightlist €874


## AMS only (top 5 by trip cost)

### 1. AMS → Seoul (1 night, 22 h) → NRT — airfare €611, est. trip €666

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 15:15 → NRT 2026-12-29 17:40 | LJ 263 nonstop | €107 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-63
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €107; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €612, flightlist €612, serpapi €623, serpapi €623, serpapi €622, flightlist €612, flightlist €612, flightlist €611

### 2. AMS → Seoul (1 night, 23.8 h) → NRT — airfare €628, est. trip €683

- **Leg A:** AMS 2026-12-27 15:05 → ICN 2026-12-28 17:15 | QR 274 + QR 858 via DOH | €504 | flightlist @ 2026-12-01T17:45:49Z [search_observed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-29 17:05 → NRT 2026-12-29 19:25 | LJ 271 nonstop | €124 | flightlist @ 2026-12-01T18:58:36Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:45:49Z
- Savings vs cheapest valid through-ticket from AMS: €-80
- Costs: fare A AMS→ICN €504; fare B ICN→NRT €124; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-29&depart_to=2026-12-29&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €630, flightlist €630, serpapi €641, serpapi €641, serpapi €639, flightlist €630, flightlist €630, flightlist €628

### 3. AMS → Seoul (1 night, 22 h) → NRT — airfare €634, est. trip €689

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 15:15 → NRT 2026-12-27 17:40 | LJ 263 nonstop | €123 | flightlist @ 2026-12-01T18:58:42Z [recently_refreshed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 43 h · status **recently_refreshed** · freshness 2026-12-01T18:58:39Z
- Savings vs cheapest valid through-ticket from AMS: €-86
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €123; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €639

### 4. AMS → Seoul (1 night, 24 h) → NRT — airfare €642, est. trip €697

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 17:15 → NRT 2026-12-27 19:40 | ZG 44 nonstop | €131 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 45 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-94
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €131; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €647

### 5. AMS → Seoul (1 night, 23.8 h) → NRT — airfare €643, est. trip €698

- **Leg A:** AMS 2026-12-25 15:05 → ICN 2026-12-26 17:15 | QR 274 + QR 858 via DOH | €511 | flightlist @ 2026-12-01T18:58:39Z [recently_refreshed] | bag: included_per_search_filter
- **Leg B:** ICN 2026-12-27 17:05 → NRT 2026-12-27 19:25 | LJ 271 nonstop | €132 | flightlist @ 2026-12-01T17:47:05Z [search_observed] | bag: included_per_search_filter
- Elapsed door-to-Tokyo: 44 h · status **search_observed** · freshness 2026-12-01T17:47:05Z
- Savings vs cheapest valid through-ticket from AMS: €-95
- Costs: fare A AMS→ICN €511; fare B ICN→NRT €132; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (included in fare per provider, weight unverified) €0; positioning to AMS (your estimate) €0; 1 hotel night(s) in Seoul (estimate) €30; local transport in Seoul (estimate) €25; food 1 day(s) (estimate, optional budget) €15
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=ICN&depart_from=2026-12-25&depart_to=2026-12-25&ref=mcp) · [B: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=ICN&to=NRT&depart_from=2026-12-27&depart_to=2026-12-27&ref=mcp)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · bag weight not reported by provider: confirm 23 kg allowance at checkout · entry rules for Seoul (korea) unverified — check official sources for your passport and dates
- Also seen: flightlist €648


## Incomplete or risky (baggage unknown or price stale/unavailable) — top 10 by airfare

### 1. AMS → Hong Kong (2 nights, 39 h) → NRT — airfare €469, est. trip €594

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-27 14:00 → NRT 2026-12-27 19:05 | UO 650 nonstop | €135 | serpapi @ 2026-12-01T17:55:07Z [stale] | bag: unknown
- Elapsed door-to-Tokyo: 63 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €9
- Costs: fare A AMS→HKG €334; fare B HKG→NRT €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 2 hotel night(s) in Hong Kong (estimate) €60; local transport in Hong Kong (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhojEgoyMDI2LTEyLTI3KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm · leg B: refresh failed or not attempted (budget/provider) — price is from the original observation
- Also seen: flightlist €469, flightlist €469, flightlist €469

### 2. AMS → Hong Kong (2 nights, 39.9 h) → NRT — airfare €469, est. trip €594

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-27 14:55 → NRT 2026-12-27 20:00 | UO 652 nonstop | €135 | serpapi @ 2026-12-01T17:55:07Z [stale] | bag: unknown
- Elapsed door-to-Tokyo: 63 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €9
- Costs: fare A AMS→HKG €334; fare B HKG→NRT €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 2 hotel night(s) in Hong Kong (estimate) €60; local transport in Hong Kong (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhojEgoyMDI2LTEyLTI3KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm · leg B: refresh failed or not attempted (budget/provider) — price is from the original observation
- Also seen: flightlist €469, flightlist €469, flightlist €469

### 3. AMS → Hong Kong (2 nights, 42.9 h) → HND — airfare €469, est. trip €594

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-27 17:55 → HND 2026-12-27 22:45 | UO 622 nonstop | €135 | serpapi @ 2026-12-01T18:54:21Z [stale] | bag: unknown
- Elapsed door-to-Tokyo: 66 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €9
- Costs: fare A AMS→HKG €334; fare B HKG→HND €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 2 hotel night(s) in Hong Kong (estimate) €60; local transport in Hong Kong (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhosEgoyMDI2LTEyLTI3KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRyBwgBEgNITkRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm · leg B: refresh failed or not attempted (budget/provider) — price is from the original observation
- Also seen: flightlist €469

### 4. AMS → Hong Kong (2 nights, 44.9 h) → HND — airfare €469, est. trip €594

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-27 19:55 → HND 2026-12-28 00:45 | UO 628 nonstop | €135 | serpapi @ 2026-12-01T18:54:21Z [search_observed] | bag: unknown
- Elapsed door-to-Tokyo: 68 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €9
- Costs: fare A AMS→HKG €334; fare B HKG→HND €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 2 hotel night(s) in Hong Kong (estimate) €60; local transport in Hong Kong (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhosEgoyMDI2LTEyLTI3KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRyBwgBEgNITkRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm
- Also seen: flightlist €469

### 5. AMS → Hong Kong (2 nights, 48.9 h) → HND — airfare €469, est. trip €594

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-27 23:55 → HND 2026-12-28 04:45 | UO 624 nonstop | €135 | serpapi @ 2026-12-01T18:54:21Z [search_observed] | bag: unknown
- Elapsed door-to-Tokyo: 72 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €9
- Costs: fare A AMS→HKG €334; fare B HKG→HND €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 2 hotel night(s) in Hong Kong (estimate) €60; local transport in Hong Kong (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhosEgoyMDI2LTEyLTI3KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRyBwgBEgNITkRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm
- Also seen: flightlist €469

### 6. AMS → Hong Kong (3 nights, 63 h) → NRT — airfare €469, est. trip €624

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-28 14:00 → NRT 2026-12-28 19:05 | UO 650 nonstop | €135 | serpapi @ 2026-12-01T17:55:08Z [search_observed] | bag: unknown
- Elapsed door-to-Tokyo: 87 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €-21
- Costs: fare A AMS→HKG €334; fare B HKG→NRT €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 3 hotel night(s) in Hong Kong (estimate) €90; local transport in Hong Kong (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhojEgoyMDI2LTEyLTI4KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm
- Also seen: flightlist €469, flightlist €469, flightlist €469

### 7. AMS → Hong Kong (3 nights, 68.9 h) → HND — airfare €469, est. trip €624

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-28 19:55 → HND 2026-12-29 00:45 | UO 628 nonstop | €135 | serpapi @ 2026-12-01T18:55:40Z [search_observed] | bag: unknown
- Elapsed door-to-Tokyo: 92 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €-21
- Costs: fare A AMS→HKG €334; fare B HKG→HND €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 3 hotel night(s) in Hong Kong (estimate) €90; local transport in Hong Kong (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhosEgoyMDI2LTEyLTI4KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRyBwgBEgNITkRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm
- Also seen: flightlist €469

### 8. AMS → Hong Kong (3 nights, 72.9 h) → HND — airfare €469, est. trip €624

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-28 23:55 → HND 2026-12-29 04:45 | UO 624 nonstop | €135 | serpapi @ 2026-12-01T18:55:40Z [search_observed] | bag: unknown
- Elapsed door-to-Tokyo: 96 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €-21
- Costs: fare A AMS→HKG €334; fare B HKG→HND €135; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 3 hotel night(s) in Hong Kong (estimate) €90; local transport in Hong Kong (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhosEgoyMDI2LTEyLTI4KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRyBwgBEgNITkRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm
- Also seen: flightlist €469

### 9. AMS → Hong Kong (2 nights, 26.2 h) → NRT — airfare €475, est. trip €600

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-27 01:10 → NRT 2026-12-27 06:20 | GK 28 nonstop | €141 | serpapi @ 2026-12-01T18:54:21Z [search_observed] | bag: unknown
- Elapsed door-to-Tokyo: 50 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €3
- Costs: fare A AMS→HKG €334; fare B HKG→NRT €141; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 2 hotel night(s) in Hong Kong (estimate) €60; local transport in Hong Kong (estimate) €25; food 2 day(s) (estimate, optional budget) €30
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhosEgoyMDI2LTEyLTI3KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRyBwgBEgNITkRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm
- Also seen: flightlist €538, flightlist €538, flightlist €490, flightlist €538, flightlist €538, flightlist €490, flightlist €475

### 10. AMS → Hong Kong (3 nights, 50.2 h) → NRT — airfare €475, est. trip €630

- **Leg A:** AMS 2026-12-24 20:35 → HKG 2026-12-25 23:00 | CZ 346 + CZ 5009 via PKX | €334 | flightlist @ 2026-12-01T17:46:17Z [stale] | bag: included_per_search_filter
- **Leg B:** HKG 2026-12-28 01:10 → NRT 2026-12-28 06:20 | GK 28 nonstop | €141 | serpapi @ 2026-12-01T17:55:08Z [search_observed] | bag: unknown
- Elapsed door-to-Tokyo: 74 h · status **stale** · freshness 2026-12-01T17:46:17Z
- Savings vs cheapest valid through-ticket from AMS: €-27
- Costs: fare A AMS→HKG €334; fare B HKG→NRT €141; checked bag leg A (included in fare per provider, weight unverified) €0; checked bag leg B (ESTIMATE — fee/weight unknown) €40; positioning to AMS (your estimate) €0; 3 hotel night(s) in Hong Kong (estimate) €90; local transport in Hong Kong (estimate) €25; food 3 day(s) (estimate, optional budget) €45
- Links: [A: FlightList (books via Kiwi.com)](https://www.flightlist.io/?from=AMS&to=HKG&depart_from=2026-12-24&depart_to=2026-12-24&ref=mcp) · [B: Google Flights results (from SerpApi metadata)](https://www.google.com/travel/flights?hl=en&gl=nl&curr=EUR&tfs=CBwQAhojEgoyMDI2LTEyLTI4KAFg0AVqBwgBEgNIS0dyBwgBEgNOUlRAAUgBagIQAXABmAEC&tfu=EgIIAg)
- Flags: SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either · BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed · entry rules for Hong Kong (hong_kong) unverified — check official sources for your passport and dates · leg A: not in refreshed top results (list truncated) — could not re-confirm
- Also seen: flightlist €522, flightlist €522, flightlist €475, flightlist €522, flightlist €522, flightlist €475, flightlist €475


## Join statistics

Quotes seen: leg A 1629, leg B 1874, baseline 259. Pairs considered: 256276. Valid combinations: 39060.

Rejections: b_departs_before_a_arrives=122147, nights_out_of_range=68785, gap_too_short=11723, b_airport_change_within_ticket=727, after_arrival_deadline=322, a_airport_change_within_ticket=10

Refresh: attempted 24 legs, refreshed 17, price changed 4, unavailable 0, stale 7. AMS→ICN 2026-12-25T15:05: 516 → 511 EUR; PKX→HND 2026-12-29T09:45: 218 → 223 EUR; AMS→PKX 2026-12-28T15:05: 476 → 473 EUR; PEK→HND 2026-12-30T15:25: 232 → 234 EUR

## Coverage

- flightlist/baseline: ok=22, truncated=22
- flightlist/leg_a: ok=182, truncated=143, no_results=2
- flightlist/leg_b: ok=151, truncated=151
- serpapi/leg_a: skipped_no_viable_route=2, ok=38, no_results=8
- serpapi/baseline: ok=7
- serpapi/leg_b: ok=48

| provider | task | route | window | status | results | of | truncated | cache |
|---|---|---|---|---|---|---|---|---|
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-20..2026-12-29 | ok | 10 | 370 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-20 | ok | 10 | 121 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-21 | ok | 10 | 142 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-22 | ok | 10 | 155 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-23 | ok | 10 | 132 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-24 | ok | 10 | 143 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-25 | ok | 10 | 117 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-26 | ok | 10 | 134 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-27 | ok | 10 | 126 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-28 | ok | 10 | 149 | yes | hit |
| flightlist | BASE:AMS>TYO | AMS→NRT,HND | 2026-12-29 | ok | 10 | 119 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-20..2026-12-29 | ok | 10 | 148 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-20 | ok | 10 | 61 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-21 | ok | 10 | 71 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-22 | ok | 10 | 55 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-23 | ok | 10 | 58 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-24 | ok | 10 | 65 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-25 | ok | 10 | 61 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-26 | ok | 10 | 60 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-27 | ok | 10 | 65 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-28 | ok | 10 | 65 | yes | hit |
| flightlist | A:AMS>Beijing | AMS→PEK,PKX | 2026-12-29 | ok | 10 | 56 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-20..2026-12-29 | ok | 10 | 351 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-20 | ok | 10 | 59 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-21 | ok | 10 | 42 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-22 | ok | 10 | 57 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-23 | ok | 10 | 64 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-24 | ok | 10 | 70 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-25 | ok | 10 | 51 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-26 | ok | 10 | 47 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-27 | ok | 10 | 56 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-28 | ok | 10 | 44 | yes | hit |
| flightlist | A:AMS>Shanghai | AMS→PVG,SHA | 2026-12-29 | ok | 10 | 41 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-20..2026-12-29 | ok | 10 | 95 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-20 | ok | 10 | 17 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-21 | ok | 10 | 15 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-22 | ok | 10 | 11 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-23 | ok | 10 | 32 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-25 | ok | 10 | 26 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-26 | ok | 10 | 23 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-27 | ok | 10 | 11 | yes | hit |
| flightlist | A:AMS>Xiamen | AMS→XMN | 2026-12-28 | ok | 10 | 23 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-20..2026-12-29 | ok | 10 | 100 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-20 | ok | 10 | 34 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-21 | ok | 10 | 31 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-22 | ok | 10 | 31 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-23 | ok | 10 | 39 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-24 | ok | 10 | 26 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-25 | ok | 10 | 39 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-26 | ok | 10 | 30 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-27 | ok | 10 | 35 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-28 | ok | 10 | 32 | yes | hit |
| flightlist | A:AMS>Guangzhou | AMS→CAN | 2026-12-29 | ok | 10 | 31 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-20..2026-12-29 | ok | 10 | 47 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-20 | ok | 10 | 26 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-21 | ok | 10 | 26 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-22 | ok | 10 | 24 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-23 | ok | 10 | 28 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-24 | ok | 10 | 16 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-25 | ok | 10 | 27 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-26 | ok | 10 | 20 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-27 | ok | 10 | 23 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-28 | ok | 10 | 19 | yes | hit |
| flightlist | A:AMS>Shenzhen | AMS→SZX | 2026-12-29 | ok | 10 | 17 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-20..2026-12-29 | ok | 10 | 86 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-20 | ok | 10 | 35 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-21 | ok | 10 | 34 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-22 | ok | 10 | 43 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-23 | ok | 10 | 41 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-24 | ok | 10 | 39 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-25 | ok | 10 | 34 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-26 | ok | 10 | 41 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-27 | ok | 10 | 41 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-28 | ok | 10 | 35 | yes | hit |
| flightlist | A:AMS>Chengdu | AMS→TFU,CTU | 2026-12-29 | ok | 10 | 32 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-20..2026-12-29 | ok | 10 | 96 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-20 | ok | 10 | 20 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-21 | ok | 10 | 24 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-22 | ok | 10 | 26 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-23 | ok | 10 | 24 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-24 | ok | 10 | 25 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-25 | ok | 10 | 22 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-26 | ok | 10 | 26 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-27 | ok | 10 | 21 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-28 | ok | 10 | 18 | yes | hit |
| flightlist | A:AMS>Chongqing | AMS→CKG | 2026-12-29 | ok | 10 | 15 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-20..2026-12-29 | ok | 10 | 76 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-20 | ok | 10 | 22 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-21 | ok | 10 | 19 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-22 | ok | 10 | 28 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-23 | ok | 10 | 23 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-24 | ok | 10 | 24 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-25 | ok | 10 | 21 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-26 | ok | 10 | 22 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-27 | ok | 10 | 23 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-28 | ok | 10 | 20 | yes | hit |
| flightlist | A:AMS>Hangzhou | AMS→HGH | 2026-12-29 | ok | 10 | 18 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-20..2026-12-29 | ok | 10 | 57 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-20 | ok | 10 | 17 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-21 | ok | 10 | 14 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-22 | ok | 10 | 14 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-23 | ok | 10 | 18 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-24 | ok | 10 | 12 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-25 | ok | 10 | 17 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-26 | ok | 10 | 21 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-27 | ok | 10 | 20 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-28 | ok | 10 | 20 | yes | hit |
| flightlist | A:AMS>Qingdao | AMS→TAO | 2026-12-29 | ok | 10 | 17 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 339 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-21 | ok | 10 | 74 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-22 | ok | 10 | 76 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-23 | ok | 10 | 74 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-24 | ok | 10 | 63 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-25 | ok | 10 | 94 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-26 | ok | 10 | 84 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-27 | ok | 10 | 71 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-28 | ok | 10 | 87 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-29 | ok | 10 | 84 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-30 | ok | 10 | 73 | yes | hit |
| flightlist | B:Beijing>TYO | PEK,PKX→NRT,HND | 2026-12-31 | ok | 10 | 70 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 332 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-21 | ok | 10 | 89 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-22 | ok | 10 | 89 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-23 | ok | 10 | 91 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-24 | ok | 10 | 83 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-25 | ok | 10 | 83 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-26 | ok | 10 | 93 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-27 | ok | 10 | 77 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-28 | ok | 10 | 76 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-29 | ok | 10 | 79 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-30 | ok | 10 | 69 | yes | hit |
| flightlist | B:Shanghai>TYO | PVG,SHA→NRT,HND | 2026-12-31 | ok | 10 | 79 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 173 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-21 | ok | 10 | 43 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-22 | ok | 10 | 58 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-23 | ok | 10 | 45 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-24 | ok | 10 | 48 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-25 | ok | 10 | 40 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-26 | ok | 10 | 41 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-27 | ok | 10 | 47 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-28 | ok | 10 | 44 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-29 | ok | 10 | 47 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-30 | ok | 10 | 51 | yes | hit |
| flightlist | B:Xiamen>TYO | XMN→NRT,HND | 2026-12-31 | ok | 10 | 49 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 271 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-21 | ok | 10 | 65 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-22 | ok | 10 | 59 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-23 | ok | 10 | 73 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-24 | ok | 10 | 71 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-25 | ok | 10 | 74 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-26 | ok | 10 | 69 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-27 | ok | 10 | 64 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-28 | ok | 10 | 71 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-29 | ok | 10 | 65 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-30 | ok | 10 | 59 | yes | hit |
| flightlist | B:Guangzhou>TYO | CAN→NRT,HND | 2026-12-31 | ok | 10 | 67 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 246 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-21 | ok | 10 | 48 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-22 | ok | 10 | 60 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-23 | ok | 10 | 59 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-24 | ok | 10 | 56 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-25 | ok | 10 | 55 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-26 | ok | 10 | 57 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-27 | ok | 10 | 64 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-28 | ok | 10 | 54 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-29 | ok | 10 | 63 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-30 | ok | 10 | 54 | yes | hit |
| flightlist | B:Shenzhen>TYO | SZX→NRT,HND | 2026-12-31 | ok | 10 | 53 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 248 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-21 | ok | 10 | 63 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-22 | ok | 10 | 81 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-23 | ok | 10 | 59 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-24 | ok | 10 | 77 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-25 | ok | 10 | 72 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-26 | ok | 10 | 85 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-27 | ok | 10 | 75 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-28 | ok | 10 | 65 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-29 | ok | 10 | 81 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-30 | ok | 10 | 67 | yes | hit |
| flightlist | B:Chengdu>TYO | TFU,CTU→NRT,HND | 2026-12-31 | ok | 10 | 79 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 178 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-21 | ok | 10 | 47 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-22 | ok | 10 | 44 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-23 | ok | 10 | 44 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-24 | ok | 10 | 47 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-25 | ok | 10 | 42 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-26 | ok | 10 | 48 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-27 | ok | 10 | 47 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-28 | ok | 10 | 48 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-29 | ok | 10 | 49 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-30 | ok | 10 | 50 | yes | hit |
| flightlist | B:Chongqing>TYO | CKG→NRT,HND | 2026-12-31 | ok | 10 | 53 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 237 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-21 | ok | 10 | 44 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-22 | ok | 10 | 57 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-23 | ok | 10 | 42 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-24 | ok | 10 | 44 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-25 | ok | 10 | 51 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-26 | ok | 10 | 51 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-27 | ok | 10 | 53 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-28 | ok | 10 | 54 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-29 | ok | 10 | 57 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-30 | ok | 10 | 49 | yes | hit |
| flightlist | B:Hangzhou>TYO | HGH→NRT,HND | 2026-12-31 | ok | 10 | 53 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 361 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-21 | ok | 10 | 72 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-22 | ok | 10 | 76 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-23 | ok | 10 | 77 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-24 | ok | 10 | 66 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-25 | ok | 10 | 76 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-26 | ok | 10 | 76 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-27 | ok | 10 | 78 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-28 | ok | 10 | 63 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-29 | ok | 10 | 76 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-30 | ok | 10 | 75 | yes | hit |
| flightlist | B:Qingdao>TYO | TAO→NRT,HND | 2026-12-31 | ok | 10 | 61 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-20..2026-12-29 | ok | 10 | 253 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-20 | ok | 10 | 46 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-21 | ok | 10 | 47 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-22 | ok | 10 | 41 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-23 | ok | 10 | 46 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-24 | ok | 10 | 40 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-25 | ok | 10 | 50 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-26 | ok | 10 | 46 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-27 | ok | 10 | 48 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-28 | ok | 10 | 52 | yes | hit |
| flightlist | A:AMS>Seoul | AMS→ICN,GMP | 2026-12-29 | ok | 10 | 41 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-20..2026-12-29 | ok | 10 | 164 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-20 | ok | 10 | 36 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-21 | ok | 10 | 44 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-22 | ok | 10 | 40 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-23 | ok | 10 | 46 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-24 | ok | 10 | 37 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-25 | ok | 10 | 40 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-26 | ok | 10 | 42 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-27 | ok | 10 | 44 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-28 | ok | 10 | 43 | yes | hit |
| flightlist | A:AMS>Taipei | AMS→TPE,TSA | 2026-12-29 | ok | 10 | 48 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-20..2026-12-29 | ok | 10 | 178 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-20 | ok | 10 | 47 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-21 | ok | 10 | 36 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-22 | ok | 10 | 39 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-23 | ok | 10 | 42 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-24 | ok | 10 | 44 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-25 | ok | 10 | 44 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-26 | ok | 10 | 41 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-27 | ok | 10 | 49 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-28 | ok | 10 | 48 | yes | hit |
| flightlist | A:AMS>Hong Kong | AMS→HKG | 2026-12-29 | ok | 10 | 41 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 498 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-21 | ok | 10 | 128 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-22 | ok | 10 | 125 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-23 | ok | 10 | 133 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-24 | ok | 10 | 139 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-25 | ok | 10 | 125 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-26 | ok | 10 | 128 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-27 | ok | 10 | 127 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-28 | ok | 10 | 126 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-29 | ok | 10 | 138 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-30 | ok | 10 | 145 | yes | hit |
| flightlist | B:Seoul>TYO | ICN,GMP→NRT,HND | 2026-12-31 | ok | 10 | 150 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 484 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-21 | ok | 10 | 127 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-22 | ok | 10 | 120 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-23 | ok | 10 | 125 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-24 | ok | 10 | 113 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-25 | ok | 10 | 123 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-26 | ok | 10 | 122 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-27 | ok | 10 | 125 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-28 | ok | 10 | 120 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-29 | ok | 10 | 119 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-30 | ok | 10 | 122 | yes | hit |
| flightlist | B:Taipei>TYO | TPE,TSA→NRT,HND | 2026-12-31 | ok | 10 | 120 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-21..2026-12-31 | ok | 10 | 242 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-21 | ok | 10 | 65 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-22 | ok | 10 | 73 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-23 | ok | 10 | 64 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-24 | ok | 10 | 74 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-25 | ok | 10 | 64 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-26 | ok | 10 | 80 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-27 | ok | 10 | 72 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-28 | ok | 10 | 72 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-29 | ok | 10 | 80 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-30 | ok | 10 | 81 | yes | hit |
| flightlist | B:Hong Kong>TYO | HKG→NRT,HND | 2026-12-31 | ok | 10 | 76 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-20..2026-12-29 | ok | 10 | 70 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-20 | ok | 10 | 54 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-21 | ok | 10 | 48 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-22 | ok | 10 | 24 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-23 | ok | 10 | 29 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-24 | ok | 10 | 26 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-25 | ok | 10 | 18 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-26 | ok | 10 | 50 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-27 | ok | 10 | 45 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-28 | ok | 10 | 46 | yes | hit |
| flightlist | BASE:EIN>TYO | EIN→NRT,HND | 2026-12-29 | ok | 10 | 26 | yes | hit |
| flightlist | A:EIN>Beijing | EIN→PEK,PKX | 2026-12-20..2026-12-29 | ok | 10 | 25 | yes | hit |
| flightlist | A:EIN>Shanghai | EIN→PVG,SHA | 2026-12-20..2026-12-29 | ok | 10 | 25 | yes | hit |
| flightlist | A:EIN>Xiamen | EIN→XMN | 2026-12-20..2026-12-29 | no_results | 0 | 0 |  | hit |
| flightlist | A:EIN>Guangzhou | EIN→CAN | 2026-12-20..2026-12-29 | ok | 8 | 8 |  | hit |
| flightlist | A:EIN>Shenzhen | EIN→SZX | 2026-12-20..2026-12-29 | ok | 7 | 7 |  | hit |
| flightlist | A:EIN>Chengdu | EIN→TFU,CTU | 2026-12-20..2026-12-29 | ok | 2 | 2 |  | hit |
| flightlist | A:EIN>Chongqing | EIN→CKG | 2026-12-20..2026-12-29 | ok | 6 | 6 |  | hit |
| flightlist | A:EIN>Hangzhou | EIN→HGH | 2026-12-20..2026-12-29 | ok | 1 | 1 |  | hit |
| flightlist | A:EIN>Qingdao | EIN→TAO | 2026-12-20..2026-12-29 | no_results | 0 | 0 |  | hit |
| flightlist | A:EIN>Seoul | EIN→ICN,GMP | 2026-12-20..2026-12-29 | ok | 10 | 21 | yes | hit |
| flightlist | A:EIN>Taipei | EIN→TPE,TSA | 2026-12-20..2026-12-29 | ok | 10 | 10 |  | hit |
| flightlist | A:EIN>Hong Kong | EIN→HKG | 2026-12-20..2026-12-29 | ok | 4 | 4 |  | hit |
| serpapi | A:EIN>XMN | EIN→XMN | 2026-12-20..2026-12-29 | skipped_no_viable_route | 0 | ? |  | n/a |
| serpapi | A:EIN>TAO | EIN→TAO | 2026-12-20..2026-12-29 | skipped_no_viable_route | 0 | ? |  | n/a |
| serpapi | BASE:AMS>NRT | AMS→NRT | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | BASE:AMS>HND | AMS→HND | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>PEK | AMS→PEK | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>PKX | AMS→PKX | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>PVG | AMS→PVG | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>SHA | AMS→SHA | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>XMN | AMS→XMN | 2026-12-20..2026-12-29 | ok | 10 | ? |  | miss |
| serpapi | A:AMS>CAN | AMS→CAN | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>SZX | AMS→SZX | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>TFU | AMS→TFU | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>CTU | AMS→CTU | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>CKG | AMS→CKG | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>HGH | AMS→HGH | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:AMS>TAO | AMS→TAO | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | B:PEK>NRT | PEK→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:PEK>HND | PEK→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:PKX>NRT | PKX→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:PKX>HND | PKX→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:PVG>NRT | PVG→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:PVG>HND | PVG→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:SHA>NRT | SHA→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:SHA>HND | SHA→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:XMN>NRT | XMN→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:XMN>HND | XMN→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:CAN>NRT | CAN→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:CAN>HND | CAN→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:SZX>NRT | SZX→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:SZX>HND | SZX→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:TFU>NRT | TFU→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:TFU>HND | TFU→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:CTU>NRT | CTU→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:CTU>HND | CTU→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:CKG>NRT | CKG→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:CKG>HND | CKG→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:HGH>NRT | HGH→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:HGH>HND | HGH→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:TAO>NRT | TAO→NRT | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | B:TAO>HND | TAO→HND | 2026-12-21..2026-12-31 | ok | 11 | ? |  | hit |
| serpapi | BASE:EIN>NRT | EIN→NRT | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | BASE:EIN>HND | EIN→HND | 2026-12-20..2026-12-29 | ok | 10 | ? |  | hit |
| serpapi | A:EIN>PEK | EIN→PEK | 2026-12-20..2026-12-29 | ok | 5 | ? |  | hit |
| serpapi | A:EIN>PKX | EIN→PKX | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | hit |
| serpapi | A:EIN>PVG | EIN→PVG | 2026-12-20..2026-12-29 | ok | 8 | ? |  | hit |
| serpapi | A:EIN>SHA | EIN→SHA | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | hit |
| serpapi | A:EIN>CAN | EIN→CAN | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | hit |
| serpapi | A:EIN>SZX | EIN→SZX | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | hit |
| serpapi | A:EIN>TFU | EIN→TFU | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | miss |
| serpapi | A:EIN>CTU | EIN→CTU | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | miss |
| serpapi | A:EIN>CKG | EIN→CKG | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | miss |
| serpapi | A:EIN>HGH | EIN→HGH | 2026-12-20..2026-12-29 | no_results | 0 | ? |  | miss |
| flightlist | REFRESH:AMS>HKG | AMS→HKG | 2026-12-24 | ok | 10 | 45 | yes | miss |
| flightlist | REFRESH:AMS>ICN | AMS→ICN | 2026-12-27 | ok | 10 | 44 | yes | miss |
| flightlist | REFRESH:ICN>NRT | ICN→NRT | 2026-12-29 | ok | 10 | 58 | yes | miss |
| flightlist | REFRESH:AMS>ICN | AMS→ICN | 2026-12-25 | ok | 10 | 50 | yes | miss |
| flightlist | REFRESH:ICN>NRT | ICN→NRT | 2026-12-27 | ok | 10 | 54 | yes | miss |
| flightlist | REFRESH:AMS>PVG | AMS→PVG | 2026-12-25 | ok | 10 | 41 | yes | miss |
| flightlist | REFRESH:AMS>PVG | AMS→PVG | 2026-12-24 | ok | 10 | 51 | yes | miss |
| flightlist | REFRESH:AMS>SHA | AMS→SHA | 2026-12-28 | ok | 10 | 46 | yes | miss |
| flightlist | REFRESH:PVG>NRT | PVG→NRT | 2026-12-31 | ok | 10 | 46 | yes | miss |
| flightlist | REFRESH:AMS>PKX | AMS→PKX | 2026-12-27 | ok | 10 | 27 | yes | miss |
| flightlist | REFRESH:PKX>HND | PKX→HND | 2026-12-29 | ok | 10 | 17 | yes | miss |
| flightlist | REFRESH:AMS>PKX | AMS→PKX | 2026-12-28 | ok | 10 | 24 | yes | miss |
| flightlist | REFRESH:PKX>HND | PKX→HND | 2026-12-30 | ok | 10 | 15 | yes | miss |
| flightlist | REFRESH:PEK>HND | PEK→HND | 2026-12-30 | ok | 10 | 40 | yes | miss |
| flightlist | REFRESH:AMS>XMN | AMS→XMN | 2026-12-28 | ok | 10 | 22 | yes | miss |
| flightlist | REFRESH:AMS>HGH | AMS→HGH | 2026-12-28 | ok | 10 | 18 | yes | miss |
| flightlist | REFRESH:HGH>HND | HGH→HND | 2026-12-30 | ok | 10 | 35 | yes | miss |

_(Single-day split queries that returned complete results are omitted from this table; see the JSON export for every request.)_

## Not searched

- Origins other than AMS/EIN (by instruction). Optional stopover cities disabled in config: Nanjing, Fuzhou, Wuhan, Xi'an, Kunming.
- Return flights (January) — optional, not requested for this scan.
- Leg-A itineraries with more than 1 connection(s), and anything beyond each provider's top-10/featured results. This is not a global minimum.

## Before buying (checklist)

1. Re-open both legs on the seller/airline page; confirm the payment-page total.
2. Confirm checked-bag allowance (weight) and fee on **both** tickets.
3. Check entry/transit rules for the stopover country and Japan for your passport and exact dates (the China visa-exemption notice is dated and runs through 31 Dec 2026).
4. Consider changeable fares: separate tickets give no protection if leg A is late.
5. Only then buy — leg B is not protected by leg A's airline.