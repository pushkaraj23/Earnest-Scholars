import { ResultsHero } from "@/components/results/results-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { PageFaqSection } from "@/components/seo/page-faq-section";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { resultsPageFaqItems, resultsPageJsonLdDocument } from "@/lib/results-page-faq";
import { ResultsHighlights } from "@/components/results/results-highlights";
import { ResultsProgressCards } from "@/components/results/results-progress-cards";
import { ResultsSuccessStories } from "@/components/results/results-success-stories";
import { ResultsExamReadiness } from "@/components/results/results-exam-readiness";
import { ResultsTestimonials } from "@/components/results/results-testimonials";
import { ResultsMethodology } from "@/components/results/results-methodology";
import { ResultsCta } from "@/components/results/results-cta";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { trustSurfaceCrossLinks } from "@/lib/internal-linking";
export const metadata = marketingMetadataFor("/results");

export default function ResultsPage() {
  return (
    <div className="relative">
      <JsonLd data={resultsPageJsonLdDocument()} />
      <ResultsHero />
      <ResultsHighlights />
      <ResultsProgressCards />
      <ResultsSuccessStories />
      <ResultsExamReadiness />
      <ResultsTestimonials />
      <ResultsMethodology />
      <PageFaqSection
        variant="subtle"
        title="Results & outcomes — FAQs"
        subtitle="How we define progress, what timelines look like, and how to verify outcomes alongside testimonials and visits."
        items={resultsPageFaqItems}
      />
      <InternalDiscoveryStrip
        variant="compact"
        title="Cross-check the story"
        intro="Results land best next to voices, classroom context, and a clear admissions path."
        links={trustSurfaceCrossLinks("results")}
      />
      <ResultsCta />
    </div>
  );
}
