"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Atom,
  Award,
  BookOpen,
  Brain,
  Building2,
  Cpu,
  GraduationCap,
  Layers,
  LineChart,
  School,
  Target,
  Trophy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  courseCategoryIds,
  courseCategoryMeta,
  coursesSorted,
  type CourseCategoryId,
  type CourseEntry,
} from "@/lib/courses-data";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

const slugIcon: Record<string, LucideIcon> = {
  "class-8-maths": BookOpen,
  "class-9-maths": Layers,
  "class-10-maths": School,
  "class-11-maths": Atom,
  "class-12-maths": GraduationCap,
  "olympiad-maths": Trophy,
  "scholarship-exams": Award,
  "ntse-nmms": Brain,
  "engineering-maths": Cpu,
  "diploma-maths": Building2,
  "mba-mca-maths": LineChart,
  "aptitude-placement": Target,
};

function CourseCard({ course }: { course: CourseEntry }) {
  const Icon = slugIcon[course.slug] ?? BookOpen;
  const ideal = course.idealFor[0] ?? "Students seeking structured maths mentoring";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
    >
      <Card className="group flex h-full flex-col overflow-hidden p-0 ring-1 ring-navy-950/[0.06] transition duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
        <div className="flex items-start justify-between gap-4 bg-gradient-to-br from-navy-50/90 to-white px-7 pb-5 pt-7">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-600 text-white ring-1 ring-white/15 transition duration-300 motion-safe:group-hover:scale-[1.05]">
            <Icon className="h-6 w-6" aria-hidden />
          </span>
          <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-royal-800 ring-1 ring-royal-500/20">
            {courseCategoryMeta[course.category].eyebrow}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-7 pb-7">
          <h3 className="font-display text-xl tracking-tight text-navy-950">{course.title}</h3>
          <p className="mt-1 text-sm font-semibold text-royal-700">{course.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{course.description}</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-navy-950/50">Ideal for</p>
          <p className="mt-1 text-sm font-medium text-navy-950/85">{ideal}</p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
            <Button href="/assessment" variant="accent" size="md" className="justify-center sm:flex-1">
              Book assessment
            </Button>
            <Button href={`/courses/${course.slug}`} variant="outline" size="md" className="justify-center sm:flex-1">
              Programme detail
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

const tabs: { id: "all" | CourseCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  ...courseCategoryIds.map((id) => ({ id, label: courseCategoryMeta[id].title })),
];

function isCategory(v: string | null): v is CourseCategoryId {
  return v !== null && (courseCategoryIds as string[]).includes(v);
}

export function CoursesCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sectionRef = useRef<HTMLElement>(null);

  const catParam = searchParams.get("cat");
  const filter: "all" | CourseCategoryId = isCategory(catParam) ? catParam : "all";

  useEffect(() => {
    const cat = searchParams.get("cat");
    if (cat && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [searchParams]);

  const sorted = useMemo(() => coursesSorted(), []);

  const filtered = filter === "all" ? sorted : sorted.filter((c) => c.category === filter);

  const grouped =
    filter === "all"
      ? courseCategoryIds.map((cat) => ({
          cat,
          courses: sorted.filter((c) => c.category === cat),
        }))
      : null;

  return (
    <section ref={sectionRef} id="course-catalog" className={cn("scroll-mt-24 bg-navy-50/50", SECTION_Y)}>
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-700">Full catalogue</p>
          <h2 className="mt-4 font-display text-3xl tracking-tight text-navy-950 sm:text-4xl">Individual programmes</h2>
          <p className="mt-4 text-muted">
            Filter by track, compare intent, then book an assessment or open the SEO detail page for deeper outcomes
            and keywords.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter courses by category"
        >
          {tabs.map((t) => {
            const active = filter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  if (t.id === "all") {
                    router.replace(`${pathname}#course-catalog`, { scroll: false });
                  } else {
                    router.replace(`${pathname}?cat=${t.id}#course-catalog`, { scroll: false });
                  }
                }}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-semibold tracking-tight transition",
                  active
                    ? "bg-navy-950 text-white shadow-md ring-1 ring-navy-950/20"
                    : "bg-white text-navy-950 ring-1 ring-navy-950/10 hover:ring-royal-500/40",
                )}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {grouped ? (
            <motion.div
              key="grouped"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-14 space-y-16"
            >
              {grouped.map(({ cat, courses: list }) => (
                <div key={cat}>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-navy-950/10 pb-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-700">
                        {courseCategoryMeta[cat].eyebrow}
                      </p>
                      <h3 className="mt-1 font-display text-2xl tracking-tight text-navy-950">
                        {courseCategoryMeta[cat].title}
                      </h3>
                    </div>
                    <Link
                      href={`/courses?cat=${cat}#course-catalog`}
                      className="text-sm font-semibold text-royal-700 hover:text-navy-950"
                      scroll={false}
                    >
                      Only this track →
                    </Link>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {list.map((c) => (
                      <CourseCard key={c.slug} course={c} />
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="filtered"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {filtered.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mx-auto mt-12 max-w-xl text-center text-xs text-muted">
          Programme availability and batch timing change by season—use{" "}
          <Link href="/contact" className="font-semibold text-royal-700 hover:underline">
            contact
          </Link>{" "}
          for the latest intake calendar.
        </p>
      </Container>
    </section>
  );
}
