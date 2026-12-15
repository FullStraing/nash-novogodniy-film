import type { ButtonHTMLAttributes, ReactNode } from "react";

export function StepTitle({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
        {kicker}
      </p>
      <h1 className="mt-2 text-[2rem] sm:text-4xl">{title}</h1>
      {sub && <p className="mt-2 text-muted">{sub}</p>}
    </div>
  );
}

export function PrimaryButton({
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      type="button"
      className={`btn-brand w-full rounded-2xl px-6 py-4 text-lg font-extrabold transition disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-2xl px-4 py-3 text-left transition ${
        active
          ? "bg-brand/10 ring-2 ring-brand"
          : "bg-white ring-1 ring-line hover:bg-cream"
      }`}
    >
      {children}
    </button>
  );
}

export function ErrorNote({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="rounded-xl bg-brand/15 px-4 py-3 text-sm text-brand ring-1 ring-brand/40"
    >
      {message}
    </p>
  );
}
