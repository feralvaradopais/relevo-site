/**
 * Relevo isotipo 02 (interlaced). Geometry copied verbatim from
 * design-system/atlas-v1/assets/relevo-isotipo-02-forest.svg — do not edit:
 * r 75, stroke 14, center distance 93.5, arcs 65°→388° and 245°→568°.
 */
export const ISOTIPO_VIEWBOX = { w: 257.5, h: 164 };
export const ISOTIPO_LEFT = "M 113.696 149.973 A 75 75 0 1 1 148.221 117.210";
export const ISOTIPO_RIGHT = "M 143.804 14.027 A 75 75 0 1 1 109.279 46.790";

type Props = {
  /** mono: both rings in currentColor. duo: left ring currentColor, right ring in the secondary tone. */
  tone?: "mono" | "duo";
  className?: string;
  /** Accessible name; omit when decorative or labelled by adjacent text. */
  title?: string;
};

export function Isotipo({ tone = "mono", className, title }: Props) {
  return (
    <svg
      className={className}
      viewBox={`0 0 ${ISOTIPO_VIEWBOX.w} ${ISOTIPO_VIEWBOX.h}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <g fill="none" strokeWidth={14} strokeLinecap="butt">
        <path d={ISOTIPO_LEFT} stroke="currentColor" />
        <path d={ISOTIPO_RIGHT} stroke={tone === "duo" ? "var(--atlas-moss)" : "currentColor"} />
      </g>
    </svg>
  );
}

/** For embedding inside another SVG (no nested <svg> wrapper). */
export function IsotipoGroup({ x, y, width, tone = "duo" }: { x: number; y: number; width: number; tone?: "mono" | "duo" }) {
  const s = width / ISOTIPO_VIEWBOX.w;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeWidth={14} strokeLinecap="butt">
      <path d={ISOTIPO_LEFT} stroke="var(--atlas-forest)" />
      <path d={ISOTIPO_RIGHT} stroke={tone === "duo" ? "var(--atlas-moss)" : "var(--atlas-forest)"} />
    </g>
  );
}
