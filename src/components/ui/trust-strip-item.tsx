import { cn } from "@/lib/utils";

type Props = {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
};

/** Single cell in a horizontal trust / proof strip */
export function TrustStripItem({ icon, title, subtitle, className }: Props) {
  return (
    <div
      className={cn(
        "flex min-w-0 gap-3 rounded-2xl bg-white/90 p-4 ring-1 ring-navy-950/10 shadow-[var(--shadow-soft)] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:ring-royal-500/20",
        className,
      )}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy-950 to-royal-600 text-white ring-1 ring-white/15">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-snug text-navy-950">{title}</p>
        {subtitle ? (
          <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-muted">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
