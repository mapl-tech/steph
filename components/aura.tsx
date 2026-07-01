import type { CSSProperties } from "react";

/**
 * The signature: a soft iridescent glow borrowed from the aura-nails trend.
 * Place inside a `position: relative` parent with `overflow: hidden`.
 */
export function AuraBlob({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return <div aria-hidden className={`aura ${className}`} style={style} />;
}
