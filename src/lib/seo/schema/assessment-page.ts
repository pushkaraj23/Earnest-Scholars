import { assessmentFaqItems } from "@/lib/assessment-page-content";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";

/** Assessment route — breadcrumbs + FAQ match on-page content. */
export function assessmentPageJsonLdDocument() {
  const faqEntity = faqMainEntity(
    assessmentFaqItems.map((item) => ({ question: item.question, answer: item.answer })),
  );

  return jsonLdDocument([
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Free assessment", pathname: "/assessment" },
    ]),
    faqPageNode(faqEntity),
  ]);
}
