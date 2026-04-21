"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { industryExposure } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function DrAryaniIndustry() {
  return (
    <section className={cn("relative bg-gradient-to-b from-white to-navy-50/50", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Industry & advanced learning"
          title="Exposure that keeps teaching relevant"
          subtitle="These names reflect contexts where Dr. Aryani’s training and teaching intersected—quantitative communication, pacing under pressure, and adult-learner clarity. They inform how we explain maths at Earnest Scholars; they are not paid endorsements."
          titleUnderline
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {industryExposure.map((org, idx) => (
            <FadeIn key={org.name} delay={idx * 0.05}>
              <motion.div
                className="flex h-full flex-col items-center justify-center rounded-[1.5rem] border border-navy-950/10 bg-white px-5 py-10 text-center shadow-sm ring-1 ring-navy-950/[0.04] transition hover:border-royal-500/30 hover:shadow-md"
                whileHover={{ y: -3 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                <p className="font-display text-xl font-semibold tracking-tight text-navy-950 sm:text-2xl">{org.name}</p>
                <p className="mt-3 text-xs leading-relaxed text-muted">{org.line}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-muted">
          Wordmarks are shown in a neutral typographic style. Add official brand marks only with partner approval and
          trademark compliance.
        </p>
      </Container>
    </section>
  );
}
