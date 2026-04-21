"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

export function TestimonialsHero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-35" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-royal-500/12 blur-3xl" />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Testimonials", href: "/testimonials" },
          ]}
        />

        <motion.div
          className="mt-10 max-w-4xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: EASE_OUT }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Social proof</p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
            Parent &amp; student reviews — maths tuition in Ravet &amp; Pune
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            Parents describe calmer homework rhythms and honest guidance. Students describe clarity, doubt support, and
            courage to attempt harder problems. Explore{" "}
            <Link href="/results" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              outcomes &amp; methodology
            </Link>{" "}
            next, or move straight to a{" "}
            <Link href="/assessment" className="font-semibold text-royal-700 underline-offset-2 hover:underline">
              free maths diagnostic
            </Link>
            .
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/assessment" size="lg" className="shadow-[0_14px_40px_rgba(37,99,235,0.2)]">
              Book free assessment
            </Button>
            <Button href="#featured" variant="secondary" size="lg">
              Read featured stories
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
