import { describe, expect, it } from 'vitest';
import { joinLegs, evaluateBaselines } from '../../src/search/join.js';
import { splitAndRank, applySavings } from '../../src/search/rank.js';
import { localToUtc } from '../../src/domain/dates.js';
import { addMoney } from '../../src/domain/money.js';
import { A, B, cfg } from '../helpers.js';

const c = cfg();

describe('deterministic join (SPEC §13 required tests)', () => {
  it('A departs Dec 24, arrives Dec 25; B leaves Dec 26 → one local night, passes if hours allow', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    const r = joinLegs([a], [b], c);
    expect(r.combinations).toHaveLength(1);
    expect(r.combinations[0].nights).toBe(1);
    expect(r.combinations[0].gapHours).toBeCloseTo(23.7, 1);
  });

  it('rejects B leaving before A lands', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-25T09:00', arriveLocal: '2026-12-25T13:30' });
    const r = joinLegs([a], [b], c);
    expect(r.combinations).toHaveLength(0);
    expect(r.rejections.b_departs_before_a_arrives).toBe(1);
  });

  it('A arrives 23:30, B leaves 06:00 next day: one night but 6.5 h → reject', () => {
    const a = A({ destination: 'PVG', departLocal: '2026-12-24T07:00', arriveLocal: '2026-12-24T23:30' });
    const b = B({ origin: 'PVG', departLocal: '2026-12-25T06:00', arriveLocal: '2026-12-25T09:50', destination: 'HND' });
    const r = joinLegs([a], [b], c);
    expect(r.combinations).toHaveLength(0);
    expect(r.rejections.gap_too_short).toBe(1);
  });

  it('A arrives PVG and B leaves SHA → airport change flagged with buffer and cost', () => {
    const a = A({ destination: 'PVG', departLocal: '2026-12-24T21:00', arriveLocal: '2026-12-25T14:30' });
    const b = B({ origin: 'SHA', departLocal: '2026-12-27T18:00', arriveLocal: '2026-12-27T21:50', destination: 'HND' });
    const r = joinLegs([a], [b], c);
    expect(r.combinations).toHaveLength(1);
    const k = r.combinations[0];
    expect(k.airportChange).toBe(true);
    expect(k.costs.some((x) => x.kind === 'airport_change' && x.minor === 1500)).toBe(true);
    expect(k.flags.join(' ')).toMatch(/AIRPORT CHANGE/);
  });

  it('airport change rejected when disallowed', () => {
    const c2 = cfg((x) => (x.trip.allow_stopover_airport_change = false));
    const a = A({ destination: 'PVG', departLocal: '2026-12-24T21:00', arriveLocal: '2026-12-25T14:30' });
    const b = B({ origin: 'SHA', departLocal: '2026-12-27T18:00', arriveLocal: '2026-12-27T21:50', destination: 'HND' });
    expect(joinLegs([a], [b], c2).rejections.airport_change_not_allowed).toBe(1);
  });

  it('A arrives XMN and B departs CAN → different cities, never joined', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({ origin: 'CAN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T19:00' });
    expect(joinLegs([a], [b], c).combinations).toHaveLength(0);
  });

  it('December/January boundary uses local dates', () => {
    const c2 = cfg((x) => {
      x.trip.departure_end = '2026-12-31';
      x.trip.arrival_deadline = '2027-01-05';
    });
    const a = A({ destination: 'ICN', departLocal: '2026-12-30T14:00', arriveLocal: '2026-12-31T09:30' });
    const b = B({ origin: 'ICN', departLocal: '2027-01-02T07:45', arriveLocal: '2027-01-02T10:10' });
    const r = joinLegs([a], [b], c2);
    expect(r.combinations[0].nights).toBe(2);
  });

  it('missing arrival time → not a complete route', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: null });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    const r = joinLegs([a], [b], c);
    expect(r.combinations).toHaveLength(0);
    expect(r.rejections.a_missing_timestamps).toBe(1);
  });

  it('unknown checked bag → estimate, never zero, luggage incomplete', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({
      origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40',
      baggage: { status: 'unknown', checkedBagsPriced: 0, weightKg: null, feeMinor: null, notes: [] },
    });
    const k = joinLegs([a], [b], c).combinations[0];
    expect(k.luggageComplete).toBe(false);
    const bag = k.costs.find((x) => x.label.startsWith('checked bag leg B'))!;
    expect(bag.minor).toBeGreaterThan(0);
    expect(bag.estimate).toBe(true);
    const ranked = splitAndRank([k]);
    expect(ranked.airfare.main).toHaveLength(0);
    expect(ranked.airfare.incomplete).toHaveLength(1);
  });

  it('fare that already includes the bag is not charged twice', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    const k = joinLegs([a], [b], c).combinations[0];
    expect(k.costs.filter((x) => x.kind === 'bag').every((x) => x.minor === 0)).toBe(true);
    // 300 + 100 fares + 1 night 30 + transport 25 + positioning 0
    expect(k.travelCostMinor).toBe(45500);
  });

  it('different currencies → rejected, never summed', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40', price: { minor: 80000, currency: 'CNY' } });
    expect(joinLegs([a], [b], c).rejections.currency_mismatch).toBe(1);
    expect(() => addMoney({ minor: 1, currency: 'EUR' }, { minor: 1, currency: 'CNY' })).toThrow();
  });

  it('Tokyo deadline Dec 31: later local arrival rejected', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-29T20:30', arriveLocal: '2026-12-30T14:20' });
    const b = B({ origin: 'XMN', departLocal: '2027-01-01T09:00', arriveLocal: '2027-01-01T13:30' });
    expect(joinLegs([a], [b], c).rejections.after_arrival_deadline).toBe(1);
  });

  it('nights outside 1–3 rejected; >96 h rejected', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-20T20:30', arriveLocal: '2026-12-21T14:20' });
    const b4 = B({ origin: 'XMN', departLocal: '2026-12-25T14:00', arriveLocal: '2026-12-25T18:40' });
    expect(joinLegs([a], [b4], c).rejections.nights_out_of_range).toBe(1);
  });

  it('provider-reported self-transfer within a leg rejected by default', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20', selfTransfer: 'reported' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    expect(joinLegs([a], [b], c).rejections.a_self_transfer).toBe(1);
  });

  it('stale price after failed refresh → not in main ranking', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20', priceStatus: 'stale' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    const k = joinLegs([a], [b], c).combinations[0];
    expect(k.status).toBe('stale');
    expect(splitAndRank([k]).travel.main).toHaveLength(0);
  });

  it('same physical pair from two providers → cheapest kept, other retained as alternative', () => {
    const a1 = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const a2 = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20', provider: 'serpapi', price: { minor: 29000, currency: 'EUR' } });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    const r = joinLegs([a1, a2], [b], c);
    expect(r.combinations).toHaveLength(1);
    expect(r.combinations[0].airfareMinor).toBe(39000);
    expect(r.combinations[0].alternatives).toHaveLength(1);
  });

  it('savings computed against same-origin baseline only', () => {
    const a = A({ destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    const base = A({ destination: 'NRT', role: 'baseline', departLocal: '2026-12-24T14:30', arriveLocal: '2026-12-25T10:00', price: { minor: 68000, currency: 'EUR' } });
    const j = joinLegs([a], [b], c);
    const bl = evaluateBaselines([base], c).valid;
    applySavings(j.combinations, bl);
    expect(j.combinations[0].savingsVsBaselineMinor).toBe(68000 - 45500);
  });

  it('EIN positioning not set → partial cost flagged', () => {
    const a = A({ origin: 'EIN', destination: 'XMN', departLocal: '2026-12-24T20:30', arriveLocal: '2026-12-25T14:20' });
    const b = B({ origin: 'XMN', departLocal: '2026-12-26T14:00', arriveLocal: '2026-12-26T18:40' });
    const k = joinLegs([a], [b], c).combinations[0];
    expect(k.costComplete).toBe(false);
    expect(k.flags.join(' ')).toMatch(/PARTIAL COST/);
  });
});

describe('time zones and DST', () => {
  it('rejects a non-existent local time (spring-forward gap)', () => {
    const r = localToUtc('2027-03-28T02:30', 'AMS');
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('nonexistent_local_time');
  });
  it('flags an ambiguous local time (fall-back overlap)', () => {
    const r = localToUtc('2026-10-25T02:30', 'AMS');
    expect(r.ok && r.ambiguous).toBe(true);
  });
  it('unknown airport blocks conversion', () => {
    expect(localToUtc('2026-12-24T10:00', 'ZZZ').ok).toBe(false);
  });
  it('converts Asia/Shanghai correctly', () => {
    const r = localToUtc('2026-12-25 14:20', 'XMN');
    expect(r.ok && r.utc).toBe('2026-12-25T06:20:00Z');
  });
});
