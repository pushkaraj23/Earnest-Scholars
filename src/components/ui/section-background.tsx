import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  mesh: "mesh-gradient",
  tint: "bg-gradient-to-b from-navy-50/90 via-white to-navy-50/50",
  white: "bg-white",
  subtle: "bg-slate-50/80",
  navy: "bg-navy-950 text-white",
} as const;

export type SectionBackgroundVariant = keyof typeof variants;

type Props = {
  variant?: SectionBackgroundVariant;
  as?: "section" | "div";
  className?: string;
  children: ReactNode;
} & HTMLAttributes<HTMLElement>;

export function SectionBackground({
  variant = "mesh",
  as: Comp = "section",
  className,
  children,
  ...rest
}: Props) {
  return (
    <Comp className={cn(variants[variant], className)} {...rest}>
      {children}
    </Comp>
  );
}
