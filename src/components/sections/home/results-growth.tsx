"use client";

import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Students guided (placeholder)", value: 1200, suffix: "+" },
  { label: "Years of experience", value: 22, suffix: "+" },
  { label: "Assessments conducted (placeholder)", value: 480, suffix: "+" },
  { label: "Success stories captured (placeholder)", value: 86, suffix: "+" },
];

const stories = [
  {
    title: "Marks trajectory",
    body: "Placeholder: cohort averages and anonymized improvement arcs—replace with verified numbers.",
  },
  {
    title: "Rank milestones",
    body: "Placeholder: Olympiad/scholarship highlights with consent and proof policy.",
  },
  {
    title: "Parent-visible progress",
    body: "Placeholder: monthly checkpoints and what parents receive after each cycle.",
  },
];

export function ResultsGrowthSection() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Outcomes"
          title="Results parents can read—not vague superlatives"
          subtitle="Pair quantitative proof with human stories. The counters below are placeholders until you supply audited figures."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, idx) => (
            <FadeIn key={s.label} delay={idx * 0.05} className="h-full min-h-0">
              <Card className="flex h-full min-h-0 flex-col p-7">
                <p className="font-display text-4xl tracking-tight text-navy-950 sm:text-5xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-sm font-semibold leading-snug text-navy-950/70">{s.label}</p>
              </Card>
            </FadeIn>
          ))}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {stories.map((s, idx) => (
            <FadeIn key={s.title} delay={idx * 0.06}>
              <Card className="h-full p-8">
                <h3 className="font-display text-xl tracking-tight text-navy-950">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
                <div className="mt-8 h-2 rounded-full bg-navy-100 ring-1 ring-navy-950/10">
                  <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-royal-600 to-accent-500" />
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
