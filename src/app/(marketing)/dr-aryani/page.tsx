import { DrAryaniHero } from "@/components/dr-aryani/dr-aryani-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { PageFaqSection } from "@/components/seo/page-faq-section";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { drAryaniPageFaqItems, drAryaniPageJsonLdDocument } from "@/lib/dr-aryani-page-faq";
import { DrAryaniSnapshot } from "@/components/dr-aryani/dr-aryani-snapshot";
import { DrAryaniBio } from "@/components/dr-aryani/dr-aryani-bio";
import { DrAryaniQualifications } from "@/components/dr-aryani/dr-aryani-qualifications";
import { DrAryaniExperienceTimeline } from "@/components/dr-aryani/dr-aryani-experience-timeline";
import { DrAryaniPublications } from "@/components/dr-aryani/dr-aryani-publications";
import { DrAryaniSubjects } from "@/components/dr-aryani/dr-aryani-subjects";
import { DrAryaniIndustry } from "@/components/dr-aryani/dr-aryani-industry";
import { DrAryaniPhilosophy } from "@/components/dr-aryani/dr-aryani-philosophy";
import { DrAryaniTrust } from "@/components/dr-aryani/dr-aryani-trust";
import { DrAryaniHighlights } from "@/components/dr-aryani/dr-aryani-highlights";
import { DrAryaniFinalCta } from "@/components/dr-aryani/dr-aryani-final-cta";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { drAryaniDiscoveryLinks } from "@/lib/internal-linking";
export const metadata = marketingMetadataFor("/dr-aryani");

export default function DrAryaniPage() {
  return (
    <div className="relative">
      <JsonLd data={drAryaniPageJsonLdDocument()} />
      <DrAryaniHero />
      <DrAryaniSnapshot />
      <DrAryaniBio />
      <DrAryaniQualifications />
      <DrAryaniExperienceTimeline />
      <DrAryaniPublications />
      <DrAryaniSubjects />
      <DrAryaniIndustry />
      <DrAryaniPhilosophy />
      <DrAryaniTrust />
      <DrAryaniHighlights />
      <PageFaqSection
        variant="subtle"
        title="About Dr. Aryani — common questions"
        subtitle="E-E-A-T signals read best when leadership, teaching reality, and verification paths are explicit."
        items={drAryaniPageFaqItems}
      />
      <InternalDiscoveryStrip
        variant="compact"
        title="Trust & context"
        intro="Credentials read best alongside voices, visuals, and outcomes from the same centre."
        links={drAryaniDiscoveryLinks()}
      />
      <DrAryaniFinalCta />
    </div>
  );
}
