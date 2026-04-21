"use client";

/**
 * Decorative hero background — static blurs only (no infinite JS-driven motion).
 * Saves main-thread time vs repeating Framer animations while keeping the premium mesh look.
 */
export function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-royal-500/15 blur-3xl" />
      <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-accent-500/10 blur-3xl" />
    </div>
  );
}
