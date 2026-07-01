import { Reveal } from "@/components/reveal";
import { FAQS } from "@/lib/config";

export function Faq() {
  return (
    <section className="bg-milk-2 py-24 sm:py-32">
      <div className="mx-auto grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow text-plum">Good to know</p>
          <h2
            className="display mt-4 text-ink"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}
          >
            The small print, <span className="italic text-plum">minus the print.</span>
          </h2>
          <p className="mt-5 text-ink/70">
            Everything you tend to wonder before a first visit. Anything else,
            just ask.
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:pt-2">
          <div className="border-t border-ink/12">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group border-b border-ink/12">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-xl text-ink transition-colors group-hover:text-plum">
                    {q}
                  </span>
                  <span className="relative grid size-6 shrink-0 place-items-center text-plum">
                    <span className="absolute h-[1.5px] w-3.5 bg-current" />
                    <span className="absolute h-3.5 w-[1.5px] bg-current transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="max-w-md pb-6 text-base leading-relaxed text-ink/70">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
