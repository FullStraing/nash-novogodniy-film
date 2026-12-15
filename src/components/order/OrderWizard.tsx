"use client";

import { Garland } from "../Garland";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { DEFAULT_STORY } from "@/lib/catalog";
import { postForm } from "@/lib/client/api";
import { compressImage } from "@/lib/client/compress";
import { track } from "@/lib/client/pixel";
import { StepDone } from "./StepDone";
import { StepPay } from "./StepPay";
import { StepPhotos } from "./StepPhotos";
import { StepPoster } from "./StepPoster";
import { StepStory } from "./StepStory";
import { StepWho } from "./StepWho";
import {
  STEP_ORDER,
  initialState,
  loadPayment,
  posterTitle,
  savePayment,
  type Step,
  type WizardState,
} from "./state";

const MAX_PHOTOS = 4;
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const UPLOAD_TYPES = ["image/jpeg", "image/png", "image/webp"];

const BACK: Partial<Record<Step, Step>> = {
  photos: "who",
  story: "photos",
  poster: "story",
};

const noopSubscribe = () => () => {};

/**
 * The page is server-rendered, so the wizard (which restores a saved order from localStorage
 * in its initial state) mounts only after hydration to avoid server/client mismatches.
 */
export function OrderWizard() {
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  return hydrated ? <Wizard /> : <main className="bg-paper min-h-dvh" />;
}

function Wizard() {
  const params = useSearchParams();
  const [s, setS] = useState<WizardState>(() => {
    const base = initialState({
      for: params.get("for"),
      tariff: params.get("tariff"),
    });
    const saved = typeof window === "undefined" ? null : loadPayment();
    return saved
      ? { ...base, payment: saved, phone: saved.phone, step: "pay" }
      : base;
  });
  const patch = useCallback(
    (p: Partial<WizardState>) => setS((prev) => ({ ...prev, ...p })),
    [],
  );
  const previewsRef = useRef<string[]>([]);

  useEffect(() => {
    previewsRef.current = s.previews;
  }, [s.previews]);
  useEffect(
    () => () => previewsRef.current.forEach((u) => URL.revokeObjectURL(u)),
    [],
  );

  const go = (step: Step) => {
    patch({ step, error: null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addPhotos = async (files: File[]) => {
    if (s.busy) return;
    patch({ busy: true, error: null });
    // One at a time: decoding several 12 MP photos at once can crash Safari on older iPhones.
    const compressed: File[] = [];
    for (const file of files) compressed.push(await compressImage(file));
    const usable = compressed.filter(
      (f) => f.size <= MAX_UPLOAD_BYTES && UPLOAD_TYPES.includes(f.type),
    );
    setS((prev) => {
      const room = Math.max(0, MAX_PHOTOS - prev.photos.length);
      const added = usable.slice(0, room);
      return {
        ...prev,
        busy: false,
        error:
          usable.length < compressed.length
            ? "Некоторые фото не подошли — выберите JPG или PNG поменьше"
            : null,
        photos: [...prev.photos, ...added],
        previews: [
          ...prev.previews,
          ...added.map((f) => URL.createObjectURL(f)),
        ],
      };
    });
  };

  const removePhoto = (i: number) => {
    URL.revokeObjectURL(s.previews[i]);
    setS((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, j) => j !== i),
      previews: prev.previews.filter((_, j) => j !== i),
    }));
  };

  const showPoster = async () => {
    go("poster");
    track("Lead");
    // Don't pay for a new generation when the customer just went back and forth.
    const key = `${s.story}|${s.photos.map((f) => `${f.name}:${f.size}`).join(",")}`;
    if (key === s.posterKey) return;
    patch({ aiPoster: null, posterLoading: true, posterKey: key });
    const form = new FormData();
    form.append("story", s.story);
    s.photos.slice(0, 4).forEach((f) => form.append("photos", f));
    try {
      const { image } = await postForm<{ image: string | null }>(
        "/api/poster",
        form,
      );
      patch({ aiPoster: image, posterLoading: false });
    } catch {
      patch({ posterLoading: false });
    }
  };

  const createOrder = async () => {
    patch({ busy: true, error: null });
    const form = new FormData();
    form.append(
      "data",
      JSON.stringify({
        recipient: s.recipient,
        names: s.names,
        story: s.story,
        note: "",
        language: s.language,
        tariff: s.tariff,
        whatsapp: `+996${s.phone}`,
      }),
    );
    s.photos.forEach((f) => form.append("photos", f));
    try {
      const data = await postForm<{
        code: string;
        amount: number;
        token: string;
      }>("/api/order", form);
      const payment = {
        code: data.code,
        amount: data.amount,
        phone: s.phone,
        token: data.token,
      };
      savePayment(payment);
      track("InitiateCheckout", { value: data.amount, currency: "KGS" });
      patch({ busy: false, payment });
      go("pay");
    } catch (error) {
      patch({
        busy: false,
        error: error instanceof Error ? error.message : "Ошибка",
      });
    }
  };

  const confirmPaid = async (receipt: File | null) => {
    if (!s.payment) return;
    patch({ busy: true, error: null });
    const form = new FormData();
    form.append("code", s.payment.code);
    form.append("amount", String(s.payment.amount));
    form.append("whatsapp", `+996${s.payment.phone}`);
    form.append("token", s.payment.token);
    if (receipt) form.append("receipt", await compressImage(receipt));
    try {
      await postForm("/api/paid", form);
      track("AddPaymentInfo", { value: s.payment.amount, currency: "KGS" });
      savePayment(null);
      patch({ busy: false });
      go("done");
    } catch (error) {
      patch({
        busy: false,
        error: error instanceof Error ? error.message : "Ошибка",
      });
    }
  };

  const progress = Math.min(STEP_ORDER.indexOf(s.step) + 1, 5) / 5;
  const back = BACK[s.step];

  return (
    <main className="bg-paper relative min-h-dvh overflow-x-clip">
      <Garland />
      <div className="relative z-10 mx-auto max-w-md px-5 pb-16 pt-5">
        <header className="flex items-center justify-between">
          {back ? (
            <button
              type="button"
              onClick={() => go(back)}
              className="card rounded-full px-3 py-1.5 text-sm"
            >
              ← Назад
            </button>
          ) : (
            <Link href="/" className="card rounded-full px-3 py-1.5 text-sm">
              ← На главную
            </Link>
          )}
          <span className="text-sm font-bold">🎬 Наш новогодний фильм</span>
        </header>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-cream">
          <motion.div
            className="h-full rounded-full bg-brand"
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.section
            key={s.step}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            {s.step === "who" && (
              <StepWho
                value={s.recipient}
                onPick={(recipient) => {
                  patch({ recipient, story: DEFAULT_STORY[recipient] });
                  go("photos");
                }}
              />
            )}
            {s.step === "photos" && (
              <StepPhotos
                previews={s.previews}
                names={s.names}
                busy={s.busy}
                error={s.error}
                onAdd={addPhotos}
                onRemove={removePhoto}
                onNames={(names) => patch({ names })}
                onNext={() => go("story")}
              />
            )}
            {s.step === "story" && (
              <StepStory
                story={s.story}
                language={s.language}
                onStory={(story) => patch({ story })}
                onLanguage={(language) => patch({ language })}
                onNext={showPoster}
              />
            )}
            {s.step === "poster" && (
              <StepPoster
                title={posterTitle(s)}
                photo={s.previews[0]}
                aiPoster={s.aiPoster}
                posterLoading={s.posterLoading}
                tariff={s.tariff}
                phone={s.phone}
                submitting={s.busy}
                error={s.error}
                onTariff={(tariff) => patch({ tariff })}
                onPhone={(phone) => patch({ phone })}
                onSubmit={createOrder}
              />
            )}
            {s.step === "pay" && s.payment && (
              <StepPay
                code={s.payment.code}
                amount={s.payment.amount}
                submitting={s.busy}
                error={s.error}
                onPaid={confirmPaid}
                onReset={() => {
                  savePayment(null);
                  patch({ payment: null });
                  go("who");
                }}
              />
            )}
            {s.step === "done" && <StepDone code={s.payment?.code ?? ""} />}
          </motion.section>
        </AnimatePresence>
      </div>
    </main>
  );
}
