import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { PremiumAccordion } from "@/components/ui/premium-accordion";
import { contactPageFaqItems } from "@/lib/contact-page-faq";
import { siteConfig } from "@/lib/site-config";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const faqAccordionItems = contactPageFaqItems.map((item) => ({
  id: item.id,
  title: item.question,
  content: <p>{item.answer}</p>,
}));

export function ContactHoursFaq() {
  const v = siteConfig.contactVisit;

  return (
    <section className={cn("bg-white", SECTION_Y)}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Card className="p-8 ring-1 ring-navy-950/[0.06] sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">Academy timings</p>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-navy-950 sm:text-3xl">{v.headline}</h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              {v.lines.map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-500" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-2xl bg-navy-50 px-4 py-3 text-sm leading-relaxed text-navy-900/85 ring-1 ring-navy-950/8">
              {v.responseNote}
            </p>
          </Card>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">FAQ</p>
            <h2 className="mt-3 font-display text-2xl tracking-tight text-navy-950 sm:text-3xl">Common questions</h2>
            <p className="mt-3 text-sm text-muted">Short answers—ask anything else on WhatsApp or at reception.</p>
            <div className="mt-8">
              <PremiumAccordion items={faqAccordionItems} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
