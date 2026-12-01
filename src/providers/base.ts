import { createHash } from 'node:crypto';
import { localToUtc } from '../domain/dates.js';
import type { BaggageInfo, FlightQuote, LegQuery, LegRole, Link, Money, PriceStatus, ProviderId, SearchResult, Segment } from '../domain/types.js';

export interface RawQuoteInput {
  provider: ProviderId;
  synthetic: boolean;
  role: LegRole;
  origin: string;
  destination: string;
  departLocal: string | null;
  arriveLocal: string | null;
  durationMinutes: number | null;
  via: { airport: string; layoverMinutes: number | null }[];
  segments?: Segment[];
  carriers: string[];
  flightNumbers: string[];
  price: Money;
  baggage: BaggageInfo;
  selfTransfer: FlightQuote['selfTransfer'];
  airportChangeWithinLeg?: boolean;
  observedAt: string;
  priceStatus?: PriceStatus;
  links: Link[];
  providerRefs?: FlightQuote['providerRefs'];
  warnings?: string[];
}

export function normFlightNumber(fn: string | null | undefined): string | null {
  if (!fn) return null;
  const m = fn.replace(/\s+/g, '').toUpperCase().match(/^([A-Z0-9]{2})0*(\d{1,4}[A-Z]?)$/);
  return m ? `${m[1]}${m[2]}` : fn.replace(/\s+/g, '').toUpperCase();
}

/** Physical itinerary signature: ordered airports, flight numbers and scheduled local departure. */
export function fingerprint(origin: string, destination: string, via: string[], flightNumbers: string[], departLocal: string | null): string {
  const route = [origin, ...via, destination].join('-');
  const fns = flightNumbers.map((f) => normFlightNumber(f) ?? '?').join('+') || 'nofn';
  return `${route}|${fns}|${departLocal ?? 'nodep'}`;
}

export function buildQuote(input: RawQuoteInput): FlightQuote {
  const i = { ...input, departLocal: normLocal(input.departLocal), arriveLocal: normLocal(input.arriveLocal) };
  const warnings = [...(i.warnings ?? [])];
  const dep = localToUtc(i.departLocal, i.origin);
  const arr = localToUtc(i.arriveLocal, i.destination);
  if (!dep.ok) warnings.push(`departure time unresolved (${dep.reason})`);
  if (!arr.ok) warnings.push(`arrival time unresolved (${arr.reason})`);
  if (dep.ok && dep.ambiguous) warnings.push('departure local time is DST-ambiguous; earlier offset used');
  if (arr.ok && arr.ambiguous) warnings.push('arrival local time is DST-ambiguous; earlier offset used');
  if (i.flightNumbers.length === 0) warnings.push('no flight numbers: lower match confidence');
  const viaCodes = i.via.map((v) => v.airport);
  const fp = fingerprint(i.origin, i.destination, viaCodes, i.flightNumbers, i.departLocal);
  const id = createHash('sha1').update(`${i.provider}|${fp}|${i.price.minor}${i.price.currency}|${i.observedAt}`).digest('hex').slice(0, 16);
  const segments =
    i.segments ??
    deriveSegments(i.origin, i.destination, viaCodes, i.flightNumbers, i.departLocal, i.arriveLocal);
  return {
    id,
    fingerprint: fp,
    provider: i.provider,
    synthetic: i.synthetic,
    role: i.role,
    origin: i.origin,
    destination: i.destination,
    departLocal: i.departLocal,
    arriveLocal: i.arriveLocal,
    departUtc: dep.ok ? dep.utc : null,
    arriveUtc: arr.ok ? arr.utc : null,
    durationMinutes: i.durationMinutes,
    stops: i.via.length,
    via: i.via,
    segments,
    carriers: i.carriers,
    flightNumbers: i.flightNumbers,
    price: i.price,
    baggage: i.baggage,
    selfTransfer: i.selfTransfer,
    airportChangeWithinLeg: i.airportChangeWithinLeg ?? false,
    observedAt: i.observedAt,
    priceStatus: i.priceStatus ?? 'search_observed',
    links: i.links,
    providerRefs: i.providerRefs ?? {},
    warnings,
  };
}

function deriveSegments(origin: string, dest: string, via: string[], fns: string[], dep: string | null, arr: string | null): Segment[] {
  const pts = [origin, ...via, dest];
  const segs: Segment[] = [];
  for (let k = 0; k < pts.length - 1; k++) {
    const fn = fns.length === pts.length - 1 ? fns[k] : null;
    segs.push({
      from: pts[k],
      to: pts[k + 1],
      departLocal: k === 0 ? dep : null,
      arriveLocal: k === pts.length - 2 ? arr : null,
      flightNumber: fn,
      carrier: fn ? fn.replace(/\s+/g, '').slice(0, 2) : null,
    });
  }
  return segs;
}

export function emptyResult<T>(provider: ProviderId, engine: string, query: LegQuery | Record<string, unknown>, observedAt: string, metered: boolean): SearchResult<T> {
  return {
    provider,
    engine,
    query,
    observedAt,
    status: 'ok',
    resultCount: 0,
    totalAvailable: null,
    possibleTruncation: false,
    cache: 'miss',
    metered,
    providerSearchId: null,
    errors: [],
    observations: [],
  };
}

/** Errors that should halt a provider for the rest of the run (no evasion, no blind retries). */
export function isFatal(status: SearchResult<unknown>['status']): boolean {
  return status === 'auth_failure' || status === 'quota_exhausted' || status === 'rate_limited';
}

/** "2026-12-24 20:30" / "2026-12-24T20:30:00" -> "2026-12-24T20:30" */
export function normLocal(s: string | null | undefined): string | null {
  if (!s) return null;
  const m = s.trim().match(/^(\d{4}-\d{2}-\d{2})[T ](\d{1,2}):(\d{2})/);
  return m ? `${m[1]}T${m[2].padStart(2, '0')}:${m[3]}` : s.trim();
}
