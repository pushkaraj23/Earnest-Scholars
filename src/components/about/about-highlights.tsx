"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Structured maths pathways (school → placements)",
    value: 6,
    suffix: "+",
  },
  {
    label: "Steps in every mastery cycle (learn → improve)",
    value: 4,
    suffix: "",
  },
  {
    label: "Maximum batch size (small-group discipline)",
    value: 12,
    suffix: "",
  },
  {
    label: "Years of PhD-led teaching & research depth (faculty leadership)",
    value: 22,
    suffix: "+",
  },
] as const;

export function AboutHighlights() {
  return (
    <section className={cn("relative overflow-hidden bg-gradient-to-b from-navy-50/60 via-white to-white", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-navy-950/10 to-transparent" aria-hidden />
      <Container>
        <SectionHeading
          eyebrow="Academy highlights"
          title="Built for depth, discipline, and measurable momentum"
          subtitle="These numbers describe how the academy is structured—not vanity metrics. Faculty leadership reflects Dr. Aryani’s PhD in Mathematics, Associate Professor standing, and 22+ years across research, university teaching, and Ravet coaching—replace publication counts with CV-audited figures when you publish."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, idx) => (
            <FadeIn key={s.label} delay={idx * 0.05} className="h-full min-h-0">
              <Card className="relative flex h-full min-h-0 flex-col overflow-hidden p-7 ring-1 ring-navy-950/[0.06]">
                <div
                  className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-royal-500/10 blur-2xl"
                  aria-hidden
                />
                <p className="relative font-display text-4xl tracking-tight text-navy-950 sm:text-5xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} duration={1.05} />
                </p>
                <p className="relative mt-3 flex-1 text-sm font-semibold leading-snug text-navy-950/70">{s.label}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
