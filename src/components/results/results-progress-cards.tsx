"use client";

import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { resultsProgressCards, type ProgressTrack } from "@/lib/results-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

function trackVariant(track: ProgressTrack): "royal" | "accent" | "muted" {
  if (track === "Board") return "royal";
  if (track === "Olympiad") return "accent";
  if (track === "Aptitude") return "royal";
  return "muted";
}

export function ResultsProgressCards() {
  return (
    <section className={cn("border-y border-navy-950/10 bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Progress patterns"
          title="Student progress snapshots"
          subtitle="Anonymised cards illustrate the types of movement families see—always alongside honest timelines and effort expectations."
          titleUnderline
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {resultsProgressCards.map((c, idx) => (
            <FadeIn key={c.initials + c.classLabel} delay={idx * 0.06} className="h-full min-h-0">
              <motion.div
                className="h-full"
                whileHover={{ y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                <Card className="group relative flex h-full min-h-0 flex-col overflow-hidden p-0 ring-1 ring-navy-950/[0.06]">
                  <div className="flex shrink-0 items-center justify-between gap-3 border-b border-navy-950/10 bg-gradient-to-r from-navy-50/90 to-white px-7 py-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-950 text-sm font-bold text-white ring-1 ring-white/10">
                        {c.initials}
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Student</p>
                        <p className="font-display text-lg tracking-tight text-navy-950">{c.initials}</p>
                        <p className="text-xs font-medium text-muted">{c.classLabel}</p>
                      </div>
                    </div>
                    <Tag variant={trackVariant(c.track)} className="shrink-0 text-[11px]">
                      {c.track}
                    </Tag>
                  </div>

                  <div className="grid min-h-0 flex-1 gap-6 p-7 sm:grid-cols-2 sm:items-stretch">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">Before → After</p>
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-display text-2xl tracking-tight text-navy-950">
                        <span className="shrink-0">{c.beforeLabel}</span>
                        <ArrowRight className="h-5 w-5 shrink-0 translate-y-0.5 text-royal-600" aria-hidden />
                        {/* Solid colour — horizontal bg-clip-text gradients fade wrapped lines */}
                        <span className="min-w-0 max-w-full text-balance font-semibold text-royal-700">{c.afterLabel}</span>
                      </div>
                    </div>
                    <div className="flex min-h-0 min-w-0 flex-col rounded-2xl bg-navy-950/[0.03] p-4 ring-1 ring-navy-950/10">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-royal-700">
                        <TrendingUp className="h-4 w-4" aria-hidden />
                        Achievement
                      </div>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-navy-950/90">{c.achievement}</p>
                    </div>
                  </div>

                  <p className="shrink-0 border-t border-navy-950/10 bg-navy-50/50 px-7 py-3 text-xs leading-relaxed text-muted">
                    {c.note}
                  </p>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
