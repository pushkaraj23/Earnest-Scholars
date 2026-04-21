"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { telHref, waHref } from "@/lib/contact-links";
import { waPrefills } from "@/lib/conversion-cta";
import type { CourseEntry } from "@/lib/courses-data";
import { courseCategoryMeta } from "@/lib/courses-data";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

type Props = {
  course: CourseEntry;
  pageH1: string;
};

export function CourseDetailHero({ course, pageH1 }: Props) {
  const cat = courseCategoryMeta[course.category];
  const wa = waHref(
    `Hi Earnest Scholars — I'm interested in ${course.title}. Please share assessment slots and batch info.`,
  );

  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-40" />
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-royal-500/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />

      <Container className="relative py-12 sm:py-16 lg:py-18">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Courses", href: "/courses" },
            { label: course.title, href: `/courses/${course.slug}` },
          ]}
        />

        <motion.div
          className="mt-10 max-w-4xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.hero, ease: EASE_OUT }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">
            {cat.eyebrow} · Earnest Scholars Math Academy
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.12]">
            {pageH1}
          </h1>
          <p className="mt-3 text-lg font-semibold text-navy-900/90 sm:text-xl">{course.subtitle}</p>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{course.description}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/assessment" size="lg" className="justify-center shadow-[0_14px_40px_rgba(37,99,235,0.2)]">
              Book free diagnostic
            </Button>
            <Button href={telHref()} size="lg" variant="secondary" className="justify-center gap-2">
              <Phone className="h-5 w-5" aria-hidden />
              Call the centre
            </Button>
            <Button href={wa} size="lg" variant="outline" className="justify-center gap-2" target="_blank" rel="noreferrer">
              <MessageCircle className="h-5 w-5" aria-hidden />
              WhatsApp (slots &amp; batches)
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted">
            Prefer email?{" "}
            <Link href="/contact" className="font-semibold text-royal-700 underline decoration-royal-500/30 underline-offset-4 hover:text-navy-950">
              Contact form
            </Link>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
