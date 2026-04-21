"use client";

import {
  BookOpenCheck,
  Compass,
  Layers,
  LineChart,
  Target,
  Users,
} from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const items = [
  {
    title: "Concept-Based Teaching",
    desc: "Ideas before tricks—so understanding survives the next chapter and the next exam.",
    icon: BookOpenCheck,
  },
  {
    title: "Personalized Mentoring",
    desc: "Structured doubt handling and honest guidance for each learner’s pace and goals.",
    icon: Users,
  },
  {
    title: "Small Batch Size",
    desc: "Classroom discipline with visibility—parents should feel progress, not noise.",
    icon: Layers,
  },
  {
    title: "Assessment-Based Guidance",
    desc: "Diagnostics first—programmes match reality, not assumptions.",
    icon: Compass,
  },
  {
    title: "Academic + Competitive Focus",
    desc: "School mastery aligned to Olympiad, scholarship, and entrance demands where needed.",
    icon: Target,
  },
  {
    title: "Career-Oriented Aptitude Training",
    desc: "Quant and reasoning practice for placement cycles—speed with control.",
    icon: LineChart,
  },
] as const;

export function WhyChooseSection() {
  return (
    <section className={cn("relative", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Why Earnest Scholars"
          title="A premium classroom culture—built for clarity and outcomes"
          subtitle="Six principles that separate an institute brand from crowded tuition patterns—then explore the full programme catalogue on our courses page."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.05}>
              <Card className="h-full p-7">
                <item.icon className="h-6 w-6 text-royal-600" aria-hidden />
                <h3 className="mt-5 font-display text-xl tracking-tight text-navy-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.desc}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
