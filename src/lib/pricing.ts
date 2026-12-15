import type { TariffId } from "./catalog";

type Prices = Record<TariffId, number>;

export interface PriceStep {
  /** Start of this price, epoch ms (Bishkek midnight). */
  from: number;
  prices: Prices;
}

/** Midnight in Bishkek (UTC+6) on the given December 2026 day. */
const bishkekMidnight = (day: number) => Date.UTC(2026, 11, day, -6, 0);

/**
 * Real, scheduled price increases — the price customers pay actually changes on these dates.
 * Edit here to change the schedule; the server charges by the same table.
 */
export const PRICE_STEPS: readonly PriceStep[] = [
  { from: 0, prices: { short: 1290, standard: 1990, premium: 2990 } },
  {
    from: bishkekMidnight(18),
    prices: { short: 1390, standard: 2090, premium: 3090 },
  },
  {
    from: bishkekMidnight(20),
    prices: { short: 1490, standard: 2190, premium: 3190 },
  },
  {
    from: bishkekMidnight(22),
    prices: { short: 1590, standard: 2290, premium: 3290 },
  },
  {
    from: bishkekMidnight(24),
    prices: { short: 1690, standard: 2390, premium: 3490 },
  },
  {
    from: bishkekMidnight(26),
    prices: { short: 1790, standard: 2490, premium: 3590 },
  },
  {
    from: bishkekMidnight(28),
    prices: { short: 1990, standard: 2790, premium: 3890 },
  },
];

export interface PriceState {
  current: Prices;
  next: PriceStep | null;
}

export function priceState(now: number): PriceState {
  const index = PRICE_STEPS.findLastIndex((s) => s.from <= now);
  const current = PRICE_STEPS[Math.max(0, index)].prices;
  return { current, next: PRICE_STEPS[index + 1] ?? null };
}

export function priceFor(tariff: TariffId, now: number): number {
  return priceState(now).current[tariff];
}

/** "20 декабря" for the day a step starts, in Bishkek time. */
export function stepDateLabel(step: PriceStep): string {
  const d = new Date(step.from + 6 * 3600_000);
  return `${d.getUTCDate()} декабря`;
}
