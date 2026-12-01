import { loadConfig, parseConfig, type Config } from '../src/config.js';
import { buildQuote, type RawQuoteInput } from '../src/providers/base.js';
import type { FlightQuote } from '../src/domain/types.js';

export function cfg(overrides: (c: Config) => void = () => {}): Config {
  const c = structuredClone(loadConfig('config/default.yaml'));
  overrides(c);
  return parseConfig(c);
}

/** SYNTHETIC quote builder for tests. */
export function q(p: Partial<RawQuoteInput> & Pick<RawQuoteInput, 'origin' | 'destination' | 'departLocal' | 'arriveLocal'>): FlightQuote {
  return buildQuote({
    provider: 'fixture',
    synthetic: true,
    role: 'leg_a',
    durationMinutes: null,
    via: [],
    carriers: ['ZZ'],
    flightNumbers: ['ZZ 1'],
    price: { minor: 30000, currency: 'EUR' },
    baggage: { status: 'included_per_search_filter', checkedBagsPriced: 1, weightKg: null, feeMinor: 0, notes: [] },
    selfTransfer: 'not_reported',
    observedAt: '2026-12-01T12:00:00Z',
    links: [],
    ...p,
  });
}

export const A = (p: Partial<RawQuoteInput> & Pick<RawQuoteInput, 'destination' | 'departLocal' | 'arriveLocal'>) => q({ origin: 'AMS', role: 'leg_a', flightNumbers: ['ZZ 100'], ...p });
export const B = (p: Partial<RawQuoteInput> & Pick<RawQuoteInput, 'origin' | 'departLocal' | 'arriveLocal'>) =>
  q({ destination: 'NRT', role: 'leg_b', flightNumbers: ['ZZ 200'], price: { minor: 10000, currency: 'EUR' }, ...p });
