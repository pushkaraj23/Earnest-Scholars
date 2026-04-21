"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function AssessmentHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-45" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-royal-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Free assessment", href: "/assessment" },
          ]}
        />

        <motion.div
          className="mt-10 max-w-4xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: EASE_OUT }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">
            Earnest Scholars Math Academy · Ravet & Pune
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
            Free maths diagnostic in Ravet &amp; Pune—know the level before you enrol
          </h1>
          <p className="mt-4 max-w-3xl rounded-2xl bg-royal-500/10 px-4 py-3 text-sm font-semibold leading-snug text-navy-950 ring-1 ring-royal-500/20 sm:text-base">
            There is no fee for the diagnostic itself—only your time. You leave with an honest map of strengths and gaps,
            not a scripted sales pitch.
          </p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            The free assessment is a structured diagnostic: it maps strengths, exposes hidden gaps, and turns guesswork
            into a clear learning plan. No pressure sales—just honest fit, premium standards, and a pathway you can
            trust. Prefer context first? Browse{" "}
            <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              maths programmes
            </Link>{" "}
            or read parent voices on{" "}
            <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              testimonials
            </Link>
            .
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#assessment-form" size="lg" className="shadow-[0_14px_40px_rgba(37,99,235,0.2)]">
              Register for assessment
            </Button>
            <Button href="#how-it-works" variant="secondary" size="lg">
              See how it works
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
