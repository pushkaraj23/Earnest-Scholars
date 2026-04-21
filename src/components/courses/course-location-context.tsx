import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

type Props = {
  courseTitle: string;
  className?: string;
};

/** Compact local + logistics context for course detail SEO (no keyword stuffing). */
export function CourseLocationContext({ courseTitle, className }: Props) {
  return (
    <section
      className={cn("border-b border-navy-950/10 bg-gradient-to-b from-navy-50/40 to-white", SECTION_Y, className)}
      aria-labelledby="course-location-heading"
    >
      <Container className="max-w-3xl">
        <h2 id="course-location-heading" className="font-display text-xl tracking-tight text-navy-950 sm:text-2xl">
          Ravet centre · weekly structure for {courseTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Batches run from Earnest Scholars in Ravet, Pune—many families commute when they want tighter doubt support and
          a calmer practice culture than ad-hoc tuition. If you are unsure about weekly travel, ask admissions for
          realistic batch timings before you enrol.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          Next steps: confirm directions on{" "}
          <Link href="/contact" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            Contact
          </Link>
          , compare proof on{" "}
          <Link href="/results" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            Results
          </Link>{" "}
          and{" "}
          <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            Testimonials
          </Link>
          , then book the{" "}
          <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
            free assessment
          </Link>{" "}
          to validate fit for this programme.
        </p>
      </Container>
    </section>
  );
}
