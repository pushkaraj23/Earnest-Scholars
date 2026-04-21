export type GalleryCategoryId = "classroom" | "events" | "activities" | "workshops" | "awards";

export const galleryCategoryMeta: Record<
  GalleryCategoryId,
  { label: string; short: string }
> = {
  classroom: { label: "Classroom", short: "Learning environment" },
  events: { label: "Events", short: "Celebrations & milestones" },
  activities: { label: "Student activities", short: "Engagement & culture" },
  workshops: { label: "Workshops", short: "Intensive learning blocks" },
  awards: { label: "Awards & recognition", short: "Excellence moments" },
};

export const galleryCategoryOrder: GalleryCategoryId[] = [
  "classroom",
  "events",
  "activities",
  "workshops",
  "awards",
];

export type GalleryItem = {
  id: string;
  category: GalleryCategoryId;
  title: string;
  caption: string;
  alt: string;
  /** Shown in the large “Featured moments” band */
  featured?: boolean;
  /** Add under `public/` when available, e.g. `/images/gallery/classroom-1.jpg` */
  imageSrc?: string;
  /** Placeholder gradient when no image */
  tone: "royal" | "navy" | "accent" | "mixed";
  /** Masonry rhythm */
  aspect?: "4/3" | "3/4" | "1/1";
};

const toneClass: Record<GalleryItem["tone"], string> = {
  royal: "from-royal-700/90 via-navy-900 to-navy-950",
  navy: "from-navy-950 via-navy-900 to-royal-900",
  accent: "from-accent-600/80 via-navy-950 to-navy-900",
  mixed: "from-navy-900 via-royal-800/80 to-accent-600/70",
};

export function galleryItemGradient(tone: GalleryItem["tone"]) {
  return toneClass[tone];
}

export const galleryItems: GalleryItem[] = [
  {
    id: "c1",
    category: "classroom",
    title: "Morning doubt circle",
    caption: "Weekly structured doubt closure—questions do not pile silently.",
    alt: "Students seated in a maths classroom during a doubt session at Earnest Scholars Math Academy, Ravet Pune.",
    featured: true,
    tone: "navy",
  },
  {
    id: "c2",
    category: "classroom",
    title: "Board work clarity",
    caption: "Concept-first explanations before speed drills.",
    alt: "Instructor writing mathematics on a board during a lesson at Earnest Scholars, Ravet.",
    tone: "royal",
    aspect: "3/4",
  },
  {
    id: "e1",
    category: "events",
    title: "Scholarship evening",
    caption: "Families celebrate milestones—without losing academic humility.",
    alt: "Academy event celebrating student scholarship achievements at Earnest Scholars Math Academy, Pune region.",
    featured: true,
    tone: "mixed",
  },
  {
    id: "e2",
    category: "events",
    title: "Open-house Q&A",
    caption: "Direct conversations on fit, workload, and expectations.",
    alt: "Parents and staff discussion during an academy open house.",
    tone: "accent",
  },
  {
    id: "a1",
    category: "activities",
    title: "Problem-of-the-week board",
    caption: "A visible culture of curiosity—not only exam papers.",
    alt: "Student maths activity board with weekly challenge problems.",
    tone: "royal",
    aspect: "1/1",
  },
  {
    id: "a2",
    category: "activities",
    title: "Peer explain-back",
    caption: "Students articulate reasoning—confidence compounds.",
    alt: "Students presenting a mathematics solution to peers.",
    tone: "navy",
  },
  {
    id: "w1",
    category: "workshops",
    title: "Exam temperament workshop",
    caption: "Time strategy, attempt discipline, and review habits.",
    alt: "Workshop session focused on exam preparation strategies.",
    featured: true,
    tone: "accent",
  },
  {
    id: "w2",
    category: "workshops",
    title: "Olympiad sprint day",
    caption: "Non-routine sets with mentor feedback loops.",
    alt: "Intensive olympiad mathematics workshop at the academy.",
    tone: "mixed",
  },
  {
    id: "r1",
    category: "awards",
    title: "Board toppers spotlight",
    caption: "Recognition for consistency—not only peak scores.",
    alt: "Award recognition for students with strong board exam performance.",
    tone: "royal",
  },
  {
    id: "r2",
    category: "awards",
    title: "Merit certificates",
    caption: "Small wins tracked visibly for younger batches.",
    alt: "Students receiving merit certificates at Earnest Scholars.",
    tone: "navy",
  },
  {
    id: "c3",
    category: "classroom",
    title: "Small-batch seating",
    caption: "Designed for questions, eye contact, and accountability.",
    alt: "Classroom layout showing small group maths seating.",
    tone: "accent",
  },
  {
    id: "e3",
    category: "events",
    title: "Guest lecture",
    caption: "External perspective on mathematical thinking careers.",
    alt: "Guest speaker addressing students at a maths academy event.",
    tone: "navy",
  },
  {
    id: "a3",
    category: "activities",
    title: "Maths club Friday",
    caption: "Optional depth for curious learners—never mandatory stress.",
    alt: "Students participating in an informal maths club session.",
    tone: "mixed",
  },
];

export const galleryHighlights = [
  { value: "Small batches", label: "Designed for attention" },
  { value: "Structured culture", label: "Calm, not chaotic" },
  { value: "Ravet · Pune", label: "Local community" },
  { value: "PhD-led", label: "Academic standards" },
] as const;
