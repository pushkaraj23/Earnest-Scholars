export type CourseCategoryId = "school" | "competitive" | "higher" | "aptitude";

export type CourseEntry = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  idealFor: string[];
  keywords: string[];
  category: CourseCategoryId;
  /** Display order within the full catalogue (lower first) */
  order: number;
};

export const courseCategories = {
  school: "School Level",
  competitive: "Competitive Exams",
  higher: "Higher Education Maths",
  aptitude: "Aptitude & Placement Preparation",
} as const satisfies Record<CourseCategoryId, string>;

export const courseCategoryMeta: Record<
  CourseCategoryId,
  { title: string; summary: string; eyebrow: string }
> = {
  school: {
    eyebrow: "School track",
    title: "School Level",
    summary: "Foundations through board readiness—habits, clarity, and exam discipline without shortcut culture.",
  },
  competitive: {
    eyebrow: "Competitive track",
    title: "Competitive Exams",
    summary: "Olympiad thinking, scholarship focus, and NTSE/NMMS-style milestones with structured mock cycles.",
  },
  higher: {
    eyebrow: "Higher education",
    title: "Higher Education Maths",
    summary: "Semester-aligned support for engineering, diploma, MBA, and MCA quantitative programmes.",
  },
  aptitude: {
    eyebrow: "Careers",
    title: "Aptitude & Placement Preparation",
    summary: "Quant and reasoning built for reliability under pressure—campus hiring and professional tests.",
  },
};

export const courses: CourseEntry[] = [
  {
    slug: "class-8-maths",
    title: "Class 8 Mathematics",
    subtitle: "Strong foundations + problem-solving habits",
    description:
      "A structured program focused on conceptual clarity, speed with accuracy, and confidence—so early gaps don’t become board-exam stress later.",
    outcomes: [
      "Solid arithmetic-to-algebra transition",
      "Structured problem-solving routines",
      "Periodic diagnostic checks",
    ],
    idealFor: ["Class 8 students seeking a durable maths base"],
    keywords: ["class 8 maths Ravet", "maths tuition Pune"],
    category: "school",
    order: 10,
  },
  {
    slug: "class-9-maths",
    title: "Class 9 Mathematics",
    subtitle: "Board readiness with depth",
    description:
      "Prepares students for higher secondary maths by strengthening reasoning, geometry intuition, and algebraic fluency.",
    outcomes: ["Exam-style practice", "Mistake-proofing drills", "Parent-ready progress snapshots"],
    idealFor: ["Class 9 students aiming for consistency"],
    keywords: ["class 9 maths classes Pune"],
    category: "school",
    order: 20,
  },
  {
    slug: "class-10-maths",
    title: "Class 10 Mathematics",
    subtitle: "SSC performance + confidence",
    description:
      "Focused coaching that balances syllabus mastery with exam temperament—designed for predictable improvement under time pressure.",
    outcomes: ["Paper strategy", "High-frequency topic mastery", "Mock cycles"],
    idealFor: ["Class 10 SSC students"],
    keywords: ["SSC maths coaching Ravet", "class 10 maths Pune"],
    category: "school",
    order: 30,
  },
  {
    slug: "class-11-maths",
    title: "Class 11 Mathematics",
    subtitle: "JEE foundation + rigor",
    description:
      "Builds the depth required for competitive formats while keeping school performance strong—without shortcuts that break understanding.",
    outcomes: ["Concept-first curriculum", "Progressive difficulty ladders", "Doubt workflows"],
    idealFor: ["Class 11 science students"],
    keywords: ["class 11 maths tuition Pune"],
    category: "school",
    order: 40,
  },
  {
    slug: "class-12-maths",
    title: "Class 12 Mathematics",
    subtitle: "Boards + entrance alignment",
    description:
      "A disciplined plan for syllabus completion, revision loops, and test practice—aligned to your target exam mix.",
    outcomes: ["Revision architecture", "Full-length practice", "Rank-oriented feedback"],
    idealFor: ["Class 12 science students"],
    keywords: ["class 12 maths classes Pune"],
    category: "school",
    order: 50,
  },
  {
    slug: "olympiad-maths",
    title: "Olympiad Preparation",
    subtitle: "Non-routine thinking + contest tempo",
    description:
      "Training for structured Olympiad-style reasoning—patterns, inequalities, combinatorics intuition, and proof sketches where appropriate.",
    outcomes: ["Problem portfolios", "Timed contests", "Solution quality coaching"],
    idealFor: ["High-potential students seeking challenge beyond school homework"],
    keywords: ["Olympiad coaching Pune", "maths Olympiad Ravet"],
    category: "competitive",
    order: 60,
  },
  {
    slug: "scholarship-exams",
    title: "Scholarship Preparation",
    subtitle: "Focused preparation pathways",
    description:
      "Targeted coaching for scholarship-style assessments—accuracy, speed discipline, and mock-driven improvement.",
    outcomes: ["Skill maps", "Topic prioritization", "Performance tracking"],
    idealFor: ["Students preparing for scholarship tests"],
    keywords: ["scholarship coaching Pune", "scholarship exams Ravet"],
    category: "competitive",
    order: 70,
  },
  {
    slug: "ntse-nmms",
    title: "NTSE / NMMS Preparation",
    subtitle: "Structured prep with milestones",
    description:
      "A milestone-based approach to mental ability and scholastic aptitude—built for steady improvement, not last-minute cramming.",
    outcomes: ["Weekly milestones", "Paper simulations", "Feedback loops"],
    idealFor: ["Eligible students targeting NTSE or NMMS"],
    keywords: ["NTSE coaching Pune", "NMMS preparation"],
    category: "competitive",
    order: 80,
  },
  {
    slug: "engineering-maths",
    title: "Engineering Mathematics",
    subtitle: "Semester clarity + exam performance",
    description:
      "Semester-aligned help for engineering mathematics—emphasizing exam questions, intuition, and repeatability.",
    outcomes: ["Worked examples", "Short revision notes", "Practice sets"],
    idealFor: ["Undergraduate engineering students across semesters"],
    keywords: ["engineering maths tuition Pune"],
    category: "higher",
    order: 90,
  },
  {
    slug: "diploma-maths",
    title: "Diploma Mathematics",
    subtitle: "Applied rigour + exam-ready methods",
    description:
      "Diploma-level mathematics with emphasis on clarity, past-paper patterns, and repeatable solving—ideal when semester load spikes.",
    outcomes: ["Syllabus-aligned problem banks", "Revision loops", "Exam temperament coaching"],
    idealFor: ["Polytechnic / diploma students needing structured maths support"],
    keywords: ["diploma maths classes Pune", "polytechnic maths tuition Ravet"],
    category: "higher",
    order: 100,
  },
  {
    slug: "mba-mca-maths",
    title: "MBA / MCA Mathematics",
    subtitle: "Quantitative methods & exam focus",
    description:
      "Support for quantitative techniques, business statistics, operations research, and related MBA/MCA modules—prioritising exam repeatability.",
    outcomes: ["Module-wise clarity", "Worked maps for formulae", "Practice under time limits"],
    idealFor: ["MBA and MCA students balancing placements and internals"],
    keywords: ["MBA maths tuition Pune", "MCA quantitative methods"],
    category: "higher",
    order: 110,
  },
  {
    slug: "aptitude-placement",
    title: "Aptitude for Placements",
    subtitle: "Quant + reasoning for interviews",
    description:
      "Placement-focused quantitative aptitude with emphasis on reliability under pressure—ideal for campus hiring cycles.",
    outcomes: ["Topic mastery plans", "Speed-control drills", "Company-pattern practice"],
    idealFor: ["Engineering and management students targeting campus placements"],
    keywords: ["aptitude classes Pune", "placement aptitude training"],
    category: "aptitude",
    order: 120,
  },
];

export const courseCategoryIds: CourseCategoryId[] = ["school", "competitive", "higher", "aptitude"];

export function getCourseBySlug(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function coursesSorted() {
  return [...courses].sort((a, b) => a.order - b.order);
}

export function coursesByCategory(cat: CourseCategoryId) {
  return coursesSorted().filter((c) => c.category === cat);
}
