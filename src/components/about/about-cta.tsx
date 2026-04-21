import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function AboutCtaSection() {
  return (
    <section className={cn("relative pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Next step"
          title="Book the free assessment test"
          description="See level, gaps, and the right pathway—before you commit. We will map a plan that matches school load, competition goals, and the pace your child can sustain."
          primaryLabel="Book assessment"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp us"
          secondaryHref={waHref(
            "Hi Earnest Scholars — I read your About page and would like to book the free assessment.",
          )}
        />
        <div className="mt-4 flex flex-col items-center gap-3">
          <a
            href={telHref()}
            className="text-sm font-semibold text-royal-700 underline decoration-royal-500/30 underline-offset-4 transition hover:text-navy-950"
          >
            Prefer a call? Tap to dial
          </a>
          <p className="max-w-lg text-center text-sm leading-relaxed text-muted">
            Explore{" "}
            <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              structured maths programmes
            </Link>
            , read{" "}
            <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              parent and student testimonials
            </Link>
            , or review{" "}
            <Link href="/dr-aryani" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              Dr. Aryani&apos;s profile
            </Link>{" "}
            for credentials and teaching philosophy.
          </p>
        </div>
      </Container>
    </section>
  );
}
