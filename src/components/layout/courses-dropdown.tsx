"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, GraduationCap } from "lucide-react";
import { coursesSorted } from "@/lib/courses-data";
import { cn } from "@/lib/utils";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

type Props = {
  /** Close when route changes */
  pathname: string;
  /** `dark` = light text on navy header */
  variant?: "light" | "dark";
};

export function CoursesDropdown({ pathname, variant = "light" }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const skipPathClose = useRef(true);

  useEffect(() => {
    if (skipPathClose.current) {
      skipPathClose.current = false;
      return;
    }
    const id = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  const coursesActive =
    pathname === "/courses" || pathname.startsWith("/courses/");

  const btn = cn(
    "flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold outline-none transition-colors xl:rounded-xl xl:px-3 xl:py-2.5",
    variant === "dark"
      ? cn(
          "text-white hover:text-white focus-visible:ring-4 focus-visible:ring-royal-300/50",
          "drop-shadow-[0_1px_2px_rgba(10,22,40,0.9)]",
          (open || coursesActive) && "text-white",
        )
      : cn(
          "font-semibold text-navy-950 hover:text-navy-950 focus-visible:ring-4 focus-visible:ring-royal-500/35",
          open && "text-navy-950",
        ),
  );

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={toggle}
        className={cn(btn, "relative")}
      >
        Courses
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-200",
            open && "rotate-180",
            variant === "dark"
              ? "text-white drop-shadow-[0_1px_2px_rgba(10,22,40,0.85)]"
              : "text-navy-950",
          )}
          aria-hidden
        />
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute bottom-1 left-2 right-2 h-0.5 origin-left rounded-full transition-transform duration-200 ease-out xl:left-3 xl:right-3",
            variant === "dark" ? "bg-royal-300" : "bg-royal-600",
            open || coursesActive ? "scale-x-100" : "scale-x-0",
          )}
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            className="pointer-events-auto absolute left-1/2 top-full z-[100] w-max min-w-0 max-w-[min(44rem,calc(100dvw-1.5rem))] -translate-x-1/2 pt-3"
            onMouseEnter={() => setOpen(true)}
          >
            <div className="w-full max-w-full rounded-2xl border border-navy-950/10 bg-white/95 p-4 shadow-[var(--shadow-glow)] ring-1 ring-navy-950/5 backdrop-blur-xl sm:w-[min(44rem,calc(100dvw-1.5rem))]">
            <div className="flex items-center gap-2 border-b border-navy-950/10 pb-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-navy-950 to-royal-600 text-white">
                <GraduationCap className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                  Programmes
                </p>
                <Link
                  href="/courses"
                  className="font-display text-base font-semibold text-navy-950 hover:text-royal-700"
                  onClick={() => setOpen(false)}
                >
                  View all courses
                </Link>
              </div>
            </div>
            <ul className="mt-3 grid max-h-[min(55vh,26rem)] grid-cols-1 gap-1.5 overflow-y-auto sm:grid-cols-3">
              {coursesSorted().map((c) => (
                <li key={c.slug} className="min-w-0">
                  <Link
                    href={`/courses/${c.slug}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-2.5 py-2.5 text-xs font-semibold leading-snug text-navy-900/90 transition-colors hover:bg-navy-50 hover:text-royal-700 sm:px-3 sm:text-sm"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
