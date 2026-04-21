"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, Briefcase, GraduationCap, Trophy } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const pillars = [
  {
    title: "Board exams (SSC / HSC)",
    body: "Early algebra and geometry intuition compound into Class 10 performance—and into Class 11 readiness. Weak foundations become expensive after Class 8.",
    icon: BookOpen,
    tag: "School maths",
    href: "/courses/class-8-maths",
    cta: "Classes 8–10",
  },
  {
    title: "Olympiads & scholarships",
    body: "Non-routine thinking needs a different training diet than school homework alone—pattern libraries, proof sketches, and contest tempo.",
    icon: Trophy,
    tag: "Competitive",
    href: "/courses/olympiad-maths",
    cta: "Olympiad track",
  },
  {
    title: "Engineering & higher-ed maths",
    body: "Semester maths rewards repeatability: clear definitions, worked maps, and exam-style loops—so courses don’t collapse during crunch weeks.",
    icon: GraduationCap,
    tag: "Higher ed",
    href: "/courses/engineering-maths",
    cta: "Engineering maths",
  },
  {
    title: "Aptitude & placements",
    body: "Quant speed is useless without control. Training emphasizes accuracy discipline, shortcuts that remain valid, and company-pattern practice.",
    icon: Briefcase,
    tag: "Careers",
    href: "/courses/aptitude-placement",
    cta: "Aptitude prep",
  },
] as const;

export function MathsFoundationSeo() {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950 text-white", SECTION_Y)}>
      <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden>
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-royal-600/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-accent-600/25 blur-3xl" />
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow="Long-term outcomes"
          title="Why maths foundation matters (and why it compounds)"
          subtitle="Parents often ask when to start and how far ahead to think. Early clarity in algebra, geometry, and reasoning pays forward into boards, competitions, higher education, and quantitative careers—because maths is one of the few subjects where gaps stack silently."
          className={cn(
            /** Eyebrow: neutral light grey — avoid royal tints on navy (they read as dull blue). */
            "[&_p:first-of-type]:!text-white/78",
            "[&_h2]:!mt-1.5 [&_h2]:!text-white",
            "[&_h2+p]:!mt-3 [&_p:last-of-type]:!text-white/78",
          )}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {pillars.map((p, idx) => (
            <FadeIn key={p.title} delay={idx * 0.05}>
              <div className="group h-full rounded-[2rem] border border-white/10 bg-white/5 p-8 ring-1 ring-white/10 backdrop-blur-md transition duration-300 hover:border-white/20 hover:bg-white/10">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                    <p.icon className="h-6 w-6 text-white" aria-hidden />
                  </span>
                  <Tag variant="royal" className="border-white/10 bg-white/10 text-white ring-white/15">
                    {p.tag}
                  </Tag>
                </div>
                <h3 className="mt-6 font-display text-xl tracking-tight">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{p.body}</p>
                <Link
                  href={p.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal-200 transition hover:text-white"
                >
                  {p.cta}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.12}>
          <p className="mx-auto mt-12 max-w-3xl text-center text-sm leading-relaxed text-white/65">
            Earnest Scholars serves families in <strong className="font-semibold text-white/85">Ravet and Pune</strong>{" "}
            with the same standard: teach for understanding first, then train for performance—so
            improvement is repeatable, not fragile.
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}
