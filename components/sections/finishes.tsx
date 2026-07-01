import { AuraBlob } from "@/components/aura";
import { Reveal } from "@/components/reveal";
import { BUSINESS } from "@/lib/config";

type Finish = {
  name: string;
  note: string;
  background: string;
};

const FINISHES: Finish[] = [
  {
    name: "Aura",
    note: "A breath of colour, blurred from the centre out.",
    background:
      "radial-gradient(circle at 50% 34%, #f6dad4 0%, #e6b9d6 38%, #b98ac0 66%, #5f3f6b 100%)",
  },
  {
    name: "Chrome",
    note: "Liquid metal that turns the light as you move.",
    background:
      "linear-gradient(135deg, #d9d7e0 0%, #f6f1f4 26%, #b7a6c0 52%, #efe8ee 74%, #c9c1d2 100%)",
  },
  {
    name: "Glazed",
    note: "The milky pearl everyone quietly wants.",
    background:
      "linear-gradient(155deg, #f5e9df 0%, #fcefe7 42%, #ecd6ce 72%, #f7ece5 100%)",
  },
  {
    name: "Micro-french",
    note: "A hairline tip, drawn freehand and thin.",
    background:
      "linear-gradient(#ffffff 0 20%, #7c2f49 20% 21.5%, #f1e2d8 21.5% 100%)",
  },
  {
    name: "Jelly",
    note: "See-through candy with a glassy shine.",
    background:
      "radial-gradient(circle at 50% 38%, #d76a86 0%, #b23e60 55%, #7c2340 100%)",
  },
  {
    name: "Cat-eye",
    note: "A magnetic streak that follows you across a room.",
    background:
      "linear-gradient(115deg, #241d2e 0 40%, #b6a3c8 47%, #e4dcef 50%, #b6a3c8 53%, #241d2e 62%)",
  },
];

export function Finishes() {
  return (
    <section
      id="finishes"
      className="relative scroll-mt-20 overflow-hidden bg-cacao py-24 text-milk sm:py-32"
    >
      <AuraBlob
        className="opacity-30"
        style={{ width: 520, height: 520, top: "10%", right: "-12%" }}
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-blush">The finish library</p>
            <h2
              className="display mt-4"
              style={{ fontSize: "clamp(2.4rem, 6vw, 4.25rem)" }}
            >
              Six ways to <span className="italic text-blush">catch the light.</span>
            </h2>
          </div>
          <a
            href={BUSINESS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-base font-medium text-milk/70 underline-offset-4 transition-colors hover:text-blush hover:underline"
          >
            Full lookbook on {BUSINESS.instagramHandle} →
          </a>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-4">
          {FINISHES.map((finish, i) => (
            <Reveal
              key={finish.name}
              delay={i * 70}
              className="group flex flex-col items-center"
              style={{ marginTop: `${(i % 2) * 20}px` }}
            >
              <div
                className="nail-tile aspect-[3/5] w-full max-w-[130px] transition-transform duration-500 group-hover:-translate-y-2"
                style={{ background: finish.background }}
              />
              <p className="mt-5 font-display text-lg">{finish.name}</p>
              <p className="mt-1 px-1 text-center text-base leading-relaxed text-milk/65">
                {finish.note}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
