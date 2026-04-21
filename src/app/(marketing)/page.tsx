import dynamic from "next/dynamic";
import { JsonLd } from "@/components/seo/json-ld";
import { HeroSection } from "@/components/sections/home/hero";
import { homeFaqJsonLd } from "@/lib/home-content";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { HighlightsStripSection } from "@/components/sections/home/highlights-strip";
import { WhyChooseSection } from "@/components/sections/home/why-choose";
import { DrAryaniSpotlightSection } from "@/components/sections/home/dr-aryani-spotlight";
import { CoursesShowcaseSection } from "@/components/sections/home/courses-showcase";
import { AssessmentHighlightSection } from "@/components/sections/home/assessment-highlight";
import { ResultsGrowthSection } from "@/components/sections/home/results-growth";
import { ParentsTrustSection } from "@/components/sections/home/parents-trust";
import { HomeLocalContextSection } from "@/components/sections/home/home-local-context";
import { HomeFaqSection } from "@/components/sections/home/home-faq";
import { FinalCtaSection } from "@/components/sections/home/final-cta";

/** Below-fold carousel + Framer — separate chunk to trim home entry JS. */
const TestimonialsHomeSection = dynamic(
  () => import("@/components/sections/home/testimonials-home").then((m) => ({ default: m.TestimonialsHomeSection })),
  { ssr: true },
);

export const metadata = marketingMetadataFor("/");

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeFaqJsonLd()} />
      <HeroSection />
      <HighlightsStripSection />
      <WhyChooseSection />
      <DrAryaniSpotlightSection />
      <CoursesShowcaseSection />
      <AssessmentHighlightSection />
      <ResultsGrowthSection />
      <TestimonialsHomeSection />
      <ParentsTrustSection />
      <HomeLocalContextSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
