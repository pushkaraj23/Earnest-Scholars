"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function BlogHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-35" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-royal-500/12 blur-3xl" />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
          ]}
        />

        <motion.div
          className="mt-10 max-w-4xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: EASE_OUT }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Insights & guidance</p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
            Maths blog for Pune &amp; Ravet — SSC, Olympiads, aptitude &amp; study habits
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            Practical articles on foundations, boards, Olympiads, scholarships, aptitude, and parenting around maths—
            written for busy families, then wired to{" "}
            <Link href="/courses" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              Earnest Scholars programmes
            </Link>{" "}
            and the{" "}
            <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              free diagnostic
            </Link>{" "}
            when you want expert support in Ravet.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#blog-explore" variant="secondary" size="lg">
              Browse articles
            </Button>
            <Button href="/assessment" size="lg">
              Book free assessment
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
