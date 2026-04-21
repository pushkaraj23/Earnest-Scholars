"use client";

import { motion } from "framer-motion";
import { ClipboardList, LineChart, Target, Users } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { growthMethodology } from "@/lib/results-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

const icons = [Target, ClipboardList, LineChart, Users] as const;

export function ResultsMethodology() {
  return (
    <section className={cn("border-t border-navy-950/10 bg-gradient-to-b from-navy-50/50 to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Method"
          title="Growth methodology"
          subtitle="Results follow when the system is predictable: assess honestly, practise deliberately, test with purpose, and mentor consistently."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {growthMethodology.map((m, idx) => {
            const Icon = icons[idx] ?? Target;
            return (
              <FadeIn key={m.title} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                >
                  <Card className="h-full p-7 ring-1 ring-navy-950/[0.06]">
                    <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-600 text-white ring-1 ring-white/15">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-lg tracking-tight text-navy-950">{m.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{m.body}</p>
                  </Card>
                </motion.div>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
