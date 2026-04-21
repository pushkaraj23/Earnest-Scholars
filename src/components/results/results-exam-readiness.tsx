"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { examReadinessPhases } from "@/lib/results-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function ResultsExamReadiness() {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950 text-white", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-0 opacity-55" aria-hidden>
        <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-royal-600/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent-600/20 blur-3xl" />
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow="Performance"
          title="How structured learning becomes exam readiness"
          subtitle="Improvement is rarely accidental—it is the product of clarity, repetition, and feedback. This is the journey we engineer."
          className={cn(
            "[&_p:first-of-type]:!text-white/78",
            "[&_h2]:!mt-1.5 [&_h2]:!text-white",
            "[&_h2+p]:!mt-3 [&_p:last-of-type]:!text-white/78",
          )}
        />

        <div className="mt-16">
          <div className="relative hidden lg:block">
            <div className="absolute left-0 right-0 top-5 h-0.5 bg-white/10" aria-hidden />
            <motion.div
              className="absolute left-0 top-5 h-0.5 bg-gradient-to-r from-royal-400 to-accent-500"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 1.1, ease: EASE_OUT }}
              aria-hidden
            />
            <ol className="relative grid grid-cols-5 gap-4">
              {examReadinessPhases.map((p, i) => (
                <li key={p.title} className="text-center">
                  <span className="mx-auto grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-sm font-bold text-white ring-2 ring-white/20">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-base tracking-tight text-white">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <ol className="space-y-6 lg:hidden">
            {examReadinessPhases.map((p, i) => (
              <motion.li
                key={p.title}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATION.fast, delay: i * 0.05, ease: EASE_OUT }}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 ring-1 ring-white/10"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/10 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg tracking-tight text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{p.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
