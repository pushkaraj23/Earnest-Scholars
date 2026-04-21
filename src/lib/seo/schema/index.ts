/**
 * Structured data (JSON-LD) — implementation map
 * ------------------------------------------------
 * | Page / layout          | Schema types                                      |
 * |------------------------|---------------------------------------------------|
 * | Marketing layout       | EducationalOrganization + LocalBusiness, WebSite|
 * | Home                   | FAQPage (`homeFaqItems`)                          |
 * | About                  | BreadcrumbList, FAQPage (`aboutPageFaqItems`)     |
 * | Courses hub            | BreadcrumbList, FAQPage                           |
 * | Course `[slug]`        | BreadcrumbList, Course, FAQPage                   |
 * | Assessment             | BreadcrumbList, FAQPage                           |
 * | Blog index             | `@graph`: Blog + BreadcrumbList                   |
 * | Blog `[slug]`          | BlogPosting, BreadcrumbList, FAQPage (Person via marketing layout @graph) |
 * | Contact                | ContactPage, FAQPage (`contactPageFaqItems`)     |
 * | `/dr-aryani`           | BreadcrumbList, FAQPage (Person via marketing layout @graph) |
 * | `/results` etc.        | BreadcrumbList, FAQPage on trust pages          |
 *
 * See `src/lib/seo/faq-seo-strategy.ts` for ownership / dedup notes.
 *
 * Rules: only markup content visible on the page; keep `@id` stable (`schema/ids.ts`).
 */

export { assessmentPageJsonLdDocument } from "@/lib/seo/schema/assessment-page";
export { blogArticleJsonLdDocument } from "@/lib/seo/schema/blog-article-graph";
export { blogListingJsonLdDocument } from "@/lib/seo/schema/blog-listing";
export { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
export { contactPageJsonLdDocument } from "@/lib/seo/schema/contact-page";
export { coursePageJsonLdDocument } from "@/lib/seo/schema/course-document";
export { jsonLdDocument } from "@/lib/seo/schema/context";
export { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";
export { globalSchemaGraphDocument, personDrAryaniNode } from "@/lib/seo/schema/global-graph";
export { personDrAryaniGraphId, schoolGraphId, schemaBaseUrl, websiteGraphId } from "@/lib/seo/schema/ids";
