import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/ui/cta-banner";
import { telHref, waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function AssessmentFinalCta() {
  return (
    <section className={cn("bg-white pb-4", SECTION_Y)}>
      <Container>
        <CtaBanner
          variant="light"
          eyebrow="Still deciding?"
          title="Prefer a human confirmation before you register?"
          description="If the form already helped, you can ignore this—otherwise call or WhatsApp and we will align on the same diagnostic process without pressure."
          primaryLabel="Back to registration form"
          primaryHref="#assessment-form"
          secondaryLabel="WhatsApp about slots"
          secondaryHref={waHref(
            "Hi Earnest Scholars — I'd like to register for the free maths diagnostic. Please share the next available slots (or call me back).",
          )}
          tertiaryLabel="Call the Ravet centre"
          tertiaryHref={telHref()}
        />
      </Container>
    </section>
  );
}
