/**
 * FAQ SEO strategy — Earnest Scholars Math Academy
 *
 * ## Goals
 * - Match **real parent/student queries** (natural language, not keyword stuffing).
 * - Pair each answer with a **clear next step** (assessment, contact, programmes) where honest.
 * - Emit **FAQPage** JSON-LD only where the **same** Q&A is visible on the page (Google rich-result eligibility).
 *
 * ## FAQPage schema — routes (single `<JsonLd>` graph per page includes `FAQPage` where listed)
 * | Route | Source module | Notes |
 * |-------|----------------|-------|
 * | `/` | `homeFaqJsonLd` from `home-content` | Brand + admissions discovery |
 * | `/about` | `aboutPageJsonLdDocument` | Mission, trust, differentiation |
 * | `/courses` | `coursesFaqJsonLd` | Hub: pathways, boards, batches |
 * | `/courses/[slug]` | `coursePageJsonLdDocument` | Programme + category-aware FAQs |
 * | `/assessment` | `assessmentFaqJsonLd` | Diagnostic mechanics + reassurance |
 * | `/contact` | `contactPageJsonLdDocument` | Visit, response times, logistics |
 * | `/blog/[slug]` | `blogArticleJsonLdDocument` | Closing FAQ strip only (shared copy) |
 * | `/results` | `resultsPageJsonLdDocument` | Outcome interpretation |
 * | `/testimonials` | `testimonialsPageJsonLdDocument` | Social proof reading guide |
 * | `/gallery` | `galleryPageJsonLdDocument` | Visual trust + visit |
 * | `/dr-aryani` | `drAryaniPageJsonLdDocument` | E-E-A-T + leadership |
 *
 * ## Deduplication (practical)
 * - **Home vs Courses hub**: Home = “why us / how to start”; hub = “which track / programme mix”. Both may mention batches but **different questions** (philosophy vs caps).
 * - **Assessment vs Home “free assessment”**: Home = one-line outcome; `/assessment` owns duration, prep, syllabus alignment, post-session deliverables.
 * - **Contact vs others**: Contact owns **visit logistics**; avoid repeating full diagnostic copy—link mentally to `/assessment`.
 * - **Blog**: Shared closing FAQs apply to **all** posts; keep count modest (≤6) to avoid thin repetition across URLs—prefer **topic depth in article body** over FAQ spam.
 *
 * ## Reusable UI
 * - Data: `FaqItem[]` in `*-page-faq.ts` / `*-content.ts` modules.
 * - Display: `FaqAccordion` (details/summary) or `PremiumAccordion` (contact hours layout).
 * - Section wrapper: `PageFaqSection` for marketing pages (title + subtitle + accordion).
 * - Schema: `faqPageNode(faqMainEntity(pairs))` inside `jsonLdDocument([...])` next to breadcrumbs/WebPage nodes.
 */

/** Routes that intentionally ship FAQPage JSON-LD (must match visible FAQ content). */
export const FAQPAGE_JSONLD_ROUTES = [
  "/",
  "/about",
  "/courses",
  "/assessment",
  "/contact",
  "/blog/[slug]",
  "/results",
  "/testimonials",
  "/gallery",
  "/dr-aryani",
  "/courses/[slug]",
] as const;

export type FaqPageRouteId = (typeof FAQPAGE_JSONLD_ROUTES)[number];
