export type BlogCategoryId =
  | "maths-tips"
  | "board-exams"
  | "olympiad"
  | "scholarship"
  | "aptitude"
  | "parent-guidance";

export type BlogResourceLink = {
  href: string;
  label: string;
  description?: string;
};

export type BlogArticleFaqPair = { question: string; answer: string };

export type BlogPostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  /**
   * Optional dek under the H1 — one line, outcome-led; distinct from `excerpt` (meta + hero intro).
   * Maps to `alternativeHeadline` in BlogPosting JSON-LD when set.
   */
  deck?: string;
  date: string;
  readMinutes: number;
  category: BlogCategoryId;
  /** Large hero card on listing */
  featured?: boolean;
  /** Surfaced in “Recommended” tab */
  recommended?: boolean;
  /**
   * Cover image under `public/`, e.g. `/images/blog/{slug}-cover.webp`.
   * Prefer WebP/AVIF, ~1600×900, descriptive filename matching the slug/topic.
   */
  imageSrc?: string;
  /** Optional override for `<Image alt>`; otherwise see `blogCoverImageAlt()` in `@/lib/image-seo`. */
  imageAlt?: string;
  keywords?: string[];
  /** Shown in “Continue reading” block; merged with category presets in `mergedResourceLinksForPost`. */
  resourceLinks?: readonly BlogResourceLink[];
  /**
   * When set, replaces default FAQs for both visible accordion and FAQPage JSON-LD (must match on-page copy).
   */
  articleFaqs?: readonly BlogArticleFaqPair[];
};

export const blogCategoryLabels: Record<BlogCategoryId, string> = {
  "maths-tips": "Maths tips",
  "board-exams": "Board exams",
  olympiad: "Olympiad",
  scholarship: "Scholarship",
  aptitude: "Aptitude",
  "parent-guidance": "Parent guidance",
};

export const blogCategoryOrder: BlogCategoryId[] = [
  "maths-tips",
  "board-exams",
  "olympiad",
  "scholarship",
  "aptitude",
  "parent-guidance",
];

/** Replace with CMS/Firestore later */
export const blogPosts: BlogPostMeta[] = [
  {
    slug: "how-to-score-95-plus-ssc-maths",
    title: "How to Score 95+ in SSC Mathematics",
    deck: "Revision that respects finite weeks: priority, practice shape, and mistake hygiene.",
    excerpt:
      "A practical revision architecture—what to prioritize, how to practice, and how to eliminate silly mistakes under exam pressure.",
    date: "2026-03-18",
    readMinutes: 8,
    category: "board-exams",
    featured: true,
    recommended: true,
    imageSrc:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Student revising mathematics notes with exam calendar on desk.",
    keywords: ["SSC maths Pune", "class 10 maths revision", "board exam strategy"],
  },
  {
    slug: "olympiad-preparation-tips",
    title: "Olympiad Preparation: What Actually Moves the Needle",
    excerpt:
      "From problem selection to review habits—how to train for non-routine thinking without burning out.",
    date: "2026-03-11",
    readMinutes: 7,
    category: "olympiad",
    recommended: true,
    imageSrc:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Math olympiad style equations and formulas on a board.",
    keywords: ["Olympiad maths tips", "non-routine problems"],
  },
  {
    slug: "why-class-8-maths-foundation-matters",
    title: "Why Class 8 Maths Foundation Matters More Than Parents Think",
    excerpt:
      "Early algebra habits compound. Here’s how small gaps become expensive later—and how to fix them systematically.",
    date: "2026-03-04",
    readMinutes: 6,
    category: "maths-tips",
    recommended: true,
    imageSrc:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Middle school student solving maths workbook problems.",
    keywords: ["class 8 maths foundation", "algebra readiness"],
  },
  {
    slug: "scholarship-exam-time-strategy",
    title: "Scholarship Exams: A Time Strategy That Protects Accuracy",
    excerpt:
      "Speed without control fails scholarship papers. Here is a section-wise pacing template parents can supervise at home.",
    date: "2026-02-26",
    readMinutes: 7,
    category: "scholarship",
    imageSrc:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Scholarship exam preparation desk with notes, pencil, and timer.",
    keywords: ["scholarship exam strategy", "speed and accuracy"],
  },
  {
    slug: "aptitude-accuracy-before-speed",
    title: "Placement Aptitude: Why Accuracy Must Lead Speed",
    excerpt:
      "Campus hiring punishes guess-heavy attempts. Train reliability first—then layer shortcuts that remain valid under pressure.",
    date: "2026-02-19",
    readMinutes: 6,
    category: "aptitude",
    recommended: true,
    imageSrc:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Young professional practicing quantitative aptitude test questions.",
    keywords: ["placement aptitude Pune", "quant accuracy"],
  },
  {
    slug: "parent-maths-anxiety-at-home",
    title: "Parent Guidance: Reducing Maths Anxiety Without Taking Over Homework",
    excerpt:
      "Three conversation patterns that help—and three that accidentally teach avoidance. Written for busy working parents.",
    date: "2026-02-12",
    readMinutes: 5,
    category: "parent-guidance",
    imageSrc:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Parent supporting a child during home study time.",
    keywords: ["parent maths anxiety", "homework support"],
  },
  {
    slug: "geometry-intuition-class-9",
    title: "Geometry Intuition in Class 9: From Figures to Proof-Ready Thinking",
    excerpt:
      "Move beyond labelling diagrams. Build the reasoning habits that later support circles, trigonometry, and board proofs.",
    date: "2026-02-05",
    readMinutes: 7,
    category: "maths-tips",
    imageSrc:
      "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Geometry notebook with ruler and angle diagrams.",
    keywords: ["class 9 geometry", "maths intuition"],
  },
  {
    slug: "board-revision-calendar-template",
    title: "Board Revision: A 6-Week Calendar Template (Not a Cram Plan)",
    excerpt:
      "A realistic weekly rhythm for SSC/HSC mixes—revision arcs, mock spacing, and sleep-safe intensity.",
    date: "2026-01-28",
    readMinutes: 9,
    category: "board-exams",
    imageSrc:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Study planner showing a six-week revision schedule.",
    keywords: ["board revision calendar", "SSC timetable"],
  },
  {
    slug: "olympiad-weekly-review-loop",
    title: "Olympiad Training: A Weekly Review Loop That Sticks",
    excerpt:
      "Contest maths improves when mistakes become categories. Here is a lightweight Sunday loop students can run in 45 minutes.",
    date: "2026-01-21",
    readMinutes: 6,
    category: "olympiad",
    imageSrc:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Student reviewing solved maths problems and notes.",
    keywords: ["Olympiad review", "maths contest habits"],
  },
];

export function blogPostsByDateDesc() {
  return [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getFeaturedBlogPost(): BlogPostMeta | undefined {
  return blogPosts.find((p) => p.featured) ?? blogPostsByDateDesc()[0];
}

/** Same-category first, then recent others; excludes current slug. */
export function getRelatedBlogPosts(slug: string, limit = 3): BlogPostMeta[] {
  const current = blogPosts.find((p) => p.slug === slug);
  if (!current) return blogPostsByDateDesc().filter((p) => p.slug !== slug).slice(0, limit);

  const same = blogPosts
    .filter((p) => p.slug !== slug && p.category === current.category)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const rest = blogPosts
    .filter((p) => p.slug !== slug && p.category !== current.category)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const merged = [...same, ...rest];
  return merged.slice(0, limit);
}

export function categoryGradient(cat: BlogCategoryId): string {
  const map: Record<BlogCategoryId, string> = {
    "maths-tips": "from-royal-700/90 via-navy-900 to-navy-950",
    "board-exams": "from-navy-950 via-royal-800 to-royal-600/80",
    olympiad: "from-accent-600/85 via-navy-950 to-navy-900",
    scholarship: "from-royal-600/90 via-navy-900 to-accent-700/70",
    aptitude: "from-navy-900 via-royal-700 to-navy-950",
    "parent-guidance": "from-navy-950 via-navy-800 to-royal-700/75",
  };
  return map[cat];
}
