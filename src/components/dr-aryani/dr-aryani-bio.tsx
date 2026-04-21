"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { biographySections } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function DrAryaniBio() {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950 text-white", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden>
        <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-royal-600/25 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-accent-600/20 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <FadeIn className="lg:col-span-4">
            <div className="sticky top-24">
              <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <BookOpen className="h-7 w-7 text-white" aria-hidden />
              </span>
              <h2 className="mt-6 text-balance font-display text-3xl tracking-tight text-white sm:text-4xl">
                Biography
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                A concise narrative of how academic rigour, classroom craft, and student empathy come together in one
                mentor profile.
              </p>
              <motion.div
                className="mt-10 hidden h-px w-full bg-gradient-to-r from-white/40 via-white/10 to-transparent lg:block"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.8, ease: EASE_OUT }}
                style={{ transformOrigin: "left" }}
                aria-hidden
              />
            </div>
          </FadeIn>

          <div className="space-y-10 lg:col-span-8">
            {biographySections.map((block, idx) => (
              <FadeIn key={block.title} delay={idx * 0.06}>
                <motion.article
                  className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-8 ring-1 ring-white/10 backdrop-blur-sm transition hover:border-white/15 hover:bg-white/[0.09]"
                  whileHover={{ y: -2 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                >
                  <h3 className="font-display text-xl tracking-tight text-white sm:text-2xl">{block.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">{block.body}</p>
                </motion.article>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
