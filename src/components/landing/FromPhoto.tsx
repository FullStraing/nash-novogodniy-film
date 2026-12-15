import { BEFORE_AFTER } from "@/lib/examples";
import { ExampleImage } from "../ExampleImage";
import { StillPlaceholder } from "../Placeholders";
import { Reveal } from "../Reveal";

type Pair = (typeof BEFORE_AFTER)[number];

function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-cream text-sm text-muted">
      {label}
    </div>
  );
}

/** One pair: the cartoon large, the real photo as a polaroid overlapping its corner. */
function PairCard({ pair, index }: { pair: Pair; index: number }) {
  const flip = index % 2 === 1; // alternate sides like a scrapbook
  return (
    <Reveal delay={0.05} className={`relative pb-20 ${flip ? "md:mt-24" : ""}`}>
      <div
        className={`overflow-hidden rounded-3xl shadow-xl ${flip ? "mr-8" : "ml-8"}`}
      >
        <div className="aspect-[4/5]">
          <ExampleImage
            src={pair.cartoon}
            alt={`${pair.caption} — в мультфильме`}
            className="h-full w-full object-cover"
            fallback={
              <StillPlaceholder caption="В мультфильме" hue={index * 70} />
            }
          />
        </div>
      </div>
      <div
        className={`absolute bottom-0 w-[46%] bg-white p-2 pb-8 shadow-2xl ${
          flip ? "right-0 rotate-[4deg]" : "left-0 -rotate-[4deg]"
        }`}
      >
        <div className="aspect-square overflow-hidden">
          <ExampleImage
            src={pair.photo}
            alt={`${pair.caption} — исходное фото`}
            className="h-full w-full object-cover"
            fallback={<PhotoPlaceholder label="Ваше фото" />}
          />
        </div>
        <p className="absolute inset-x-0 bottom-1.5 text-center font-[family-name:var(--font-logo)] text-base text-ink">
          {pair.caption}
        </p>
      </div>
    </Reveal>
  );
}

/** "Your photo → your cartoon character": couples, mothers, whole families. */
export function FromPhoto() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-16">
      <Reveal>
        <h2 className="text-[2.4rem] font-extrabold tracking-tight sm:text-5xl">
          Из вашего фото — герои мультфильма.
        </h2>
        <p className="mt-2 text-lg text-muted">
          Лица, причёски, улыбки, даже любимый свитер — всё узнаваемо.
        </p>
        <p className="mt-1 text-xs text-muted">
          Примеры на демо-фото вымышленных людей.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-14 md:grid-cols-2 md:gap-x-12">
        {BEFORE_AFTER.map((pair, i) => (
          <PairCard key={pair.caption} pair={pair} index={i} />
        ))}
      </div>
    </section>
  );
}
