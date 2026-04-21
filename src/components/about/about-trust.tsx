"use client";

import { FileText, HeartHandshake, MessageCircle, Sparkles, Timer } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { IconHighlightCard } from "@/components/ui/icon-highlight-card";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const points = [
  {
    title: "Honest fit conversations",
    desc: "We explain what the academy can change quickly—and what needs patient, steady work.",
    icon: HeartHandshake,
  },
  {
    title: "Weekly rhythm parents can feel",
    desc: "Predictable class structure, homework discipline, and doubt closure reduce anxiety at home.",
    icon: Timer,
  },
  {
    title: "No shortcut theatre",
    desc: "Concept-first teaching protects long-term performance; tricks are taught only when they stay valid.",
    icon: Sparkles,
  },
  {
    title: "Readable progress signals",
    desc: "Checkpoints and feedback loops so families aren’t guessing from a single test paper.",
    icon: FileText,
  },
  {
    title: "Always-on admissions clarity",
    desc: "Assessment-first entry keeps batches aligned—parents know expectations before fees and schedules.",
    icon: MessageCircle,
  },
] as const;

export function AboutTrustSection() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Parent confidence"
          title="Why families choose Earnest Scholars"
          subtitle="Trust is not a slogan—it is consistency: communication, standards, and a classroom culture that respects both ambition and childhood."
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
