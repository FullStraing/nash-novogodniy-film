import { describe, expect, it } from "vitest";
import { signPayment, verifyPayment } from "./token";

const p = { code: "TS-7KQ2M", amount: 1950, phone: "+996700123456" };
const SECRET = "s3cret";
const HOUR = 3600_000;

describe("payment token", () => {
  it("verifies a token for the same order within 48 hours", () => {
    const token = signPayment(p, 1_000, SECRET);
    expect(verifyPayment(p, token, 1_000 + 47 * HOUR, SECRET)).toBe(true);
  });

  it("rejects tampered amount, code, phone, secret or garbage", () => {
    const token = signPayment(p, 1_000, SECRET);
    expect(verifyPayment({ ...p, amount: 1951 }, token, 2_000, SECRET)).toBe(
      false,
    );
    expect(
      verifyPayment({ ...p, code: "TS-AAAAA" }, token, 2_000, SECRET),
    ).toBe(false);
    expect(
      verifyPayment({ ...p, phone: "+996700000000" }, token, 2_000, SECRET),
    ).toBe(false);
    expect(verifyPayment(p, token, 2_000, "other")).toBe(false);
    expect(verifyPayment(p, "nope", 2_000, SECRET)).toBe(false);
  });

  it("rejects expired tokens", () => {
    const token = signPayment(p, 1_000, SECRET);
    expect(verifyPayment(p, token, 1_000 + 49 * HOUR, SECRET)).toBe(false);
  });
});
