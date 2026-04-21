"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function GalleryHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-35" />
      <div className="pointer-events-none absolute -left-20 top-0 h-80 w-80 rounded-full bg-royal-500/12 blur-3xl" />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Gallery", href: "/gallery" },
          ]}
        />

        <motion.div
          className="mt-10 max-w-4xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: EASE_OUT }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Inside the academy</p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
            Maths academy gallery — classrooms &amp; culture in Ravet, Pune
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            Real classrooms, workshops, and milestones from Earnest Scholars—so Pune and Ravet families can sense the
            culture before they visit. When you are ready, book a{" "}
            <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              free maths assessment
            </Link>{" "}
            or open{" "}
            <Link href="/contact" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              contact &amp; directions
            </Link>
            .
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="#gallery-explore" variant="secondary" size="lg">
              Explore moments
            </Button>
            <Button href="/contact" size="lg">
              Plan a visit
            </Button>
            <Button href="/courses" variant="secondary" size="lg">
              View courses
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
