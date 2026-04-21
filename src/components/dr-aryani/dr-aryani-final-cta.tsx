import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function DrAryaniFinalCta() {
  return (
    <section className={cn("relative pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Join under her guidance"
          title="Train with a PhD-led mentor who respects your child’s pace"
          description="Book the free assessment to map level, gaps, and the right pathway—school, competitive, engineering, or aptitude—before you commit."
          primaryLabel="Book free assessment test"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp"
          secondaryHref={waHref(
            "Hi Earnest Scholars — I read Dr. Aryani's profile and would like to book the free assessment.",
          )}
        />
        <div className="mt-4 flex flex-col items-center gap-3">
          <a
            href={telHref()}
            className="text-sm font-semibold text-royal-700 underline decoration-royal-500/30 underline-offset-4 transition hover:text-navy-950"
          >
            Call the office
          </a>
          <p className="max-w-lg text-center text-sm leading-relaxed text-muted">
            Compare{" "}
            <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              programme tracks
            </Link>
            , read{" "}
            <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              family testimonials
            </Link>
            , and verify outcomes on{" "}
            <Link href="/results" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              results
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
