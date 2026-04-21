"use client";

import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/ui/animated-counter";

export type StatsCardProps = {
  label: string;
  value: number;
  suffix?: string;
  /** When true, show value as plain text (no animation) */
  staticValue?: boolean;
  className?: string;
};

export function StatsCard({
  label,
  value,
  suffix = "",
  staticValue,
  className,
}: StatsCardProps) {
  return (
    <Card className={cn("p-7", className)}>
      <p className="font-display text-4xl tracking-tight text-navy-950 sm:text-5xl">
        {staticValue ? (
          <span className="tabular-nums">
            {value}
            {suffix}
          </span>
        ) : (
          <AnimatedCounter value={value} suffix={suffix} />
        )}
      </p>
      <p className="mt-3 text-sm font-semibold leading-snug text-navy-950/70">{label}</p>
    </Card>
  );
}
