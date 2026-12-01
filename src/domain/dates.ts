import { DateTime, Interval } from 'luxon';
import { airportTz } from './airports.js';

export type LocalResolution =
  | { ok: true; utc: string; ambiguous: boolean }
  | { ok: false; reason: 'missing' | 'unknown_airport' | 'unparseable' | 'nonexistent_local_time' };

/**
 * Convert an airport-local wall-clock time ("YYYY-MM-DDTHH:mm" or "YYYY-MM-DD HH:mm") to UTC.
 * DST gaps (non-existent local times) are rejected; DST overlaps (ambiguous) resolve to the
 * earlier offset and are flagged so callers can surface it.
 */
export function localToUtc(local: string | null | undefined, iata: string): LocalResolution {
  if (!local) return { ok: false, reason: 'missing' };
  const tz = airportTz(iata);
  if (!tz) return { ok: false, reason: 'unknown_airport' };
  const norm = local.trim().replace(' ', 'T');
  if (!/^\d{4}-\d{2}-\d{2}T\d{1,2}:\d{2}(:\d{2})?$/.test(norm)) return { ok: false, reason: 'unparseable' };
  const [d, t] = norm.split('T');
  const [hh, mm] = t.split(':');
  const iso = `${d}T${hh.padStart(2, '0')}:${mm}`;
  const dt = DateTime.fromISO(iso, { zone: tz });
  if (!dt.isValid) return { ok: false, reason: 'unparseable' };
  // Luxon shifts non-existent times forward; detect by round-tripping the wall clock.
  if (dt.toFormat("yyyy-MM-dd'T'HH:mm") !== iso) return { ok: false, reason: 'nonexistent_local_time' };
  // Fall-back overlap: the same wall clock also occurs one hour earlier/later in absolute time.
  const fmt = "yyyy-MM-dd'T'HH:mm";
  const ambiguous = dt.plus({ hours: 1 }).toFormat(fmt) === iso || dt.minus({ hours: 1 }).toFormat(fmt) === iso;
  return { ok: true, utc: dt.toUTC().toISO({ suppressMilliseconds: true })!, ambiguous };
}

/** Local calendar date at an airport for a UTC instant. */
export function localDateAt(utcIso: string, iata: string): string | null {
  const tz = airportTz(iata);
  if (!tz) return null;
  return DateTime.fromISO(utcIso, { zone: 'utc' }).setZone(tz).toISODate();
}

/** Whole calendar days between two ISO dates (b - a), DST/UTC independent. */
export function daysBetween(a: string, b: string): number {
  const da = DateTime.fromISO(a, { zone: 'utc' }).startOf('day');
  const db = DateTime.fromISO(b, { zone: 'utc' }).startOf('day');
  return Math.round(db.diff(da, 'days').days);
}

export function addDays(date: string, n: number): string {
  return DateTime.fromISO(date, { zone: 'utc' }).plus({ days: n }).toISODate()!;
}

export function hoursBetween(aUtc: string, bUtc: string): number {
  return DateTime.fromISO(bUtc).diff(DateTime.fromISO(aUtc), 'minutes').minutes / 60;
}

export function eachDate(from: string, to: string): string[] {
  const out: string[] = [];
  for (let d = from; d <= to; d = addDays(d, 1)) out.push(d);
  return out;
}

export function nowUtc(): string {
  return DateTime.utc().toISO({ suppressMilliseconds: true })!;
}

export function isWithin(utcIso: string, startUtc: string, endUtc: string): boolean {
  return Interval.fromDateTimes(DateTime.fromISO(startUtc), DateTime.fromISO(endUtc)).contains(DateTime.fromISO(utcIso));
}
