"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE_OUT } from "@/lib/motion-presets";

export function AnimatedCounter({
  value,
  suffix = "",
  duration = 1.15,
  className,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState(`0${suffix}`);

  useEffect(() => {
    if (reduce || !inView) return;

    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (v) => setDisplay(`${Math.round(v)}${suffix}`),
    });

    return () => controls.stop();
  }, [duration, inView, reduce, suffix, value]);

  if (reduce) {
    return (
      <span ref={ref} className={className}>
        <span className="tabular-nums">
          {value}
          {suffix}
        </span>
      </span>
    );
  }

  return (
    <span ref={ref} className={className}>
      <span className="tabular-nums">{display}</span>
    </span>
  );
}

