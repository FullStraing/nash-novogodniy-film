import { useRef } from "react";
import { motion } from "motion/react";
import { ErrorNote, PrimaryButton, StepTitle } from "./ui";

const MAX = 4;

interface Props {
  previews: string[];
  names: string;
  busy: boolean;
  error: string | null;
  onAdd: (files: File[]) => void;
  onRemove: (index: number) => void;
  onNames: (v: string) => void;
  onNext: () => void;
}

export function StepPhotos({
  previews,
  names,
  busy,
  error,
  onAdd,
  onRemove,
  onNames,
  onNext,
}: Props) {
  const input = useRef<HTMLInputElement>(null);
  const canAdd = previews.length < MAX && !busy;

  return (
    <div className="space-y-6">
      <StepTitle
        kicker="Шаг 2 из 3"
        title="Добавьте фото героев"
        sub="Хватит одного общего фото, где видны лица"
      />

      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []).slice(
            0,
            MAX - previews.length,
          );
          if (files.length) onAdd(files);
          e.target.value = "";
        }}
      />

      {previews.length === 0 ? (
        <motion.button
          type="button"
          onClick={() => input.current?.click()}
          disabled={busy}
          whileTap={{ scale: 0.98 }}
          className="flex w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand/40 bg-brand/5 px-6 py-14 text-center transition hover:bg-brand/10"
        >
          <span className="text-5xl">📸</span>
          <span className="mt-3 text-lg font-bold">Выбрать фото</span>
          <span className="text-sm text-muted">из галереи телефона</span>
        </motion.button>
      ) : (
        <div className="grid grid-cols-4 gap-2">
          {previews.map((src, i) => (
            <motion.div
              key={src}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative aspect-square"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- local object URL */}
              <img
                src={src}
                alt={`Фото ${i + 1}`}
                className="h-full w-full rounded-2xl object-cover ring-1 ring-line"
              />
              <button
                type="button"
                onClick={() => onRemove(i)}
                aria-label="Убрать фото"
                className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-xs text-white"
              >
                ✕
              </button>
            </motion.div>
          ))}
          {canAdd && (
            <button
              type="button"
              onClick={() => input.current?.click()}
              className="flex aspect-square items-center justify-center rounded-2xl border-2 border-dashed border-line text-2xl text-muted hover:bg-cream"
            >
              ＋
            </button>
          )}
        </div>
      )}

      <label className="block">
        <span className="text-sm text-muted">
          Имена героев <span className="text-muted">— можно пропустить</span>
        </span>
        <input
          value={names}
          onChange={(e) => onNames(e.target.value)}
          maxLength={120}
          placeholder="Например: Айгерим, Бакыт и Алинур"
          className="mt-2 w-full rounded-2xl bg-white px-4 py-3.5 text-base ring-1 ring-line outline-none placeholder:text-muted focus:ring-2 focus:ring-brand"
        />
      </label>

      <ErrorNote message={error} />

      <PrimaryButton disabled={previews.length === 0 || busy} onClick={onNext}>
        {busy ? "Готовим фото…" : "Дальше →"}
      </PrimaryButton>
    </div>
  );
}
