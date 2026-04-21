import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { coursesFaqItems } from "@/lib/courses-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function CoursesFaq() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Courses — common questions"
          subtitle="Straight answers for parents and students comparing tracks, batches, and outcomes."
          titleUnderline
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <FaqAccordion items={coursesFaqItems} />
        </div>
      </Container>
    </section>
  );
}
