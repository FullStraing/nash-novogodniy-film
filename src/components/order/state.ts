import {
  DEFAULT_STORY,
  RECIPIENTS,
  TARIFFS,
  type LanguageId,
  type RecipientId,
  type StoryId,
  type TariffId,
} from "@/lib/catalog";

export type Step = "who" | "photos" | "story" | "poster" | "pay" | "done";
export const STEP_ORDER: Step[] = [
  "who",
  "photos",
  "story",
  "poster",
  "pay",
  "done",
];

export interface Payment {
  code: string;
  amount: number;
  phone: string;
  token: string;
}

export interface WizardState {
  step: Step;
  recipient: RecipientId;
  names: string;
  story: StoryId;
  language: LanguageId;
  tariff: TariffId;
  phone: string;
  photos: File[];
  previews: string[];
  aiPoster: string | null;
  posterKey: string | null;
  posterLoading: boolean;
  payment: Payment | null;
  busy: boolean;
  error: string | null;
}

const isRecipient = (v: string | null): v is RecipientId =>
  RECIPIENTS.some((r) => r.id === v);
const isTariff = (v: string | null): v is TariffId =>
  TARIFFS.some((t) => t.id === v);

export function initialState(params: {
  for: string | null;
  tariff: string | null;
}): WizardState {
  const recipient = isRecipient(params.for) ? params.for : "family";
  return {
    step: isRecipient(params.for) ? "photos" : "who",
    recipient,
    names: "",
    story: DEFAULT_STORY[recipient],
    language: "ru",
    tariff: isTariff(params.tariff) ? params.tariff : "standard",
    phone: "",
    photos: [],
    previews: [],
    aiPoster: null,
    posterKey: null,
    posterLoading: false,
    payment: null,
    busy: false,
    error: null,
  };
}

const DEFAULT_TITLES: Record<RecipientId, string> = {
  family: "Наша семья",
  kids: "Маленький герой",
  mom: "Апа, ты — чудо",
  grandparents: "Сказка про бабушку и дедушку",
  couple: "Наша история любви",
};

export const posterTitle = (s: Pick<WizardState, "names" | "recipient">) =>
  s.names.trim() || DEFAULT_TITLES[s.recipient];

// localStorage (not sessionStorage): in-app browsers often drop session storage
// while the customer is away in their bank app.
const PAYMENT_KEY = "kino.payment";
const PAYMENT_TTL_MS = 48 * 3600_000;

export function savePayment(p: Payment | null, now = Date.now()) {
  try {
    if (p)
      localStorage.setItem(PAYMENT_KEY, JSON.stringify({ ...p, savedAt: now }));
    else localStorage.removeItem(PAYMENT_KEY);
  } catch {
    // storage may be blocked (private mode); payment still works in-memory
  }
}

export function loadPayment(now = Date.now()): Payment | null {
  try {
    const raw = localStorage.getItem(PAYMENT_KEY);
    const p = raw
      ? (JSON.parse(raw) as Partial<Payment> & { savedAt?: number })
      : null;
    const valid =
      p &&
      typeof p.code === "string" &&
      typeof p.amount === "number" &&
      typeof p.phone === "string" &&
      typeof p.token === "string" &&
      typeof p.savedAt === "number" &&
      now - p.savedAt < PAYMENT_TTL_MS;
    return valid
      ? { code: p.code!, amount: p.amount!, phone: p.phone!, token: p.token! }
      : null;
  } catch {
    return null;
  }
}
