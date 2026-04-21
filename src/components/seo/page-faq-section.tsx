/** Marketing FAQ block — pair with `faqPageNode` in page JSON-LD when this list is the schema source. @see `@/lib/seo/faq-seo-strategy` */
import type { FaqItem } from "@/components/ui/faq-accordion";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: FaqItem[];
  className?: string;
  variant?: "white" | "subtle";
};

export function PageFaqSection({
  eyebrow = "FAQ",
  title,
  subtitle,
  items,
  className,
  variant = "white",
}: Props) {
  const bg = variant === "subtle" ? "bg-gradient-to-b from-navy-50/45 to-white" : "bg-white";

  return (
    <section className={cn(bg, SECTION_Y, className)}>
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} titleUnderline />
        <FaqAccordion items={items} className="mt-12" />
      </Container>
    </section>
  );
}
