"use client";

import { motion } from "framer-motion";
import { Gauge, Route, UserRound } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

const steps = [
  {
    title: "Diagnose level & goals",
    body: "We start with honest baselines—what’s strong, what’s fragile, and what the target pathway is.",
    icon: Gauge,
  },
  {
    title: "Match the learning plan",
    body: "Same institute standards—different pacing. Plans respect school load, competition mix, and maturity.",
    icon: Route,
  },
  {
    title: "Coach with accountability",
    body: "Weekly structure, homework discipline, and doubt closure—so improvement is predictable, not accidental.",
    icon: UserRound,
  },
] as const;

export function StudentCentric() {
  return (
    <section className={cn("relative bg-gradient-to-b from-white via-navy-50/40 to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Student-centric model"
          title="Guidance that adapts—without lowering standards"
          subtitle="Students are not identical; their plans shouldn’t be either. The academy keeps the same rigor while adjusting sequencing, practice load, and support intensity."
          titleUnderline
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((s, idx) => (
            <FadeIn key={s.title} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                <Card className="h-full p-8">
                  <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-600 text-white ring-1 ring-white/15">
                    <s.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-xl tracking-tight text-navy-950">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
