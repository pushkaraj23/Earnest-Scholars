import { cn } from "@/lib/utils";

export type TimelineItemProps = {
  step: number | string;
  title: string;
  description: string;
  isLast?: boolean;
  className?: string;
};

export function TimelineItem({
  step,
  title,
  description,
  isLast,
  className,
}: TimelineItemProps) {
  return (
    <div className={cn("relative flex gap-5", className)}>
      <div className="flex flex-col items-center">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-navy-950 to-royal-600 text-sm font-bold text-white ring-1 ring-white/20">
          {step}
        </span>
        {!isLast ? (
          <span
            className="mt-2 w-px flex-1 min-h-[2.5rem] bg-gradient-to-b from-royal-500/40 to-transparent"
            aria-hidden
          />
        ) : null}
      </div>
      <div className={cn("pb-10", isLast && "pb-0")}>
        <h3 className="font-display text-lg tracking-tight text-navy-950">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </div>
    </div>
  );
}
