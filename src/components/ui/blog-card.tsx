import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export type BlogCardProps = {
  title: string;
  excerpt: string;
  href: string;
  date: string;
  readMinutes?: number;
  className?: string;
};

export function BlogCard({
  title,
  excerpt,
  href,
  date,
  readMinutes,
  className,
}: BlogCardProps) {
  return (
    <Card className={cn("group flex h-full flex-col p-8", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{date}</p>
      <h3 className="mt-3 font-display text-2xl tracking-tight text-navy-950">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{excerpt}</p>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        {readMinutes != null ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-950/70">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            {readMinutes} min read
          </span>
        ) : (
          <span />
        )}
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal-700 transition hover:gap-3"
        >
          Read article
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Card>
  );
}
