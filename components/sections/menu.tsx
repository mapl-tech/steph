import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { Swatch } from "@/components/swatch";
import { SERVICES } from "@/lib/config";

export function Menu() {
  return (
    <section id="menu" className="scroll-mt-20 bg-milk py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-plum">The menu</p>
          <h2
            className="display mt-4 text-ink"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4.25rem)" }}
          >
            Everything is <span className="italic text-plum">an hour.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink/70">
            No rushed thirty-minute turnarounds. Each appointment is a single,
            unhurried sitting. Pick the service that fits your nails today, and
            we&apos;ll make the hour count.
          </p>
        </Reveal>

        <div className="mt-14 border-t border-ink/10">
          {SERVICES.map((service, i) => (
            <Reveal key={service.id} delay={i * 60}>
              <Link
                href={`/book?service=${service.id}`}
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 border-b border-ink/10 py-7 transition-colors hover:bg-milk-2/60 sm:gap-8 sm:py-9"
              >
                <Swatch color={service.swatch} size={40} className="mt-1 sm:mt-2" />

                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-plum sm:text-3xl">
                      {service.name}
                    </h3>
                    <span className="eyebrow text-mist">{service.tagline}</span>
                  </div>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-ink/70">
                    {service.description}
                  </p>
                </div>

                <div className="text-right">
                  <span className="font-display text-2xl text-ink sm:text-3xl">
                    ${service.price}
                  </span>
                  <span className="mt-2 flex items-center justify-end gap-1 text-base font-medium text-plum opacity-0 transition-opacity group-hover:opacity-100">
                    Book <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-col items-start justify-between gap-4 text-base text-ink/70 sm:flex-row sm:items-center">
          <p>
            Removal of another artist&apos;s work is welcome. Just choose
            Soak-off &amp; Refresh.
          </p>
          <Link
            href="/book"
            className="font-medium text-plum underline-offset-4 hover:underline"
          >
            Not sure which? Start here →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
