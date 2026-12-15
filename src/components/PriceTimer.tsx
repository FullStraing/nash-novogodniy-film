"use client";

import type { TariffId } from "@/lib/catalog";
import { formatCountdown, useNow } from "@/lib/client/useNow";
import { ORDER_DEADLINE } from "@/lib/deadline";
import { formatSom } from "@/lib/order";
import { priceState, stepDateLabel } from "@/lib/pricing";

/** Thin red bar on top of the page: real countdown to the next scheduled price increase. */
export function PriceBar() {
  const now = useNow();
  if (now === null) return <div className="h-10 bg-brand" />;
  const { current, next } = priceState(now);

  return (
    <div className="sticky top-0 z-50 bg-brand px-4 py-2.5 text-center text-[13px] leading-tight text-white sm:text-sm">
      {next ? (
        <>
          Цена вырастет через{" "}
          <b className="tabular-nums">{formatCountdown(next.from - now)}</b>
          <span className="hidden sm:inline">
            {" "}
            · сейчас {formatSom(current.standard)}, с {stepDateLabel(next)} —{" "}
            {formatSom(next.prices.standard)}
          </span>
        </>
      ) : (
        <>
          Приём заказов закрывается через{" "}
          <b className="tabular-nums">
            {formatCountdown(ORDER_DEADLINE - now)}
          </b>
        </>
      )}
    </div>
  );
}

/** Current price for a tariff plus the honest "from <date> it costs X" line. */
export function PriceTag({
  tariff,
  big = false,
}: {
  tariff: TariffId;
  big?: boolean;
}) {
  const now = useNow();
  if (now === null)
    return (
      <span
        className={`inline-block animate-pulse rounded bg-ink/10 ${big ? "h-9 w-32" : "h-5 w-20"}`}
      />
    );
  const { current, next } = priceState(now);
  return (
    <span className="block">
      <span
        className={`block font-extrabold tabular-nums ${big ? "text-4xl tracking-tight" : "text-lg"}`}
      >
        {formatSom(current[tariff])}
      </span>
      {next && (
        <span
          className={`block text-brand ${big ? "mt-1 text-sm" : "text-xs"}`}
        >
          с {stepDateLabel(next)} — {formatSom(next.prices[tariff])}
        </span>
      )}
    </span>
  );
}

/** Inline countdown text, e.g. inside a CTA hint. */
export function NextPriceHint({ className = "" }: { className?: string }) {
  const now = useNow();
  if (now === null) return <span className={className}>&nbsp;</span>;
  const { next } = priceState(now);
  if (!next)
    return <span className={className}>Последние дни приёма заказов</span>;
  return (
    <span className={className}>
      Цена вырастет через{" "}
      <b className="tabular-nums">{formatCountdown(next.from - now)}</b>
    </span>
  );
}
