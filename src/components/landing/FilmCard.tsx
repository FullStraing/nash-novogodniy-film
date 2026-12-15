"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { FILMS } from "@/lib/examples";
import { ExampleImage } from "../ExampleImage";
import { StillPlaceholder } from "../Placeholders";

type Film = (typeof FILMS)[number];

interface Props {
  film: Film;
  /** This card is the one playing with sound. Only one card can be active at a time. */
  active: boolean;
  onToggle: () => void;
  /** Called when the active card scrolls away, so its sound stops. */
  onLeave: () => void;
}

/**
 * Plays muted on loop while on screen and pauses off screen. Tapping it plays from the start with
 * sound; tapping again (or scrolling away, or starting another film) mutes it.
 */
export function FilmCard({ film, active, onToggle, onLeave }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [missing, setMissing] = useState(false);
  const [progress, setProgress] = useState(0);
  // Kept in a ref so the observer is not recreated on every parent render.
  const leaveRef = useRef(onLeave);
  useEffect(() => {
    leaveRef.current = onLeave;
  }, [onLeave]);

  // The error event can fire before hydration, so also check the element's state on mount.
  const attach = useCallback((v: HTMLVideoElement | null) => {
    ref.current = v;
    if (v && (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE))
      setMissing(true);
  }, []);

  // Pause while off screen; stop the sound if the active card scrolls away.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => undefined);
        } else {
          v.pause();
          leaveRef.current();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [missing]);

  // Sound follows the active flag; becoming active restarts the film from the beginning.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = !active;
    if (active) {
      v.currentTime = 0;
      v.play().catch(() => undefined);
    }
  }, [active]);

  return (
    <figure className="w-[62vw] max-w-[260px] shrink-0 snap-center sm:w-auto sm:max-w-none">
      <div
        className={`relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink shadow-lg transition ${
          active ? "ring-4 ring-brand ring-offset-2 ring-offset-paper" : ""
        }`}
      >
        {missing ? (
          <ExampleImage
            src={film.cover}
            alt={film.title}
            className="h-full w-full object-cover"
            fallback={<StillPlaceholder caption={film.title} hue={film.hue} />}
          />
        ) : (
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={active}
            aria-label={
              active
                ? `Выключить звук: ${film.title}`
                : `Смотреть со звуком: ${film.title}`
            }
            className="group block h-full w-full"
          >
            <video
              ref={attach}
              src={film.video}
              poster={film.cover}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setMissing(true)}
              onTimeUpdate={(e) =>
                setProgress(
                  e.currentTarget.currentTime / (e.currentTarget.duration || 1),
                )
              }
            />
            {!active && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/85 pl-1 text-2xl text-brand shadow-lg transition group-hover:scale-110">
                  ▶
                </span>
              </span>
            )}
            <span className="absolute bottom-3 left-3 right-3 rounded-full bg-black/55 px-3 py-1.5 text-center text-xs font-semibold text-white backdrop-blur">
              {active
                ? "🔊 Звук включён · нажмите, чтобы выключить"
                : "Смотреть со звуком"}
            </span>
            {active && (
              <span className="absolute inset-x-0 bottom-0 h-1 bg-white/30">
                <span
                  className="block h-full bg-brand"
                  style={{ width: `${progress * 100}%` }}
                />
              </span>
            )}
          </button>
        )}
        {film.photo && <SourcePhoto src={film.photo} />}
      </div>
      <figcaption className="mt-2 text-center text-sm font-semibold">
        {film.title}
      </figcaption>
    </figure>
  );
}

/** Small tilted polaroid of the real photo the cartoon was made from. */
function SourcePhoto({ src }: { src: string }) {
  return (
    <div className="pointer-events-none absolute left-2.5 top-2.5 w-[34%] -rotate-[5deg] bg-white p-1 pb-3.5 shadow-lg">
      <div className="aspect-square overflow-hidden">
        <ExampleImage
          src={src}
          alt="Исходное фото"
          className="h-full w-full object-cover"
          fallback={<div className="h-full w-full bg-cream" />}
        />
      </div>
      <p className="absolute inset-x-0 bottom-0.5 text-center text-[9px] font-semibold text-muted">
        было фото
      </p>
    </div>
  );
}
