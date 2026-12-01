import { log } from '../util/log.js';
import { sleep } from '../util/sleep.js';

export type MeterCategory = 'calendar' | 'exact' | 'refresh' | 'diagnostics';

export class BudgetExceededError extends Error {}

export interface BudgetPlan {
  /** Fresh metered calls this run may spend: min(configured max, remaining quota - reserve). */
  runCap: number;
  allocation: Record<MeterCategory, number>;
  hourlyLimit: number;
  usedThisHourAtStart: number;
  source: string;
}

/** Computes the authorised cap for one run. Never negative; uses the account balance when known. */
export function planBudget(opts: {
  maxPerRun: number;
  reserve: number;
  monthlyLimit: number;
  hourlyLimit: number;
  allocation: Record<MeterCategory, number>;
  accountSearchesLeft: number | null;
  accountHourlyLimit: number | null;
  thisHourSearches: number | null;
  cliCap?: number;
}): BudgetPlan {
  const left = opts.accountSearchesLeft ?? null;
  const remainingMinusReserve = left === null ? 0 : Math.max(0, left - opts.reserve);
  let runCap = Math.min(opts.maxPerRun, remainingMinusReserve);
  if (opts.cliCap !== undefined) runCap = Math.min(runCap, opts.cliCap);
  return {
    runCap,
    allocation: opts.allocation,
    hourlyLimit: Math.min(opts.hourlyLimit, opts.accountHourlyLimit ?? opts.hourlyLimit),
    usedThisHourAtStart: opts.thisHourSearches ?? 0,
    source:
      left === null
        ? 'account balance unknown -> 0 metered calls allowed'
        : `min(max_per_run ${opts.maxPerRun}, searches_left ${left} - reserve ${opts.reserve}${opts.cliCap !== undefined ? `, --max-metered-requests ${opts.cliCap}` : ''}) = ${runCap}`,
  };
}

/**
 * Request ledger + rolling one-hour limiter. Every call that might be billed is counted (cache misses are
 * assumed billable until proven otherwise). Never bursts past the hourly limit; waits instead.
 */
export class MeteredBudget {
  private used: Record<MeterCategory, number> = { calendar: 0, exact: 0, refresh: 0, diagnostics: 0 };
  private stamps: number[] = [];
  total = 0;
  refunds = 0;
  /** Category charged by the provider gate for the next metered call (set by the phase making the call). */
  category: MeterCategory = 'calendar';

  constructor(
    readonly plan: BudgetPlan,
    private now: () => number = Date.now,
    private wait: (ms: number) => Promise<void> = sleep,
  ) {
    // Account for searches already made this hour (spread conservatively as "just now").
    for (let i = 0; i < plan.usedThisHourAtStart; i++) this.stamps.push(this.now());
  }

  remaining(cat?: MeterCategory): number {
    const total = this.plan.runCap - this.total;
    if (!cat) return Math.max(0, total);
    return Math.max(0, Math.min(total, this.categoryCap(cat) - this.used[cat]));
  }

  categoryCap(cat: MeterCategory): number {
    return this.plan.allocation[cat];
  }

  usedIn(cat: MeterCategory): number {
    return this.used[cat];
  }

  /** Reserve one metered call or throw BudgetExceededError. Waits for the hourly window if needed. */
  async acquire(cat: MeterCategory, label: string): Promise<void> {
    if (this.remaining(cat) <= 0) throw new BudgetExceededError(`metered budget exhausted for ${cat} (${label})`);
    for (;;) {
      const cutoff = this.now() - 3600_000;
      this.stamps = this.stamps.filter((t) => t > cutoff);
      if (this.stamps.length < this.plan.hourlyLimit) break;
      const ms = this.stamps[0] - cutoff + 1000;
      log.info(`  hourly limit ${this.plan.hourlyLimit} reached; pausing ${Math.ceil(ms / 60000)} min before "${label}" (Ctrl-C is safe; rerun resumes from cache)`);
      await this.wait(ms);
    }
    this.stamps.push(this.now());
    this.used[cat]++;
    this.total++;
  }

  /** A response proven to be a provider cache hit is free: give the slot back. */
  refund(cat: MeterCategory) {
    this.used[cat]--;
    this.total--;
    this.refunds++;
  }

  summary() {
    return { runCap: this.plan.runCap, used: this.total, byCategory: { ...this.used }, refundedCacheHits: this.refunds, source: this.plan.source };
  }
}
