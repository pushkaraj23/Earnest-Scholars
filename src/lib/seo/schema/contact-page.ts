import { contactPageFaqItems } from "@/lib/contact-page-faq";
import { siteConfig } from "@/lib/site-config";
import { STATIC_PAGE_SEO } from "@/lib/seo/page-metadata-registry";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";
import { schoolGraphId, schemaBaseUrl, websiteGraphId } from "@/lib/seo/schema/ids";

/**
 * `ContactPage` — fields aligned with visible contact content (methods, map, hours, enquiry).
 */
export function contactPageJsonLdDocument() {
  const base = schemaBaseUrl();
  const url = `${base}/contact`;
  const contactDesc = STATIC_PAGE_SEO["/contact"].metaDescription;

  const contactPage = {
    "@type": "ContactPage",
    "@id": `${url}#webpage`,
    url,
    name: `Contact — ${siteConfig.name}`,
    description: contactDesc,
    isPartOf: { "@id": websiteGraphId() },
    about: { "@id": schoolGraphId() },
  };

  const faqEntity = faqMainEntity(
    contactPageFaqItems.map((item) => ({ question: item.question, answer: item.answer })),
  );

  return jsonLdDocument([contactPage, faqPageNode(faqEntity)]);
}
