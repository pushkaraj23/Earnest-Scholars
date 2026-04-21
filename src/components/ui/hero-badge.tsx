import { cn } from "@/lib/utils";

type Props = {
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** Compact trust / credential strip for hero or section tops */
export function HeroBadge({ icon, children, className }: Props) {
  return (
    <div
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-full bg-white/75 px-4 py-2 text-xs font-semibold text-navy-950 shadow-[var(--shadow-soft)] ring-1 ring-navy-950/10 backdrop-blur-md sm:text-[13px]",
        className,
      )}
    >
      {icon ? <span className="shrink-0 text-royal-600">{icon}</span> : null}
      <span className="leading-snug">{children}</span>
    </div>
  );
}
