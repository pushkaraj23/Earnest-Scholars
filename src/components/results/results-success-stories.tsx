"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { resultsSuccessStoryImageAlt } from "@/lib/image-seo";
import { resultsSuccessStories } from "@/lib/results-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function ResultsSuccessStories() {
  return (
    <section className={cn("bg-gradient-to-b from-navy-50/40 via-white to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Narratives"
          title="Success stories"
          subtitle="Aspirational but grounded: each story emphasises habits and mentorship—not miracle promises."
          titleUnderline
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {resultsSuccessStories.map((s, idx) => (
            <FadeIn key={s.title} delay={idx * 0.07}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-navy-950/10 bg-white shadow-sm ring-1 ring-navy-950/[0.04]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-royal-800">
                  {s.imageSrc ? (
                    <Image
                      src={s.imageSrc}
                      alt={resultsSuccessStoryImageAlt(s)}
                      fill
                      loading="lazy"
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  ) : (
                    <Quote className="absolute right-4 top-4 h-16 w-16 text-white/10" aria-hidden />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <Tag variant="royal" className="mb-3 w-fit text-[11px]">
                    {s.tag}
                  </Tag>
                  <h3 className="font-display text-xl tracking-tight text-navy-950">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{s.excerpt}</p>
                  <p className="mt-4 text-xs font-medium text-navy-950/50">Composite narrative — obtain consent before naming.</p>
                </div>
              </motion.article>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
