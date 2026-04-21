"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import type { TagVariant } from "@/components/ui/tag";
import { authorityBadges, publicationCards } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function DrAryaniPublications() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Research & publications"
          title="Scholarly authority that informs the classroom"
          subtitle="Parents often ask whether a teacher reads mathematics—or only delivers formulas. Dr. Aryani’s research habit keeps explanations honest, current, and structurally sound."
          titleUnderline
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {authorityBadges.map((b) => (
            <Tag key={b.label} variant={b.tone as TagVariant} className="text-[11px]">
              {b.label}
            </Tag>
          ))}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {publicationCards.map((pub, idx) => (
            <FadeIn key={pub.title} delay={idx * 0.06}>
              <motion.article
                className="group flex h-full flex-col rounded-[1.75rem] border border-navy-950/10 bg-gradient-to-b from-white to-navy-50/40 p-7 ring-1 ring-navy-950/[0.04] transition hover:border-royal-500/25 hover:shadow-[var(--shadow-soft)]"
                whileHover={{ y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-950 text-white ring-1 ring-white/10">
                  <FileText className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg tracking-tight text-navy-950 sm:text-xl">{pub.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{pub.context}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {pub.tags.map((t) => (
                    <Tag key={t} variant="royal" className="text-[11px]">
                      {t}
                    </Tag>
                  ))}
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
