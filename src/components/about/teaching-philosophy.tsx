"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TimelineItem } from "@/components/ui/timeline-item";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

const steps = [
  {
    step: "1",
    title: "Learn",
    description: "Concept-first explanations with worked models—clarity before speed.",
  },
  {
    step: "2",
    title: "Practice",
    description: "Deliberate repetition with difficulty ladders—accuracy under time pressure.",
  },
  {
    step: "3",
    title: "Analyze",
    description: "Mistake patterns become data—students learn to self-correct systematically.",
  },
  {
    step: "4",
    title: "Improve",
    description: "Weekly loops close gaps—parents see momentum, not mystery.",
  },
] as const;

export function TeachingPhilosophy() {
  return (
    <section className={cn("relative mesh-gradient", SECTION_Y)}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION.section, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <SectionHeading
              align="left"
              eyebrow="Teaching philosophy"
              title="Concept-based teaching—engineered for retention"
              subtitle="We avoid gimmicks that collapse under harder papers. The goal is durable skill: students should carry understanding across chapters, terms, and exam formats."
              titleUnderline
            />
            <p className="mt-6 text-base leading-relaxed text-muted">
              Replace or extend this copy with your approved pedagogical statement—keep it specific
              (how lessons run, how homework is checked, how doubts are handled) for parent trust and
              SEO depth.
            </p>
          </motion.div>

          <div className="rounded-[2rem] border border-navy-950/10 bg-white/85 p-8 shadow-[var(--shadow-soft)] backdrop-blur-sm sm:p-10 lg:col-span-7">
            <h3 className="font-display text-xl tracking-tight text-navy-950">Our learning loop</h3>
            <p className="mt-2 text-sm text-muted">
              A simple rhythm parents can repeat at home: learn deeply, practice deliberately, analyze
              mistakes, improve weekly.
            </p>
            <div className="mt-8">
              {steps.map((s, idx) => (
                <TimelineItem
                  key={s.step}
                  step={s.step}
                  title={s.title}
                  description={s.description}
                  isLast={idx === steps.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
