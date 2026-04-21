import { cn } from "@/lib/utils";

const variants = {
  default: "bg-navy-100 text-navy-900 ring-1 ring-navy-950/10",
  royal: "bg-royal-500/12 text-royal-800 ring-1 ring-royal-500/20",
  accent: "bg-accent-500/10 text-accent-700 ring-1 ring-accent-500/20",
  muted: "bg-white/80 text-muted ring-1 ring-navy-950/10",
} as const;

export type TagVariant = keyof typeof variants;

export function Tag({
  children,
  className,
  variant = "default",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: TagVariant;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-tight",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
