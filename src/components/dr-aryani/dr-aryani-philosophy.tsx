"use client";

import { motion } from "framer-motion";
import { Brain, Compass, Layers, Sparkles, Trophy } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { teachingPhilosophyPillars } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

const icons = [Layers, Brain, Compass, Sparkles, Trophy] as const;

export function DrAryaniPhilosophy() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Teaching philosophy"
          title="How Dr. Aryani builds lasting mathematical strength"
          subtitle="Five principles that appear in every programme—whether the goal is boards, Olympiads, engineering semesters, or aptitude."
          titleUnderline
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {teachingPhilosophyPillars.map((p, idx) => {
            const Icon = icons[idx] ?? Layers;
            return (
              <FadeIn key={p.title} delay={idx * 0.06}>
                <motion.div
                  className="flex h-full flex-col rounded-[1.5rem] border border-navy-950/10 bg-gradient-to-b from-navy-50/50 to-white p-6 ring-1 ring-navy-950/[0.04]"
                  whileHover={{ y: -4 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                >
                  <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-navy-950 text-white ring-1 ring-white/10">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg tracking-tight text-navy-950">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
