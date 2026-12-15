import { Mountains } from "./Mountains";

/** Drawn film still used until a real one is uploaded. */
export function StillPlaceholder({
  caption,
  hue,
}: {
  caption: string;
  hue: number;
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `linear-gradient(180deg, hsl(${hue} 45% 22%), hsl(${hue + 20} 50% 38%))`,
      }}
    >
      <div className="absolute right-[14%] top-[14%] h-8 w-8 rounded-full bg-[#fff1c9] opacity-90 shadow-[0_0_40px_10px_rgba(255,220,150,0.35)]" />
      <Mountains className="absolute inset-x-0 bottom-0 h-3/5 w-full" />
      <span className="absolute bottom-2 left-3 rounded-md bg-black/35 px-2 py-0.5 text-xs text-white">
        {caption}
      </span>
    </div>
  );
}

/** Cozy living-room scene with a TV — stands in for the hero photo. */
export function HeroPlaceholder({ title }: { title: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(180deg,#3a2418_0%,#6b3a22_60%,#8a4a2a_100%)]">
      <div className="absolute left-[6%] top-[10%] h-40 w-40 rounded-full bg-[#ffcf7a] opacity-30 blur-3xl" />
      <div className="absolute right-[8%] top-[18%] h-32 w-32 rounded-full bg-[#ffb35c] opacity-25 blur-3xl" />
      <div className="absolute left-1/2 top-[12%] w-[62%] -translate-x-1/2 rounded-xl border-[6px] border-[#1d1410] bg-[#1d1410] shadow-2xl">
        <div className="relative aspect-video overflow-hidden rounded-md">
          <StillPlaceholder caption={title} hue={225} />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[28%] bg-[#7a1f24]" />
      <div className="absolute bottom-[18%] left-[20%] h-[22%] w-[60%] rounded-t-[3rem] bg-[#922830]" />
    </div>
  );
}
