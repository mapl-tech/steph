/** A glossy lacquer swatch - a single drop of polish. Decorative. */
export function Swatch({
  color,
  size = 44,
  className = "",
}: {
  color: string;
  size?: number;
  className?: string;
}) {
  const iridescent = color === "iridescent";
  return (
    <span
      aria-hidden
      className={`swatch ${iridescent ? "swatch--iridescent" : ""} ${className}`}
      style={{
        width: size,
        height: size,
        background: iridescent ? undefined : color,
      }}
    />
  );
}
