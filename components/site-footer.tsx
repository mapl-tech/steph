import Link from "next/link";
import { BUSINESS, CREDIT } from "@/lib/config";
import { AuraBlob } from "./aura";

const HOURS: [string, string][] = [
  ["Sunday", "Closed"],
  ["Monday", "Closed"],
  ["Tuesday", "10 – 6"],
  ["Wednesday", "10 – 6"],
  ["Thursday", "10 – 6"],
  ["Friday", "10 – 7"],
  ["Saturday", "10 – 4"],
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-cacao text-milk">
      <AuraBlob
        className="opacity-30"
        style={{ width: 520, height: 520, bottom: -280, left: -120 }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl leading-none">
              {BUSINESS.name}
            </p>
            <p className="mt-4 max-w-xs text-milk/60">
              A home nail studio. Small room, good light, better company, and
              nails that outlast the week.
            </p>
            <Link
              href="/book"
              className="btn-glaze mt-7 inline-flex rounded-full bg-blush px-6 py-3 text-base font-semibold text-cacao hover:bg-blush-soft"
            >
              Book Now →
            </Link>
          </div>

          <div>
            <p className="eyebrow text-gold">Studio hours</p>
            <ul className="mt-5 space-y-2 text-base">
              {HOURS.map(([day, time]) => (
                <li
                  key={day}
                  className="flex justify-between gap-6 text-milk/70"
                >
                  <span>{day}</span>
                  <span
                    className={
                      time === "Closed" ? "text-milk/65" : "text-milk"
                    }
                  >
                    {time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold">Find me</p>
            <ul className="mt-5 space-y-3 text-base">
              <li>
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 text-milk/70 transition-colors hover:text-blush"
                >
                  {BUSINESS.instagramHandle}
                </a>
              </li>
              <li className="text-milk/70">
                Exact address shared once your booking is confirmed.
              </li>
              <li className="text-milk/70">Cash, card & tap all welcome.</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-milk/10 pt-8 text-base text-milk/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. Made with a steady
            hand.
          </p>
          <p>
            Website by{" "}
            <a
              href={CREDIT.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 font-medium text-milk transition-colors hover:text-blush"
            >
              {CREDIT.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
