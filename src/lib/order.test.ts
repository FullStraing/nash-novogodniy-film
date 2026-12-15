import { describe, expect, it } from "vitest";
import {
  buildOrder,
  formatSom,
  makeOrderCode,
  orderInputSchema,
  paidInputSchema,
  uniqueAmount,
} from "./order";
import { TARIFFS, findTariff } from "./catalog";
import { timeLeft } from "./deadline";
import { createRateLimiter } from "./rate-limit";

describe("makeOrderCode", () => {
  it("builds a TS- code with 5 unambiguous characters (32^5 combinations)", () => {
    expect(makeOrderCode(() => 0)).toBe("TS-22222");
    expect(makeOrderCode(() => 0.99999)).toBe("TS-ZZZZZ");
    expect(makeOrderCode()).toMatch(/^TS-[2-9A-HJ-NP-Z]{5}$/);
  });
});

describe("uniqueAmount", () => {
  it("subtracts a tail between 1 and 99 so each order has its own sum", () => {
    expect(uniqueAmount(1990, () => 0)).toBe(1989);
    expect(uniqueAmount(1990, () => 0.99999)).toBe(1891);
  });

  it("rejects non-positive prices", () => {
    expect(() => uniqueAmount(0, () => 0.5)).toThrow();
  });
});

describe("formatSom", () => {
  it("groups thousands with a space", () => {
    expect(formatSom(1990)).toBe("1 990 сом");
  });
});

describe("catalog", () => {
  it("preselects the standard tariff", () => {
    expect(TARIFFS.find((t) => t.popular)?.id).toBe("standard");
  });

  it("finds tariffs by id and returns undefined for unknown ids", () => {
    expect(findTariff("standard")?.duration).toBe("2:00");
    expect(findTariff("nope")).toBeUndefined();
  });
});

describe("orderInputSchema", () => {
  const valid = {
    recipient: "family",
    names: "Айгерим, Бакыт и Алинур",
    story: "first-new-year",
    note: "",
    language: "ru",
    tariff: "standard",
    whatsapp: "+996 700 123 456",
  };

  it("accepts a minimal valid order", () => {
    expect(orderInputSchema.parse(valid).whatsapp).toBe("+996700123456");
  });

  it("allows empty names (we will fill them later in chat)", () => {
    expect(orderInputSchema.safeParse({ ...valid, names: "" }).success).toBe(
      true,
    );
  });

  it("rejects an unknown tariff or recipient", () => {
    expect(
      orderInputSchema.safeParse({ ...valid, tariff: "gold" }).success,
    ).toBe(false);
    expect(
      orderInputSchema.safeParse({ ...valid, recipient: "boss" }).success,
    ).toBe(false);
  });

  it("rejects a non-Kyrgyz or malformed WhatsApp number", () => {
    expect(
      orderInputSchema.safeParse({ ...valid, whatsapp: "12345" }).success,
    ).toBe(false);
  });

  it("accepts local 0XXX numbers and normalises them to +996", () => {
    expect(
      orderInputSchema.parse({ ...valid, whatsapp: "0700 123 456" }).whatsapp,
    ).toBe("+996700123456");
  });

  it("caps the free-text note length", () => {
    expect(
      orderInputSchema.safeParse({ ...valid, note: "a".repeat(601) }).success,
    ).toBe(false);
  });
});

describe("paidInputSchema", () => {
  it("requires a well-formed order code and amount", () => {
    expect(
      paidInputSchema.safeParse({ code: "TS-7KQ2M", amount: 1987 }).success,
    ).toBe(true);
    expect(
      paidInputSchema.safeParse({ code: "XX", amount: 1987 }).success,
    ).toBe(false);
  });
});

describe("buildOrder", () => {
  it("returns a new order object with code and unique amount without mutating input", () => {
    const input = orderInputSchema.parse({
      recipient: "mom",
      names: "Мама",
      story: "kindest-year",
      note: "",
      language: "ky",
      tariff: "short",
      whatsapp: "+996555000111",
    });
    const frozen = Object.freeze({ ...input });
    const order = buildOrder(frozen, () => 0, Date.UTC(2026, 11, 15));
    expect(order.code).toBe("TS-22222");
    expect(order.amount).toBe(1289);
    expect(order.basePrice).toBe(1290);
    expect(frozen).toEqual(input);
  });

  it("charges the scheduled price for the order date", () => {
    const input = orderInputSchema.parse({
      recipient: "mom",
      names: "",
      story: "kindest-year",
      note: "",
      language: "ru",
      tariff: "standard",
      whatsapp: "+996555000111",
    });
    expect(buildOrder(input, () => 0, Date.UTC(2026, 11, 22)).basePrice).toBe(
      2290,
    );
  });
});

describe("timeLeft", () => {
  it("counts down to the deadline and floors at zero", () => {
    const deadline = Date.UTC(2026, 11, 29, 17, 59, 0);
    const t = timeLeft(
      deadline,
      deadline - (2 * 86400 + 3 * 3600 + 4 * 60) * 1000,
    );
    expect(t).toEqual({ days: 2, hours: 3, minutes: 4, over: false });
    expect(timeLeft(deadline, deadline + 1000).over).toBe(true);
  });
});

describe("createRateLimiter", () => {
  it("forgets expired keys so memory stays bounded", () => {
    let now = 0;
    const limiter = createRateLimiter({
      limit: 1,
      windowMs: 1000,
      now: () => now,
    });
    for (let i = 0; i < 100; i++) limiter(`ip${i}`);
    now = 5000;
    limiter("fresh");
    expect(limiter.size()).toBe(1);
  });

  it("allows up to the limit per key inside the window", () => {
    let now = 0;
    const limiter = createRateLimiter({
      limit: 2,
      windowMs: 1000,
      now: () => now,
    });
    expect(limiter("a")).toBe(true);
    expect(limiter("a")).toBe(true);
    expect(limiter("a")).toBe(false);
    expect(limiter("b")).toBe(true);
    now = 1001;
    expect(limiter("a")).toBe(true);
  });
});
