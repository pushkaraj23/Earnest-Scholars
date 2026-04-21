"use client";

import { ClipboardList, LineChart, ListChecks, Sparkles, Target, Users } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { coursesWhyFeatures } from "@/lib/courses-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const icons = [Sparkles, Users, LineChart, ListChecks, Target, ClipboardList] as const;

export function CoursesWhy() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Why it works"
          title="Why our courses work"
          subtitle="The same operating system across school, competitive, higher-ed, and aptitude tracks—so improvement is structured, not accidental."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coursesWhyFeatures.map((f, idx) => {
            const Icon = icons[idx] ?? Sparkles;
            return (
              <FadeIn key={f.title} delay={idx * 0.05}>
                <IconHighlightCard
                  icon={<Icon className="h-6 w-6" aria-hidden />}
                  title={f.title}
                  description={f.description}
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
