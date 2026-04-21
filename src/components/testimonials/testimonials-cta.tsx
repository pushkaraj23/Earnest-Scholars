import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function TestimonialsCta() {
  return (
    <section className={cn("pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Join the community"
          title="Become part of a trusted learning circle"
          description="If these voices sound like the environment you want at home, start with a free diagnostic assessment—honest fit, clear next steps."
          primaryLabel="Book free assessment"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp"
          secondaryHref={waHref(
            "Hi Earnest Scholars — I read your testimonials and would like to book the free maths assessment.",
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
            Balance stories with the{" "}
            <Link href="/results" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              results archive
            </Link>
            , see the{" "}
            <Link href="/gallery" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              centre gallery
            </Link>
            , or read longer explainers on the{" "}
            <Link href="/blog" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              maths blog
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
