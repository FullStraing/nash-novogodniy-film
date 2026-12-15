import { useRef, useState } from "react";
import { formatSom } from "@/lib/order";
import { ErrorNote, PrimaryButton, StepTitle } from "./ui";

const PAY = {
  phone: process.env.NEXT_PUBLIC_PAY_PHONE ?? "",
  name: process.env.NEXT_PUBLIC_PAY_NAME ?? "",
  bank: process.env.NEXT_PUBLIC_PAY_BANK || "MBank",
  qr: process.env.NEXT_PUBLIC_PAY_QR || "/qr.png",
};

interface Props {
  code: string;
  amount: number;
  submitting: boolean;
  error: string | null;
  onPaid: (receipt: File | null) => void;
  onReset: () => void;
}

function CopyRow({
  label,
  value,
  display,
}: {
  label: string;
  value: string;
  display?: string;
}) {
  const [copied, setCopied] = useState(false);
  if (!value) return null;
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).then(
          () => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          },
          () => setCopied(false),
        );
      }}
      className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3 text-left ring-1 ring-line hover:bg-cream"
    >
      <span>
        <span className="block text-xs text-muted">{label}</span>
        <span className="block font-bold tabular-nums">{display ?? value}</span>
      </span>
      <span className="text-sm text-brand">
        {copied ? "Скопировано ✓" : "Копировать"}
      </span>
    </button>
  );
}

export function StepPay({
  code,
  amount,
  submitting,
  error,
  onPaid,
  onReset,
}: Props) {
  const [qrFailed, setQrFailed] = useState(false);
  const [receipt, setReceipt] = useState<File | null>(null);
  const input = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-5">
      <StepTitle
        kicker={`Заказ ${code}`}
        title="Оплатите по QR"
        sub="Любым банком: MBank, О!Деньги, Bakai, Optima…"
      />

      <div className="rounded-3xl bg-white p-4 text-night shadow-[0_20px_60px_-20px_rgba(255,211,107,0.6)]">
        <p className="text-center text-sm font-semibold text-night/60">
          Сумма к оплате — ровно
        </p>
        <p className="text-center text-4xl font-extrabold">
          {formatSom(amount)}
        </p>
        <p className="mt-1 text-center text-xs text-night/55">
          Сумма уникальная — так мы мгновенно найдём ваш платёж
        </p>
        <div className="mx-auto mt-4 flex aspect-square w-56 items-center justify-center overflow-hidden rounded-2xl bg-night/5">
          {qrFailed ? (
            <span className="px-6 text-center text-sm text-night/60">
              QR скоро появится — пока переведите по номеру ниже
            </span>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- static QR provided by the owner
            <img
              src={PAY.qr}
              alt={`QR для оплаты ${PAY.bank}`}
              className="h-full w-full object-contain"
              onError={() => setQrFailed(true)}
            />
          )}
        </div>
      </div>

      <div className="space-y-2">
        <CopyRow
          label="Сумма"
          value={String(amount)}
          display={formatSom(amount)}
        />
        <CopyRow label={`Перевод по номеру (${PAY.bank})`} value={PAY.phone} />
        {PAY.name && (
          <p className="px-1 text-sm text-muted">Получатель: {PAY.name}</p>
        )}
        <CopyRow
          label="Комментарий к переводу — укажите, пожалуйста"
          value={code}
        />
      </div>

      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => setReceipt(e.target.files?.[0] ?? null)}
      />
      <button
        type="button"
        onClick={() => input.current?.click()}
        className="w-full rounded-2xl border border-dashed border-line px-4 py-3 text-sm text-muted hover:bg-cream"
      >
        {receipt
          ? `Чек прикреплён ✓ ${receipt.name}`
          : "📎 Прикрепить скрин чека (по желанию — так быстрее)"}
      </button>

      <ErrorNote message={error} />

      <PrimaryButton disabled={submitting} onClick={() => onPaid(receipt)}>
        {submitting ? "Отправляем…" : "Я оплатил ✅"}
      </PrimaryButton>
      <p className="text-center text-xs text-brand">
        📸 Сделайте скриншот этого экрана — на нём код и сумма заказа
      </p>
      <p className="text-center text-xs text-muted">
        Подтверждаем оплату в WhatsApp в течение 15 минут (с 9:00 до 24:00)
      </p>
      <button
        type="button"
        onClick={onReset}
        className="block w-full text-center text-xs text-muted underline"
      >
        Оформить другой заказ
      </button>
    </div>
  );
}
