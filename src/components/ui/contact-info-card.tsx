import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export type ContactRow = {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
};

export function ContactInfoCard({
  title = "Contact",
  rows,
  className,
}: {
  title?: string;
  rows: ContactRow[];
  className?: string;
}) {
  return (
    <Card staticSurface className={cn("p-8", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{title}</p>
      <ul className="mt-6 space-y-5">
        {rows.map((row, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-0.5 shrink-0 text-royal-600">{row.icon}</span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                {row.label}
              </p>
              {row.href ? (
                <a
                  href={row.href}
                  className="mt-1 block text-sm font-semibold text-navy-950 transition hover:text-royal-700"
                >
                  {row.value}
                </a>
              ) : (
                <p className="mt-1 text-sm font-semibold leading-snug text-navy-950">{row.value}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
