/**
 * Earnest Scholars — shared visual language (Tailwind class fragments).
 * Use with `cn()` for consistent cards, focus, motion-safe transitions.
 */
export const uiTokens = {
  focusRing:
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/25",
  transition: "transition-all duration-300 ease-out",
  /** Base elevated surface */
  card:
    "rounded-2xl bg-card ring-1 ring-navy-950/10 shadow-[var(--shadow-soft)]",
  /** Hover lift + royal glow ring (motion-safe: no transform when reduced motion) */
  cardInteractive:
    "motion-safe:hover:-translate-y-1 hover:shadow-[var(--shadow-glow)] hover:ring-royal-500/20",
  /** Form label */
  label:
    "text-xs font-semibold uppercase tracking-[0.18em] text-muted",
  /** Soft tinted panel (sections) */
  panelTint: "rounded-3xl bg-navy-50/70 ring-1 ring-navy-950/10",
  /** Dark premium inset */
  panelDark:
    "rounded-3xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 text-white ring-1 ring-white/10",
} as const;
