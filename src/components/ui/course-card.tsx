import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";

export type CourseCardProps = {
  title: string;
  subtitle?: string;
  description?: string;
  href: string;
  tag?: string;
  className?: string;
};

export function CourseCard({
  title,
  subtitle,
  description,
  href,
  tag,
  className,
}: CourseCardProps) {
  return (
    <Card
      className={cn(
        "group flex h-full flex-col p-7",
        className,
      )}
    >
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-xl tracking-tight text-navy-950">{title}</h3>
            {subtitle ? (
              <p className="mt-2 text-sm font-semibold text-royal-700">{subtitle}</p>
            ) : null}
          </div>
          {tag ? <Tag variant="royal">{tag}</Tag> : null}
        </div>
        {description ? (
          <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{description}</p>
        ) : null}
        <Link
          href={href}
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal-700 transition hover:gap-3"
        >
          View programme
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Card>
  );
}
