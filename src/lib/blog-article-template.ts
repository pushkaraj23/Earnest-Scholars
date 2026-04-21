import type { BlogArticleFaqPair, BlogCategoryId, BlogPostMeta, BlogResourceLink } from "@/lib/blog-placeholder";
import { blogArticleClosingFaqs } from "@/lib/blog-article-faq-content";

/**
 * Default internal links by category — merged with `post.resourceLinks` (custom first, deduped).
 * Tune for crawl paths to money pages + topical siblings.
 */
const CATEGORY_RESOURCE_PRESETS: Record<BlogCategoryId, BlogResourceLink[]> = {
  "board-exams": [
    {
      href: "/courses/class-10-maths",
      label: "Class 10 maths programme",
      description: "Board-aligned depth when revision needs structure, not more worksheets.",
    },
    {
      href: "/assessment",
      label: "Free maths diagnostic",
      description: "Honest baseline before intensity or batch decisions.",
    },
    {
      href: "/blog/board-revision-calendar-template",
      label: "6-week revision calendar (blog)",
      description: "Pair habits in this article with a realistic timetable.",
    },
  ],
  olympiad: [
    {
      href: "/courses/olympiad-maths",
      label: "Olympiad maths track",
      description: "Non-routine thinking with accountable review loops.",
    },
    { href: "/assessment", label: "Free diagnostic", description: "Check fit and level before contest season load." },
    {
      href: "/blog/olympiad-weekly-review-loop",
      label: "Weekly review loop (blog)",
      description: "A lightweight Sunday habit that compounds.",
    },
  ],
  scholarship: [
    {
      href: "/courses/scholarship-exams",
      label: "Scholarship exam preparation",
      description: "Accuracy-first pacing for scholarship-style papers.",
    },
    { href: "/assessment", label: "Free diagnostic", description: "Map gaps before scholarship sprint weeks." },
    { href: "/results", label: "Results & methodology", description: "How we talk about progress—not slogans." },
  ],
  aptitude: [
    {
      href: "/courses/aptitude-placement",
      label: "Placement aptitude programme",
      description: "Reliability under hiring-style pressure.",
    },
    { href: "/assessment", label: "Free diagnostic", description: "Quant baseline before batch or self-study bets." },
    { href: "/contact", label: "Contact admissions", description: "Corporate / campus hiring timelines and slots." },
  ],
  "parent-guidance": [
    { href: "/about", label: "About the academy", description: "How we communicate progress with families." },
    { href: "/dr-aryani", label: "Dr. Aryani’s profile", description: "Who sets academic standards in class." },
    { href: "/assessment", label: "Free diagnostic", description: "When home strategies need an external map of gaps." },
  ],
  "maths-tips": [
    {
      href: "/courses/class-9-maths",
      label: "Class 9 maths",
      description: "When foundations need structured extension.",
    },
    {
      href: "/courses/class-8-maths",
      label: "Class 8 maths",
      description: "Early algebra and reasoning habits that compound.",
    },
    { href: "/blog", label: "All maths insights", description: "Browse habits, boards, and competition adjacent reads." },
  ],
};

const FALLBACK_LINKS: BlogResourceLink[] = [
  { href: "/courses", label: "All programmes", description: "School, competitive, higher-ed, and aptitude in one hub." },
  { href: "/assessment", label: "Free diagnostic", description: "Evidence-led next steps for your child’s level." },
  { href: "/blog", label: "Maths blog", description: "More editorial guides from the same teaching voice." },
];

/** FAQs for JSON-LD + visible accordion — article override or shared defaults. */
export function articleFaqPairsForPost(post: BlogPostMeta): BlogArticleFaqPair[] {
  if (post.articleFaqs?.length) return [...post.articleFaqs];
  return blogArticleClosingFaqs.map((f) => ({ question: f.q, answer: f.a }));
}

export function mergedResourceLinksForPost(post: BlogPostMeta): BlogResourceLink[] {
  const defaults = CATEGORY_RESOURCE_PRESETS[post.category] ?? FALLBACK_LINKS;
  const custom = post.resourceLinks ?? [];
  const seen = new Set<string>();
  const out: BlogResourceLink[] = [];
  for (const link of [...custom, ...defaults, ...FALLBACK_LINKS]) {
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    out.push(link);
  }
  return out.slice(0, 6);
}

/** Editorial patterns — mirror in CMS guidelines and `docs/blog-article-template.md`. */
export const BLOG_TITLE_PATTERNS = {
  promise: "Outcome in context (e.g. “How to … under exam pressure”)",
  specificity: "Include level or exam where natural (Class 9, SSC, Olympiad)—avoid clickbait superlatives",
  length: "~45–65 characters for SERP; keep primary intent left-weighted",
} as const;

export const BLOG_HEADING_HIERARCHY = {
  h1: "One per page — matches article title (hero).",
  h2: "Major sections; include stable `id` for deep links and ToC (e.g. id=\"framework\").",
  h3: "Subsections only under the preceding H2; do not skip levels (no H4 unless long guides).",
} as const;
