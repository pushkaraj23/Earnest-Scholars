"use client";

import {
  ClipboardList,
  Layers,
  LineChart,
  Target,
  Users,
  Eye,
} from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Small batch size",
    desc: "Visibility per learner—so gaps are caught early and habits stay consistent.",
    icon: Users,
  },
  {
    title: "Personalized mentoring",
    desc: "Structured doubt workflows—not chaotic “free doubt” that never closes loops.",
    icon: Layers,
  },
  {
    title: "Deep concept clarity",
    desc: "Explain-then-prove discipline: students should know why a method works, not only when to apply it.",
    icon: Target,
  },
  {
    title: "Competitive + academic preparation",
    desc: "School mastery aligned to Olympiad, scholarship, and entrance demands where goals require it.",
    icon: LineChart,
  },
  {
    title: "Assessment-based planning",
    desc: "Diagnostics guide placement—programmes match reality, not assumptions.",
    icon: ClipboardList,
  },
  {
    title: "Parent transparency",
    desc: "Progress signals parents can interpret—reducing anxiety and guesswork at home.",
    icon: Eye,
  },
] as const;

export function AboutDifferent() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Differentiation"
          title="What makes Earnest Scholars different"
          subtitle="Six operational commitments that separate an institute brand from crowded tuition patterns."
          titleUnderline
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {points.map((p, idx) => (
            <FadeIn key={p.title} delay={idx * 0.05} className="h-full min-h-0">
              <IconHighlightCard
                variant="premium"
                icon={<p.icon className="h-6 w-6" aria-hidden />}
                title={p.title}
                description={p.desc}
                tone={idx % 2 === 1 ? "soft" : "default"}
                className="h-full min-h-[14.5rem] sm:min-h-[15rem]"
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
