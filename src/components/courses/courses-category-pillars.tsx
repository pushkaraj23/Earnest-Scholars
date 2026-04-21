"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, School, Trophy } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import {
  courseCategoryIds,
  courseCategoryMeta,
  type CourseCategoryId,
} from "@/lib/courses-data";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

const pillarIcon: Record<CourseCategoryId, typeof School> = {
  school: School,
  competitive: Trophy,
  higher: GraduationCap,
  aptitude: Briefcase,
};

export function CoursesCategoryPillars() {
  return (
    <section className={cn("relative border-y border-navy-950/10 bg-white", SECTION_Y)}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">How programmes are grouped</p>
          <h2 className="mt-4 font-display text-3xl tracking-tight text-navy-950 sm:text-4xl">Course categories</h2>
          <p className="mt-4 text-muted">
            Scan by life stage and goal—then open individual programme cards for detail pages and next steps.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {courseCategoryIds.map((id, idx) => {
            const meta = courseCategoryMeta[id];
            const Icon = pillarIcon[id];
            return (
              <FadeIn key={id} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  className="h-full"
                >
                  <Link
                    href={`/courses?cat=${id}#course-catalog`}
                    className="group flex h-full flex-col rounded-[1.75rem] border border-navy-950/10 bg-gradient-to-b from-navy-50/60 to-white p-7 text-left shadow-sm ring-1 ring-navy-950/[0.04] transition hover:border-royal-500/35 hover:shadow-[var(--shadow-soft)]"
                  >
                    <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-600 text-white ring-1 ring-white/15 transition group-hover:scale-[1.03]">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-royal-700">
                      {meta.eyebrow}
                    </p>
                    <h3 className="mt-2 font-display text-xl tracking-tight text-navy-950">{meta.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{meta.summary}</p>
                    <span className="mt-6 text-sm font-semibold text-royal-700 transition group-hover:text-navy-950">
                      View programmes →
                    </span>
                  </Link>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
