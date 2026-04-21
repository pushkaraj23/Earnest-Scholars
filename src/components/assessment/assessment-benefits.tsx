import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { assessmentBenefitParents, assessmentBenefitStudents } from "@/lib/assessment-page-content";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function AssessmentBenefits() {
  return (
    <section className={cn("bg-gradient-to-b from-white to-navy-50/50", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Outcomes"
          title="Benefits for students and parents"
          subtitle="The assessment is not the destination—it is the clarity layer that makes the next months predictable."
          titleUnderline
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Card className="border-navy-950/10 p-8 sm:p-10 ring-1 ring-navy-950/[0.05]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">For students</p>
            <h3 className="mt-3 font-display text-2xl tracking-tight text-navy-950">Confidence through clarity</h3>
            <ul className="mt-6 space-y-4">
              {assessmentBenefitStudents.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="border-navy-950/10 bg-gradient-to-br from-navy-950 to-navy-900 p-8 text-white ring-1 ring-white/10 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-200">For parents</p>
            <h3 className="mt-3 font-display text-2xl tracking-tight">Decisions you can defend</h3>
            <ul className="mt-6 space-y-4">
              {assessmentBenefitParents.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-white/80">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-300" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Container>
    </section>
  );
}
