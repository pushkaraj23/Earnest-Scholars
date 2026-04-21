"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { videoPlaceholders } from "@/lib/testimonials-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function TestimonialsVideo() {
  return (
    <section className={cn("border-y border-navy-950/10 bg-navy-950 text-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Video"
          title="Hear the tone of the classroom"
          subtitle="Video adds warmth when it is calm and well-lit. Drop real embeds here—until then, these cards show layout intent."
          className="[&_h2_span]:from-white [&_h2_span]:via-white [&_h2_span]:to-royal-200 [&_p:first-of-type]:text-royal-200 [&_p:last-of-type]:text-white/75"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {videoPlaceholders.map((v, idx) => (
            <FadeIn key={v.id} delay={idx * 0.07}>
              <motion.button
                type="button"
                className="group w-full text-left"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                aria-label={`Play video placeholder: ${v.title}`}
              >
                <div className="relative overflow-hidden rounded-[1.75rem] ring-1 ring-white/15">
                  <div className="aspect-video bg-gradient-to-br from-navy-900 via-navy-950 to-royal-900" />
                  <div className="absolute inset-0 bg-navy-950/25 transition group-hover:bg-navy-950/10" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1 text-xs font-semibold text-white/90 ring-1 ring-white/20 backdrop-blur-sm">
                    {v.duration}
                  </span>
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-navy-950 shadow-lg ring-4 ring-white/30 transition group-hover:scale-105 group-hover:ring-white/50">
                      <Play className="ml-1 h-7 w-7 text-navy-950" aria-hidden />
                    </span>
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl tracking-tight text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-white/65">{v.caption}</p>
              </motion.button>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
