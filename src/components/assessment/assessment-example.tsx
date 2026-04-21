"use client";

import { motion } from "framer-motion";
import { BookOpen, Lightbulb, LineChart, Puzzle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { assessmentExamplePillars } from "@/lib/assessment-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

const icons = [BookOpen, Puzzle, Lightbulb, LineChart] as const;

export function AssessmentExample() {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950 text-white", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-royal-600/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent-600/20 blur-3xl" />
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow="Example"
          title="What a Class 8 diagnostic might explore"
          subtitle="Your child’s paper will differ—but parents deserve a concrete mental model. Here is a sample of the fundamentals we often stress-test at this stage."
          className="[&_h2_span]:from-white [&_h2_span]:via-white [&_h2_span]:to-royal-200 [&_p:first-of-type]:text-royal-200 [&_p:last-of-type]:text-white/75"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {assessmentExamplePillars.map((p, idx) => {
            const Icon = icons[idx] ?? BookOpen;
            return (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: DURATION.section, delay: idx * 0.06, ease: EASE_OUT }}
              >
                <Card className="h-full border-white/10 bg-white/[0.06] p-7 text-left ring-1 ring-white/10 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.09]">
                  <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/15">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg tracking-tight text-white">{p.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">{p.sample}</p>
                  <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-royal-400 to-accent-500"
                      style={{ width: `${72 - idx * 8}%` }}
                      aria-hidden
                    />
                  </div>
                  <p className="mt-2 text-xs text-white/50">Illustrative emphasis only—not a score prediction.</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
