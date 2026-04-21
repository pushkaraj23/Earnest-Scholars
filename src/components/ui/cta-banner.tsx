import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type CtaBannerProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  /** Optional low-friction link (e.g. `tel:`) under the main buttons—keeps hierarchy without a third full button. */
  tertiaryLabel?: string;
  tertiaryHref?: string;
  variant?: "navy" | "light";
  className?: string;
};

export function CtaBanner({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  tertiaryLabel,
  tertiaryHref,
  variant = "navy",
  className,
}: CtaBannerProps) {
  const isNavy = variant === "navy";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] p-8 sm:p-10",
        isNavy
          ? "bg-gradient-to-br from-navy-950 via-navy-900 to-royal-900 text-white ring-1 ring-white/10"
          : "bg-white text-navy-950 ring-1 ring-navy-950/10 shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      {!isNavy ? (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-50/80 via-transparent to-royal-50/40"
          aria-hidden
        />
      ) : (
        <div
          className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-royal-500/20 blur-3xl"
          aria-hidden
        />
      )}
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          {eyebrow ? (
            <p
              className={cn(
                "text-xs font-semibold uppercase tracking-[0.22em]",
                isNavy ? "text-white/55" : "text-royal-700",
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          <h2 className={cn("mt-2 font-display text-2xl tracking-tight sm:text-3xl", !eyebrow && "mt-0")}>
            {title}
          </h2>
          {description ? (
            <p
              className={cn(
                "mt-3 text-sm leading-relaxed sm:text-base",
                isNavy ? "text-white/75" : "text-muted",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
        <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:max-w-md sm:items-end">
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={primaryHref} variant="accent" size="lg" className="justify-center shadow-[0_14px_40px_rgba(225,29,72,0.25)]">
              {primaryLabel}
            </Button>
            {secondaryLabel && secondaryHref ? (
              <Button
                href={secondaryHref}
                target={secondaryHref.startsWith("http") ? "_blank" : undefined}
                rel={secondaryHref.startsWith("http") ? "noreferrer" : undefined}
                variant={isNavy ? "secondary" : "outline"}
                size="lg"
                className={cn(
                  "justify-center",
                  isNavy && "bg-white/10 text-white ring-white/20 hover:bg-white/15",
                )}
              >
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
          {tertiaryLabel && tertiaryHref ? (
            <p className={cn("text-center text-sm sm:text-right", isNavy ? "text-white/75" : "text-muted")}>
              <a
                href={tertiaryHref}
                className={cn(
                  "font-semibold underline decoration-current/30 underline-offset-4 transition",
                  isNavy ? "text-white hover:text-white" : "text-royal-700 hover:text-navy-950",
                )}
              >
                {tertiaryLabel}
              </a>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
