import { describe, expect, it } from "vitest";
import { PRICE_STEPS, priceFor, priceState } from "./pricing";

// Bishkek is UTC+6: 23:59:59 local on 17 Dec = 17:59:59 UTC.
const bishkek = (day: number, h = 12, m = 0) =>
  Date.UTC(2026, 11, day, h - 6, m);

describe("price schedule", () => {
  it("is ordered and never gets cheaper", () => {
    for (let i = 1; i < PRICE_STEPS.length; i++) {
      expect(PRICE_STEPS[i].from).toBeGreaterThan(PRICE_STEPS[i - 1].from);
      for (const t of ["short", "standard", "premium"] as const) {
        expect(PRICE_STEPS[i].prices[t]).toBeGreaterThan(
          PRICE_STEPS[i - 1].prices[t],
        );
      }
    }
  });

  it("charges the first price before the first increase", () => {
    expect(priceFor("standard", bishkek(15))).toBe(1990);
  });

  it("switches exactly at Bishkek midnight", () => {
    expect(priceFor("standard", bishkek(17, 23, 59))).toBe(1990);
    expect(priceFor("standard", bishkek(18, 0, 0))).toBe(2090);
  });

  it("keeps the last price after the final step", () => {
    expect(priceFor("premium", bishkek(30))).toBe(
      PRICE_STEPS.at(-1)!.prices.premium,
    );
  });
});

describe("priceState", () => {
  it("reports the next price and when it starts", () => {
    const s = priceState(bishkek(15));
    expect(s.current.standard).toBe(1990);
    expect(s.next?.prices.standard).toBe(2090);
    expect(s.next?.from).toBe(bishkek(18, 0, 0));
  });

  it("has no next step on the last one", () => {
    expect(priceState(bishkek(30)).next).toBeNull();
  });
});
