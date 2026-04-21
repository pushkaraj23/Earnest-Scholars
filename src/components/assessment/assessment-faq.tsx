import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { assessmentFaqItems } from "@/lib/assessment-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function AssessmentFaq() {
  return (
    <section className={cn("bg-navy-50/50", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Assessment — common questions"
          subtitle="Remove the last bits of uncertainty before you register—duration, difficulty, syllabus alignment, and what happens next."
          titleUnderline
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <FaqAccordion items={assessmentFaqItems} />
        </div>
      </Container>
    </section>
  );
}
