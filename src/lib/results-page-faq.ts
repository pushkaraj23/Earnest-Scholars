import type { FaqItem } from "@/components/ui/faq-accordion";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

export const resultsPageFaqItems: FaqItem[] = [
  {
    id: "results-meaning",
    question: "What does “results” mean at Earnest Scholars?",
    answer:
      "We track what families actually care about: steadier marks, calmer exam temperament, stronger homework independence, and honest visibility into gaps—not only peak scores on one lucky paper.",
  },
  {
    id: "results-timeline",
    question: "How quickly should we expect visible change?",
    answer:
      "Meaningful change depends on starting level, goals, and practice discipline. Some shifts appear within weeks (confidence and accuracy), while competitive and board outcomes compound over terms. Admissions sets honest windows after diagnostics.",
  },
  {
    id: "results-verify",
    question: "How should we verify outcomes beyond this page?",
    answer:
      "Pair outcomes with parent testimonials, classroom context in the gallery, and a conversation at the Ravet centre. The free assessment is the fastest way to benchmark your child against the standards we teach to.",
  },
  {
    id: "results-programmes",
    question: "Which programmes produce the outcomes shown here?",
    answer:
      "Stories span school maths (Classes 8–12), Olympiad and scholarship-style tracks, higher-education mathematics, and placement aptitude. The right track is chosen after diagnostics—not generic batch placement.",
  },
];

export function resultsPageJsonLdDocument() {
  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Results", pathname: "/results" },
    ]),
    faqPageNode(faqMainEntity(resultsPageFaqItems.map((i) => ({ question: i.question, answer: i.answer })))),
  ]);
}
