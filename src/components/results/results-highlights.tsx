"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { resultsStats } from "@/lib/results-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function ResultsHighlights() {
  return (
    <section className={cn("bg-gradient-to-b from-white via-navy-50/50 to-white", SECTION_Y)}>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Highlights</p>
          <h2 className="mt-4 font-display text-3xl tracking-tight text-navy-950 sm:text-4xl">Results at a glance</h2>
          <p className="mt-4 text-muted">
            Counters are structural placeholders until you publish audited totals. The layout is designed so swapping
            numbers does not break trust.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {resultsStats.map((s, idx) => (
            <FadeIn key={s.label} delay={idx * 0.05} className="h-full min-h-0">
              <motion.div
                className="h-full"
                whileHover={{ y: -3 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                <Card className="relative flex h-full min-h-0 flex-col overflow-hidden p-7 ring-1 ring-navy-950/[0.06]">
                  <div
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-royal-500/10 blur-2xl"
                    aria-hidden
                  />
                  <p className="relative font-display text-4xl tracking-tight text-navy-950 sm:text-5xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} duration={1.05} />
                  </p>
                  <p className="relative mt-3 flex-1 text-xs font-semibold leading-snug text-navy-950/70">{s.label}</p>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
