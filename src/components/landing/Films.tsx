"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FILMS } from "@/lib/examples";
import { Reveal } from "../Reveal";
import { FilmCard } from "./FilmCard";

/** "Watch real examples" — the strongest proof on the page, right after the hero. */
export function Films() {
  // Only one film plays with sound at a time.
  const [active, setActive] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const leave = useCallback(
    (video: string) => setActive((cur) => (cur === video ? null : cur)),
    [],
  );

  // Leaving the whole section always silences it, even if a card's own observer missed it.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setActive(null);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="examples" className="py-16">
      <Reveal className="mx-auto max-w-5xl px-5">
        <h2 className="text-[2.4rem] font-extrabold tracking-tight sm:text-5xl">
          Посмотрите, какие фильмы получаются.
        </h2>
        <p className="mt-2 text-lg text-muted">
          Пары, мамы, бабушки, вся семья — у каждого своя история. Нажмите на
          ролик, чтобы посмотреть со звуком.
        </p>
        <p className="mt-1 text-xs text-muted">
          Демо-фрагменты, герои вымышленные. Ваш фильм — 1,5–3 минуты с вашей
          семьёй.
        </p>
      </Reveal>
      <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-auto sm:grid sm:max-w-5xl sm:grid-cols-4 sm:overflow-visible">
        {FILMS.map((f) => (
          <FilmCard
            key={f.video}
            film={f}
            active={active === f.video}
            onToggle={() =>
              setActive((cur) => (cur === f.video ? null : f.video))
            }
            onLeave={() => leave(f.video)}
          />
        ))}
      </div>
    </section>
  );
}
