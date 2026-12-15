import Link from "next/link";
import { RECIPIENTS } from "@/lib/catalog";
import { Reveal } from "../Reveal";

const STEPS = [
  {
    n: "1",
    title: "Расскажите, для кого фильм",
    text: "Пара нажатий — всё остальное мы уже заполнили за вас.",
  },
  {
    n: "2",
    title: "Из ваших фото — герои",
    text: "Лица, причёски, очки — всё узнаваемо.",
  },
  {
    n: "3",
    title: "Сразу видите афишу",
    text: "Бесплатно, до оплаты. Нравится — заказываете.",
  },
  {
    n: "4",
    title: "Фильм за 24 часа",
    text: "Присылаем сценарий, потом готовый мультфильм в WhatsApp.",
  },
];

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <Reveal>
      <h2 className="text-[2.4rem] leading-tight font-extrabold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-2 text-lg text-muted">{sub}</p>}
    </Reveal>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-5xl px-5 py-16">
        <SectionTitle title="Так появляется ваш фильм." />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08} className="card p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-white">
                {s.n}
              </span>
              <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
              <p className="mt-1 text-muted">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ForWhom() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <SectionTitle
        title="Для кого подарок?"
        sub="Выберите — и сразу к фото."
      />
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
        {RECIPIENTS.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.05}>
            <Link
              href={`/order?for=${r.id}`}
              className="card group flex h-full flex-col items-center p-5 text-center transition hover:-translate-y-0.5 hover:border-brand"
            >
              <span className="text-4xl transition group-hover:scale-110">
                {r.emoji}
              </span>
              <span className="mt-2 font-bold">{r.title}</span>
              <span className="mt-0.5 text-sm text-muted">{r.hint}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
