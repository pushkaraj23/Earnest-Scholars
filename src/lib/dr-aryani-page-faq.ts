import type { FaqItem } from "@/components/ui/faq-accordion";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

export const drAryaniPageFaqItems: FaqItem[] = [
  {
    id: "dr-teaches",
    question: "Does Dr. Aryani still teach—or only manage?",
    answer:
      "Earnest Scholars carries a professor-led academic culture: programme standards, pedagogy, and mentorship are anchored in Dr. Aryani’s leadership. Exact weekly teaching vs oversight varies by term; admissions can clarify the current structure for your level.",
  },
  {
    id: "dr-fit",
    question: "Will my child meet her before joining?",
    answer:
      "Families typically meet faculty through the diagnostic conversation, class onboarding, and scheduled parent checkpoints. If a specific introduction matters to you, mention it when you book.",
  },
  {
    id: "dr-levels",
    question: "Which levels benefit most from PhD-led standards?",
    answer:
      "Standards matter most when foundations are fragile (early secondary), when competition demands non-routine thinking (Olympiad/scholarship), or when higher-ed maths must stay exam-repeatable under semester load.",
  },
  {
    id: "dr-verify",
    question: "Where can we verify credentials and outcomes together?",
    answer:
      "Use this profile alongside publications and qualifications on-page, then cross-check testimonials, results, and the centre gallery. The free assessment remains the most direct proof of fit for your child.",
  },
];

export function drAryaniPageJsonLdDocument() {
  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Dr. Aryani Gangadhara", pathname: "/dr-aryani" },
    ]),
    faqPageNode(faqMainEntity(drAryaniPageFaqItems.map((i) => ({ question: i.question, answer: i.answer })))),
  ]);
}
