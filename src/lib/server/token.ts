import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const TOKEN_MAX_AGE_MS = 48 * 3600_000;

interface PaymentRef {
  code: string;
  amount: number;
  phone: string;
}

let devSecret: string | null = null;

/** ORDER_SECRET is required in production; in dev a per-process secret is generated. */
export function orderSecret(): string {
  const secret = process.env.ORDER_SECRET;
  if (secret) return secret;
  if (process.env.NODE_ENV === "production")
    throw new Error("ORDER_SECRET is not configured");
  devSecret ??= randomBytes(32).toString("hex");
  return devSecret;
}

const mac = (p: PaymentRef, issuedAt: number, secret: string) =>
  createHmac("sha256", secret)
    .update(`${p.code}|${p.amount}|${p.phone}|${issuedAt}`)
    .digest("hex");

export function signPayment(
  p: PaymentRef,
  issuedAt: number,
  secret: string,
): string {
  return `${issuedAt}.${mac(p, issuedAt, secret)}`;
}

export function verifyPayment(
  p: PaymentRef,
  token: string,
  now: number,
  secret: string,
): boolean {
  const [issuedRaw, sig] = token.split(".");
  const issuedAt = Number(issuedRaw);
  if (
    !sig ||
    !Number.isFinite(issuedAt) ||
    now - issuedAt > TOKEN_MAX_AGE_MS ||
    issuedAt > now + 60_000
  )
    return false;
  const expected = Buffer.from(mac(p, issuedAt, secret), "hex");
  const given = Buffer.from(sig, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
