import type { Config } from '../config.js';
import { allOrigins, enabledCities } from '../config.js';
import { addDays } from '../domain/dates.js';
import type { LegQuery, LegRole } from '../domain/types.js';

export interface RouteTask {
  key: string;
  role: LegRole;
  city: string | null;
  priority: number;
  origins: string[];
  destinations: string[];
  dateFrom: string;
  dateTo: string;
  maxStops: number;
  maxDurationHours: number;
}

/** Window in which leg B may depart: from the day after the first departure to the Tokyo deadline. */
export function onwardWindow(cfg: Config): { from: string; to: string } {
  const t = cfg.trip;
  const from = addDays(t.departure_start, t.stopover_nights_min > 0 ? 1 : 0);
  // Conservative: latest departure + long-haul (<= 2 calendar days) + max nights, capped by the deadline.
  const uncapped = addDays(t.departure_end, 2 + t.stopover_nights_max);
  const to = t.arrival_deadline && t.arrival_deadline < uncapped ? t.arrival_deadline : uncapped;
  return { from, to };
}

/**
 * Deterministic route enumeration (SPEC §6 B). Order = spending priority:
 * preferred origin first, then baseline, mainland China, alternatives, and the alternate origin last.
 */
export function planRouteTasks(cfg: Config): RouteTask[] {
  const t = cfg.trip;
  const cities = enabledCities(cfg).sort((a, b) => a.priority - b.priority);
  const onward = onwardWindow(cfg);
  const origins = allOrigins(cfg);
  const tasks: RouteTask[] = [];
  const legA = (o: string, prio: number) =>
    cities
      .filter((c) => c.priority === prio)
      .map<RouteTask>((c) => ({
        key: `A:${o}>${c.city}`,
        role: 'leg_a',
        city: c.city,
        priority: c.priority,
        origins: [o],
        destinations: c.airports,
        dateFrom: t.departure_start,
        dateTo: t.departure_end,
        maxStops: t.max_internal_connections_per_leg,
        maxDurationHours: t.max_longhaul_elapsed_hours,
      }));
  const legB = (prio: number) =>
    cities
      .filter((c) => c.priority === prio)
      .map<RouteTask>((c) => ({
        key: `B:${c.city}>TYO`,
        role: 'leg_b',
        city: c.city,
        priority: c.priority,
        origins: c.airports,
        destinations: t.destination_airports,
        dateFrom: onward.from,
        dateTo: onward.to,
        maxStops: t.max_internal_connections_per_leg,
        maxDurationHours: t.max_regional_elapsed_hours,
      }));
  const baseline = (o: string): RouteTask => ({
    key: `BASE:${o}>TYO`,
    role: 'baseline',
    city: null,
    priority: 0,
    origins: [o],
    destinations: t.destination_airports,
    dateFrom: t.departure_start,
    dateTo: t.departure_end,
    maxStops: t.baseline_max_stops,
    maxDurationHours: t.max_longhaul_elapsed_hours,
  });
  const [primary, ...alternates] = origins;
  const prios = [...new Set(cities.map((c) => c.priority))];
  tasks.push(baseline(primary));
  for (const p of prios) {
    tasks.push(...legA(primary, p));
    tasks.push(...legB(p));
  }
  for (const o of alternates) {
    tasks.push(baseline(o));
    for (const p of prios) tasks.push(...legA(o, p));
  }
  return tasks;
}

export function taskQuery(cfg: Config, task: RouteTask, dateFrom = task.dateFrom, dateTo = task.dateTo): LegQuery {
  const t = cfg.trip;
  return {
    role: task.role,
    origins: task.origins,
    destinations: task.destinations,
    dateFrom,
    dateTo,
    adults: t.adults,
    cabin: t.cabin,
    checkedBags: t.checked_bags,
    cabinBags: t.carry_on_required ? t.adults : 0,
    maxStops: task.maxStops,
    maxDurationHours: task.maxDurationHours,
    currency: t.currency,
    locale: t.locale,
    market: t.market,
  };
}
