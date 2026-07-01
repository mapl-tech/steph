import { BUSINESS } from "@/lib/config";
import { Reveal } from "@/components/reveal";

type Tile = {
  id: string;
  caption: string;
  alt: string;
  /** Local image under /public (e.g. "/feed/aura.jpg"). */
  src?: string;
  /** On-brand gradient shown until a real photo is added. */
  gradient?: string;
};

// Placeholder gallery. To use real photos, drop files in /public/feed and set
// `src` on each tile (e.g. src: "/feed/aura.jpg"). Until then the gradients
// stand in, and every tile links out to the Instagram profile.
const FEED: Tile[] = [
  {
    id: "1",
    caption: "Aura fade in dusty rose",
    gradient:
      "radial-gradient(circle at 40% 30%, #f6dad4, #e6b9d6 45%, #9c6fa6 100%)",
    alt: "Aura nail set fading from rose to lilac",
  },
  {
    id: "2",
    caption: "Chrome, but make it warm",
    gradient:
      "linear-gradient(135deg, #d9d7e0, #f6f1f4 30%, #b7a6c0 60%, #efe8ee)",
    alt: "Warm chrome mirror-finish nails",
  },
  {
    id: "3",
    caption: "Glazed almond, always a yes",
    gradient: "linear-gradient(155deg, #f5e9df, #fcefe7 45%, #ecd6ce)",
    alt: "Glazed milky almond nails",
  },
  {
    id: "4",
    caption: "Cherry jelly for the summer",
    gradient:
      "radial-gradient(circle at 50% 35%, #d76a86, #b23e60 55%, #7c2340)",
    alt: "Translucent cherry jelly nails",
  },
  {
    id: "5",
    caption: "Micro-french on short natural nails",
    gradient: "linear-gradient(#ffffff 0 22%, #7c2f49 22% 23.5%, #f1e2d8 23.5%)",
    alt: "Delicate micro-french tips",
  },
  {
    id: "6",
    caption: "Cat-eye plum, caught in the light",
    gradient:
      "linear-gradient(115deg, #241d2e 0 42%, #b6a3c8 49%, #e4dcef 52%, #241d2e 60%)",
    alt: "Magnetic cat-eye nails in plum",
  },
];

export function SocialFeed() {
  const profile = BUSINESS.instagram;

  return (
    <section
      id="feed"
      aria-labelledby="feed-heading"
      className="scroll-mt-20 bg-milk-2 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-plum">Lately</p>
            <h2
              id="feed-heading"
              className="display mt-4 text-ink"
              style={{ fontSize: "clamp(2.4rem, 6vw, 4.25rem)" }}
            >
              Fresh from <span className="italic text-plum">the chair.</span>
            </h2>
          </div>
          <a
            href={profile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glaze shrink-0 rounded-full bg-plum px-6 py-3 font-semibold text-milk hover:bg-plum-deep"
          >
            Follow {BUSINESS.instagramHandle}
          </a>
        </Reveal>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {FEED.map((tile, i) => (
            <li key={tile.id}>
              <Reveal delay={i * 60}>
                <a
                  href={profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tile.caption}, view on Instagram`}
                  className="group block"
                >
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-cacao shadow-md shadow-cacao/10">
                    {tile.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={tile.src}
                        alt={tile.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                        style={{ background: tile.gradient }}
                      />
                    )}
                    <div
                      aria-hidden
                      className="absolute inset-0 flex items-end bg-gradient-to-t from-cacao/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <span className="text-base font-medium text-milk">
                        View on Instagram →
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-base leading-relaxed text-ink/70">
                    {tile.caption}
                  </p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
