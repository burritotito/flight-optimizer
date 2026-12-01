import { createHash } from 'node:crypto';
import type { Config, StopoverCityConfig } from '../config.js';
import { enabledCities } from '../config.js';
import { daysBetween, hoursBetween, localDateAt } from '../domain/dates.js';
import { toMinor } from '../domain/money.js';
import type { Baseline, Combination, CostLine, FlightQuote, PriceStatus } from '../domain/types.js';

export type RejectReason =
  | 'a_not_stopover_city'
  | 'a_missing_timestamps'
  | 'a_outside_departure_window'
  | 'a_too_many_connections'
  | 'a_too_long'
  | 'a_self_transfer'
  | 'a_airport_change_within_ticket'
  | 'b_missing_timestamps'
  | 'b_not_to_destination'
  | 'b_too_many_connections'
  | 'b_too_long'
  | 'b_self_transfer'
  | 'b_airport_change_within_ticket'
  | 'b_departs_before_a_arrives'
  | 'nights_out_of_range'
  | 'gap_too_short'
  | 'gap_too_long'
  | 'airport_change_not_allowed'
  | 'after_arrival_deadline'
  | 'currency_mismatch'
  | 'leg_unavailable';

export interface JoinOutcome {
  combinations: Combination[];
  rejections: Partial<Record<RejectReason, number>>;
  pairsConsidered: number;
}

export function cityIndex(cfg: Config): Map<string, StopoverCityConfig> {
  const m = new Map<string, StopoverCityConfig>();
  for (const c of enabledCities(cfg)) for (const a of c.airports) m.set(a, c);
  return m;
}

const STATUS_RANK: PriceStatus[] = ['unavailable', 'stale', 'unknown', 'calendar_estimate', 'search_observed', 'seller_options_observed', 'recently_refreshed', 'checkout_user_confirmed'];
export function weakerStatus(a: PriceStatus, b: PriceStatus): PriceStatus {
  return STATUS_RANK.indexOf(a) <= STATUS_RANK.indexOf(b) ? a : b;
}

function elapsedHours(q: FlightQuote): number | null {
  if (q.departUtc && q.arriveUtc) return hoursBetween(q.departUtc, q.arriveUtc);
  return q.durationMinutes !== null ? q.durationMinutes / 60 : null;
}

/** Reasons a single leg is unusable, independent of its partner. */
export function legProblems(q: FlightQuote, cfg: Config, kind: 'a' | 'b'): RejectReason[] {
  const t = cfg.trip;
  const out: RejectReason[] = [];
  if (q.priceStatus === 'unavailable') out.push('leg_unavailable');
  if (!q.departUtc || !q.arriveUtc) out.push(kind === 'a' ? 'a_missing_timestamps' : 'b_missing_timestamps');
  if (q.stops > t.max_internal_connections_per_leg) out.push(kind === 'a' ? 'a_too_many_connections' : 'b_too_many_connections');
  const el = elapsedHours(q);
  const maxEl = kind === 'a' ? t.max_longhaul_elapsed_hours : t.max_regional_elapsed_hours;
  if (el !== null && el > maxEl) out.push(kind === 'a' ? 'a_too_long' : 'b_too_long');
  if (q.selfTransfer === 'reported' && !t.allow_self_transfer_within_leg) out.push(kind === 'a' ? 'a_self_transfer' : 'b_self_transfer');
  if (q.airportChangeWithinLeg && !t.allow_self_transfer_within_leg) out.push(kind === 'a' ? 'a_airport_change_within_ticket' : 'b_airport_change_within_ticket');
  return out;
}

function bagLine(q: FlightQuote, leg: string, estimateEur: number): { line: CostLine; known: boolean } {
  const b = q.baggage;
  if ((b.status === 'included_per_search_filter' || b.status === 'confirmed' || b.status === 'seller_policy_observed') && b.feeMinor !== null)
    return {
      line: { label: `checked bag ${leg} (${b.feeMinor === 0 ? 'included in fare per provider' : 'provider fee'}${b.weightKg ? `, ${b.weightKg} kg` : ', weight unverified'})`, minor: b.feeMinor, kind: 'bag', estimate: false },
      known: true,
    };
  return { line: { label: `checked bag ${leg} (ESTIMATE — fee/weight unknown)`, minor: toMinor(estimateEur), kind: 'bag', estimate: true }, known: false };
}

function positioningLine(cfg: Config, origin: string): CostLine {
  const v = cfg.budget.origin_positioning_estimate_eur[origin];
  return v === null || v === undefined
    ? { label: `positioning to ${origin} (not set — add your own estimate in config)`, minor: null, kind: 'positioning', estimate: true }
    : { label: `positioning to ${origin} (your estimate)`, minor: toMinor(v), kind: 'positioning', estimate: true };
}

export function joinLegs(aQuotes: FlightQuote[], bQuotes: FlightQuote[], cfg: Config): JoinOutcome {
  const t = cfg.trip;
  const cities = cityIndex(cfg);
  const rejections: JoinOutcome['rejections'] = {};
  const rej = (r: RejectReason) => (rejections[r] = (rejections[r] ?? 0) + 1);
  const combos: Combination[] = [];
  let pairs = 0;

  // Index B by stopover city.
  const bByCity = new Map<string, FlightQuote[]>();
  for (const b of bQuotes) {
    const c = cities.get(b.origin);
    if (!c) continue;
    if (!bByCity.has(c.city)) bByCity.set(c.city, []);
    bByCity.get(c.city)!.push(b);
  }
  const bProblems = new Map(bQuotes.map((b) => [b.id, legProblems(b, cfg, 'b')]));

  for (const a of aQuotes) {
    const city = cities.get(a.destination);
    if (!city) {
      rej('a_not_stopover_city');
      continue;
    }
    const ap = legProblems(a, cfg, 'a');
    const depDate = a.departLocal?.slice(0, 10);
    if (!depDate || depDate < t.departure_start || depDate > t.departure_end) ap.push('a_outside_departure_window');
    if (ap.length) {
      ap.forEach(rej);
      continue;
    }
    const aArrDate = localDateAt(a.arriveUtc!, a.destination)!;
    for (const b of bByCity.get(city.city) ?? []) {
      pairs++;
      const bp = bProblems.get(b.id)!;
      if (bp.length) {
        bp.forEach(rej);
        continue;
      }
      if (!t.destination_airports.includes(b.destination)) {
        rej('b_not_to_destination');
        continue;
      }
      if (a.price.currency !== b.price.currency || a.price.currency !== t.currency) {
        rej('currency_mismatch');
        continue;
      }
      const gap = hoursBetween(a.arriveUtc!, b.departUtc!);
      if (gap < 0) {
        rej('b_departs_before_a_arrives');
        continue;
      }
      const bDepDate = localDateAt(b.departUtc!, b.origin)!;
      const nights = daysBetween(aArrDate, bDepDate);
      const minNights = t.allow_same_day_separate_tickets ? 0 : Math.max(1, t.stopover_nights_min);
      if (nights < minNights || nights > t.stopover_nights_max) {
        rej('nights_out_of_range');
        continue;
      }
      const airportChange = b.origin !== a.destination;
      if (airportChange && !t.allow_stopover_airport_change) {
        rej('airport_change_not_allowed');
        continue;
      }
      const buffer = airportChange ? city.airport_change_buffer_hours : 0;
      if (gap - buffer < t.min_stopover_hours) {
        rej('gap_too_short');
        continue;
      }
      if (gap > t.max_stopover_hours) {
        rej('gap_too_long');
        continue;
      }
      if (t.arrival_deadline && localDateAt(b.arriveUtc!, b.destination)! > t.arrival_deadline) {
        rej('after_arrival_deadline');
        continue;
      }
      combos.push(buildCombination(a, b, city, nights, gap, airportChange, cfg));
    }
  }
  return { combinations: dedupe(combos), rejections, pairsConsidered: pairs };
}

export function buildCombination(a: FlightQuote, b: FlightQuote, city: StopoverCityConfig, nights: number, gap: number, airportChange: boolean, cfg: Config): Combination {
  const bud = cfg.budget;
  const cur = a.price.currency;
  const bagA = bagLine(a, 'leg A', bud.checked_bag_fee_estimate_eur.longhaul);
  const bagB = bagLine(b, 'leg B', bud.checked_bag_fee_estimate_eur.regional);
  const costs: CostLine[] = [
    { label: `fare A ${a.origin}→${a.destination}`, minor: a.price.minor, kind: 'fare', estimate: false },
    { label: `fare B ${b.origin}→${b.destination}`, minor: b.price.minor, kind: 'fare', estimate: false },
    bagA.line,
    bagB.line,
    positioningLine(cfg, a.origin),
    { label: `${nights} hotel night(s) in ${city.city} (estimate)`, minor: toMinor(nights * bud.hotel_nightly_estimate_eur), kind: 'lodging', estimate: true },
    { label: `local transport in ${city.city} (estimate)`, minor: toMinor(bud.local_transport_estimate_eur), kind: 'transport', estimate: true },
  ];
  if (airportChange)
    costs.push({ label: `airport change ${a.destination}→${b.origin} (estimate)`, minor: toMinor(city.airport_change_cost_eur), kind: 'airport_change', estimate: true });
  const food: CostLine = { label: `food ${nights} day(s) (estimate, optional budget)`, minor: toMinor(nights * bud.food_daily_estimate_eur), kind: 'food', estimate: true };
  const airfare = a.price.minor + b.price.minor;
  const travel = costs.reduce((s, c) => s + (c.minor ?? 0), 0);
  const fullBudget = travel + food.minor! + toMinor(bud.tokyo_airport_transfer_estimate_eur);
  const costComplete = costs.every((c) => c.minor !== null);

  const flags: string[] = ['SEPARATE TICKETS: no protection for leg B if leg A is delayed or cancelled; verify both before buying either'];
  if (airportChange) flags.push(`AIRPORT CHANGE in ${city.city}: arrive ${a.destination}, depart ${b.origin} (+${city.airport_change_buffer_hours}h buffer applied)`);
  if (!bagA.known || !bagB.known) flags.push('BAGGAGE UNKNOWN on at least one leg: fee estimated, not observed');
  else flags.push(`bag weight not reported by provider: confirm ${cfg.trip.desired_checked_bag_kg} kg allowance at checkout`);
  if (!costComplete) flags.push('PARTIAL COST: origin positioning not set');
  flags.push(`entry rules for ${city.city} (${city.region}) unverified — check official sources for your passport and dates`);
  if (a.synthetic || b.synthetic) flags.unshift('SYNTHETIC FIXTURE DATA — not a real fare');
  for (const w of [...a.warnings.map((x) => `leg A: ${x}`), ...b.warnings.map((x) => `leg B: ${x}`)]) flags.push(w);

  const signature = `${a.fingerprint}>>${b.fingerprint}`;
  return {
    id: createHash('sha1').update(`${signature}|${a.id}|${b.id}`).digest('hex').slice(0, 12),
    signature,
    origin: a.origin,
    city: city.city,
    region: city.region,
    priority: city.priority,
    legA: a,
    legB: b,
    nights,
    gapHours: Math.round(gap * 10) / 10,
    airportChange,
    costs: [...costs, food],
    airfareMinor: airfare,
    travelCostMinor: travel,
    fullBudgetMinor: fullBudget,
    currency: cur,
    costComplete,
    luggageComplete: bagA.known && bagB.known,
    flags,
    freshnessAt: a.observedAt < b.observedAt ? a.observedAt : b.observedAt,
    status: weakerStatus(a.priceStatus, b.priceStatus),
    alternatives: [],
    savingsVsBaselineMinor: null,
  };
}

/** Same physical itinerary pair seen via several providers/sellers: keep cheapest, retain the rest as alternatives. */
export function dedupe(combos: Combination[]): Combination[] {
  const by = new Map<string, Combination>();
  for (const c of combos) {
    const prev = by.get(c.signature);
    if (!prev) {
      by.set(c.signature, c);
      continue;
    }
    const [keep, other] = c.airfareMinor < prev.airfareMinor ? [c, prev] : [prev, c];
    keep.alternatives = [
      ...prev.alternatives,
      ...c.alternatives,
      { provider: other.legA.provider, airfareMinor: other.airfareMinor, legAId: other.legA.id, legBId: other.legB.id },
    ];
    by.set(c.signature, keep);
  }
  return [...by.values()];
}

/** Conventional through-ticket baselines, per origin. */
export function evaluateBaselines(quotes: FlightQuote[], cfg: Config): { valid: Baseline[]; rejected: number } {
  const t = cfg.trip;
  const valid: Baseline[] = [];
  let rejected = 0;
  for (const q of quotes) {
    const dep = q.departLocal?.slice(0, 10);
    const ok =
      q.departUtc &&
      q.arriveUtc &&
      q.priceStatus !== 'unavailable' &&
      dep &&
      dep >= t.departure_start &&
      dep <= t.departure_end &&
      t.destination_airports.includes(q.destination) &&
      q.stops <= t.baseline_max_stops &&
      q.selfTransfer !== 'reported' &&
      !q.airportChangeWithinLeg &&
      hoursBetween(q.departUtc, q.arriveUtc) <= t.max_longhaul_elapsed_hours &&
      (!t.arrival_deadline || localDateAt(q.arriveUtc, q.destination)! <= t.arrival_deadline) &&
      q.price.currency === t.currency;
    if (!ok) {
      rejected++;
      continue;
    }
    const bag = bagLine(q, 'baseline', cfg.budget.checked_bag_fee_estimate_eur.longhaul);
    const pos = positioningLine(cfg, q.origin);
    valid.push({
      origin: q.origin,
      quote: q,
      travelCostMinor: q.price.minor + (bag.line.minor ?? 0) + (pos.minor ?? 0),
      costComplete: pos.minor !== null,
      luggageComplete: bag.known,
    });
  }
  valid.sort((x, y) => x.travelCostMinor - y.travelCostMinor || x.quote.price.minor - y.quote.price.minor || x.quote.id.localeCompare(y.quote.id));
  return { valid, rejected };
}
