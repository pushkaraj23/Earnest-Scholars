"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TimelineItem } from "@/components/ui/timeline-item";
import { qualificationMilestones } from "@/lib/dr-aryani-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function DrAryaniQualifications() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Academic qualifications"
          title="A vertical progression built for teaching authority"
          subtitle="Formal credentials that underpin every programme at Earnest Scholars—from school foundations to engineering mathematics."
          titleUnderline
        />

        <div className="mx-auto mt-14 max-w-2xl rounded-[2rem] border border-navy-950/10 bg-gradient-to-b from-navy-50/80 to-white p-8 sm:p-10 ring-1 ring-navy-950/[0.04]">
          {qualificationMilestones.map((q, i) => (
            <TimelineItem
              key={q.title}
              step={q.year}
              title={q.title}
              description={q.detail}
              isLast={i === qualificationMilestones.length - 1}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
