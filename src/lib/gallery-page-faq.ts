import type { FaqItem } from "@/components/ui/faq-accordion";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

export const galleryPageFaqItems: FaqItem[] = [
  {
    id: "gallery-purpose",
    question: "What should we look for in the academy gallery?",
    answer:
      "Look for classroom order, student focus, and the tone of workshops—not decoration. Gallery moments are a preview; the diagnostic and a short visit answer questions photos cannot.",
  },
  {
    id: "gallery-visit",
    question: "Can we visit the Ravet centre after viewing the gallery?",
    answer:
      "Yes. Use contact hours on the Contact page or WhatsApp to plan a visit. Mention whether you want a quick reception tour or a longer admissions conversation so we reserve the right slot.",
  },
  {
    id: "gallery-pune",
    question: "Do families commute from outside Ravet?",
    answer:
      "Many families join from Pune and PCMC pockets where weekly maths intensity and doubt support are priorities. Ask admissions about realistic commute windows for your child’s batch timing.",
  },
  {
    id: "gallery-assessment",
    question: "Should we still book an assessment if the gallery looks promising?",
    answer:
      "Yes—photos cannot measure your child’s level, gaps, or pace. The free diagnostic keeps recommendations honest and protects student time.",
  },
];

export function galleryPageJsonLdDocument() {
  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Gallery", pathname: "/gallery" },
    ]),
    faqPageNode(faqMainEntity(galleryPageFaqItems.map((i) => ({ question: i.question, answer: i.answer })))),
  ]);
}
