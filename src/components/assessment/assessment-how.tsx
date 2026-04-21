"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { assessmentHowSteps } from "@/lib/assessment-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function AssessmentHow() {
  return (
    <section id="how-it-works" className={cn("scroll-mt-24 border-y border-navy-950/10 bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="How it works"
          subtitle="Four calm steps—from registration to personalised guidance—designed to feel like an academic advantage, not admin."
          titleUnderline
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {assessmentHowSteps.map((s, idx) => (
            <FadeIn key={s.step} delay={idx * 0.07}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className="relative h-full"
              >
                <span
                  className="absolute -top-3 left-6 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-600 text-sm font-bold text-white shadow-md ring-2 ring-white"
                  aria-hidden
                >
                  {s.step}
                </span>
                <Card className="h-full pt-10 p-7 ring-1 ring-navy-950/[0.06]">
                  <h3 className="font-display text-xl tracking-tight text-navy-950">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <motion.div
          className="mx-auto mt-14 max-w-2xl rounded-[1.5rem] border border-dashed border-royal-500/35 bg-royal-500/[0.06] px-6 py-5 text-center text-sm font-medium text-navy-950/85"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.section, ease: EASE_OUT }}
        >
          Ready when you are—complete the registration form below and our team will coordinate the next available slot.
        </motion.div>
      </Container>
    </section>
  );
}
