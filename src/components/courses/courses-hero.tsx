"use client";

import { motion } from "framer-motion";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function CoursesHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-45" />
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-royal-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-accent-500/10 blur-3xl" />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Courses", href: "/courses" },
          ]}
        />

        <motion.div
          className="mt-10 max-w-4xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: EASE_OUT }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Programmes · Ravet &amp; Pune</p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.25rem] lg:leading-tight">
            Maths courses &amp; tuition pathways we run
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            From school foundations to competitive exams, higher-education mathematics, and placement aptitude—each
            pathway at Earnest Scholars is structured for clarity, disciplined practice, and outcomes you can track from
            our Ravet centre serving Pune families.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/assessment" size="lg" className="shadow-[0_14px_40px_rgba(37,99,235,0.2)]">
              Book free assessment
            </Button>
            <Button href="#course-catalog" variant="secondary" size="lg" className="scroll-smooth">
              Browse programmes
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Ask admissions
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
