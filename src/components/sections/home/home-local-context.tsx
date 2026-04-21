import Link from "next/link";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function HomeLocalContextSection() {
  return (
    <section className={cn("relative border-y border-navy-950/10 bg-gradient-to-b from-white to-navy-50/35", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Ravet · Pune"
          title="Premium maths coaching where commute and rigor meet"
          subtitle="Earnest Scholars is built for families who want structured excellence without mystery—whether you live in Ravet or travel from nearby Pune pockets for weekly depth."
          titleUnderline
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Most parents do not need louder marketing—they need a calmer classroom, predictable communication, and a
              plan that survives busy school weeks. Our Ravet centre focuses on fundamentals first, then trains
              performance with mocks, doubt workflows, and checkpoints you can understand.
            </p>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              If you are comparing institutes, start with proof and process: read{" "}
              <Link href="/results" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                outcomes
              </Link>
              , scan{" "}
              <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                parent voices
              </Link>
              , then book the{" "}
              <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                free diagnostic
              </Link>{" "}
              so recommendations match your child&apos;s real level—not guesswork.
            </p>
          </div>

          <aside className="rounded-[1.75rem] bg-navy-950 p-8 text-white ring-1 ring-white/10 lg:col-span-5">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                <MapPin className="h-5 w-5 text-royal-200" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-200">Visit & planning</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Check{" "}
                  <Link href="/contact" className="font-semibold text-white underline-offset-2 hover:underline">
                    contact hours and directions
                  </Link>{" "}
                  before you drive across Pune—especially during exam season.
                </p>
              </div>
            </div>
            <ul className="mt-8 space-y-3 text-sm leading-relaxed text-white/75">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-300" aria-hidden />
                <span>Ask admissions about batch timing vs school load before you commit weekly travel.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-300" aria-hidden />
                <span>Use the blog for study systems; use diagnostics for placement accuracy.</span>
              </li>
            </ul>
          </aside>
        </div>
      </Container>
    </section>
  );
}
