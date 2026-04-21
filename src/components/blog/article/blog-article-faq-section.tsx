"use client";

import { useMemo } from "react";
import type { BlogArticleFaqPair } from "@/lib/blog-placeholder";
import { PremiumAccordion, type PremiumAccordionItem } from "@/components/ui/premium-accordion";

type Props = { faqPairs: readonly BlogArticleFaqPair[] };

export function BlogArticleFaqSection({ faqPairs }: Props) {
  const items: PremiumAccordionItem[] = useMemo(
    () =>
      faqPairs.map((item, i) => ({
        id: `article-faq-${i}`,
        title: item.question,
        content: <p className="text-sm leading-relaxed text-muted">{item.answer}</p>,
      })),
    [faqPairs],
  );

  if (!items.length) return null;

  return (
    <section className="mt-14 scroll-mt-24" aria-labelledby="article-faq-heading" id="article-faq">
      <h2 id="article-faq-heading" className="font-display text-2xl tracking-tight text-navy-950 sm:text-[1.65rem]">
        Frequently asked questions
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Short answers to common questions—aligned with what you read above, for quick scanning.
      </p>
      <div className="mt-8">
        <PremiumAccordion items={items} />
      </div>
    </section>
  );
}
