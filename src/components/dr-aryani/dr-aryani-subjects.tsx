"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { subjectsTaught } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function DrAryaniSubjects() {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950 text-white", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-royal-500/20 blur-3xl" />
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow="Subjects taught"
          title="Breadth across school, university, and professional maths"
          subtitle="One mentor profile covering the full quantitative arc—so families do not outgrow the classroom as goals evolve."
          className={cn(
            "[&_p:first-of-type]:!text-white/78",
            "[&_h2]:!mt-1.5 [&_h2]:!text-white",
            "[&_h2+p]:!mt-3 [&_p:last-of-type]:!text-white/78",
          )}
        />

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {subjectsTaught.map((s, idx) => (
            <FadeIn key={s} delay={idx * 0.02}>
              <motion.span
                className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/90 ring-1 ring-white/10 backdrop-blur-sm"
                whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.35)" }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                {s}
              </motion.span>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
