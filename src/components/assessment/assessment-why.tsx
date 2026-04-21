"use client";

import { BarChart3, Compass, Search, Target } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { assessmentWhyPoints } from "@/lib/assessment-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

const icons = [Target, Search, BarChart3, Compass] as const;

export function AssessmentWhy() {
  return (
    <section className={cn("bg-gradient-to-b from-white via-navy-50/40 to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Why it matters"
          title="Why an initial assessment changes outcomes"
          subtitle="Parents rarely regret diagnostics—they regret guessing. A premium assessment removes ambiguity early, when course corrections are still cheap—especially before you commit weekly travel from Pune or PCMC to Ravet."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {assessmentWhyPoints.map((p, idx) => {
            const Icon = icons[idx] ?? Target;
            return (
              <FadeIn key={p.title} delay={idx * 0.05}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                  className="h-full"
                >
                  <IconHighlightCard
                    icon={<Icon className="h-6 w-6" aria-hidden />}
                    title={p.title}
                    description={p.description}
                    tone={idx % 2 === 1 ? "soft" : "default"}
                  />
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
