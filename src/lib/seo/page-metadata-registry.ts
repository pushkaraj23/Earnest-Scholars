import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site-config";

/**
 * Single source of truth for sitewide marketing metadata (non-article routes).
 * - Canonical: `${siteConfig.url}` + `pathname` (see `createPageMetadata`).
 * - `seoTitle` → document `<title>` (always titleAbsolute).
 * - `ogTitle` / `ogDescription` → Open Graph + Twitter when set (link previews can differ from SERP for CTR).
 */
export type PageSeoBundle = {
  pathname: string;
  seoTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  /**
   * Editorial hint for social creatives / performance copy (not emitted to HTML).
   * Examples: confident-local, proof-led, editorial-calm, action-led.
   */
  socialPreviewTone: string;
  keywords?: readonly string[];
};

export const STATIC_PAGE_SEO = {
  "/": {
    pathname: "/",
    seoTitle: "Maths Tuition Ravet & Pune | Free Diagnostic | Earnest Scholars Math Academy",
    metaDescription:
      "PhD-led maths tuition in Ravet and Pune: Classes 8–12, Olympiads, scholarships, engineering & diploma maths, and placement aptitude—small batches, honest diagnostics. Book your free maths assessment today.",
    ogTitle: "Earnest Scholars — Ravet & Pune Maths Tuition (PhD-Led)",
    ogDescription:
      "Local maths academy for serious outcomes. Free diagnostic · Ravet, Pune · Dr. Aryani Gangadhara.",
    socialPreviewTone: "confident-local-action",
    keywords: [
      "maths tuition Ravet",
      "maths classes Pune",
      "maths academy Ravet Pune",
      "Dr Aryani Gangadhara maths coaching",
      "free maths diagnostic Pune",
      "Olympiad maths Pune",
      "scholarship exam coaching",
      "placement aptitude classes Pune",
      "engineering maths tuition Pune",
      "CBSE ICSE maths coaching",
    ],
  },
  "/about": {
    pathname: "/about",
    seoTitle: "About Earnest Scholars — Maths Academy Standards | Ravet, Pune",
    metaDescription:
      "Discover how Earnest Scholars in Ravet, Pune runs concept-first maths coaching: small batches, transparent progress, and pathways from school boards to Olympiads, engineering maths, and aptitude—led with professor-level rigour.",
    ogTitle: "Inside Earnest Scholars — How We Teach Maths Differently",
    ogDescription:
      "Philosophy, discipline, and honest diagnostics. Premium maths institute serving Ravet & Pune families.",
    socialPreviewTone: "warm-trust-authority",
    keywords: [
      "about maths academy Pune",
      "concept-first maths coaching Ravet",
      "Dr Aryani Gangadhara teaching philosophy",
      "premium maths institute Pune",
      "small batch maths classes",
      "honest maths diagnostics",
    ],
  },
  "/dr-aryani": {
    pathname: "/dr-aryani",
    seoTitle: "Dr Aryani Gangadhara — PhD Maths Educator & Mentor | Pune & Ravet",
    metaDescription:
      "Faculty profile: Dr. Aryani Gangadhara—PhD Mathematics, associate professor, 22+ years across school, competitive, engineering, and industry training. See credentials, then book a free maths diagnostic in Ravet, Pune.",
    ogTitle: "Meet Dr. Aryani — PhD Mathematics, 22+ Years Teaching",
    ogDescription:
      "Professor-standard mentorship for school, Olympiad, engineering maths & aptitude—Earnest Scholars, Ravet.",
    socialPreviewTone: "authority-calm",
    keywords: [
      "Dr Aryani Gangadhara",
      "PhD maths teacher Pune",
      "maths professor Ravet",
      "experienced maths faculty Pune",
      "Olympiad maths mentor",
    ],
  },
  "/courses": {
    pathname: "/courses",
    seoTitle: "Maths Programmes — Class 8–12, Olympiad, Engineering & Aptitude | Pune",
    metaDescription:
      "Browse Earnest Scholars courses from Ravet, Pune: school maths 8–12, Olympiad & scholarship tracks, NTSE/NMMS, engineering & diploma maths, MBA/MCA quant, and placement aptitude—every pathway diagnostic-led.",
    ogTitle: "All Maths Courses — Earnest Scholars (Ravet · Pune)",
    ogDescription:
      "One catalogue: school → competitive → higher-ed → placements. Start with a free diagnostic to pick the right track.",
    socialPreviewTone: "structured-clarity",
    keywords: [
      "maths courses Pune",
      "maths programmes Ravet",
      "Olympiad coaching classes",
      "SSC HSC maths tuition",
      "engineering maths classes Pune",
      "placement aptitude course Pune",
      "Earnest Scholars courses",
    ],
  },
  "/assessment": {
    pathname: "/assessment",
    seoTitle: "Free Maths Diagnostic Test — Ravet & Pune | Earnest Scholars Admissions",
    metaDescription:
      "Book a free structured maths diagnostic in Ravet, Pune: map strengths and gaps, understand true level, and receive a clear plan before you enrol—honest fit, PhD-led standards, zero pressure tactics.",
    ogTitle: "Book a Free Maths Diagnostic — Know the Level First",
    ogDescription:
      "Admissions start with evidence, not guesswork. Ravet & Pune · Earnest Scholars Math Academy.",
    socialPreviewTone: "action-reassurance",
    keywords: [
      "free maths diagnostic Pune",
      "maths assessment test Ravet",
      "maths admission test coaching",
      "Earnest Scholars assessment",
      "maths placement test before tuition",
    ],
  },
  "/results": {
    pathname: "/results",
    seoTitle: "Maths Coaching Results & Progress — Earnest Scholars | Pune Region",
    metaDescription:
      "See how Earnest Scholars tracks maths outcomes for Ravet & Pune learners: confidence signals, exam readiness, methodology, and parent-backed stories—then benchmark your child with a free diagnostic.",
    ogTitle: "Student Outcomes — Maths Progress at Earnest Scholars",
    ogDescription:
      "Evidence-led coaching: clarity, discipline, and visible growth. Explore results, then book an assessment.",
    socialPreviewTone: "proof-led",
    keywords: [
      "maths coaching outcomes Pune",
      "student progress maths Ravet",
      "marks improvement maths coaching",
      "exam readiness maths Pune",
      "Earnest Scholars success stories",
    ],
  },
  "/testimonials": {
    pathname: "/testimonials",
    seoTitle: "Parent & Student Reviews — Maths Tuition | Earnest Scholars Ravet",
    metaDescription:
      "Read what Pune and Ravet families say about Earnest Scholars: calmer homework, clearer concepts, and trusted guidance from a PhD-led maths academy. Explore testimonials—book a free diagnostic when you are ready.",
    ogTitle: "What Families Say — Earnest Scholars Maths Reviews",
    ogDescription:
      "Real parent & student voices. Premium maths coaching rooted in honesty and rigour.",
    socialPreviewTone: "warm-social-proof",
    keywords: [
      "Earnest Scholars reviews",
      "maths tuition testimonials Pune",
      "parent reviews maths academy Ravet",
      "Dr Aryani Gangadhara parent feedback",
      "maths coaching social proof",
    ],
  },
  "/gallery": {
    pathname: "/gallery",
    seoTitle: "Campus & Classroom Gallery — Earnest Scholars Maths Academy, Ravet",
    metaDescription:
      "Photo walkthrough of Earnest Scholars in Ravet, Pune: classrooms, workshops, events, and student milestones—sense the culture, then plan a visit or book a free maths assessment.",
    ogTitle: "Gallery — Life Inside Earnest Scholars (Ravet)",
    ogDescription:
      "Classrooms, workshops & celebrations. See the environment before you visit.",
    socialPreviewTone: "visual-trust",
    keywords: [
      "maths academy gallery Pune",
      "Earnest Scholars campus Ravet",
      "classroom photos maths institute",
      "maths workshops Pune gallery",
      "academy events Ravet",
    ],
  },
  "/blog": {
    pathname: "/blog",
    seoTitle: "Maths Insights Blog — SSC, Olympiads, Aptitude & Parent Guides | Pune",
    metaDescription:
      "Practical maths articles for Pune & Ravet families: SSC/HSC strategy, Olympiad and scholarship prep, aptitude, foundations, and calmer homework routines. Filter by topic—book a free diagnostic for personalised support.",
    ogTitle: "Maths Blog — Tips for Pune Students & Parents",
    ogDescription:
      "Boards, Olympiads, scholarships & placements—readable guides from Earnest Scholars.",
    socialPreviewTone: "editorial-helpful",
    keywords: [
      "maths blog Pune",
      "SSC HSC maths tips",
      "Olympiad study strategy India",
      "scholarship exam advice",
      "parent guide maths homework",
      "maths tuition insights Ravet",
    ],
  },
  "/contact": {
    pathname: "/contact",
    seoTitle: "Contact Earnest Scholars — Admissions, WhatsApp & Visit | Ravet, Pune",
    metaDescription:
      `Call, WhatsApp, or email ${siteConfig.name} in ${siteConfig.addressLine}. Ask about batches, book a free maths diagnostic, or get directions to our Ravet centre—fast, clear responses without pressure.`,
    ogTitle: "Talk to Admissions — Earnest Scholars (Ravet · Pune)",
    ogDescription:
      "WhatsApp, call, or send an enquiry. Book a diagnostic or ask about the right programme.",
    socialPreviewTone: "service-direct",
    keywords: [
      "contact Earnest Scholars Ravet",
      "maths academy phone Pune",
      "book maths assessment Pune",
      "Earnest Scholars WhatsApp admissions",
    ],
  },
} as const satisfies Record<string, PageSeoBundle>;

export type MarketingSeoPath = keyof typeof STATIC_PAGE_SEO;

export function marketingMetadataFor(path: MarketingSeoPath): Metadata {
  const b = STATIC_PAGE_SEO[path];
  return createPageMetadata({
    title: b.seoTitle,
    titleAbsolute: true,
    description: b.metaDescription,
    pathname: b.pathname,
    keywords: b.keywords,
    openGraphTitle: b.ogTitle,
    openGraphDescription: b.ogDescription,
  });
}

/** Keeps Blog JSON-LD description aligned with page meta. */
export function blogIndexMetaDescription(): string {
  return STATIC_PAGE_SEO["/blog"].metaDescription;
}

/** Canonical URL string for editors / CMS (origin + pathname). */
export function suggestedCanonicalUrl(path: MarketingSeoPath): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const p = STATIC_PAGE_SEO[path].pathname;
  return p === "/" ? base : `${base}${p}`;
}
