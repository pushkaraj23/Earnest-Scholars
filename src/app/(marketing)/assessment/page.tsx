import { JsonLd } from "@/components/seo/json-ld";
import { AssessmentHero } from "@/components/assessment/assessment-hero";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { AssessmentWhy } from "@/components/assessment/assessment-why";
import { AssessmentHow } from "@/components/assessment/assessment-how";
import { AssessmentExample } from "@/components/assessment/assessment-example";
import { AssessmentBenefits } from "@/components/assessment/assessment-benefits";
import { AssessmentForm } from "@/components/forms/assessment-form";
import { AssessmentTrust } from "@/components/assessment/assessment-trust";
import { AssessmentFaq } from "@/components/assessment/assessment-faq";
import { AssessmentFinalCta } from "@/components/assessment/assessment-final-cta";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { assessmentPageDiscoveryLinks } from "@/lib/internal-linking";
import { assessmentFaqJsonLd } from "@/lib/assessment-page-content";
export const metadata = marketingMetadataFor("/assessment");

export default function AssessmentPage() {
  return (
    <div className="relative">
      <JsonLd data={assessmentFaqJsonLd()} />

      <AssessmentHero />
      <AssessmentWhy />
      <AssessmentHow />
      <AssessmentExample />
      <AssessmentBenefits />
      <AssessmentTrust />
      <AssessmentFaq />
      <AssessmentForm />
      <InternalDiscoveryStrip
        variant="compact"
        title="While you decide on a slot"
        intro="Most families read one programme page and one proof page—then book. These links keep that loop short."
        links={assessmentPageDiscoveryLinks()}
      />
      <AssessmentFinalCta />
    </div>
  );
}
