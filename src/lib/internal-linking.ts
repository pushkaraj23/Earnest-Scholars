import type { BlogCategoryId } from "@/lib/blog-placeholder";

/**
 * Site-wide internal linking conventions:
 * - Anchor text stays conversational (match the sentence, not a keyword list).
 * - Repeat /assessment and /contact where they are a natural next step (aside, footer CTA, article close).
 * - Hubs (/courses, /blog) use neutral, scannable labels.
 * - Trust routes (/dr-aryani, /results, /testimonials, /gallery) use proof-oriented phrasing near CTAs.
 */

export type InternalDiscoveryLink = {
  href: string;
  label: string;
  description?: string;
};

/** Sticky rail / compact lists — flagship programme entry points */
export function featuredProgrammeQuickLinks(): InternalDiscoveryLink[] {
  return [
    { href: "/courses/class-10-maths", label: "Class 10 maths coaching" },
    { href: "/courses/olympiad-maths", label: "Olympiad preparation" },
    { href: "/courses/scholarship-exams", label: "Scholarship exam track" },
    { href: "/courses/aptitude-placement", label: "Placement aptitude" },
    { href: "/courses", label: "All programmes" },
  ];
}

/** Blog index — funnel toward diagnosis, programmes, and proof */
export function blogIndexDiscoveryLinks(): InternalDiscoveryLink[] {
  return [
    {
      href: "/assessment",
      label: "Book a free diagnostic",
      description: "Map level, gaps, and pace before you commit to a batch.",
    },
    {
      href: "/courses",
      label: "Browse maths programmes",
      description: "School, competitive, higher-ed, and aptitude tracks in one place.",
    },
    {
      href: "/results",
      label: "See recent results",
      description: "Outcomes families compare when shortlisting a centre.",
    },
    {
      href: "/dr-aryani",
      label: "Meet Dr. Aryani",
      description: "Credentials, philosophy, and how classes are led day to day.",
    },
    {
      href: "/contact",
      label: "Contact the Ravet centre",
      description: "Hours, WhatsApp, and how to plan a visit.",
    },
  ];
}

export function coursesHubDiscoveryLinks(): InternalDiscoveryLink[] {
  return [
    {
      href: "/blog",
      label: "Read the maths blog",
      description: "Board habits, Olympiad training loops, and parent-friendly explainers.",
    },
    {
      href: "/assessment",
      label: "Start with a free assessment",
      description: "Honest fit and the right track before fees and batch placement.",
    },
    {
      href: "/results",
      label: "Explore student results",
      description: "Signals that sit alongside syllabus claims.",
    },
    {
      href: "/testimonials",
      label: "Parent & student testimonials",
      description: "Voices from families already in the system.",
    },
    {
      href: "/contact",
      label: "Ask admissions a question",
      description: "Quick answers on batches, boards, and commute from Pune.",
    },
  ];
}

export function assessmentPageDiscoveryLinks(): InternalDiscoveryLink[] {
  return [
    {
      href: "/courses",
      label: "Compare programmes first",
      description: "Skim tracks that match school load and competition goals.",
    },
    {
      href: "/blog",
      label: "Skim study guides on the blog",
      description: "Short reads while you decide whether to book a slot.",
    },
    {
      href: "/results",
      label: "Review outcomes archive",
      description: "What steady coaching can look like across levels.",
    },
    {
      href: "/dr-aryani",
      label: "Dr. Aryani’s profile",
      description: "Who runs diagnostics and sets academic standards.",
    },
    {
      href: "/contact",
      label: "Message the office",
      description: "If you need timings, directions, or a quick human answer.",
    },
  ];
}

export function contactPageDiscoveryLinks(): InternalDiscoveryLink[] {
  return [
    {
      href: "/assessment",
      label: "Book the free maths assessment",
      description: "Fastest path from enquiry to a clear recommendation.",
    },
    {
      href: "/courses",
      label: "Browse programmes",
      description: "See how school, competitive, and higher-ed tracks differ.",
    },
    {
      href: "/blog",
      label: "Maths blog",
      description: "Revision cadence, Olympiad habits, and aptitude mindset.",
    },
    {
      href: "/results",
      label: "Results & milestones",
      description: "Pair your visit with tangible proof points.",
    },
    {
      href: "/testimonials",
      label: "Testimonials",
      description: "How families describe discipline, care, and progress.",
    },
  ];
}

export function aboutPageDiscoveryLinks(): InternalDiscoveryLink[] {
  return [
    { href: "/dr-aryani", label: "Dr. Aryani’s background", description: "Leadership, qualifications, and teaching voice." },
    { href: "/courses", label: "Mathematics programmes", description: "What we actually run week to week in Ravet." },
    { href: "/blog", label: "Ideas from the blog", description: "Study systems you can try before you enrol." },
    { href: "/results", label: "Student results", description: "Evidence that pairs with mission statements." },
    { href: "/assessment", label: "Free diagnostic", description: "The fairest way to judge fit for your child." },
  ];
}

export function drAryaniDiscoveryLinks(): InternalDiscoveryLink[] {
  return [
    { href: "/testimonials", label: "What families say", description: "Social proof alongside credentials." },
    { href: "/results", label: "Results archive", description: "Outcomes across boards and competitive goals." },
    { href: "/gallery", label: "Centre gallery", description: "Classroom tone before you step in." },
    { href: "/blog", label: "Articles & guides", description: "How we think about practice, pace, and parents." },
    { href: "/about", label: "About Earnest Scholars", description: "Mission, values, and how batches are run." },
    { href: "/assessment", label: "Book a diagnostic", description: "Meet the system through a structured first session." },
  ];
}

export type TrustSurfaceId = "results" | "testimonials" | "gallery";

export function trustSurfaceCrossLinks(surface: TrustSurfaceId): InternalDiscoveryLink[] {
  const base: InternalDiscoveryLink[] = [
    { href: "/assessment", label: "Free maths assessment", description: "Turn browsing into a clear plan." },
    { href: "/courses", label: "Programme catalogue", description: "Pick a track that matches goals and schedule." },
    { href: "/blog", label: "Maths blog", description: "Deep dives that complement classroom work." },
    { href: "/dr-aryani", label: "Dr. Aryani’s profile", description: "Trust anchor for leadership and standards." },
    { href: "/contact", label: "Contact & visit", description: "Hours, location, and WhatsApp for Ravet." },
  ];

  const extras: Record<TrustSurfaceId, InternalDiscoveryLink[]> = {
    results: [
      { href: "/testimonials", label: "Parent testimonials", description: "Pair metrics with lived experience." },
      { href: "/gallery", label: "Gallery", description: "See the learning environment in stills." },
    ],
    testimonials: [
      { href: "/results", label: "Student results", description: "Balance stories with measurable milestones." },
      { href: "/gallery", label: "Centre gallery", description: "Visual context for what testimonials describe." },
    ],
    gallery: [
      { href: "/testimonials", label: "Family testimonials", description: "What students and parents emphasise." },
      { href: "/results", label: "Results archive", description: "Academic outcomes from similar cohorts." },
    ],
  };

  return [...extras[surface], ...base];
}

/** Blog category → programme URLs (topic relevance, not keyword stuffing) */
export function relatedProgrammesForBlogCategory(category: BlogCategoryId): InternalDiscoveryLink[] {
  switch (category) {
    case "board-exams":
      return [
        { href: "/courses/class-10-maths", label: "Class 10 mathematics programme" },
        { href: "/courses/class-12-maths", label: "Class 12 mathematics programme" },
      ];
    case "olympiad":
      return [{ href: "/courses/olympiad-maths", label: "Olympiad mathematics coaching" }];
    case "scholarship":
      return [
        { href: "/courses/scholarship-exams", label: "Scholarship exam preparation" },
        { href: "/courses/ntse-nmms", label: "NTSE / NMMS preparation" },
      ];
    case "aptitude":
      return [{ href: "/courses/aptitude-placement", label: "Placement aptitude coaching" }];
    case "maths-tips":
      return [
        { href: "/courses/class-9-maths", label: "Class 9 mathematics" },
        { href: "/courses/class-10-maths", label: "Class 10 mathematics" },
      ];
    case "parent-guidance":
      return [
        { href: "/about", label: "How we run Earnest Scholars" },
        { href: "/dr-aryani", label: "Meet Dr. Aryani" },
        { href: "/courses", label: "All maths programmes" },
      ];
  }
}

/** Course detail → pillar articles (service → blog) */
export function relatedBlogArticlesForCourse(courseSlug: string): InternalDiscoveryLink[] {
  const map: Record<string, InternalDiscoveryLink[]> = {
    "class-8-maths": [
      {
        href: "/blog/why-class-8-maths-foundation-matters",
        label: "Why Class 8 foundation matters",
        description: "Early algebra habits that compound into board years.",
      },
    ],
    "class-9-maths": [
      {
        href: "/blog/geometry-intuition-class-9",
        label: "Geometry intuition in Class 9",
        description: "From diagrams to proof-ready thinking.",
      },
    ],
    "class-10-maths": [
      {
        href: "/blog/how-to-score-95-plus-ssc-maths",
        label: "How to score 95+ in SSC maths",
        description: "Revision architecture under real exam pressure.",
      },
      {
        href: "/blog/board-revision-calendar-template",
        label: "A six-week board revision calendar",
        description: "Sleep-safe intensity and mock spacing.",
      },
    ],
    "class-11-maths": [
      {
        href: "/blog/board-revision-calendar-template",
        label: "Board revision rhythm",
        description: "Weekly arcs that still respect school load.",
      },
    ],
    "class-12-maths": [
      {
        href: "/blog/board-revision-calendar-template",
        label: "Board revision rhythm",
        description: "Mock spacing when stakes are highest.",
      },
    ],
    "olympiad-maths": [
      {
        href: "/blog/olympiad-preparation-tips",
        label: "Olympiad preparation that moves the needle",
        description: "Problem selection and review habits.",
      },
      {
        href: "/blog/olympiad-weekly-review-loop",
        label: "Weekly Olympiad review loop",
        description: "A lightweight Sunday loop students can sustain.",
      },
    ],
    "scholarship-exams": [
      {
        href: "/blog/scholarship-exam-time-strategy",
        label: "Scholarship exam time strategy",
        description: "Accuracy-first pacing parents can supervise.",
      },
    ],
    "ntse-nmms": [
      {
        href: "/blog/scholarship-exam-time-strategy",
        label: "Scholarship-style time strategy",
        description: "Pacing templates for aptitude-heavy papers.",
      },
    ],
    "aptitude-placement": [
      {
        href: "/blog/aptitude-accuracy-before-speed",
        label: "Why accuracy must lead speed",
        description: "Placement quant under real hiring pressure.",
      },
    ],
  };

  return (
    map[courseSlug] ?? [
      {
        href: "/blog",
        label: "Browse maths articles",
        description: "Board, competitive, aptitude, and parent guidance in one library.",
      },
      {
        href: "/blog/parent-maths-anxiety-at-home",
        label: "Parent maths anxiety at home",
        description: "A calmer tone for supporting practice between classes.",
      },
    ]
  );
}
