import Link from "next/link";
import { Ornament } from "../Ornament";
import { NextPriceHint } from "../PriceTimer";
import { Reveal } from "../Reveal";
import { SectionTitle } from "./Sections";

const FAQ = [
  {
    q: "Сколько нужно фото?",
    a: "Хватит одного общего фото. Лучше 2–4, где хорошо видны лица — так герои получатся ещё более похожими.",
  },
  {
    q: "Когда будет готово?",
    a: "Сценарий — в течение пары часов после оплаты, фильм — в течение 24 часов после того, как вы его утвердите.",
  },
  {
    q: "Как оплатить?",
    a: "По QR-коду любым банком Кыргызстана: MBank, О!Деньги, Bakai, Optima и другие. После оплаты нажмите «Я оплатил» — мы подтвердим в WhatsApp.",
  },
  {
    q: "Успеете к Новому году?",
    a: "Да, если заказать до 29 декабря. 30 декабря принимаем срочные заказы, пока есть места.",
  },
  {
    q: "А если не понравится?",
    a: "Афишу вы видите бесплатно до оплаты. Если в готовом фильме что-то не так — бесплатно переделаем.",
  },
  {
    q: "Что с моими фото?",
    a: "Используем их только для вашего фильма и удаляем через 30 дней после доставки. Никому не передаём.",
  },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16">
      <SectionTitle title="Частые вопросы" />
      <div className="mt-10 space-y-3">
        {FAQ.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.05}>
            <details className="card group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-bold">
                {f.q}
                <span className="text-brand transition group-open:rotate-45">
                  ＋
                </span>
              </summary>
              <p className="mt-3 text-muted">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="bg-brand pb-6 pt-6 text-center text-white">
      <Ornament className="text-gold/80" />
      <Reveal className="px-5 py-12">
        <h2 className="mx-auto max-w-2xl text-[2.4rem] leading-tight font-extrabold sm:text-5xl">
          В прошлом году — носки.
          <br />В этом — фильм про вас.
        </h2>
        <Link
          href="/order"
          className="mt-8 inline-block rounded-2xl bg-white px-8 py-4 text-lg font-bold text-brand shadow-[0_4px_0_#00000033]"
        >
          Создать мой фильм →
        </Link>
        <NextPriceHint className="mt-4 block text-sm text-white/90" />
      </Reveal>
      <Ornament className="rotate-180 text-gold/80" />
    </section>
  );
}

export function StickyCta() {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:hidden">
      <Link
        href="/order"
        className="btn-brand block rounded-2xl px-5 py-4 text-center font-bold"
      >
        Создать мой фильм →
      </Link>
    </div>
  );
}
