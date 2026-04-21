import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export type TestimonialCardProps = {
  quote: string;
  author: string;
  role?: string;
  className?: string;
};

export function TestimonialCard({ quote, author, role, className }: TestimonialCardProps) {
  return (
    <Card className={cn("relative h-full overflow-hidden p-8", className)}>
      <Quote
        className="pointer-events-none absolute right-6 top-6 h-14 w-14 text-navy-950/[0.06]"
        aria-hidden
      />
      <Quote className="relative h-6 w-6 text-royal-600" aria-hidden />
      <blockquote className="relative mt-5 text-base leading-relaxed text-navy-950/90">
        <p>“{quote}”</p>
      </blockquote>
      <footer className="relative mt-6">
        <cite className="not-italic">
          <span className="text-sm font-semibold text-royal-700">{author}</span>
          {role ? (
            <span className="mt-1 block text-xs font-medium uppercase tracking-[0.14em] text-muted">
              {role}
            </span>
          ) : null}
        </cite>
      </footer>
    </Card>
  );
}
