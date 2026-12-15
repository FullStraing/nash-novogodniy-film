import { STILLS } from "@/lib/examples";
import { ExampleImage } from "../ExampleImage";
import { Ornament } from "../Ornament";
import { StillPlaceholder } from "../Placeholders";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...STILLS].reverse() : [...STILLS];
  // Duplicated so the CSS marquee loops seamlessly.
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max gap-3 ${reverse ? "marquee-reverse" : "marquee"}`}
      >
        {loop.map((s, i) => (
          <div
            key={`${s.src}-${i}`}
            className="aspect-[4/3] w-56 shrink-0 overflow-hidden rounded-xl sm:w-72"
            aria-hidden={i >= items.length}
          >
            <ExampleImage
              src={s.src}
              alt={s.caption}
              className="h-full w-full object-cover"
              fallback={<StillPlaceholder caption={s.caption} hue={s.hue} />}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Red band of film stills, like a film strip. */
export function Gallery() {
  return (
    <section className="space-y-3 bg-brand py-3">
      <Ornament className="text-gold/80" />
      <Row />
      <Row reverse />
      <Ornament className="rotate-180 text-gold/80" />
    </section>
  );
}
