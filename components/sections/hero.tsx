import Link from "next/link";
import { AuraBlob } from "@/components/aura";
import { Marquee } from "@/components/marquee";
import { BUSINESS } from "@/lib/config";

const FACTS = ["60-minute sittings", "Tue – Sat", "Gel · Builder · Freehand art"];
const FINISHES = ["Aura", "Chrome", "Glazed", "Micro-french", "Jelly", "Cat-eye", "Milk bath"];

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-cacao">
      {/* atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% -10%, #33232a 0%, #271a1e 45%, #170d10 100%)",
        }}
      />
      <AuraBlob style={{ width: 620, height: 620, top: "-8%", left: "50%", marginLeft: -310 }} />
      <AuraBlob
        className="opacity-40"
        style={{ width: 380, height: 380, bottom: "12%", left: "-6%", animationDelay: "-6s" }}
      />
      <AuraBlob
        className="opacity-35"
        style={{ width: 300, height: 300, top: "16%", right: "-4%", animationDelay: "-12s" }}
      />
      {/* Ground the lower content and marquee for consistent contrast */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(23,13,16,0.4) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pt-24 pb-10 text-center sm:px-8">
        <p className="eyebrow reveal text-blush" data-shown="true">
          {BUSINESS.tagline} · {BUSINESS.city}
        </p>

        <h1 className="display mt-6 text-milk">
          <span className="glaze block">{BUSINESS.wordmark}</span>
          <span
            className="mt-1 block italic text-blush"
            style={{ fontSize: "clamp(3.4rem, 13vw, 9.5rem)" }}
          >
            {BUSINESS.wordmarkAccent}
          </span>
        </h1>

        <p
          className="mt-8 max-w-xl text-lg leading-relaxed text-milk/75 sm:text-xl"
          style={{ textShadow: "0 1px 30px rgba(23,13,16,0.4)" }}
        >
          One chair, one hour, one very good set of nails. Gel, builder, full
          sets and freehand art, done slowly in a calm little room instead of
          a factory line.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/book"
            className="btn-glaze w-full rounded-full bg-blush px-8 py-4 text-base font-semibold text-cacao hover:bg-blush-soft sm:w-auto"
          >
            Book Now
          </Link>
          <Link
            href="/#menu"
            className="w-full rounded-full border border-milk/25 px-8 py-4 text-base font-medium text-milk transition-colors hover:border-milk/70 sm:w-auto"
          >
            See the menu
          </Link>
        </div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-base text-milk/65">
          {FACTS.map((fact, i) => (
            <li key={fact} className="flex items-center gap-3">
              {i > 0 && (
                <span className="text-gold" aria-hidden>
                  ·
                </span>
              )}
              {fact}
            </li>
          ))}
        </ul>
      </div>

      {/* finish vocabulary bridging into the page */}
      <div className="relative z-10 border-t border-milk/10">
        <Marquee items={FINISHES} />
      </div>
    </section>
  );
}
