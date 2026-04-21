"use client";

import { BookOpen, HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { whyRecommendPoints } from "@/lib/testimonials-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

const icons = [Users, BookOpen, ShieldCheck, Sparkles, HeartHandshake] as const;

export function TestimonialsWhy() {
  return (
    <section className={cn("bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Why referrals happen"
          title="Why families recommend us"
          subtitle="Short, scannable reasons—each one maps to what parents say in conversations, not marketing fluff."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {whyRecommendPoints.map((p, idx) => {
            const Icon = icons[idx] ?? Users;
            return (
              <FadeIn key={p.title} delay={idx * 0.05}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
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
