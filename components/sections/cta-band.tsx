import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { BUSINESS } from "@/lib/config";

export function CtaBand() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-28"
      style={{
        background:
          "linear-gradient(160deg, #f4d6d1 0%, #f6efe9 55%, #efe3d9 100%)",
      }}
    >
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow text-plum">Your chair is waiting</p>
          <h2
            className="display mt-5 text-cacao"
            style={{ fontSize: "clamp(2.6rem, 7vw, 5rem)" }}
          >
            Ready when <span className="italic text-plum">you are.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-cacao/70">
            Find an open hour, tell me what you&apos;re dreaming of, and I&apos;ll
            take care of the rest.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/book"
              className="btn-glaze w-full rounded-full bg-plum px-8 py-4 text-base font-semibold text-milk hover:bg-plum-deep sm:w-auto"
            >
              Book Now
            </Link>
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border border-cacao/25 px-8 py-4 text-base font-medium text-cacao transition-colors hover:border-cacao/60 sm:w-auto"
            >
              Message on Instagram
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
