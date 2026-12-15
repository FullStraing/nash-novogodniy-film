import { AnimatePresence, motion } from "motion/react";
import { TARIFFS, type TariffId } from "@/lib/catalog";
import { formatSom } from "@/lib/order";
import { formatCountdown, useNow } from "@/lib/client/useNow";
import { priceState, stepDateLabel } from "@/lib/pricing";
import { PosterCard } from "../PosterCard";
import { Chip, ErrorNote, PrimaryButton, StepTitle } from "./ui";

interface Props {
  title: string;
  photo: string | undefined;
  aiPoster: string | null;
  posterLoading: boolean;
  tariff: TariffId;
  phone: string;
  submitting: boolean;
  error: string | null;
  onTariff: (id: TariffId) => void;
  onPhone: (v: string) => void;
  onSubmit: () => void;
}

/** Keeps only up to 9 local digits; the +996 prefix is shown separately. */
export const cleanLocalPhone = (v: string) =>
  v.replace(/\D/g, "").replace(/^996/, "").replace(/^0/, "").slice(0, 9);

export function StepPoster(p: Props) {
  const now = useNow();
  const prices = now === null ? null : priceState(now);
  const price = prices?.current[p.tariff];
  const phoneOk = p.phone.length === 9;

  return (
    <div className="space-y-6">
      <StepTitle kicker="Ваша афиша" title="Вот какими героями вы станете" />

      <div className="relative mx-auto w-60">
        <AnimatePresence mode="wait">
          <motion.div
            key={p.aiPoster ? "ai" : "draft"}
            initial={{ opacity: 0, scale: 0.92, rotateY: -20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6 }}
          >
            <PosterCard
              title={p.title}
              image={p.aiPoster ?? p.photo}
              tagline="Наш новогодний фильм"
            />
          </motion.div>
        </AnimatePresence>
        {p.posterLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl bg-night/60 text-white backdrop-blur-[2px]">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/30 border-t-white" />
            <span className="mt-3 text-sm font-semibold">
              Рисуем ваших героев…
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-2">
        {TARIFFS.map((t) => (
          <Chip
            key={t.id}
            active={p.tariff === t.id}
            onClick={() => p.onTariff(t.id)}
          >
            <span className="flex items-center justify-between gap-3">
              <span>
                <span className="font-bold">{t.title}</span>{" "}
                <span className="text-muted">· {t.duration}</span>
                {t.popular && (
                  <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold text-white">
                    ХИТ
                  </span>
                )}
                <span className="block text-xs text-muted">
                  {t.perks.slice(1).join(" · ")}
                </span>
              </span>
              <span className="shrink-0 whitespace-nowrap text-right">
                <span className="block font-extrabold">
                  {prices ? formatSom(prices.current[t.id]) : "…"}
                </span>
                {prices?.next && (
                  <span className="block text-xs text-brand">
                    с {stepDateLabel(prices.next)} —{" "}
                    {formatSom(prices.next.prices[t.id])}
                  </span>
                )}
              </span>
            </span>
          </Chip>
        ))}
      </div>

      <label className="block">
        <span className="text-sm text-muted">
          WhatsApp — пришлём сюда фильм
        </span>
        <span className="mt-2 flex items-center rounded-2xl bg-white ring-1 ring-line focus-within:ring-2 focus-within:ring-brand">
          <span className="pl-4 pr-1 text-muted">+996</span>
          <input
            value={p.phone}
            onChange={(e) => p.onPhone(cleanLocalPhone(e.target.value))}
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="700 123 456"
            className="w-full bg-transparent px-2 py-3.5 text-base outline-none placeholder:text-muted"
          />
        </span>
      </label>

      {prices?.next && now !== null && (
        <p className="rounded-xl bg-brand/10 px-4 py-2.5 text-center text-sm text-brand">
          ⏰ Цена вырастет через{" "}
          <b className="tabular-nums">
            {formatCountdown(prices.next.from - now)}
          </b>{" "}
          — оформите сейчас по текущей
        </p>
      )}

      <ErrorNote message={p.error} />

      <div className="sticky bottom-4 z-20">
        <PrimaryButton disabled={!phoneOk || p.submitting} onClick={p.onSubmit}>
          {p.submitting
            ? "Создаём заказ…"
            : phoneOk
              ? `Оплатить ${price ? formatSom(price) : ""} →`
              : "Введите WhatsApp ↑"}
        </PrimaryButton>
      </div>
      <p className="text-center text-xs text-muted">
        Оплата по QR любым банком КР · готово за 24 часа · переделаем бесплатно,
        если что-то не так
      </p>
    </div>
  );
}
