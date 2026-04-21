import { AboutHero } from "@/components/about/about-hero";
import { JsonLd } from "@/components/seo/json-ld";
import { PageFaqSection } from "@/components/seo/page-faq-section";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { aboutPageFaqItems, aboutPageJsonLdDocument } from "@/lib/about-page-faq";
import { AboutIntro } from "@/components/about/about-intro";
import { VisionMission } from "@/components/about/vision-mission";
import { AboutDifferent } from "@/components/about/about-different";
import { TeachingPhilosophy } from "@/components/about/teaching-philosophy";
import { StudentCentric } from "@/components/about/student-centric";
import { MathsFoundationSeo } from "@/components/about/maths-foundation-seo";
import { AboutHighlights } from "@/components/about/about-highlights";
import { AboutTrustSection } from "@/components/about/about-trust";
import { AboutCtaSection } from "@/components/about/about-cta";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { aboutPageDiscoveryLinks } from "@/lib/internal-linking";
export const metadata = marketingMetadataFor("/about");

export default function AboutPage() {
  return (
    <div className="relative">
      <AboutHero />
      <AboutIntro />
      <VisionMission />
      <AboutDifferent />
      <TeachingPhilosophy />
      <StudentCentric />
      <MathsFoundationSeo />
      <AboutHighlights />
      <AboutTrustSection />
      <PageFaqSection
        variant="subtle"
        title="About Earnest Scholars — questions parents ask first"
        subtitle="Straight answers on standards, boards, communication, and how to start from Ravet or nearby Pune."
        items={aboutPageFaqItems}
      />
      <InternalDiscoveryStrip
        variant="compact"
        title="Related pages"
        intro="About explains the why—these routes show the who, the what, and the proof."
        links={aboutPageDiscoveryLinks()}
      />
      <AboutCtaSection />
    </div>
  );
}
