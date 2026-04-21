import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function ResultsCta() {
  return (
    <section className={cn("pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Join Earnest Scholars"
          title="Start with clarity—book your free assessment"
          description="Outcomes improve fastest when the starting map is honest. Let us show you strengths, gaps, and the right programme before you commit."
          primaryLabel="Book free assessment"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp"
          secondaryHref={waHref(
            "Hi Earnest Scholars — I saw your Results page and would like to book the free maths assessment.",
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
            Compare voices on the{" "}
            <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              testimonials page
            </Link>
            , skim teaching notes on the{" "}
            <Link href="/blog" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              blog
            </Link>
            , or jump to{" "}
            <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              programme details
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
