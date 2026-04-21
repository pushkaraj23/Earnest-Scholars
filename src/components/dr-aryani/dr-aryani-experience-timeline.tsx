"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { teachingExperienceTimeline } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function DrAryaniExperienceTimeline() {
  return (
    <section className={cn("relative border-y border-navy-950/10 bg-gradient-to-b from-navy-50/60 via-white to-navy-50/40", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-950/15 to-transparent" aria-hidden />

      <Container>
        <SectionHeading
          eyebrow="Teaching journey"
          title="Experience timeline"
          subtitle="A career arc that moves from large cohort responsibility to precision mentoring—always centred on mathematics as a discipline of thought."
          titleUnderline
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-royal-500/50 via-navy-950/15 to-transparent sm:left-4" aria-hidden />

          <ol className="relative space-y-0">
            {teachingExperienceTimeline.map((item, idx) => {
              const last = idx === teachingExperienceTimeline.length - 1;
              return (
              <FadeIn key={item.period} delay={idx * 0.07}>
                <li className={cn("relative flex gap-6 sm:gap-10", last ? "pb-0" : "pb-14 sm:pb-16")}>
                  <div className="relative z-10 flex shrink-0 flex-col items-center">
                    <motion.span
                      className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-navy-950 to-royal-600 text-xs font-bold text-white ring-4 ring-white shadow-sm sm:h-9 sm:w-9"
                      initial={{ scale: 0.85, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                    >
                      {idx + 1}
                    </motion.span>
                  </div>

                  <motion.div
                    className="min-w-0 flex-1 rounded-[1.75rem] border border-navy-950/10 bg-white p-6 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.04] sm:p-8"
                    whileHover={{ y: -2 }}
                    transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal-700">{item.period}</p>
                    <h3 className="mt-2 font-display text-xl tracking-tight text-navy-950 sm:text-2xl">{item.role}</h3>
                    <p className="mt-1 text-sm font-semibold text-navy-900/80">{item.org}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">{item.focus}</p>
                  </motion.div>
                </li>
              </FadeIn>
            );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
