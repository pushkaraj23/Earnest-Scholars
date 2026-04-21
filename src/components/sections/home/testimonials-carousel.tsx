"use client";

import { useReducedMotion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export type TestimonialSlide = {
  quote: string;
  name: string;
  role?: string;
  rating?: number;
};

type Props = {
  items: TestimonialSlide[];
  className?: string;
};

function StarRow({ rating = 5 }: { rating?: number }) {
  const n = Math.min(5, Math.max(0, Math.round(rating)));
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            "h-4 w-4",
            i < n ? "fill-amber-400 text-amber-400" : "fill-navy-100 text-navy-200",
          )}
          aria-hidden
        />
      ))}
    </div>
  );
}

/** Home / results: shows every testimonial in a responsive grid (not a one-at-a-time carousel). */
export function TestimonialsCarousel({ items, className }: Props) {
  const reduce = useReducedMotion();

  if (items.length === 0) return null;

  return (
    <div className={cn("grid gap-5 sm:grid-cols-2 sm:gap-6", className)}>
      {items.map((q, idx) => (
        <FadeIn
          key={`${idx}-${q.name}`}
          delay={reduce ? 0 : idx * 0.06}
          className="h-full min-h-0"
        >
          <Card className="relative flex h-full min-h-0 flex-col overflow-hidden p-8 sm:p-9">
            <Quote
              className="pointer-events-none absolute right-6 top-6 h-14 w-14 text-navy-950/[0.06] sm:right-8 sm:top-8 sm:h-16 sm:w-16"
              aria-hidden
            />

            <div className="relative flex flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-4">
                <Quote className="h-6 w-6 shrink-0 text-royal-600" aria-hidden />
                <StarRow rating={q.rating} />
              </div>

              <div className="mt-6 flex flex-1 flex-col gap-4 sm:flex-row sm:items-start">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-100 to-white text-sm font-bold text-navy-700 ring-1 ring-navy-950/10">
                  {q.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <blockquote className="text-base leading-relaxed text-navy-950/90 sm:text-lg">
                    <p>“{q.quote}”</p>
                  </blockquote>
                  <footer className="mt-6">
                    <cite className="not-italic">
                      <span className="text-sm font-semibold text-royal-700">{q.name}</span>
                      {q.role ? (
                        <span className="mt-1 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
                          {q.role}
                        </span>
                      ) : null}
                    </cite>
                  </footer>
                </div>
              </div>
            </div>
          </Card>
        </FadeIn>
      ))}
    </div>
  );
}
