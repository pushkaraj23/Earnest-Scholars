import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { uiTokens } from "@/components/ui/tokens";

export type IconHighlightCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  /** Softer visual weight */
  tone?: "default" | "soft";
  /** Gradient accent strip + deeper elevation (e.g. About differentiation grid) */
  variant?: "default" | "premium";
  className?: string;
};

export function IconHighlightCard({
  icon,
  title,
  description,
  tone = "default",
  variant = "default",
  className,
}: IconHighlightCardProps) {
  const premium = variant === "premium";

  return (
    <Card
      staticSurface={premium}
      className={cn(
        "group/card flex min-h-0 flex-col",
        premium ? "relative overflow-hidden rounded-3xl border border-navy-950/[0.07] p-8 pt-10 shadow-[0_22px_55px_rgba(15,23,42,0.055)] ring-1 ring-navy-950/[0.05]" : "p-7",
        premium &&
          "before:pointer-events-none before:absolute before:inset-x-9 before:top-0 before:h-[3px] before:rounded-b-full before:bg-gradient-to-r before:from-royal-600 before:via-royal-500 before:to-accent-500",
        premium && [
          uiTokens.transition,
          "motion-safe:hover:-translate-y-[6px] hover:border-royal-500/20 hover:shadow-[0_28px_72px_rgba(37,99,235,0.14)] hover:ring-royal-500/25",
        ],
        tone === "soft" &&
          (premium
            ? "bg-gradient-to-br from-white via-white to-navy-50/55"
            : "bg-gradient-to-br from-white to-navy-50/60"),
        className,
      )}
    >
      <span
        className={cn(
          "inline-grid shrink-0 place-items-center rounded-2xl text-white ring-1 ring-white/20",
          premium ? "h-14 w-14 rounded-[1.05rem] shadow-[0_14px_32px_rgba(10,22,40,0.18)] ring-2 ring-white/35" : "h-12 w-12",
          tone === "soft"
            ? "bg-gradient-to-br from-royal-600 to-royal-500"
            : "bg-gradient-to-br from-navy-950 to-royal-700",
        )}
      >
        {icon}
      </span>
      <h3
        className={cn(
          "mt-5 text-balance font-display tracking-tight text-navy-950",
          premium ? "text-xl font-semibold sm:text-[1.35rem]" : "text-lg",
        )}
      >
        {title}
      </h3>
      <p className={cn("flex-1 text-sm leading-relaxed text-muted", premium ? "mt-3" : "mt-2")}>{description}</p>
    </Card>
  );
}
