/**
 * Central motion tokens — use across Framer Motion components for consistent feel.
 * Easing: smooth deceleration (premium UI, not bouncy).
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.45,
  section: 0.55,
  hero: 0.62,
  /** Dialogs / light panels */
  panel: 0.4,
  /** Micro-interactions */
  micro: 0.22,
} as const;

/** Default viewport for scroll-triggered reveals */
export const VIEWPORT_ONCE = {
  once: true,
  margin: "-70px" as const,
};

/** Slightly earlier trigger for dense grids */
export const VIEWPORT_ONCE_LOOSE = {
  once: true,
  margin: "-40px" as const,
} as const;

/** Staggered lists — parent + child variants (pass `staggerChildren: 0` when reduced motion). */
export function staggerContainer(staggerChildren: number) {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren: staggerChildren > 0 ? 0.04 : 0,
      },
    },
  } as const;
}

export const staggerItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.section, ease: EASE_OUT },
  },
} as const;

export const staggerItemTight = {
  hidden: { opacity: 0, y: 8 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.fast, ease: EASE_OUT },
  },
} as const;

/** Modal / drawer panel — soft spring, not bouncy */
export const SPRING_PANEL = { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.85 };
