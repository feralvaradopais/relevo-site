type Props = { direction?: "right" | "down" | "up-right"; className?: string };

/** Functional arrow, 16px grid, 1.5 stroke, currentColor. */
export function Arrow({ direction = "right", className }: Props) {
  const d =
    direction === "down"
      ? "M8 2.5v11M3.5 9 8 13.5 12.5 9"
      : direction === "up-right"
        ? "M4.5 11.5l7-7M5.5 4.5h6v6"
        : "M2.5 8h11M9 3.5 13.5 8 9 12.5";
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
