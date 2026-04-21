"use client";

import { motion } from "framer-motion";
import { Compass, Telescope } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function VisionMission() {
  return (
    <section className={cn("relative border-y border-navy-950/10 bg-gradient-to-b from-navy-50/70 via-white to-white", SECTION_Y)}>
      <Container>
        <h2 className="sr-only">Vision and mission</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION.section, ease: EASE_OUT }}
            whileHover={{ y: -4 }}
            className="group rounded-[2rem] border border-navy-950/10 bg-white p-8 shadow-[var(--shadow-soft)] ring-1 ring-white/80 transition-shadow duration-300 hover:shadow-[var(--shadow-glow)] hover:ring-royal-500/15 sm:p-10"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-700 text-white ring-1 ring-white/20">
              <Compass className="h-7 w-7" aria-hidden />
            </span>
            <h3 className="mt-6 font-display text-2xl tracking-tight text-navy-950">Mission</h3>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Deliver mathematics education that builds durable understanding—through disciplined
              practice, structured doubt resolution, and transparent communication with families—so
              students can pursue boards, competitions, and careers without fragile “exam-only” skills.
            </p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: DURATION.section, delay: 0.06, ease: EASE_OUT }}
            whileHover={{ y: -4 }}
            className="group rounded-[2rem] border border-navy-950/10 bg-gradient-to-br from-white to-navy-50/80 p-8 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/10 transition-shadow duration-300 hover:shadow-[var(--shadow-glow)] hover:ring-royal-500/15 sm:p-10"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-royal-600 to-royal-500 text-white ring-1 ring-white/25">
              <Telescope className="h-7 w-7" aria-hidden />
            </span>
            <h3 className="mt-6 font-display text-2xl tracking-tight text-navy-950">Vision</h3>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Become the most trusted premium maths academy in Pune for parents who value
              fundamentals—known for professor-led standards, measurable improvement, and a culture
              where students learn to think clearly under pressure.
            </p>
          </motion.article>
        </div>
      </Container>
    </section>
  );
}
