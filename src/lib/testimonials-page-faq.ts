import type { FaqItem } from "@/components/ui/faq-accordion";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

export const testimonialsPageFaqItems: FaqItem[] = [
  {
    id: "testimonials-authentic",
    question: "Are testimonials moderated or edited for marketing?",
    answer:
      "Quotes are used to reflect recurring themes families describe—discipline, clarity, doubt support, and honest guidance. Replace placeholders with consent-backed stories before launch; we never invent outcomes.",
  },
  {
    id: "testimonials-results",
    question: "Should we read testimonials alongside results?",
    answer:
      "Yes. Stories explain how it feels to learn here; results and methodology explain what changed academically. Together they answer the two questions parents ask first: trust and trajectory.",
  },
  {
    id: "testimonials-next",
    question: "What is the best next step after reading reviews?",
    answer:
      "If the culture sounds right for your child, book the free maths assessment in Ravet. It is the fairest way to judge fit, pace, and programme choice—before fees and weekly schedules.",
  },
];

export function testimonialsPageJsonLdDocument() {
  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Testimonials", pathname: "/testimonials" },
    ]),
    faqPageNode(faqMainEntity(testimonialsPageFaqItems.map((i) => ({ question: i.question, answer: i.answer })))),
  ]);
}
