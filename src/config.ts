import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parse } from 'yaml';
import { z } from 'zod';

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'expected YYYY-MM-DD');
const iata = z.string().regex(/^[A-Z]{3}$/, 'expected 3-letter IATA code');

const StopoverCity = z.object({
  city: z.string(),
  region: z.enum(['mainland_china', 'korea', 'taiwan', 'hong_kong', 'japan', 'other']),
  priority: z.number().int().min(1).max(3),
  airports: z.array(iata).min(1),
  enabled: z.boolean().default(true),
  airport_change_buffer_hours: z.number().min(0).default(3),
  airport_change_cost_eur: z.number().min(0).default(15),
});

export const ConfigSchema = z
  .object({
    trip: z.object({
      origin_airports: z.array(iata).min(1),
      optional_origin_airports: z.array(iata).default([]),
      destination_airports: z.array(iata).min(1),
      departure_start: isoDate,
      departure_end: isoDate,
      arrival_deadline: isoDate.nullable().default(null),
      optional_return_start: isoDate.optional(),
      optional_return_end: isoDate.optional(),
      adults: z.number().int().min(1).max(5),
      cabin: z.enum(['economy', 'premium_economy', 'business', 'first']),
      currency: z.string().regex(/^[A-Z]{3}$/),
      market: z.string().length(2),
      locale: z.string().default('en'),
      carry_on_required: z.boolean(),
      checked_bags: z.number().int().min(0).max(2),
      desired_checked_bag_kg: z.number().min(0),
      stopover_nights_min: z.number().int().min(0),
      stopover_nights_max: z.number().int().min(0),
      min_stopover_hours: z.number().min(0),
      max_stopover_hours: z.number().min(0),
      allow_stopover_airport_change: z.boolean(),
      allow_same_day_separate_tickets: z.boolean(),
      allow_self_transfer_within_leg: z.boolean().default(false),
      max_longhaul_elapsed_hours: z.number().positive(),
      max_regional_elapsed_hours: z.number().positive(),
      max_internal_connections_per_leg: z.number().int().min(0).max(3),
      baseline_max_stops: z.number().int().min(0).max(3).default(2),
      preferred_stopover_region: z.string(),
    }),
    budget: z.object({
      alert_airfare_eur: z.number(),
      alert_total_trip_eur: z.number(),
      optional_roundtrip_airfare_eur: z.number(),
      hotel_nightly_estimate_eur: z.number().min(0),
      local_transport_estimate_eur: z.number().min(0),
      food_daily_estimate_eur: z.number().min(0),
      tokyo_airport_transfer_estimate_eur: z.number().min(0).default(0),
      checked_bag_fee_estimate_eur: z.object({ longhaul: z.number().min(0), regional: z.number().min(0) }),
      origin_positioning_estimate_eur: z.record(z.string(), z.number().min(0).nullable()).default({}),
    }),
    stopover_cities: z.array(StopoverCity).min(1),
    providers: z.object({
      flightlist_enabled: z.boolean(),
      flightlist_url: z.string().url(),
      flightlist_max_calls_per_run: z.number().int().min(0),
      flightlist_min_interval_ms: z.number().int().min(0),
      flightlist_cache_ttl_hours: z.number().min(0),
      flightlist_split_truncated_windows: z.boolean(),
      flightlist_refresh_finalists: z.number().int().min(0),
      serpapi_enabled: z.boolean(),
      serpapi_monthly_limit: z.number().int().min(0),
      serpapi_hourly_limit: z.number().int().min(1),
      max_metered_requests_per_run: z.number().int().min(0),
      reserve_requests: z.number().int().min(0),
      serpapi_allocation: z.object({
        calendar: z.number().int().min(0),
        exact: z.number().int().min(0),
        refresh: z.number().int().min(0),
        diagnostics: z.number().int().min(0),
      }),
      serpapi_arrival_offset_days: z.array(z.number().int().min(0).max(3)),
      serpapi_max_exact_per_city: z.number().int().min(1),
      serpapi_verify_top_combinations: z.number().int().min(0).default(10),
      serpapi_calendar_max_priority: z.number().int().min(1).max(3).default(3),
      serpapi_cache_ttl_hours: z.number().min(0),
    }),
    monitoring: z.object({
      enabled: z.boolean(),
      timezone: z.string(),
      proposed_interval_hours: z.number(),
      min_price_drop_eur: z.number(),
      alert_cooldown_hours: z.number(),
    }),
    output: z.object({
      top_n: z.number().int().min(1).default(20),
      data_dir: z.string().default('data'),
      output_dir: z.string().default('output'),
    }),
  })
  .superRefine((c, ctx) => {
    if (c.trip.departure_end < c.trip.departure_start)
      ctx.addIssue({ code: 'custom', message: 'departure_end is before departure_start', path: ['trip', 'departure_end'] });
    if (c.trip.arrival_deadline && c.trip.arrival_deadline < c.trip.departure_start)
      ctx.addIssue({ code: 'custom', message: 'arrival_deadline is before departure_start', path: ['trip', 'arrival_deadline'] });
    if (c.trip.stopover_nights_max < c.trip.stopover_nights_min)
      ctx.addIssue({ code: 'custom', message: 'stopover_nights_max < stopover_nights_min', path: ['trip'] });
    if (c.trip.max_stopover_hours < c.trip.min_stopover_hours)
      ctx.addIssue({ code: 'custom', message: 'max_stopover_hours < min_stopover_hours', path: ['trip'] });
  });

export type Config = z.infer<typeof ConfigSchema>;
export type StopoverCityConfig = z.infer<typeof StopoverCity>;

export function parseConfig(raw: unknown): Config {
  const r = ConfigSchema.safeParse(raw);
  if (!r.success) {
    const msg = r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('\n  ');
    throw new Error(`Invalid configuration:\n  ${msg}`);
  }
  return r.data;
}

export function loadConfig(path: string): Config {
  return parseConfig(parse(readFileSync(path, 'utf8')));
}

/** Stable hash of the effective configuration, stored with every run and export. */
export function configHash(c: Config): string {
  return createHash('sha256').update(stableStringify(c)).digest('hex').slice(0, 16);
}

export function stableStringify(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stableStringify).join(',')}]`;
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    return `{${Object.keys(o)
      .sort()
      .filter((k) => o[k] !== undefined)
      .map((k) => `${JSON.stringify(k)}:${stableStringify(o[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(v);
}

export function allOrigins(c: Config): string[] {
  return [...new Set([...c.trip.origin_airports, ...c.trip.optional_origin_airports])];
}

export function enabledCities(c: Config): StopoverCityConfig[] {
  return c.stopover_cities.filter((s) => s.enabled);
}
