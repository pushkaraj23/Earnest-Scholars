"use client";

import Link from "next/link";
import { ArrowUpRight, Award, Briefcase, Cpu, GraduationCap, School, Trophy } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";

const courses = [
  {
    title: "Class 8–10 Maths",
    desc: "Foundations, habits, and exam discipline—so early gaps never compound.",
    href: "/courses/class-8-maths",
    icon: School,
  },
  {
    title: "Class 11–12 Maths",
    desc: "Board readiness with depth for science streams and competitive alignment.",
    href: "/courses/class-11-maths",
    icon: GraduationCap,
  },
  {
    title: "Olympiad Preparation",
    desc: "Non-routine thinking, contest tempo, and structured problem portfolios.",
    href: "/courses/olympiad-maths",
    icon: Trophy,
  },
  {
    title: "Scholarship Preparation",
    desc: "Focused pathways for scholarship-style assessments and speed discipline.",
    href: "/courses/scholarship-exams",
    icon: Award,
  },
  {
    title: "Engineering / Diploma / MBA / MCA Maths",
    desc: "Semester clarity for higher-ed maths—exam-repeatable methods and revision loops.",
    href: "/courses/engineering-maths",
    icon: Cpu,
  },
  {
    title: "Aptitude & Placement Preparation",
    desc: "Quant + reasoning for campus hiring—reliability under pressure.",
    href: "/courses/aptitude-placement",
    icon: Briefcase,
  },
] as const;

export function CoursesShowcaseSection() {
  return (
    <section className={cn("relative mesh-gradient", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Programmes"
          title="Courses engineered for outcomes"
          subtitle="Explore detailed SEO landing pages per track—each designed for parent clarity and Google intent around Pune and Ravet."
          titleUnderline
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((c, idx) => (
            <FadeIn key={c.title} delay={idx * 0.05}>
              <Card className="group flex h-full flex-col p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-600 text-white ring-1 ring-white/15">
                  <c.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl tracking-tight text-navy-950">{c.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.desc}</p>
                <Link
                  href={c.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal-700 transition hover:gap-3"
                >
                  View details
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.08}>
          <div className="mt-10 text-center">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 underline decoration-royal-500/40 underline-offset-4 transition hover:decoration-royal-600"
            >
              Browse the full course catalogue
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
