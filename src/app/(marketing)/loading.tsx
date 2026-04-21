import { Container } from "@/components/ui/container";

/** Lightweight branded loading shell — avoids heavy spinners. */
export default function MarketingLoading() {
  return (
    <div className="mesh-gradient flex min-h-[50vh] items-center justify-center py-24">
      <Container className="flex flex-col items-center text-center">
        <div
          className="h-12 w-12 rounded-2xl bg-gradient-to-br from-navy-950 via-royal-700 to-royal-500 shadow-[var(--shadow-glow)] ring-1 ring-white/25 motion-safe:animate-pulse"
          aria-hidden
        />
        <p className="mt-6 font-display text-lg tracking-tight text-navy-950">Loading…</p>
        <p className="mt-2 max-w-sm text-sm text-muted">Preparing your page.</p>
      </Container>
    </div>
  );
}
