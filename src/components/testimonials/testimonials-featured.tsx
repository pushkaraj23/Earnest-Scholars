"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { StarRating } from "@/components/ui/star-rating";
import { featuredTestimonials } from "@/lib/testimonials-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function TestimonialsFeatured() {
  return (
    <section id="featured" className={cn("scroll-mt-24 bg-gradient-to-b from-white via-navy-50/40 to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Featured"
          title="Voices that carry the classroom home"
          subtitle="Two longer reads—one parent, one student—styled like editorial features, not generic review tiles."
          titleUnderline
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {featuredTestimonials.map((t, idx) => (
            <FadeIn key={t.name} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-navy-950/10 bg-white shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.04]"
              >
                <div className="relative flex flex-col gap-8 p-8 sm:flex-row sm:p-10 lg:gap-10">
                  <div className="relative mx-auto shrink-0 sm:mx-0">
                    <div className="relative h-36 w-36 overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-navy-950 via-navy-900 to-royal-700 ring-1 ring-white/15 shadow-lg sm:h-44 sm:w-44">
                      <span className="absolute inset-0 flex items-center justify-center font-display text-3xl font-semibold tracking-tight text-white/90 sm:text-4xl">
                        {t.initials}
                      </span>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent px-3 py-3">
                        <p className="text-center text-[10px] font-semibold uppercase tracking-wider text-white/60">
                          Photo placeholder
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag variant={t.voice === "parent" ? "royal" : "accent"} className="text-[11px]">
                        {t.voice === "parent" ? "Parent" : "Student"}
                      </Tag>
                      <StarRating rating={t.rating} size="md" />
                    </div>
                    <Quote
                      className="mt-6 h-8 w-8 text-royal-500/40 transition group-hover:text-royal-500/70"
                      aria-hidden
                    />
                    <blockquote className="mt-4 font-display text-xl leading-snug tracking-tight text-navy-950 sm:text-2xl sm:leading-snug">
                      “{t.quote}”
                    </blockquote>
                    <footer className="mt-8 border-t border-navy-950/10 pt-6">
                      <p className="text-sm font-semibold text-navy-950">{t.name}</p>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-muted">{t.role}</p>
                    </footer>
                  </div>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
