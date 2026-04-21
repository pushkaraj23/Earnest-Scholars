"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function ResultsHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-40" />
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-royal-500/12 blur-3xl" />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Results", href: "/results" },
          ]}
        />

        <motion.div
          className="mt-10 max-w-4xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: EASE_OUT }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Outcomes & stories</p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
            Maths coaching outcomes in Pune—clarity, discipline, measurable progress
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            Earnest Scholars in Ravet tracks what parents actually care about: rising confidence, steadier marks, calmer
            exam days, and honest performance visibility. Pair this page with{" "}
            <Link href="/testimonials" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              parent testimonials
            </Link>{" "}
            and the{" "}
            <Link href="/gallery" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              campus gallery
            </Link>{" "}
            for a fuller picture—then book a diagnostic when you are ready to benchmark.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/assessment" size="lg" className="shadow-[0_14px_40px_rgba(37,99,235,0.2)]">
              Book assessment
            </Button>
            <Button href="/courses" variant="secondary" size="lg">
              View programmes
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
