"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, GraduationCap, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";
import { cn } from "@/lib/utils";

const highlights = [
  {
    icon: Award,
    title: "22+ years",
    line: "Teaching depth, research habits, and disciplined classroom culture.",
  },
  {
    icon: GraduationCap,
    title: "PhD-led standards",
    line: "Concept-first rigour—no shortcut theatre dressed as “smart tricks”.",
  },
  {
    icon: MapPin,
    title: "Ravet, Pune",
    line: "In-person programmes with diagnostic-honest admissions and small batches.",
  },
] as const;

export function AboutHero() {
  const reduce = useReducedMotion();
  const instant = reduce ? { opacity: 1, y: 0 } : undefined;
  const from = reduce ? undefined : { opacity: 0, y: 14 };

  return (
    <section className="relative overflow-hidden border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-45" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-royal-500/18 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-accent-500/12 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-navy-950/12 to-transparent"
        aria-hidden
      />

      <Container className="relative pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-11">
        <PageBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "About", href: "/about" },
          ]}
        />

        <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-12 lg:items-center lg:gap-14">
          <motion.div
            className="lg:col-span-7"
            initial={instant ?? from}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.hero, ease: EASE_OUT }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-navy-950/10 bg-white/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-700 shadow-sm ring-1 ring-white/70 backdrop-blur-md sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-royal-500" aria-hidden />
              {siteConfig.name}
            </div>

            <h1 className="mt-6 max-w-3xl text-balance font-display text-4xl tracking-tight text-navy-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              About Earnest Scholars — Maths Academy in Ravet &amp; Pune
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              We invest in{" "}
              <strong className="font-semibold text-navy-950/90">durable foundations</strong>,{" "}
              <strong className="font-semibold text-navy-950/90">conceptual learning</strong>, and{" "}
              <strong className="font-semibold text-navy-950/90">quiet confidence</strong>—so students
              across Pune and Ravet can think clearly under pressure and keep improving long after a single
              exam is over.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/assessment" size="lg" className="shadow-[0_14px_40px_rgba(37,99,235,0.2)]">
                Book free assessment
              </Button>
              <Button href="/dr-aryani" variant="secondary" size="lg">
                Meet Dr. Aryani
              </Button>
              <Button href="/contact" variant="secondary" size="lg">
                Contact admissions
              </Button>
            </div>
          </motion.div>

          <motion.aside
            className="relative lg:col-span-5"
            initial={instant ?? { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.hero, delay: reduce ? 0 : 0.1, ease: EASE_OUT }}
          >
            <div
              className={cn(
                "relative overflow-hidden rounded-[2rem] border border-white/10",
                "bg-gradient-to-br from-navy-950 via-navy-900 to-royal-950",
                "p-8 shadow-[0_28px_80px_rgba(10,22,40,0.35)] ring-1 ring-white/10 sm:p-9",
              )}
            >
              <div
                className="pointer-events-none absolute -right-16 top-0 h-48 w-48 rounded-full bg-royal-500/25 blur-2xl"
                aria-hidden
              />
              <div
                className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-full bg-accent-500/15 blur-2xl"
                aria-hidden
              />

              <p className="relative text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                At a glance
              </p>
              <p className="relative mt-3 font-display text-xl tracking-tight text-white sm:text-2xl">
                What “earnest” means in our classrooms
              </p>

              <ul className="relative mt-8 space-y-4">
                {highlights.map(({ icon: Icon, title, line }) => (
                  <li
                    key={title}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4 ring-1 ring-white/[0.06] backdrop-blur-sm"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/15">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <p className="font-display text-base font-semibold tracking-tight text-white">{title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/72">{line}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
