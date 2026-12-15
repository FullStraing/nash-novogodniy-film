import { z } from "zod";
import { LANGUAGES, RECIPIENTS, STORIES, TARIFFS, ids } from "./catalog";
import { priceFor } from "./pricing";

type Random = () => number;

const MAX_TAIL = 99;
const CODE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // no 0/O/1/I — easy to read aloud
const CODE_LENGTH = 5;
export const ORDER_CODE_RE = /^TS-[2-9A-HJ-NP-Z]{5}$/;

export function makeOrderCode(random: Random = Math.random): string {
  const chars = Array.from(
    { length: CODE_LENGTH },
    () =>
      CODE_ALPHABET[
        Math.min(
          CODE_ALPHABET.length - 1,
          Math.floor(random() * CODE_ALPHABET.length),
        )
      ],
  );
  return `TS-${chars.join("")}`;
}

/** Subtract a 1..99 som tail so every order has its own recognisable sum in the bank app. */
export function uniqueAmount(
  basePrice: number,
  random: Random = Math.random,
): number {
  if (!Number.isFinite(basePrice) || basePrice <= MAX_TAIL) {
    throw new Error(`Invalid base price: ${basePrice}`);
  }
  return basePrice - (1 + Math.floor(random() * MAX_TAIL));
}

export function formatSom(amount: number): string {
  return `${amount.toLocaleString("ru-RU").replace(/ | /g, " ")} сом`;
}

/** Accepts +996XXXXXXXXX, 996XXXXXXXXX or 0XXXXXXXXX with any spaces/dashes. */
export const kgPhoneSchema = z
  .string()
  .transform((v) => v.replace(/[\s\-()]/g, ""))
  .transform((v) =>
    v.startsWith("0") ? `+996${v.slice(1)}` : v.startsWith("996") ? `+${v}` : v,
  )
  .pipe(
    z
      .string()
      .regex(/^\+996\d{9}$/, "Введите номер в формате +996 XXX XXX XXX"),
  );

export const orderInputSchema = z.object({
  recipient: z.enum(ids(RECIPIENTS)),
  names: z.string().trim().max(120).default(""),
  story: z.enum(ids(STORIES)),
  note: z.string().trim().max(600).default(""),
  language: z.enum(ids(LANGUAGES)),
  tariff: z.enum(ids(TARIFFS)),
  whatsapp: kgPhoneSchema,
});

export type OrderInput = z.infer<typeof orderInputSchema>;

export const paidInputSchema = z.object({
  code: z.string().regex(ORDER_CODE_RE),
  amount: z.number().int().positive().max(100000),
});

export interface Order extends OrderInput {
  code: string;
  basePrice: number;
  amount: number;
}

/** Prices come from the dated schedule, so the server always charges today's price. */
export function buildOrder(
  input: OrderInput,
  random: Random = Math.random,
  now = Date.now(),
): Order {
  const basePrice = priceFor(input.tariff, now);
  return {
    ...input,
    code: makeOrderCode(random),
    basePrice,
    amount: uniqueAmount(basePrice, random),
  };
}
