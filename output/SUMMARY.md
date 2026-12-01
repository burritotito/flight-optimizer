# Scan summary — 1 December 2026

Read-only search for AMS/EIN → Tokyo (NRT/HND), departing 20–29 Dec 2026, arriving by 31 Dec, with a
1–3 night stopover in Asia, 1 checked bag, EUR, 1 adult economy. **Nothing was booked.** All prices are
*observed search results* from 1 Dec 2026 17:35–19:00 UTC, not checkout-confirmed fares.

Full report: [`latest.md`](latest.md) (run `2026-12-01185750-23861b`). FlightList-only run:
[`scan-2026-12-01173550-dfa048.md`](scan-2026-12-01173550-dfa048.md). CSV/JSON exports alongside.

## Bottom line

* **Conventional through-ticket baseline (AMS): €603** — CZ 346 + CZ 5009 + GK 28, 24 Dec 20:35 → NRT 26 Dec
  06:20 (FlightList/Kiwi, 1 bag requested). Next: €604 CZ via CAN (27 Dec), €614 MU via PVG (28 Dec).
  Google Flights' own cheapest through-tickets were higher (€684 AMS→HND, €763 AMS→NRT, bags not included).
* **No stopover route is clearly cheaper once hotel and local transport are counted.** The airfare can be
  lower, but 1–3 nights' estimated costs (€30/night + €25 transport) cancel the difference.
* **Mainland China does not beat the baseline this week.** Best: Shanghai, €669 airfare / €739 est. trip,
  both legs re-confirmed on refresh (CZ 346+CZ 8879 28 Dec → PVG; CA 929 PVG→NRT 31 Dec 09:40).
  China→Tokyo legs cost €125–€340, which is the main obstacle.

## Best observed combinations (AMS)

| | Route | Airfare | Est. trip | Status / caveat |
|---|---|---|---|---|
| Lowest airfare | AMS→**Hong Kong** 2n→NRT/HND: CZ 346+CZ 5009 (24 Dec, €334, FlightList) + UO/GK HKG→Tokyo 27 Dec (€135–141, SerpApi) | **€469–475** | €594–600 | ⚠ €334 leg **not found on Google Flights** (cheapest there €643) and **not re-confirmed** on the final refresh: likely a Kiwi-only / separate-ticket fare. HKG→Tokyo bag fee unknown. |
| Best fully-observed | AMS→**Seoul** 1n→NRT: QR 274+QR 858 27 Dec (€504) + LJ 263 29 Dec 15:15 (€107) | €611 | €666 | Both legs FlightList with bag; QR leg verified on Google Flights (€515). |
| Best mainland China | AMS→**Shanghai** 1n→NRT: CZ 346+CZ 8879 28 Dec (€455) + CA 929 31 Dec (€214) | €669 | €739 | Both legs recently refreshed. Arrives Tokyo 31 Dec (deadline day). |
| Mainland, cheapest airfare | AMS→Shanghai 1n→HND: QR 274+QR 872 25 Dec (€497) + 9C 8515 27 Dec (€125, SerpApi) | €622 | €717 | Spring Airlines leg: bag fee unknown (low-cost carrier, likely extra). |

Eindhoven: best through-ticket €843, best stopover €873 airfare (via Seoul) — not competitive with AMS
(positioning cost not included; set `origin_positioning_estimate_eur.EIN` to add it).

## Independent verification (SerpApi / Google Flights vs FlightList)

Most FlightList legs were seen on Google Flights at similar prices (QR AMS→PVG/PKX/ICN within €0–11;
regional legs within ±€40). The notable exception is the €334 AMS→HKG CZ connection (not on Google Flights).
See the verification table in `latest.md`.

## Coverage and budget

* FlightList: 337 live calls (free), 38 route tasks; every window that hit the top-10 cap was re-queried per
  day (130/169 leg-A and all leg-B windows were truncated → split). Guangzhou (CAN) could not be resolved by
  FlightList's location search in the first run and is covered by SerpApi.
* SerpApi (hosted MCP, Bearer auth via network secret): **100 credits used in total** (1 smoke test + 90 main
  run + 9 replay after a crash in the booking-options step, since fixed). Remaining ≈ 150 (249 reported after the smoke test, minus 99).
  Quota cannot be read through the MCP server; the cap was set from the dashboard figure you gave.
* Calendar grid: AMS→12 mainland China airports, those airports→NRT/HND, AMS→Tokyo baseline, plus EIN
  routes where FlightList found itineraries. Seoul/Taipei/HK calendars not bought (FlightList covers them).
* Not searched: other origins, return flights, >1 connection per leg, Osaka/Nagoya alternatives,
  optional cities (Nanjing, Fuzhou, Wuhan, Xi'an, Kunming). Results are not a global minimum.

## Before buying anything

1. Re-open both legs on the seller/airline site and confirm the payment-page total **with a 23 kg bag**.
2. For the €334 CZ fare: check whether it is one ticket or two (self-transfer at PKX) on Kiwi.
3. Check entry rules for the stopover (China visa-exemption notice is dated through 31 Dec 2026; Hong Kong
   and Korea have their own rules) and Japan.
4. Separate tickets: leg B is not protected if leg A is late — prefer longer stopovers/changeable fares.
