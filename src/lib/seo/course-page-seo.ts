import type { Metadata } from "next";
import type { CourseEntry } from "@/lib/courses-data";
import { createPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site-config";

/**
 * Course-level SEO bundles: SERP title/description + distinct OG preview copy.
 * Canonical: `${siteConfig.url}/courses/{slug}` via `createPageMetadata`.
 * On-page H1s remain in `course-page-detail.ts` (`pageH1BySlug`).
 */
type CourseSeoBundle = {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  socialPreviewTone: string;
  extraKeywords?: readonly string[];
};

const bySlug: Record<string, CourseSeoBundle> = {
  "class-8-maths": {
    metaTitle: "Class 8 Maths Tuition — Ravet & Pune | Foundations First | Earnest Scholars",
    metaDescription:
      "Class 8 maths coaching in Ravet, Pune: arithmetic-to-algebra bridge, geometry intuition, and steady exam habits—PhD-led small batches, diagnostic-led admissions. Book a free maths assessment.",
    ogTitle: "Class 8 Maths — Strong Foundations (Ravet · Pune)",
    ogDescription: "Early rigour without fear. Free diagnostic · Earnest Scholars Math Academy.",
    socialPreviewTone: "parent-reassurance",
    extraKeywords: ["class 8 maths Ravet", "maths foundation Pune", "CBSE class 8 maths"],
  },
  "class-9-maths": {
    metaTitle: "Class 9 Maths Classes — Ravet & Pune | Depth Before Board Pressure",
    metaDescription:
      "Class 9 mathematics tuition near Ravet, Pune: sharper reasoning, geometry proofs intuition, and board-style sets—no fragile shortcuts. Start with a free diagnostic at Earnest Scholars.",
    ogTitle: "Class 9 Maths — Board-Ready Depth",
    ogDescription: "Reasoning-first coaching for Pune families. Book a diagnostic in Ravet.",
    socialPreviewTone: "structured-academic",
    extraKeywords: ["class 9 maths Pune", "ICSE class 9 maths", "maths tuition Ravet"],
  },
  "class-10-maths": {
    metaTitle: "Class 10 & SSC Maths Coaching — Ravet, Pune | Mocks & Mindset",
    metaDescription:
      "SSC-focused Class 10 maths coaching in Ravet & Pune: high-weight chapters, mock cycles, and calm paper strategy—mentored by Dr. Aryani Gangadhara (PhD). Book your free assessment.",
    ogTitle: "Class 10 / SSC Maths — Performance You Can Repeat",
    ogDescription: "Mocks, accuracy, and exam temperament. Ravet-based academy serving Pune.",
    socialPreviewTone: "results-discipline",
    extraKeywords: ["SSC maths coaching Pune", "class 10 maths Ravet", "board exam maths Maharashtra"],
  },
  "class-11-maths": {
    metaTitle: "Class 11 Maths Tuition — JEE-Style Foundations | Ravet & Pune",
    metaDescription:
      "Class 11 maths for science students in Pune: calculus foundations, trigonometry depth, and competitive ladders—while protecting school marks. Diagnostic-led batches at Earnest Scholars, Ravet.",
    ogTitle: "Class 11 Maths — Competitive Depth, School Safe",
    ogDescription: "JEE-style rigour with honest pacing. Free diagnostic · Earnest Scholars.",
    socialPreviewTone: "ambitious-steady",
    extraKeywords: ["class 11 maths Pune", "JEE maths foundation", "science maths coaching Ravet"],
  },
  "class-12-maths": {
    metaTitle: "Class 12 Maths — Boards + Entrance Alignment | Pune & Ravet",
    metaDescription:
      "Class 12 maths coaching in Ravet & Pune: revision architecture, full-length tests, and rank-aware feedback for boards plus entrance mix. Book a free diagnostic to plan the final stretch.",
    ogTitle: "Class 12 Maths — Final Stretch, Planned",
    ogDescription: "Revision maps + mocks + doubt closure. PhD-led Earnest Scholars.",
    socialPreviewTone: "urgent-supportive",
    extraKeywords: ["class 12 maths Pune", "HSC maths coaching", "entrance maths revision"],
  },
  "olympiad-maths": {
    metaTitle: "Olympiad Maths Coaching — Pune & Ravet | Non-Routine Mastery",
    metaDescription:
      "Olympiad-style maths training near Ravet, Pune: inequalities, combinatorics intuition, number theory threads, and contest tempo—solution-quality coaching with Dr. Aryani’s standards. Book a diagnostic.",
    ogTitle: "Olympiad Maths — Think Beyond the Textbook",
    ogDescription: "Contest skills with integrity. Earnest Scholars · Ravet, Pune.",
    socialPreviewTone: "intellectual-precise",
    extraKeywords: ["Olympiad maths Pune", "maths contest coaching", "PRMO preparation"],
  },
  "scholarship-exams": {
    metaTitle: "Scholarship Exam Maths Coaching — School Students | Pune & Ravet",
    metaDescription:
      "Scholarship-style quantitative coaching in Pune: accuracy under time, mock-driven improvement, and honest topic prioritisation for school-age testers—Earnest Scholars Math Academy, Ravet. Book a diagnostic.",
    ogTitle: "Scholarship Maths Prep — Speed with Control",
    ogDescription: "Structured mocks + feedback loops. Start with a free diagnostic.",
    socialPreviewTone: "competitive-clear",
    extraKeywords: ["scholarship exam coaching Pune", "school scholarship maths", "maths scholarship Ravet"],
  },
  "ntse-nmms": {
    metaTitle: "NTSE & NMMS Coaching — Mental Ability + Scholastic | Pune Region",
    metaDescription:
      "NTSE and NMMS preparation in Ravet & Pune: mental ability patterns, scholastic aptitude drills, and paper craft under time pressure—weekly milestones, not cram culture. Book an assessment.",
    ogTitle: "NTSE / NMMS — Milestone-Based Prep",
    ogDescription: "MA + scholastic under one disciplined plan. Earnest Scholars.",
    socialPreviewTone: "milestone-discipline",
    extraKeywords: ["NTSE coaching Pune", "NMMS preparation Maharashtra", "mental ability coaching"],
  },
  "engineering-maths": {
    metaTitle: "Engineering Mathematics Coaching — Semester Support | Pune & Ravet",
    metaDescription:
      "Engineering maths tuition aligned to your semester: calculus, linear algebra, transforms, and exam-repeatable worked patterns—PhD-level clarity at Earnest Scholars, Ravet (serving Pune). Enquire or book a diagnostic.",
    ogTitle: "Engineering Maths — Semester-Aligned Support",
    ogDescription: "Repeatable methods for B.Tech papers. Ravet centre · Earnest Scholars.",
    socialPreviewTone: "technical-trust",
    extraKeywords: ["engineering maths tuition Pune", "B.Tech maths coaching", "semester maths help"],
  },
  "diploma-maths": {
    metaTitle: "Diploma & Polytechnic Maths Classes — Pune & Ravet | Exam-Ready",
    metaDescription:
      "Diploma mathematics coaching for polytechnic students in Pune: syllabus banks, past-paper archetypes, and revision loops when workload spikes—Earnest Scholars, Ravet. Book a diagnostic conversation.",
    ogTitle: "Diploma Maths — Past-Paper Discipline",
    ogDescription: "Polytechnic / MSBTE-style support. Small batches in Ravet.",
    socialPreviewTone: "practical-support",
    extraKeywords: ["diploma maths Pune", "polytechnic maths tuition", "MSBTE maths coaching"],
  },
  "mba-mca-maths": {
    metaTitle: "MBA & MCA Quant / OR Tuition — Pune | Exam-Repeatable Methods",
    metaDescription:
      "MBA and MCA quantitative methods, statistics, and OR modules—worked formula maps, timed practice, and doubt closure for busy postgrads. Taught from Earnest Scholars, Ravet. Book a slot discussion.",
    ogTitle: "MBA / MCA Quant — Busy-Schedule Friendly",
    ogDescription: "QT, stats & OR with exam focus. Earnest Scholars · Ravet, Pune.",
    socialPreviewTone: "professional-efficient",
    extraKeywords: ["MBA maths tuition Pune", "MCA quantitative methods", "business statistics coaching"],
  },
  "aptitude-placement": {
    metaTitle: "Placement Aptitude Coaching — Quant & Reasoning | Pune & Ravet",
    metaDescription:
      "Campus placement aptitude training near Ravet, Pune: quantitative reliability, reasoning discipline, and company-pattern practice under time pressure—diagnostic-led cohorts at Earnest Scholars. Book free assessment.",
    ogTitle: "Placement Aptitude — Reliability Under Pressure",
    ogDescription: "Quant + reasoning for hiring cycles. Diagnostic-first admissions.",
    socialPreviewTone: "career-action",
    extraKeywords: ["placement aptitude Pune", "campus hiring quant", "aptitude classes Ravet"],
  },
};

function fallbackBundle(course: CourseEntry): CourseSeoBundle {
  return {
    metaTitle: `${course.title} — Ravet & Pune | Earnest Scholars Math Academy`,
    metaDescription: `${course.description} Book a free diagnostic at Earnest Scholars in Ravet, Pune.`,
    ogTitle: `${course.title} — Earnest Scholars`,
    ogDescription: "PhD-led maths coaching · Ravet, Pune · Diagnostic-led admissions.",
    socialPreviewTone: "default-programme",
  };
}

export function getCoursePageSeoMetadata(course: CourseEntry): Metadata {
  const b = bySlug[course.slug] ?? fallbackBundle(course);
  return createPageMetadata({
    title: b.metaTitle,
    titleAbsolute: true,
    description: b.metaDescription,
    pathname: `/courses/${course.slug}`,
    keywords: [
      ...course.keywords,
      ...(b.extraKeywords ?? []),
      "Earnest Scholars Math Academy",
      "maths coaching Ravet",
      "maths tuition Pune",
      "Dr Aryani Gangadhara",
    ],
    openGraphTitle: b.ogTitle,
    openGraphDescription: b.ogDescription,
  });
}

/** For docs / CMS: full canonical URL for a course slug. */
export function suggestedCourseCanonicalUrl(slug: string): string {
  const base = siteConfig.url.replace(/\/$/, "");
  return `${base}/courses/${slug}`;
}

/** Non-HTML editorial hint for creatives (A/B social copy). */
export function courseSocialPreviewTone(slug: string): string {
  return bySlug[slug]?.socialPreviewTone ?? "default-programme";
}
