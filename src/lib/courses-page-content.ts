import type { FaqItem } from "@/components/ui/faq-accordion";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

export const coursesWhyFeatures = [
  {
    title: "Concept-based learning",
    description: "Ideas are taught in the right order—so speed and tricks rest on understanding, not anxiety.",
  },
  {
    title: "Small batches",
    description: "Room for questions, accountability, and corrections—without losing academic standards.",
  },
  {
    title: "Regular testing",
    description: "Structured assessments reveal gaps early—before board mocks or company tests surprise you.",
  },
  {
    title: "Dedicated doubt solving",
    description: "Weekly doubt workflows so misconceptions do not compound silently across chapters.",
  },
  {
    title: "Assessment-based guidance",
    description: "Recommendations follow diagnostics—not generic batch placement.",
  },
  {
    title: "Parent-visible progress",
    description: "Clear communication on effort, trajectory, and what to expect next.",
  },
] as const;

export const coursesMethodSteps = [
  { step: "1", title: "Assess", description: "Diagnostic mapping of strengths, gaps, and goals." },
  { step: "2", title: "Teach", description: "Foundation-first explanations with exam-aligned examples." },
  { step: "3", title: "Practice", description: "Graded problem sets, mocks, and mistake-proofing drills." },
  { step: "4", title: "Track", description: "Checkpoints, feedback loops, and visible improvement signals." },
  { step: "5", title: "Improve", description: "Iterate the plan—pace and depth adjust to the learner." },
] as const;

export const coursesFaqItems: FaqItem[] = [
  {
    id: "pick-course",
    question: "How do I know which course is right for my child?",
    answer:
      "Start with the free diagnostic at Earnest Scholars in Ravet, Pune. We map level, school board, competition mix, and temperament—then recommend a pathway (school-only, blended, or competitive-heavy) with honest timelines.",
  },
  {
    id: "batch-size",
    question: "What are batch sizes like?",
    answer:
      "Earnest Scholars prioritises small-batch discipline for doubt resolution and accountability. Confirm current caps with admissions for the exact programme you are considering.",
  },
  {
    id: "boards",
    question: "Do you support SSC, CBSE, and ICSE?",
    answer:
      "School-level programmes are structured around conceptual outcomes; board-specific paper practice is layered in as you approach exams. Mention your board during enquiry.",
  },
  {
    id: "olympiad-school",
    question: "Can a student combine Olympiad prep with regular school maths?",
    answer:
      "Yes—when time and readiness allow. We design blended plans that protect school performance while building non-routine thinking for contests.",
  },
  {
    id: "engineering-online",
    question: "Is engineering maths help available for multiple semesters?",
    answer:
      "Support is organised module-wise across semesters—revision notes, past-paper style sets, and exam-repeatable methods. Ask admissions for your branch and semester map.",
  },
  {
    id: "aptitude-freshers",
    question: "Is aptitude coaching only for final-year students?",
    answer:
      "Most learners begin seriously in pre-final or final year, but foundations can start earlier if placements are a stated goal. We align intensity to your hiring cycle.",
  },
  {
    id: "compare-institutes",
    question: "How should we compare Earnest Scholars with other maths institutes in Pune?",
    answer:
      "Look for three signals: honest diagnostics before placement, weekly doubt closure (not endless backlog), and plain-language progress updates. Read testimonials and results, then book the free assessment to benchmark your child against our standards.",
  },
];

export function coursesFaqJsonLd() {
  const faqEntity = faqMainEntity(coursesFaqItems.map((item) => ({ question: item.question, answer: item.answer })));
  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Courses", pathname: "/courses" },
    ]),
    faqPageNode(faqEntity),
  ]);
}
