import { Mountains } from "./Mountains";

interface Props {
  title: string;
  tagline?: string;
  image?: string | null;
  emoji?: string;
  hue?: number;
  className?: string;
}

/**
 * Film-poster frame. With `image` it shows the photo/AI art; without it renders an
 * illustrated night scene so it always looks finished.
 */
export function PosterCard({
  title,
  tagline = "Новогодний фильм",
  image,
  emoji = "🎄",
  hue = 250,
  className = "",
}: Props) {
  return (
    <div
      className={`@container relative aspect-[2/3] overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/15 ${className}`}
      style={{
        background: `linear-gradient(180deg, hsl(${hue} 60% 18%), hsl(${hue + 30} 55% 30%))`,
      }}
    >
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element -- data URLs and local uploads
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          <div className="absolute inset-x-0 top-[20%] flex justify-center text-[clamp(1.75rem,24cqw,6rem)] drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
            <span>{emoji}</span>
          </div>
          <div className="absolute left-[12%] top-[12%] h-10 w-10 rounded-full bg-[radial-gradient(circle,#fff8dc,#ffd36b_40%,transparent_70%)] opacity-80" />
          <Mountains className="absolute inset-x-0 bottom-0 h-1/2 w-full" />
        </>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,36,0.75)_0%,transparent_28%,transparent_55%,rgba(7,11,36,0.92)_100%)]" />
      <p className="absolute inset-x-0 top-3 text-center text-[4cqw] font-semibold uppercase tracking-[0.25em] text-white/70">
        Аяз Ата представляет
      </p>
      <div className="absolute inset-x-0 bottom-0 p-[6cqw] text-center">
        <p className="font-[family-name:var(--font-logo)] text-[9cqw] leading-tight break-words text-shine">
          {title}
        </p>
        <p className="mt-1 text-[4.2cqw] uppercase tracking-[0.2em] text-white/70">
          {tagline}
        </p>
        <p className="mt-1.5 text-[3.8cqw] text-white/50">
          Премьера 31 декабря · у вас дома
        </p>
      </div>
    </div>
  );
}
