import { TestimonialsHero } from "@/components/testimonials/testimonials-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { PageFaqSection } from "@/components/seo/page-faq-section";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { testimonialsPageFaqItems, testimonialsPageJsonLdDocument } from "@/lib/testimonials-page-faq";
import { TestimonialsFeatured } from "@/components/testimonials/testimonials-featured";
import { TestimonialsVideo } from "@/components/testimonials/testimonials-video";
import { TestimonialsWhy } from "@/components/testimonials/testimonials-why";
import { TestimonialsGrid } from "@/components/testimonials/testimonials-grid";
import { TestimonialsTrustStrip } from "@/components/testimonials/testimonials-trust-strip";
import { TestimonialsCta } from "@/components/testimonials/testimonials-cta";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { trustSurfaceCrossLinks } from "@/lib/internal-linking";
export const metadata = marketingMetadataFor("/testimonials");

export default function TestimonialsPage() {
  return (
    <div className="relative">
      <JsonLd data={testimonialsPageJsonLdDocument()} />
      <TestimonialsHero />
      <TestimonialsFeatured />
      <TestimonialsVideo />
      <TestimonialsWhy />
      <TestimonialsGrid />
      <TestimonialsTrustStrip />
      <PageFaqSection
        variant="subtle"
        title="Testimonials — how to read them"
        subtitle="Social proof matters most when it is paired with methodology, outcomes, and a diagnostic conversation."
        items={testimonialsPageFaqItems}
      />
      <InternalDiscoveryStrip
        variant="compact"
        title="Go deeper than quotes"
        intro="Pair testimonials with outcomes, visuals, and the same diagnostic step serious families take."
        links={trustSurfaceCrossLinks("testimonials")}
      />
      <TestimonialsCta />
    </div>
  );
}
