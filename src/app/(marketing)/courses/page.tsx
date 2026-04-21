import { Suspense } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { coursesFaqJsonLd } from "@/lib/courses-page-content";
import { marketingMetadataFor } from "@/lib/seo/page-metadata-registry";
import { CoursesHero } from "@/components/courses/courses-hero";
import { CoursesIntro } from "@/components/courses/courses-intro";
import { CoursesCategoryPillars } from "@/components/courses/courses-category-pillars";
import { CoursesCatalog } from "@/components/courses/courses-catalog";
import { CoursesCatalogSkeleton } from "@/components/courses/courses-catalog-skeleton";
import { CoursesWhy } from "@/components/courses/courses-why";
import { CoursesMethod } from "@/components/courses/courses-method";
import { CoursesFaq } from "@/components/courses/courses-faq";
import { CoursesFinalCta } from "@/components/courses/courses-final-cta";
import { InternalDiscoveryStrip } from "@/components/seo/internal-discovery-strip";
import { coursesHubDiscoveryLinks } from "@/lib/internal-linking";
export const metadata = marketingMetadataFor("/courses");

export default function CoursesPage() {
  return (
    <div className="relative">
      <JsonLd data={coursesFaqJsonLd()} />
      <CoursesHero />
      <CoursesIntro />
      <CoursesCategoryPillars />
      <Suspense fallback={<CoursesCatalogSkeleton />}>
        <CoursesCatalog />
      </Suspense>
      <CoursesWhy />
      <CoursesMethod />
      <CoursesFaq />
      <InternalDiscoveryStrip
        variant="compact"
        title="Keep exploring"
        intro="Programme pages explain what we teach—the blog and trust pages show how families experience it."
        links={coursesHubDiscoveryLinks()}
      />
      <CoursesFinalCta />
    </div>
  );
}
