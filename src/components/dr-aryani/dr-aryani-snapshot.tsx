"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { profileSnapshot } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function DrAryaniSnapshot() {
  return (
    <section className={cn("relative bg-gradient-to-b from-white via-navy-50/50 to-white", SECTION_Y)}>
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Profile snapshot</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-center font-display text-3xl tracking-tight text-navy-950 sm:text-4xl">
          Credibility at a glance
        </h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {profileSnapshot.map((item, idx) => (
            <FadeIn key={item.label} delay={idx * 0.05} className="h-full min-h-0">
              <motion.div
                className="h-full"
                whileHover={{ y: -3 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
              >
                <Card className="flex h-full min-h-0 flex-col overflow-hidden p-6 ring-1 ring-navy-950/[0.06]">
                  <p className="text-xs font-semibold uppercase tracking-wide text-royal-700">{item.label}</p>
                  <p className="mt-4 font-display text-3xl tracking-tight text-navy-950">
                    {item.value}
                    <span className="text-lg font-semibold text-navy-950/70"> {item.unit}</span>
                  </p>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-muted">{item.hint}</p>
                </Card>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
