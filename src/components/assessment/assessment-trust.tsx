"use client";

import { BadgeCheck, HeartHandshake, Scale, Shield } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { assessmentTrustPoints } from "@/lib/assessment-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const icons = [Scale, BadgeCheck, Shield, HeartHandshake] as const;

export function AssessmentTrust() {
  return (
    <section className={cn("border-t border-navy-950/10 bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Trust"
          title="Why parents book this assessment with confidence"
          subtitle="Lead capture only works when the promise feels real. These are the standards behind the form."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {assessmentTrustPoints.map((p, idx) => {
            const Icon = icons[idx] ?? Shield;
            return (
              <FadeIn key={p.title} delay={idx * 0.05}>
                <IconHighlightCard
                  icon={<Icon className="h-6 w-6" aria-hidden />}
                  title={p.title}
                  description={p.description}
                  tone={idx % 2 === 1 ? "soft" : "default"}
                />
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
