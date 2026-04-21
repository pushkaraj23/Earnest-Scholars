import type { FaqItem } from "@/components/ui/faq-accordion";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

export const aboutPageFaqItems: FaqItem[] = [
  {
    id: "about-difference",
    question: "How is Earnest Scholars different from typical maths tuition in Pune?",
    answer:
      "We optimise for durable understanding first—structured diagnostics, small-batch doubt workflows, and honest fit conversations. Speed and shortcuts are introduced only when they remain logically valid for your child’s exam mix.",
  },
  {
    id: "about-boards",
    question: "Which school boards and exam mixes do you support?",
    answer:
      "Programmes are built around conceptual outcomes first; board-specific past-paper practice is layered as exams approach. Families join from SSC, CBSE, ICSE, and blended competitive goals—tell admissions your board so practice matches your paper style.",
  },
  {
    id: "about-parents",
    question: "How do parents stay informed without micromanaging?",
    answer:
      "You receive plain-language checkpoints: what improved, what is still fragile, and what to reinforce at home. The goal is predictable standards—so you are not guessing from a single school test.",
  },
  {
    id: "about-start",
    question: "What is the best first step if we live in Ravet or PCMC?",
    answer:
      "Most families begin with a short WhatsApp or call, then book the free diagnostic assessment at the Ravet centre. You leave with strengths, gaps, and a recommended pathway before fees and batch placement.",
  },
  {
    id: "about-shortcuts",
    question: "Do you rely on shortcuts to boost marks quickly?",
    answer:
      "We teach efficient methods only when they stay logically valid for your exam—never fragile tricks that collapse under harder papers. Speed is earned after control: that is how confidence lasts beyond one term.",
  },
];

export function aboutPageJsonLdDocument() {
  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "About", pathname: "/about" },
    ]),
    faqPageNode(faqMainEntity(aboutPageFaqItems.map((i) => ({ question: i.question, answer: i.answer })))),
  ]);
}
