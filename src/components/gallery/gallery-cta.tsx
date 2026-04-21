import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function GalleryCta() {
  return (
    <section className={cn("pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Next step"
          title="See the classroom in person—or start with an assessment"
          description="Gallery moments are a preview. The fastest way to judge fit is still a conversation and a diagnostic—book either path below."
          primaryLabel="Book free assessment"
          primaryHref="/assessment"
          secondaryLabel="Enquiry / visit"
          secondaryHref="/contact"
        />
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
            <a
              href={telHref()}
              className="font-semibold text-royal-700 underline decoration-royal-500/30 underline-offset-4 transition hover:text-navy-950"
            >
              Call the office
            </a>
            <a
              href={waHref("Hi Earnest Scholars — I saw your gallery and would like to plan a visit or ask about admissions.")}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-royal-700 underline decoration-royal-500/30 underline-offset-4 transition hover:text-navy-950"
            >
              WhatsApp
            </a>
          </div>
          <p className="max-w-lg text-center text-sm leading-relaxed text-muted">
            Next, read{" "}
            <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              family testimonials
            </Link>
            , browse{" "}
            <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              coaching programmes
            </Link>
            , or explore{" "}
            <Link href="/blog" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              study guides on the blog
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
