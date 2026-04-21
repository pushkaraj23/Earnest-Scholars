export type Voice = "parent" | "student";

export type FeaturedTestimonial = {
  voice: Voice;
  quote: string;
  name: string;
  role: string;
  rating: number;
  /** Initials for avatar placeholder */
  initials: string;
};

export const featuredTestimonials: FeaturedTestimonial[] = [
  {
    voice: "parent",
    quote:
      "What changed for us was specificity. The team could point to exact chapters where confidence broke—and then show a plan that did not feel like guesswork. Sundays stopped being a fight over homework.",
    name: "Parent · Class 10",
    role: "SSC track · Ravet",
    rating: 5,
    initials: "P.M.",
  },
  {
    voice: "student",
    quote:
      "I used to freeze on word problems. Now I write what the question is asking first, then pick a method. I still get stuck sometimes—but I know how to restart without spiralling.",
    name: "Student · Class 11",
    role: "Science stream · competitive + boards",
    rating: 5,
    initials: "A.K.",
  },
];

export type GridReview = {
  id: string;
  quote: string;
  by: string;
  role?: string;
  voice: Voice;
  rating: number;
  /** short | medium | tall for layout rhythm */
  size: "short" | "medium" | "tall";
};

export const gridReviews: GridReview[] = [
  {
    id: "g1",
    quote: "Doubt day is actually useful—questions do not feel rushed.",
    by: "Student · Class 9",
    voice: "student",
    rating: 5,
    size: "short",
  },
  {
    id: "g2",
    quote:
      "We tried two institutes before this. Here, the communication is calmer: we know what improved, what is still weak, and what homework is meant to do.",
    by: "Parent · Class 8",
    voice: "parent",
    rating: 5,
    size: "tall",
  },
  {
    id: "g3",
    quote: "Engineering maths finally feels like a system—not random sums.",
    by: "Student · Semester 3",
    role: "Diploma",
    voice: "student",
    rating: 5,
    size: "medium",
  },
  {
    id: "g4",
    quote: "Olympiad prep is hard, but feedback is honest. I like that.",
    by: "Student · Class 10",
    voice: "student",
    rating: 4,
    size: "short",
  },
  {
    id: "g5",
    quote:
      "The assessment matched what we saw at home: strong calculation habits, weak translation to multi-step problems. That alignment built trust immediately.",
    by: "Parent · Class 12",
    voice: "parent",
    rating: 5,
    size: "medium",
  },
  {
    id: "g6",
    quote: "Batch feels small enough to ask silly doubts.",
    by: "Student · Class 10",
    voice: "student",
    rating: 5,
    size: "short",
  },
  {
    id: "g7",
    quote:
      "Aptitude practice here is not only speed drills—they make you notice when you are guessing. That helped my accuracy in company tests.",
    by: "Student · Final year",
    role: "Placement prep",
    voice: "student",
    rating: 5,
    size: "tall",
  },
  {
    id: "g8",
    quote: "Teachers explain the why, not only the steps.",
    by: "Student · Class 12",
    voice: "student",
    rating: 5,
    size: "short",
  },
  {
    id: "g9",
    quote: "We recommend Earnest Scholars when friends ask for maths—because the standards feel real.",
    by: "Parent · Olympiad track",
    voice: "parent",
    rating: 5,
    size: "medium",
  },
];

export const videoPlaceholders = [
  {
    id: "v1",
    title: "Parent perspective: why diagnostics matter",
    duration: "2:18",
    caption: "Replace with YouTube / Vimeo embed",
  },
  {
    id: "v2",
    title: "Student voice: building exam confidence",
    duration: "1:45",
    caption: "Short vertical clip works well here",
  },
] as const;

export const whyRecommendPoints = [
  {
    title: "Personalised attention",
    description: "Small-batch discipline so questions get airtime—without lowering the academic bar.",
  },
  {
    title: "Concept clarity",
    description: "Explanations prioritise understanding first; speed follows when it is safe to accelerate.",
  },
  {
    title: "Trustworthy guidance",
    description: "Honest fit conversations: what can move quickly, what needs months, and what to ignore.",
  },
  {
    title: "Confidence building",
    description: "Visible checkpoints and kind feedback loops—confidence as a habit, not a slogan.",
  },
  {
    title: "Academic growth",
    description: "Structured practice maps to exam archetypes—so improvement is repeatable, not fragile.",
  },
] as const;

export const trustStripItems = [
  { label: "Families referred us", value: "Word-of-mouth" },
  { label: "Diagnostics-first", value: "Admissions" },
  { label: "PhD-led standards", value: "Faculty" },
  { label: "Ravet · Pune", value: "Local trust" },
] as const;
