import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { siteConfig } from "@/lib/site-config";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function FinalCtaSection() {
  return (
    <section className={cn("relative pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Admissions"
          title="Talk to us when you are ready to enrol—or just to compare options"
          description="Start with the free maths diagnostic in Ravet, or message us with your child’s class and goals. We reply with next steps, not generic brochures."
          primaryLabel="Book free diagnostic"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp"
          secondaryHref={waHref(
            "Hi Earnest Scholars — I'd like to discuss admissions and the free diagnostic. (Class / board / goals below.)",
          )}
          tertiaryLabel={`Call ${siteConfig.phoneDisplay}`}
          tertiaryHref={telHref()}
        />
        <div className="mt-4 flex flex-col items-center gap-3">
          <p className="max-w-lg text-center text-sm leading-relaxed text-muted">
            Still researching? Browse{" "}
            <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              programmes
            </Link>
            , read{" "}
            <Link href="/blog" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              maths articles
            </Link>
            , or review{" "}
            <Link href="/dr-aryani" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              leadership and credentials
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
