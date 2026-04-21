"use client";

import { Check } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import {
  achievementCategories,
  highlightsNarrative,
  highlightsStats,
} from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function DrAryaniHighlights() {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950 text-white", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden>
        <div className="absolute right-1/4 top-0 h-72 w-72 rounded-full bg-royal-500/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-accent-600/20 blur-3xl" />
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow="Highlights & achievements"
          title="A profile measured in contribution—not adjectives"
          subtitle={highlightsNarrative}
          className={cn(
            "[&_p:first-of-type]:!text-white/78",
            "[&_h2]:!mt-1.5 [&_h2]:!text-white",
            "[&_h2+p]:!mt-3 [&_p:last-of-type]:!text-white/78",
          )}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlightsStats.map((s, idx) => (
            <FadeIn key={s.label} delay={idx * 0.05} className="h-full min-h-0">
              <Card className="flex h-full min-h-0 flex-col border-white/10 bg-white/5 p-7 text-white ring-1 ring-white/10 backdrop-blur-sm">
                <p className="relative font-display text-4xl tracking-tight sm:text-5xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} duration={1.05} className="text-white" />
                </p>
                <p className="relative mt-3 flex-1 text-sm font-semibold leading-snug text-white/72">{s.label}</p>
              </Card>
            </FadeIn>
          ))}
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievementCategories.map((line, idx) => (
            <FadeIn key={line} delay={0.12 + idx * 0.04}>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-5 ring-1 ring-white/10">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white/10 text-white">
                  <Check className="h-4 w-4" aria-hidden />
                </span>
                <p className="text-sm font-medium leading-snug text-white/85">{line}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
