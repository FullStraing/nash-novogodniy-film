import Link from "next/link";
import { TARIFFS } from "@/lib/catalog";
import { NextPriceHint, PriceTag } from "../PriceTimer";
import { Reveal } from "../Reveal";
import { SectionTitle } from "./Sections";

export function Pricing() {
  return (
    <section id="prices" className="bg-cream">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <SectionTitle title="Один платёж. Без подписок." />
        <NextPriceHint className="mt-3 inline-block rounded-full bg-brand px-4 py-1.5 text-sm text-white" />
        <div className="mt-8 grid items-stretch gap-4 md:grid-cols-3">
          {TARIFFS.map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <div
                className={`card relative flex h-full flex-col p-6 ${t.popular ? "border-2 border-brand" : ""}`}
              >
                {t.popular && (
                  <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                    Выбирают чаще всего
                  </span>
                )}
                <p className="text-lg font-bold">
                  {t.title}{" "}
                  <span className="font-normal text-muted">
                    · {t.duration} мин
                  </span>
                </p>
                <div className="mt-3">
                  <PriceTag tariff={t.id} big />
                </div>
                <ul className="mt-5 flex-1 space-y-1.5">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="font-bold text-pine">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/order?tariff=${t.id}`}
                  className={`mt-6 rounded-2xl px-5 py-3 text-center font-bold ${t.popular ? "btn-brand" : "border-2 border-ink hover:bg-ink hover:text-white"}`}
                >
                  Выбрать
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-muted">
          <b className="text-ink">Не понравится афиша — ничего не платите.</b>{" "}
          Оплата по QR любым банком Кыргызстана. Закажите до 29 декабря — фильм
          будет к Новому году.
        </p>
      </div>
    </section>
  );
}
