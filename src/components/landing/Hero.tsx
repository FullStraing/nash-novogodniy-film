"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Garland } from "../Garland";
import { Logo } from "../Logo";
import { NextPriceHint } from "../PriceTimer";
import { HeroMedia } from "./HeroMedia";

const CHECKS = [
  "Бесплатная афиша — без оплаты",
  "Закажите до 29 декабря — фильм будет к 31-му",
];

export function Hero() {
  return (
    <section className="bg-[radial-gradient(ellipse_at_70%_40%,#ffe7c2_0%,transparent_60%)] bg-paper">
      <Garland className="-mb-2" />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <Link
          href="/order"
          className="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold hover:bg-ink hover:text-white"
        >
          Заказать
        </Link>
      </header>

      <div className="mx-auto grid max-w-6xl items-center gap-6 md:grid-cols-[1fr_1.1fr] md:gap-10 md:px-5 md:py-10">
        <div className="px-5 md:px-0">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[2.6rem] sm:text-6xl"
          >
            Ваш собственный новогодний мультфильм.
            <span className="block text-brand">С вами в главной роли.</span>
          </motion.h1>
          <p className="mt-4 max-w-md text-lg text-muted">
            Пришлите пару фото — и вы с близкими станете героями мультфильма о
            вашей истории. Лучший подарок на Новый год.
          </p>
          <div className="mt-7 hidden md:block">
            <HeroCta />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="aspect-video overflow-hidden md:rounded-3xl md:shadow-xl"
        >
          <HeroMedia />
        </motion.div>

        <div className="px-5 pb-8 md:hidden">
          <HeroCta />
        </div>
      </div>
    </section>
  );
}

function HeroCta() {
  return (
    <div>
      <Link
        href="/order"
        className="btn-brand block rounded-2xl px-7 py-4 text-center text-lg font-bold md:inline-block"
      >
        Создать мой фильм →
      </Link>
      <ul className="mt-4 space-y-1.5 text-[15px]">
        {CHECKS.map((c) => (
          <li key={c} className="flex items-start gap-2">
            <span className="font-bold text-gold">✦</span>
            <span>{c}</span>
          </li>
        ))}
      </ul>
      <NextPriceHint className="mt-3 block text-sm text-brand" />
    </div>
  );
}
