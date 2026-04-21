import type { FaqItem } from "@/components/ui/faq-accordion";
import type { TestimonialSlide } from "@/components/sections/home/testimonials-carousel";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

export const homeTestimonials: TestimonialSlide[] = [
  {
    quote:
      "Placeholder — replace with a parent quote on clarity, discipline, and visible confidence in problem-solving.",
    name: "Parent · Class 10",
    role: "SSC track",
    rating: 5,
  },
  {
    quote:
      "Placeholder — replace with a measurable improvement story (before/after) with consent.",
    name: "Parent · Olympiad aspirant",
    role: "Competitive maths",
    rating: 5,
  },
  {
    quote:
      "Placeholder — emphasize transparent guidance and what changed after joining.",
    name: "Parent · Class 8",
    role: "Foundation programme",
    rating: 5,
  },
  {
    quote:
      "Placeholder — student voice on doubt resolution and exam readiness.",
    name: "Student · Class 12",
    role: "Boards + aptitude",
    rating: 5,
  },
];

export const homeFaqItems: FaqItem[] = [
  {
    id: "admissions",
    question: "How do admissions work at Earnest Scholars in Ravet?",
    answer:
      "Most families begin with a short call or WhatsApp, then book the free diagnostic maths assessment in Ravet, Pune. Based on fit, goals, and readiness, we recommend a programme and batch plan—without pressure selling.",
  },
  {
    id: "levels",
    question: "Which class levels and exams do you coach?",
    answer:
      "We coach school mathematics (Classes 8–12 across boards), Olympiad and scholarship-style tracks, NTSE/NMMS-style milestones, engineering and diploma maths, MBA/MCA quantitative modules, and placement aptitude—always aligned to diagnostics, not guesswork.",
  },
  {
    id: "assessment",
    question: "What happens in the free maths assessment?",
    answer:
      "It is a structured diagnostic—not a marketing quiz. We map strengths, hidden gaps, and exam temperament so you receive a clear learning plan before you commit to fees or schedules.",
  },
  {
    id: "batch",
    question: "Why do small batches matter for maths doubts and confidence?",
    answer:
      "When batches stay disciplined, misconceptions get corrected weekly—not after they snowball. Students get airtime, tighter error analysis, and calmer pacing. Programme caps vary; ask admissions for the batch you are considering.",
  },
  {
    id: "online",
    question: "Do you offer hybrid or online maths support?",
    answer:
      "Policy varies by programme and term. Ask admissions whether hybrid slots, selective online doubt windows, or recordings are available for your level—so expectations stay honest.",
  },
  {
    id: "fees-timing",
    question: "When do we discuss fees and weekly schedules?",
    answer:
      "After diagnostics clarify fit and pathway—so you are not guessing commitments upfront. Admissions then explains batch options and fee structure plainly once a plan makes sense for your child’s level and goals.",
  },
];

export function homeFaqJsonLd() {
  const faqEntity = faqMainEntity(
    homeFaqItems.map((item) => ({ question: item.question, answer: item.answer })),
  );
  return jsonLdDocument([faqPageNode(faqEntity)]);
}
