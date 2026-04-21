"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialsCarousel } from "@/components/sections/home/testimonials-carousel";
import { resultsParentTestimonials } from "@/lib/results-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function ResultsTestimonials() {
  return (
    <section className={cn("bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Voices"
          title="What parents say"
          subtitle="Social proof should sound human—specific beats superlative. Replace with verified quotes and video embeds when ready."
          titleUnderline
        />
        <div className="mt-12">
          <TestimonialsCarousel items={resultsParentTestimonials} />
        </div>
      </Container>
    </section>
  );
}
