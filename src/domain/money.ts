import type { Money } from './types.js';

export function eur(amount: number, currency = 'EUR'): Money {
  return { minor: Math.round(amount * 100), currency };
}

export function toMinor(amount: number): number {
  return Math.round(amount * 100);
}

/** Adds only same-currency amounts. Different currencies require an explicit, recorded FX conversion. */
export function addMoney(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new CurrencyMismatchError(a.currency, b.currency);
  return { minor: a.minor + b.minor, currency: a.currency };
}

export class CurrencyMismatchError extends Error {
  constructor(a: string, b: string) {
    super(`Refusing to add ${a} and ${b} without a recorded FX conversion`);
  }
}

export function fmt(minor: number | null | undefined, currency = 'EUR'): string {
  if (minor === null || minor === undefined) return 'unknown';
  const sym = currency === 'EUR' ? '€' : `${currency} `;
  const v = minor / 100;
  return `${sym}${Number.isInteger(v) ? v.toFixed(0) : v.toFixed(2)}`;
}
