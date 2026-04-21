import type { FaqItem } from "@/components/ui/faq-accordion";
import { siteConfig } from "@/lib/site-config";

/** Single source for Contact page FAQ (visible accordion + FAQPage JSON-LD). */
export const contactPageFaqItems: FaqItem[] = [
  {
    id: "contact-book-visit",
    question: "Do I need to book before visiting Earnest Scholars in Ravet?",
    answer:
      "Walk-ins are welcome during published visit hours, but a short WhatsApp message or call helps us reserve a quiet slot for your conversation—especially during peak coaching windows after school.",
  },
  {
    id: "contact-response",
    question: "How quickly will admissions respond?",
    answer:
      "WhatsApp is usually fastest on working days. Email may take longer if your note needs routing to the right faculty member. For urgent board-season questions, call during visit hours.",
  },
  {
    id: "contact-bring",
    question: "What should I bring to an admissions discussion?",
    answer:
      "Recent school marks or report cards (optional), a rough list of goals—boards, Olympiad, scholarship, engineering modules, or placement aptitude—and preferred weekly timings. No preparation is required for an initial chat.",
  },
  {
    id: "contact-assessment-required",
    question: "Is the maths assessment compulsory before joining?",
    answer:
      "It is the most reliable way to place a student accurately and protect their time, but it is not a trap door. If you are only exploring, say so—we will still give honest guidance and next steps.",
  },
  {
    id: "contact-location",
    question: "Where exactly is the academy located?",
    answer: `Earnest Scholars Math Academy is based in ${siteConfig.addressLine}. Use the map on this page or WhatsApp for pin-friendly directions, parking notes, and the best entrance for reception—especially during evening rush.`,
  },
];
