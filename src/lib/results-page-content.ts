import type { TestimonialSlide } from "@/components/sections/home/testimonials-carousel";

export const resultsStats = [
  {
    value: 1200,
    suffix: "+",
    label: "Learners supported (placeholder — replace with audited total)",
  },
  {
    value: 22,
    suffix: "+",
    label: "Years of combined teaching depth (placeholder)",
  },
  {
    value: 6,
    suffix: "+",
    label: "Programme pathways (school → competitive → higher ed → aptitude)",
  },
  {
    value: 480,
    suffix: "+",
    label: "Diagnostics & checkpoints delivered (placeholder)",
  },
] as const;

export type ProgressTrack = "Board" | "Olympiad" | "Aptitude" | "Higher ed";

export type ProgressCard = {
  initials: string;
  classLabel: string;
  track: ProgressTrack;
  beforeLabel: string;
  afterLabel: string;
  achievement: string;
  note: string;
};

/** Anonymised, illustrative patterns — replace with consent-verified case cards */
export const resultsProgressCards: ProgressCard[] = [
  {
    initials: "S.R.",
    classLabel: "Class 10",
    track: "Board",
    beforeLabel: "62 avg.",
    afterLabel: "84 avg.",
    achievement: "Steadier chapter tests + calmer board mocks",
    note: "Illustrative trajectory — not a guarantee.",
  },
  {
    initials: "A.M.",
    classLabel: "Class 8",
    track: "Board",
    beforeLabel: "Algebra gaps",
    afterLabel: "Clear linear equations",
    achievement: "Homework conflict reduced; attempts improved",
    note: "Outcome language reflects parent feedback themes.",
  },
  {
    initials: "K.P.",
    classLabel: "Class 12",
    track: "Olympiad",
    beforeLabel: "Slow non-routine",
    afterLabel: "Contest tempo + cleaner write-ups",
    achievement: "Portfolio of structured Olympiad-style problems",
    note: "Competitive improvement is measured over months, not days.",
  },
  {
    initials: "R.D.",
    classLabel: "Engineering",
    track: "Higher ed",
    beforeLabel: "Semester risk",
    afterLabel: "Repeatable exam maps",
    achievement: "Module-wise clarity for engineering mathematics papers",
    note: "Figures represent coaching focus, not university grades.",
  },
];

export type SuccessStory = {
  title: string;
  excerpt: string;
  tag: ProgressTrack | "Scholarship";
  /** Optional image path — add to /public when available; pair with consent for identifiable photos */
  imageSrc?: string;
  /** Optional `<Image alt>`; otherwise `resultsSuccessStoryImageAlt()` in `@/lib/image-seo` */
  imageAlt?: string;
};

export const resultsSuccessStories: SuccessStory[] = [
  {
    title: "When fundamentals finally “clicked” before Class 10",
    excerpt:
      "A student who avoided algebra word problems began translating questions reliably after structured doubt loops and weekly checkpoints—parents noticed calmer Sunday revisions, not just marks.",
    tag: "Board",
  },
  {
    title: "Olympiad pace without breaking school confidence",
    excerpt:
      "A high-potential learner needed contest tempo without collapsing school averages. The plan sequenced non-routine sets alongside board essentials—discipline replaced panic.",
    tag: "Olympiad",
  },
  {
    title: "Placement quant under pressure",
    excerpt:
      "A final-year student improved reliability on mixed sectional tests by separating “speed drills” from “accuracy days”—a pattern many hiring processes reward more than raw tricks.",
    tag: "Aptitude",
  },
];

export const examReadinessPhases = [
  { title: "Baseline clarity", body: "Diagnostics reveal what is fragile versus what only looks weak under panic." },
  { title: "Structured teaching", body: "Concept-first explanations reduce random guessing and stabilise attempts." },
  { title: "Deliberate practice", body: "Worksheets and mocks are chosen to match exam archetypes—not endless busywork." },
  { title: "Feedback loops", body: "Mistakes become categories: careless, method, or concept—each with a fix path." },
  { title: "Exam temperament", body: "Time strategy and review habits are trained until they feel automatic." },
] as const;

export const growthMethodology = [
  {
    title: "Assessment",
    body: "Entry and periodic diagnostics keep plans honest—so practice targets real gaps, not assumptions.",
  },
  {
    title: "Practice architecture",
    body: "Graded sets build accuracy first, then speed—so improvements survive harder papers.",
  },
  {
    title: "Testing discipline",
    body: "Mocks are used as instruments, not fear devices: each paper produces a short improvement contract.",
  },
  {
    title: "Mentoring",
    body: "Small-batch attention means doubts close weekly—students are less likely to drift between chapters.",
  },
] as const;

export const resultsParentTestimonials: TestimonialSlide[] = [
  {
    quote:
      "We stopped guessing from one school paper. The academy showed us what was actually weak—and what was just exam nerves. The improvement plan felt specific, not generic.",
    name: "Parent · Class 10",
    role: "SSC track · Ravet",
    rating: 5,
  },
  {
    quote:
      "The biggest change was honesty: they told us what would move quickly and what needed months. That transparency made it easier to commit.",
    name: "Parent · Olympiad aspirant",
    role: "Competitive + school balance",
    rating: 5,
  },
  {
    quote:
      "Doubt solving is structured. My child finally asks questions without feeling judged—and attempts full papers more calmly.",
    name: "Parent · Class 8",
    role: "Foundation programme",
    rating: 5,
  },
  {
    quote:
      "Engineering maths finally felt repeatable: worked maps, past-paper patterns, and revision loops we could actually follow between semesters.",
    name: "Parent · UG Engineering",
    role: "Higher-ed maths support",
    rating: 5,
  },
];
