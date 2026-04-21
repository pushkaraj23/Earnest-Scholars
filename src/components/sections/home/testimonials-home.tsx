"use client";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialsCarousel } from "@/components/sections/home/testimonials-carousel";
import { homeTestimonials } from "@/lib/home-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function TestimonialsHomeSection() {
  return (
    <section className={cn("relative", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Social proof"
          title="What parents and students say"
          subtitle="Voices below are placeholders—replace with consent-verified quotes. They sit alongside Dr. Aryani’s research and teaching record as the human side of the same standards."
          titleUnderline
        />
        <h3 className="sr-only">Featured testimonials</h3>
        <TestimonialsCarousel items={homeTestimonials} className="mt-12" />
      </Container>
    </section>
  );
}
