import { AuraBlob } from "@/components/aura";
import { Reveal } from "@/components/reveal";
import { BUSINESS } from "@/lib/config";

const NOTES: [string, string][] = [
  ["It's my home", "So it's quiet, warm, and never rushed."],
  ["One at a time", "The whole hour is yours, no double-booking."],
  ["Tea is on", "Bring your playlist; I'll bring the good light."],
  ["Address on confirm", "You'll get the door number with your booking."],
];

export function Studio() {
  return (
    <section id="studio" className="scroll-mt-20 bg-milk py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        {/* Portrait panel - drop a real photo of the studio here later */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-cacao shadow-2xl shadow-cacao/20">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(120% 100% at 30% 15%, #3a2831 0%, #271a1e 55%, #170d10 100%)",
              }}
            />
            <AuraBlob style={{ width: 360, height: 360, top: "8%", left: "10%" }} />
            <div className="relative flex h-full flex-col justify-between p-8">
              <p className="eyebrow text-blush">The studio</p>
              <div>
                <p className="font-display text-5xl leading-none text-milk">
                  {BUSINESS.artist}
                </p>
                <p className="mt-3 max-w-[16rem] text-base text-milk/60">
                  Your artist, and the person who&apos;ll remember how you take
                  your tea.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="order-1 lg:order-2">
          <p className="eyebrow text-plum">Come in</p>
          <h2
            className="display mt-4 text-ink"
            style={{ fontSize: "clamp(2.4rem, 6vw, 4.25rem)" }}
          >
            The studio is my <span className="italic text-plum">living room.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">
            I started doing nails at my kitchen table for friends, and it never
            stopped feeling personal. There&apos;s no queue, no clipboard, no
            perfume-counter lighting. Just one chair by the window and a full
            hour to make your hands feel considered.
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink/70">
            Come as you are, leave a little more polished.
          </p>
          <p className="mt-6 font-display text-2xl italic text-plum">
            Love, {BUSINESS.artist}
          </p>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {NOTES.map(([title, body]) => (
              <div key={title} className="border-t border-ink/12 pt-4">
                <dt className="font-display text-lg text-ink">{title}</dt>
                <dd className="mt-1 text-base leading-relaxed text-ink/70">
                  {body}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
