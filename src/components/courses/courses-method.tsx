"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TimelineItem } from "@/components/ui/timeline-item";
import { coursesMethodSteps } from "@/lib/courses-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function CoursesMethod() {
  return (
    <section className={cn("relative border-y border-navy-950/10 bg-gradient-to-b from-navy-50/60 via-white to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Learning method"
          title="How every programme runs"
          subtitle="A repeatable loop—so students and parents always know what happens next."
          titleUnderline
        />

        <motion.div
          className="mx-auto mt-14 max-w-2xl rounded-[2rem] border border-navy-950/10 bg-white p-8 sm:p-10 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.04]"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.section, ease: EASE_OUT }}
        >
          {coursesMethodSteps.map((s, i) => (
            <TimelineItem
              key={s.title}
              step={s.step}
              title={s.title}
              description={s.description}
              isLast={i === coursesMethodSteps.length - 1}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
