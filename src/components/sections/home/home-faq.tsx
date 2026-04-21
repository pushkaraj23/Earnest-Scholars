import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { homeFaqItems } from "@/lib/home-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function HomeFaqSection() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="FAQ"
          title="Admissions questions—answered plainly"
          subtitle="Straight answers for Pune and Ravet families: programmes, diagnostics, batches, and how we keep expectations honest."
          titleUnderline
        />
        <FaqAccordion items={homeFaqItems} className="mt-12" />
      </Container>
    </section>
  );
}
