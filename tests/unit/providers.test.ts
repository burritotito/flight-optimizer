import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { parseFlightListSearch, classifyToolError } from '../../src/providers/flightlist.js';
import { parseCalendar, parseFlights, classifySerpError, serpStops, SerpApiProvider, mcpToOutcome } from '../../src/providers/serpapi.js';
import { emptyResult } from '../../src/providers/base.js';
import type { CalendarQuote, FlightQuote, LegQuery } from '../../src/domain/types.js';
import { redact } from '../../src/util/redact.js';
import { FixtureProvider } from '../../src/providers/fixture.js';

const fx = (n: string) => JSON.parse(readFileSync(`tests/fixtures/${n}`, 'utf8'));
const lq = (p: Partial<LegQuery> = {}): LegQuery => ({
  role: 'leg_a', origins: ['AMS'], destinations: ['XMN'], dateFrom: '2026-12-24', dateTo: '2026-12-25', adults: 1, cabin: 'economy',
  checkedBags: 1, cabinBags: 1, maxStops: 1, currency: 'EUR', locale: 'en', market: 'NL', ...p,
});

describe('FlightList parser (shape verified against live server 2026-12-01; values synthetic)', () => {
  it('parses flights with local times, via, flight numbers, and flags truncation', () => {
    const r = parseFlightListSearch(fx('flightlist-search.synthetic.json'), lq(), emptyResult<FlightQuote>('flightlist', 'search_flights', lq(), 'x', false));
    expect(r.status).toBe('ok');
    expect(r.resultCount).toBe(2);
    expect(r.totalAvailable).toBe(31);
    expect(r.possibleTruncation).toBe(true);
    const [one, two] = r.observations;
    expect(one.departUtc).toBe('2026-12-25T09:20:00Z');
    expect(one.arriveUtc).toBe('2026-12-26T03:55:00Z');
    expect(one.via[0].airport).toBe('LHR');
    expect(one.warnings.join(' ')).toMatch(/self-transfer/);
    expect(one.baggage.status).toBe('included_per_search_filter');
    expect(one.baggage.weightKg).toBeNull();
    expect(two.stops).toBe(0);
  });
  it('invalid structured content → invalid_response, not empty success', () => {
    const r = parseFlightListSearch({ nope: true, flights: 'x' }, lq(), emptyResult<FlightQuote>('flightlist', 'search_flights', lq(), 'x', false));
    expect(r.status).toBe('invalid_response');
  });
  it('no flights → no_results (not proof of absence)', () => {
    const r = parseFlightListSearch({ flights_found: 0, flights: [] }, lq(), emptyResult<FlightQuote>('flightlist', 'search_flights', lq(), 'x', false));
    expect(r.status).toBe('no_results');
  });
  it('classifies tool errors', () => {
    expect(classifyToolError('invalid', "didn't recognise one of the places")).toBe('rejected_input');
    expect(classifyToolError('', 'Too many requests, slow down')).toBe('rate_limited');
  });
});

describe('SerpApi parsers (official doc shapes; values synthetic)', () => {
  it('calendar: missing dates stay unknown, out-of-range ignored', () => {
    const q = lq({ dateFrom: '2026-12-20', dateTo: '2026-12-22' });
    const r = parseCalendar({ status: 'ok', json: fx('serpapi-calendar.synthetic.json'), startedAt: Date.now() }, q, emptyResult<CalendarQuote>('serpapi', 'c', q, 'x', true));
    expect(r.observations.map((o) => o.date)).toEqual(['2026-12-20', '2026-12-22']);
    expect(r.observations[0].priceStatus).toBe('calendar_estimate');
  });
  it('flights: parses best_flights AND other_flights; detects self-transfer and in-ticket airport change', () => {
    const q = lq({ origins: ['XMN'], destinations: ['NRT'], dateFrom: '2026-12-26', dateTo: '2026-12-26', role: 'leg_b' });
    const r = parseFlights({ status: 'ok', json: fx('serpapi-flights.synthetic.json'), startedAt: Date.now() }, q, emptyResult<FlightQuote>('serpapi', 'f', q, 'x', true));
    expect(r.resultCount).toBe(3);
    const cheap = r.observations.find((o) => o.price.minor === 9900)!;
    expect(cheap.providerRefs.bookingToken).toBe('tok-other');
    expect(r.observations.find((o) => o.price.minor === 8000)!.selfTransfer).toBe('reported');
    expect(r.observations.find((o) => o.price.minor === 8000)!.airportChangeWithinLeg).toBe(true);
    expect(cheap.baggage.status).toBe('unknown');
  });
  it('stops mapping: max 1 connection = SerpApi stops=2', () => {
    expect(serpStops(0)).toBe(1);
    expect(serpStops(1)).toBe(2);
    expect(serpStops(2)).toBe(3);
  });
  it('error classification: quota / 429 / auth / no results', () => {
    expect(classifySerpError(200, 'Your account has run out of searches.')).toBe('quota_exhausted');
    expect(classifySerpError(429, 'throughput limit')).toBe('rate_limited');
    expect(classifySerpError(401, 'Invalid API key.')).toBe('auth_failure');
    expect(classifySerpError(200, "Google Flights hasn't returned any results for this query.")).toBe('no_results');
  });
  it('MCP result parsing: structuredContent.result JSON and error text', () => {
    const ok = mcpToOutcome({ structuredContent: { result: JSON.stringify({ prices: [] }) }, content: [] }, 0);
    expect(ok.status).toBe('ok');
    const err = mcpToOutcome({ isError: true, content: [{ type: 'text', text: 'Error: {"error": "Invalid API key."}' }] }, 0);
    expect(err.status).toBe('auth_failure');
  });
  it('no key in query mode → refuses to construct (no silent fallback)', () => {
    expect(() => new SerpApiProvider({ gl: 'nl', hl: 'en' })).toThrow(/SERPAPI_API_KEY/);
  });
  it('429 is not retried and the key never appears in errors', async () => {
    let calls = 0;
    const fetchImpl = (async () => {
      calls++;
      return new Response(JSON.stringify({ error: 'Too many requests' }), { status: 429 });
    }) as unknown as typeof fetch;
    const p = new SerpApiProvider({ apiKey: 'secretkey123456', gl: 'nl', hl: 'en', fetchImpl });
    const r = await p.searchCalendar(lq({ dateFrom: '2026-12-20', dateTo: '2026-12-29' }));
    expect(r.status).toBe('rate_limited');
    expect(calls).toBe(1);
    expect(JSON.stringify(r)).not.toContain('secretkey123456');
  });
});

describe('redaction and fixtures', () => {
  it('redacts api keys in URLs and JSON', () => {
    expect(redact('https://serpapi.com/search?engine=x&api_key=abc123def456&q=1')).toBe('https://serpapi.com/search?engine=x&api_key=REDACTED&q=1');
    expect(redact('{"api_key": "abc123def456"}')).toBe('{"api_key": "REDACTED"}');
  });
  it('fixture provider output is conspicuously synthetic and offline', async () => {
    const r = await new FixtureProvider().searchItineraries(lq({ destinations: ['XMN'], dateFrom: '2026-12-24', dateTo: '2026-12-24' }));
    expect(r.observations.every((o) => o.synthetic && o.links.every((l) => l.url.includes('example.invalid')))).toBe(true);
  });
});
