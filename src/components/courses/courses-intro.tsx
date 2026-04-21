import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function CoursesIntro() {
  return (
    <section className={cn("relative bg-gradient-to-b from-white via-navy-50/40 to-white", SECTION_Y)}>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Course philosophy</p>
          <h2 className="mt-4 font-display text-3xl tracking-tight text-navy-950 sm:text-4xl">
            One standard across every programme
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Earnest Scholars is built on foundational learning: students should understand before they accelerate. Growth
            is engineered through structured practice, honest diagnostics, and personalised support—whether the goal is
            Class 8 confidence or placement-day composure. Unsure where to start? Read{" "}
            <Link href="/blog" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              parent-friendly maths guides
            </Link>{" "}
            or meet the faculty on the{" "}
            <Link href="/dr-aryani" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              Dr. Aryani profile
            </Link>
            .
          </p>
          <div className="mx-auto mt-12 max-w-2xl border-t border-navy-950/10 pt-10 text-left">
            <h3 className="font-display text-xl tracking-tight text-navy-950 sm:text-2xl">
              Choosing coaching in Ravet, PCMC, or Pune
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Most searches here are really three questions: Is the academic bar high enough? Will doubts actually close
              each week? And is the commute worth the intensity? We answer those with visible methodology, proof pages,
              and a diagnostic that maps your child—not a brochure promise.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              If you are comparing pathways (school-only vs competitive mix vs higher-ed support), start with the{" "}
              <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                free assessment
              </Link>{" "}
              so batch placement follows readiness, then confirm weekly logistics on{" "}
              <Link href="/contact" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                Contact
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
