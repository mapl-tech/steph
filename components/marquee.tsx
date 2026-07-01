/** An infinite, pausable ticker of the studio's finish vocabulary. */
export function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-5" aria-hidden>
      <div className="marquee items-center gap-0">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="font-display text-2xl italic text-milk/70 sm:text-3xl">
              {item}
            </span>
            <span className="mx-7 text-gold sm:mx-9">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
