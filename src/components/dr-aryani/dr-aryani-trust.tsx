"use client";

import { BadgeCheck, BookMarked, HeartHandshake, LineChart, Scale } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { trustPoints } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const icons = [BookMarked, Scale, LineChart, BadgeCheck, HeartHandshake] as const;

export function DrAryaniTrust() {
  return (
    <section className={cn("relative border-t border-navy-950/10 bg-gradient-to-b from-navy-50/70 via-white to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Trust signals"
          title="Why parents and students choose Dr. Aryani"
          subtitle="When families compare tutors, they are really comparing standards. These are the signals Earnest Scholars is built to protect."
          titleUnderline
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-5 lg:gap-4">
          {trustPoints.map((t, idx) => {
            const Icon = icons[idx] ?? HeartHandshake;
            return (
              <FadeIn key={t.title} delay={idx * 0.05} className="h-full min-h-0">
                <IconHighlightCard
                  variant="premium"
                  icon={<Icon className="h-6 w-6" aria-hidden />}
                  title={t.title}
                  description={t.body}
                  tone={idx % 2 === 1 ? "soft" : "default"}
                  className="h-full min-h-[15.5rem] flex flex-col sm:min-h-[16.5rem] lg:min-h-[17.5rem]"
                />
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
