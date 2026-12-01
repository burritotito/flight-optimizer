/**
 * SYNTHETIC fixture provider. Every quote is labelled synthetic and every link points to example.invalid.
 * Used for tests, demos and dry runs. It never touches the network. Prices are invented test values.
 */
import { addDays, eachDate } from '../domain/dates.js';
import { toMinor } from '../domain/money.js';
import type { CalendarQuote, FlightProvider, FlightQuote, LegQuery, SearchResult } from '../domain/types.js';
import { buildQuote, emptyResult } from './base.js';

interface Template {
  from: string;
  to: string;
  dep: string; // HH:mm local
  arrDayOffset: number;
  arr: string;
  minutes: number;
  via?: string;
  fns: string[];
  eur: number;
  bag: 'included' | 'unknown';
}

// Synthetic schedules (NOT real timetables).
const T: Template[] = [
  { from: 'AMS', to: 'XMN', dep: '20:30', arrDayOffset: 1, arr: '14:20', minutes: 650, fns: ['ZZ 812'], eur: 320, bag: 'included' },
  { from: 'AMS', to: 'PVG', dep: '21:00', arrDayOffset: 1, arr: '14:30', minutes: 690, fns: ['ZZ 768'], eur: 360, bag: 'included' },
  { from: 'AMS', to: 'PEK', dep: '12:00', arrDayOffset: 1, arr: '05:00', minutes: 600, fns: ['ZZ 346'], eur: 410, bag: 'unknown' },
  { from: 'AMS', to: 'ICN', dep: '14:00', arrDayOffset: 1, arr: '09:30', minutes: 750, fns: ['ZZ 566'], eur: 480, bag: 'included' },
  { from: 'AMS', to: 'NRT', dep: '14:30', arrDayOffset: 1, arr: '10:00', minutes: 870, fns: ['ZZ 861'], eur: 680, bag: 'included' },
  { from: 'AMS', to: 'HND', dep: '10:00', arrDayOffset: 1, arr: '12:00', minutes: 1080, via: 'HEL', fns: ['YY 1302', 'YY 61'], eur: 640, bag: 'unknown' },
  { from: 'EIN', to: 'PVG', dep: '07:00', arrDayOffset: 1, arr: '10:00', minutes: 1080, via: 'IST', fns: ['XX 1990', 'XX 26'], eur: 390, bag: 'included' },
  { from: 'XMN', to: 'NRT', dep: '09:00', arrDayOffset: 0, arr: '13:30', minutes: 210, fns: ['ZZ 8051'], eur: 100, bag: 'unknown' },
  { from: 'XMN', to: 'NRT', dep: '14:00', arrDayOffset: 0, arr: '18:40', minutes: 220, fns: ['WW 819'], eur: 130, bag: 'included' },
  { from: 'PVG', to: 'HND', dep: '08:30', arrDayOffset: 0, arr: '12:20', minutes: 170, fns: ['ZZ 515'], eur: 110, bag: 'included' },
  { from: 'SHA', to: 'HND', dep: '18:00', arrDayOffset: 0, arr: '21:50', minutes: 170, fns: ['ZZ 517'], eur: 95, bag: 'included' },
  { from: 'PEK', to: 'HND', dep: '07:00', arrDayOffset: 0, arr: '11:30', minutes: 210, fns: ['ZZ 181'], eur: 120, bag: 'included' },
  { from: 'ICN', to: 'NRT', dep: '07:45', arrDayOffset: 0, arr: '10:10', minutes: 145, fns: ['VV 101'], eur: 70, bag: 'unknown' },
];

const SYN_LINK = { label: 'SYNTHETIC fixture (no real booking)', url: 'https://example.invalid/synthetic', kind: 'provider_results' as const };

export class FixtureProvider implements FlightProvider {
  readonly id = 'fixture' as const;
  readonly capabilities = { calendar: true, dateRange: true, baggageFilter: true, bookingOptions: false };
  calls = 0;
  constructor(private observedAt = '2026-12-01T12:00:00Z') {}

  async searchItineraries(q: LegQuery): Promise<SearchResult<FlightQuote>> {
    this.calls++;
    const res = emptyResult<FlightQuote>('fixture', 'fixture_search', q, this.observedAt, false);
    for (const t of T) {
      if (!q.origins.includes(t.from) || !q.destinations.includes(t.to)) continue;
      if ((t.via ? 1 : 0) > q.maxStops) continue;
      for (const d of eachDate(q.dateFrom, q.dateTo)) {
        // Synthetic price variation by date (deterministic).
        const wobble = (Number(d.slice(8, 10)) % 4) * 15;
        res.observations.push(
          buildQuote({
            provider: 'fixture',
            synthetic: true,
            role: q.role,
            origin: t.from,
            destination: t.to,
            departLocal: `${d}T${t.dep}`,
            arriveLocal: `${addDays(d, t.arrDayOffset)}T${t.arr}`,
            durationMinutes: t.minutes,
            via: t.via ? [{ airport: t.via, layoverMinutes: 120 }] : [],
            carriers: [...new Set(t.fns.map((f) => f.slice(0, 2)))],
            flightNumbers: t.fns,
            price: { minor: toMinor(t.eur + wobble), currency: q.currency },
            baggage:
              t.bag === 'included'
                ? { status: 'included_per_search_filter', checkedBagsPriced: 1, weightKg: null, feeMinor: 0, notes: ['synthetic'] }
                : { status: 'unknown', checkedBagsPriced: 0, weightKg: null, feeMinor: null, notes: ['synthetic'] },
            selfTransfer: 'not_reported',
            observedAt: this.observedAt,
            links: [SYN_LINK],
            warnings: ['SYNTHETIC'],
          }),
        );
      }
    }
    res.resultCount = res.observations.length;
    res.totalAvailable = res.resultCount;
    res.status = res.resultCount ? 'ok' : 'no_results';
    return res;
  }

  async searchCalendar(q: LegQuery): Promise<SearchResult<CalendarQuote>> {
    const r = await this.searchItineraries(q);
    const res = emptyResult<CalendarQuote>('fixture', 'fixture_calendar', q, this.observedAt, false);
    const best = new Map<string, number>();
    for (const o of r.observations) {
      const d = o.departLocal!.slice(0, 10);
      best.set(d, Math.min(best.get(d) ?? Infinity, o.price.minor));
    }
    for (const [date, minor] of best)
      res.observations.push({ provider: 'fixture', synthetic: true, role: q.role, origin: q.origins[0], destination: q.destinations[0], date, price: { minor, currency: q.currency }, lowPrice: false, observedAt: this.observedAt, priceStatus: 'calendar_estimate' });
    res.resultCount = res.observations.length;
    res.status = res.resultCount ? 'ok' : 'no_results';
    return res;
  }
}
