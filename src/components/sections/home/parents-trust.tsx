"use client";

import { Eye, Layers, LineChart, ShieldCheck, UserCheck } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Transparent guidance",
    desc: "Honest fit conversations—what we can move, what needs time, and what to expect next.",
    icon: Eye,
  },
  {
    title: "Regular progress tracking",
    desc: "Structured checkpoints so parents aren’t guessing based on one exam paper.",
    icon: LineChart,
  },
  {
    title: "Foundation-first learning",
    desc: "Concept clarity before speed—so skills don’t collapse under harder papers.",
    icon: Layers,
  },
  {
    title: "Individual attention",
    desc: "Small-batch discipline with doubt workflows that respect each learner.",
    icon: UserCheck,
  },
  {
    title: "Exam readiness",
    desc: "Practice architecture that builds temperament—not last-minute panic.",
    icon: ShieldCheck,
  },
] as const;

export function ParentsTrustSection() {
  return (
    <section className={cn("relative bg-gradient-to-b from-navy-50/80 via-white to-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Parent promise"
          title="Why families trust this classroom"
          subtitle="Trust is operational: PhD-led academic standards, clear communication between sessions, predictable routines, and measurable improvement—not slogan-level promises."
          titleUnderline
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-5 lg:gap-4">
          {points.map((p, idx) => (
            <FadeIn key={p.title} delay={idx * 0.05} className="h-full min-h-0">
              <IconHighlightCard
                icon={<p.icon className="h-6 w-6" aria-hidden />}
                title={p.title}
                description={p.desc}
                tone={idx % 2 === 1 ? "soft" : "default"}
                className="h-full min-h-[15.5rem] flex flex-col p-8 sm:min-h-[16.5rem] lg:min-h-[17.5rem]"
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
