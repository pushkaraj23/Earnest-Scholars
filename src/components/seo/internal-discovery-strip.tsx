import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { InternalDiscoveryLink } from "@/lib/internal-linking";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  intro?: string;
  links: readonly InternalDiscoveryLink[];
  className?: string;
  /** `compact` = tighter padding for mid-page inserts */
  variant?: "default" | "compact";
};

export function InternalDiscoveryStrip({ title, intro, links, className, variant = "default" }: Props) {
  if (links.length === 0) return null;

  const pad = variant === "compact" ? "py-10 sm:py-12" : "py-12 sm:py-14";

  return (
    <section
      className={cn(
        "border-y border-navy-950/10 bg-gradient-to-br from-navy-50/70 via-white to-royal-50/30",
        pad,
        className,
      )}
      aria-labelledby="internal-discovery-strip-heading"
    >
      <Container>
        <div className="max-w-3xl">
          <h2
            id="internal-discovery-strip-heading"
            className="font-display text-2xl tracking-tight text-navy-950 sm:text-[1.65rem]"
          >
            {title}
          </h2>
          {intro ? <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{intro}</p> : null}
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-2xl bg-white/90 p-5 ring-1 ring-navy-950/[0.06] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] hover:ring-royal-500/25"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-base font-semibold tracking-tight text-navy-950 group-hover:text-royal-800">
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-royal-600 opacity-70 transition group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
                {item.description ? (
                  <span className="mt-2 text-sm leading-relaxed text-muted">{item.description}</span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
