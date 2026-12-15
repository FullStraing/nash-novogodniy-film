import Link from "next/link";

/** Festive wordmark with a snow cap and a tunduk-sun star. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`relative inline-block leading-[0.85] ${className}`}
      aria-label="Наш новогодний фильм — на главную"
    >
      <span className="font-festive block text-[1.7rem] text-brand [text-shadow:0_2px_0_var(--color-gold)]">
        Наш новогодний
      </span>
      <span className="font-festive block pl-8 text-[1.7rem] text-ink">
        фильм <span className="text-gold">✦</span>
      </span>
    </Link>
  );
}
