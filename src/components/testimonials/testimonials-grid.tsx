"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { StarRating } from "@/components/ui/star-rating";
import { gridReviews } from "@/lib/testimonials-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

function sizeClasses(size: (typeof gridReviews)[number]["size"]) {
  switch (size) {
    case "tall":
      return "min-h-[220px] sm:min-h-[260px]";
    case "medium":
      return "min-h-[180px]";
    default:
      return "min-h-[140px]";
  }
}

export function TestimonialsGrid() {
  return (
    <section className={cn("bg-gradient-to-b from-navy-50/50 to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="More voices"
          title="More reviews from the community"
          subtitle="A flowing grid—different heights keep scanning interesting while typography stays calm and readable."
          titleUnderline
        />

        <div className="mt-12 columns-1 gap-6 sm:columns-2 xl:columns-3">
          {gridReviews.map((r, idx) => (
            <FadeIn key={r.id} delay={idx * 0.03}>
              <motion.article
                whileHover={{ y: -2 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className={cn(
                  "mb-6 break-inside-avoid rounded-[1.5rem] border border-navy-950/10 bg-white p-6 shadow-sm ring-1 ring-navy-950/[0.04]",
                  sizeClasses(r.size),
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <Quote className="h-5 w-5 shrink-0 text-royal-500/50" aria-hidden />
                  <Tag variant={r.voice === "parent" ? "royal" : "accent"} className="text-[10px]">
                    {r.voice === "parent" ? "Parent" : "Student"}
                  </Tag>
                </div>
                <StarRating rating={r.rating} className="mt-3" />
                <p className="mt-4 text-sm font-medium leading-relaxed text-navy-950/90">“{r.quote}”</p>
                <footer className="mt-5 border-t border-navy-950/10 pt-4">
                  <p className="text-xs font-semibold text-navy-950">{r.by}</p>
                  {r.role ? <p className="mt-0.5 text-[11px] text-muted">{r.role}</p> : null}
                </footer>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
