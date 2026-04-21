import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { siteConfig } from "@/lib/site-config";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function CoursesFinalCta() {
  return (
    <section className={cn("relative pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Admissions"
          title="Not sure which programme fits?"
          description="Book the free diagnostic—we map level, gaps, and the right track (school, competitive, higher-ed, or aptitude) before you commit time or fees."
          primaryLabel="Book free diagnostic"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp enquiry"
          secondaryHref={waHref(
            "Hi Earnest Scholars — I'm exploring courses on your website and have a few questions.",
          )}
          tertiaryLabel={`Call ${siteConfig.phoneDisplay}`}
          tertiaryHref={telHref()}
        />
        <div className="mt-4 flex flex-col items-center gap-3">
          <p className="max-w-lg text-center text-sm leading-relaxed text-muted">
            Prefer reading first? Browse the{" "}
            <Link href="/blog" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              maths learning blog
            </Link>
            , see{" "}
            <Link href="/results" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              recent results
            </Link>
            , or{" "}
            <Link href="/contact" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              ask admissions a question
            </Link>{" "}
            before you book.
          </p>
        </div>
      </Container>
    </section>
  );
}
