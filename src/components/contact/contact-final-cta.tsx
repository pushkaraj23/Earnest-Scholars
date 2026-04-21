import Link from "next/link";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const wa = waHref(
  "Hi Earnest Scholars — I'm ready to book an assessment / speak to admissions today. Please share the next steps.",
);

export function ContactFinalCta() {
  return (
    <section className={cn("bg-gradient-to-b from-navy-50/40 to-white pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="navy"
          eyebrow="Ready when you are"
          title="Book assessment, call, or WhatsApp—today"
          description="If you have class, goals, and a rough weekly rhythm in mind, we can move quickly. If you are still exploring, we will still answer honestly."
          primaryLabel="Book free assessment"
          primaryHref="/assessment"
          secondaryLabel="WhatsApp now"
          secondaryHref={wa}
        />
        <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-white/70">
          Prefer context first? Open{" "}
          <Link href="/courses" className="font-semibold text-white underline-offset-2 hover:underline">
            programmes
          </Link>
          , scan{" "}
          <Link href="/results" className="font-semibold text-white underline-offset-2 hover:underline">
            results
          </Link>
          , or read the{" "}
          <Link href="/blog" className="font-semibold text-white underline-offset-2 hover:underline">
            maths blog
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
