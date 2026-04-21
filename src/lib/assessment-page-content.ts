import type { FaqItem } from "@/components/ui/faq-accordion";

export const assessmentWhyPoints = [
  {
    title: "Identify strengths",
    description: "We surface what is already solid—so confidence is earned, not guessed from one school paper.",
  },
  {
    title: "Find concept gaps",
    description: "Hidden misconceptions are mapped early—before they become expensive in higher classes or competitive exams.",
  },
  {
    title: "Understand current level",
    description: "You leave with an honest baseline: where the learner is today relative to syllabus and goals.",
  },
  {
    title: "Plan a personalised path",
    description: "Recommendations match readiness, school load, and ambition—without generic batch stuffing.",
  },
] as const;

export const assessmentHowSteps = [
  {
    step: "1",
    title: "Register",
    description: "Share student details and goals in the form below—takes under two minutes.",
  },
  {
    step: "2",
    title: "Attend assessment",
    description: "A structured diagnostic session (not a casual chat) designed to reveal thinking habits and gaps.",
  },
  {
    step: "3",
    title: "Performance analysis",
    description: "We interpret results with context: speed vs accuracy, careless errors vs concept misses.",
  },
  {
    step: "4",
    title: "Personalised guidance",
    description: "You receive a clear next-step plan: programme fit, pacing, and what improvement should look like.",
  },
] as const;

/** Example diagnostic focus — Class 8 style fundamentals */
export const assessmentExamplePillars = [
  {
    label: "Number sense → algebra bridge",
    sample: "Fractions, ratios, integers, early linear patterns",
  },
  {
    label: "Word-problem translation",
    sample: "From language to equation—accuracy under mild time pressure",
  },
  {
    label: "Geometry intuition",
    sample: "Figures, angles, spatial reasoning—not rote drawing alone",
  },
  {
    label: "Exam habits",
    sample: "Step discipline, checking strategy, and attempt planning",
  },
] as const;

export const assessmentBenefitStudents = [
  "A calmer start: you know what to fix first—instead of guessing from homework panic.",
  "Practice becomes targeted: fewer random worksheets, more high-leverage problems.",
  "Confidence from clarity: strengths are named, not ignored, while gaps get a plan.",
  "Better fit: you join a pathway aligned to your level—not a one-size batch.",
] as const;

export const assessmentBenefitParents = [
  "Transparent decision-making before fees, commutes, and batch commitments.",
  "Readable signals: what is strong, what is fragile, and what timelines look like.",
  "Less conflict at home: expectations align between family, student, and mentor.",
  "Peace of mind: admissions begin with assessment—not pressure sales.",
] as const;

export const assessmentTrustPoints = [
  {
    title: "Diagnostic-first integrity",
    description: "If we are not the right fit, we say so. The assessment exists to protect student time.",
  },
  {
    title: "PhD-led standards",
    description: "Structured diagnostics and mentoring standards anchored by Earnest Scholars faculty leadership.",
  },
  {
    title: "Small-batch discipline",
    description: "Personal attention is operational—not a tagline—so doubts and follow-ups stay manageable.",
  },
  {
    title: "Ravet · Pune clarity",
    description: "Local families get honest guidance on pathways relevant to boards, competition, and careers.",
  },
] as const;

export const assessmentFaqItems: FaqItem[] = [
  {
    id: "duration",
    question: "How long does the assessment take?",
    answer:
      "Plan for a focused diagnostic window (typically comparable to a single coaching session). Exact duration can vary by level—confirm with admissions when you book.",
  },
  {
    id: "syllabus",
    question: "Is the assessment aligned to school syllabus?",
    answer:
      "Yes—items are chosen to reflect foundational outcomes for the stated class/board, while still revealing reasoning habits that textbooks alone may not show.",
  },
  {
    id: "difficulty",
    question: "Will the test feel too hard for my child?",
    answer:
      "The goal is mapping—not intimidation. Students will see a mix of confidence-builders and stretch items so we can separate careless errors from true concept gaps.",
  },
  {
    id: "results",
    question: "What do we receive after the assessment?",
    answer:
      "You should expect a clear discussion of strengths, gaps, recommended pathway, and what a realistic improvement arc looks like—with next steps for enrollment if it is a fit.",
  },
  {
    id: "fees",
    question: "Is the assessment really free?",
    answer:
      "This page is designed around a no-fee diagnostic entry point. Confirm the current policy with admissions when you schedule (seasonal intake rules may apply).",
  },
  {
    id: "prep",
    question: "Should my child prepare or revise before coming?",
    answer:
      "No special cramming is required. A normal night’s rest and a calm mindset produce the most honest diagnostic— which is what helps you most.",
  },
  {
    id: "what-bring",
    question: "What should my child bring to the diagnostic?",
    answer:
      "Normal stationery and a calm mindset are enough. Recent rough school work is optional but helps us see recurring error patterns. Avoid last-minute cramming—it makes the map less honest.",
  },
];

export { assessmentPageJsonLdDocument as assessmentFaqJsonLd } from "@/lib/seo/schema/assessment-page";
