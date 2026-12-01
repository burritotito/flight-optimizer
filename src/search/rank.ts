import { hoursBetween } from '../domain/dates.js';
import type { Baseline, Combination } from '../domain/types.js';

function elapsed(c: Combination): number {
  return c.legA.departUtc && c.legB.arriveUtc ? hoursBetween(c.legA.departUtc, c.legB.arriveUtc) : Number.MAX_SAFE_INTEGER;
}

/** Stable tie-breaks (SPEC §6 E): cost, freshness (newer first), elapsed travel, transfers, id. */
function tieBreak(a: Combination, b: Combination): number {
  return (
    b.freshnessAt.localeCompare(a.freshnessAt) ||
    elapsed(a) - elapsed(b) ||
    a.legA.stops + a.legB.stops - (b.legA.stops + b.legB.stops) ||
    a.id.localeCompare(b.id)
  );
}

export const byAirfare = (a: Combination, b: Combination) => a.airfareMinor - b.airfareMinor || tieBreak(a, b);
export const byTravelCost = (a: Combination, b: Combination) => a.travelCostMinor - b.travelCostMinor || tieBreak(a, b);

export interface Ranked {
  main: Combination[]; // valid, luggage cost known on both legs, not stale/unavailable
  incomplete: Combination[]; // valid timing, but luggage unknown or stale price
}

export function splitAndRank(combos: Combination[]): { airfare: Ranked; travel: Ranked } {
  const isMain = (c: Combination) => c.luggageComplete && c.status !== 'stale' && c.status !== 'unavailable';
  const main = combos.filter(isMain);
  const inc = combos.filter((c) => !isMain(c));
  return {
    airfare: { main: [...main].sort(byAirfare), incomplete: [...inc].sort(byAirfare) },
    travel: { main: [...main].sort(byTravelCost), incomplete: [...inc].sort(byTravelCost) },
  };
}

/** Savings vs. the cheapest valid conventional ticket from the SAME origin (like-for-like). */
export function applySavings(combos: Combination[], baselines: Baseline[]): void {
  const best = new Map<string, Baseline>();
  for (const b of baselines) if (!best.has(b.origin) || b.travelCostMinor < best.get(b.origin)!.travelCostMinor) best.set(b.origin, b);
  for (const c of combos) {
    const b = best.get(c.origin);
    c.savingsVsBaselineMinor = b ? b.travelCostMinor - c.travelCostMinor : null;
  }
}

/** Take top N with at most `perCity` from one stopover city, so one hub cannot crowd out the rest. */
export function diverseTop(sorted: Combination[], n: number, perCity = Number.MAX_SAFE_INTEGER): Combination[] {
  const count = new Map<string, number>();
  const out: Combination[] = [];
  for (const c of sorted) {
    if (out.length >= n) break;
    const k = count.get(c.city) ?? 0;
    if (k >= perCity) continue;
    count.set(c.city, k + 1);
    out.push(c);
  }
  return out;
}
