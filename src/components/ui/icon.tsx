// The brand icon set: 24 × 24 grid, 2.4 stroke, square ends, one part in the accent colour.
const accent = { stroke: "var(--accent)" };
const solid = { fill: "var(--accent)", stroke: "none" };

const ICONS = {
  ai: (
    <>
      <path d="M6 6h12v12H6zM9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
      <rect x="10" y="10" width="4" height="4" {...solid} />
    </>
  ),
  growth: (
    <>
      <rect x="3" y="14" width="4" height="6" fill="currentColor" stroke="none" />
      <rect x="10" y="9.5" width="4" height="10.5" fill="currentColor" stroke="none" />
      <rect x="17" y="4" width="4" height="16" {...solid} />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.6" {...solid} />
    </>
  ),
  question: (
    <>
      <path d="M7 8.5a5 4.8 0 1 1 7.6 4L12 14v2.2" />
      <circle cx="12" cy="19.6" r="1.8" {...solid} />
    </>
  ),
  link: (
    <>
      <path d="M4.5 19.5L18 6" />
      <path d="M8 5h11v11" {...accent} />
    </>
  ),
  menu: (
    <>
      <path d="M3 5.5h18" {...accent} />
      <path d="M3 12h18M3 18.5h11" />
    </>
  ),
  // The three below are not in the brand kit; they are drawn to its rules.
  close: (
    <>
      <path d="M5 5l14 14" />
      <path d="M19 5L5 19" {...accent} />
    </>
  ),
  theme: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.2a4.8 4.8 0 0 1 0 9.6z" {...solid} />
    </>
  ),
  share: (
    <>
      <path d="M5 11v9.5h14V11" />
      <path d="M12 15.5V4M7 8.5l5-5 5 5" {...accent} />
    </>
  ),
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
      className={className ?? "h-6 w-6"}
    >
      {ICONS[name]}
    </svg>
  );
}
