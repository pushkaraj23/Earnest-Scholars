"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from "@/lib/motion-presets";

export function AboutIntro() {
  return (
    <section className={cn("relative bg-white", SECTION_Y)}>
      <Container>
        <SectionHeading
          align="left"
          eyebrow="Academy introduction"
          title="A premium maths institute for serious learners—and thoughtful parents"
          subtitle="We combine rigorous fundamentals with structured practice, transparent progress signals, and mentorship that respects each learner’s pace."
          titleUnderline
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
          <FadeIn className="lg:col-span-6">
            <div className="max-w-none">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                Earnest Scholars Math Academy in Ravet, Pune exists to protect a simple standard:{" "}
                <strong className="text-navy-950">maths should be understood deeply</strong>, not
                memorised nervously. Our classrooms prioritise reasoning, pattern recognition, and
                repeatable problem-solving habits—the skills that compound across boards, Olympiads,
                scholarships, engineering mathematics, and aptitude cycles.
              </p>
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
                Led by{" "}
                <Link href="/dr-aryani" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                  Dr. Aryani Gangadhara
                </Link>{" "}
                (PhD Mathematics, Associate Professor, 22+ years across research, university teaching, and competitive
                training), the academy carries a professor-led culture: concept-based lesson design, honest diagnostics,
                and parent communication that reduces guesswork. Learner groups have also intersected with demanding
                contexts such as Wipro, Cisco, UpGrad, and BITS Pilani—experience that informs clear explanations and calm
                pacing, not marketing noise. Explore{" "}
                <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                  maths programmes
                </Link>{" "}
                or book a{" "}
                <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
                  free assessment
                </Link>
                .
              </p>
            </div>
          </FadeIn>

          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: DURATION.section, ease: EASE_OUT }}
              className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-950 via-navy-900 to-royal-800 p-1 shadow-[var(--shadow-glow)] ring-1 ring-white/10"
            >
              <div className="aspect-[5/4] overflow-hidden rounded-[1.85rem] bg-navy-900/90 p-8 text-white sm:p-10">
                <div className="flex h-full flex-col justify-between">
                  <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold ring-1 ring-white/15">
                    <Sparkles className="h-4 w-4" aria-hidden />
                    Visit planning
                  </div>
                  <div>
                    <p className="font-display text-2xl tracking-tight sm:text-3xl">
                      What a first visit should answer
                    </p>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                      Families usually leave with clarity on batch intensity, doubt workflows, how progress is
                      communicated, and whether weekly travel from Pune or PCMC fits the schedule you can sustain.
                    </p>
                    <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                      <BookOpen className="h-10 w-10 shrink-0 text-white/90" aria-hidden />
                      <p className="text-sm font-semibold leading-snug text-white/90">
                        Pair your visit with the{" "}
                        <Link href="/assessment" className="text-white underline-offset-2 hover:underline">
                          free diagnostic
                        </Link>{" "}
                        so recommendations match your child&apos;s level—not a brochure guess.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
