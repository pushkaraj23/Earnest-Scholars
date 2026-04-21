"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DURATION, EASE_OUT, VIEWPORT_ONCE } from "@/lib/motion-presets";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  /** Gradient underline animates in on scroll — use on key section titles */
  titleUnderline?: boolean;
  /** Typography scale for H2 */
  size?: "md" | "lg";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  titleUnderline = false,
  size = "md",
}: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div
        className={cn(
          "max-w-3xl",
          align === "center" ? "mx-auto text-center" : "text-left",
          className,
        )}
      >
        {eyebrow ? (
          <p
            className={cn(
              "text-xs font-semibold uppercase tracking-[0.22em] text-royal-600",
              align === "center" ? "mx-auto block w-fit text-center" : "",
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            "mt-3 text-balance font-display tracking-tight text-navy-950",
            size === "lg" ? "text-3xl sm:text-4xl lg:text-5xl" : "text-3xl sm:text-4xl",
          )}
        >
          {title}
        </h2>
        {titleUnderline ? (
          <div
            aria-hidden
            className={cn(
              "mt-5 h-[3px] rounded-full bg-gradient-to-r from-royal-500 via-accent-500 to-royal-600",
              align === "center" ? "mx-auto max-w-[12rem]" : "max-w-[14rem]",
            )}
          />
        ) : null}
        {subtitle ? (
          <p
            className={cn(
              "text-base leading-relaxed text-muted sm:text-lg",
              titleUnderline ? "mt-5" : "mt-4",
              align === "center" && "mx-auto",
            )}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.fast, ease: EASE_OUT }}
          className={cn(
            "text-xs font-semibold uppercase tracking-[0.22em] text-royal-600",
            align === "center" ? "mx-auto block w-fit text-center" : "",
          )}
        >
          {eyebrow}
        </motion.p>
      ) : null}

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION.section, delay: 0.05, ease: EASE_OUT }}
        className={cn(
          "mt-3 text-balance font-display tracking-tight text-navy-950",
          size === "lg"
            ? "text-3xl sm:text-4xl lg:text-5xl"
            : "text-3xl sm:text-4xl",
        )}
      >
        {title}
      </motion.h2>

      {titleUnderline ? (
        <motion.div
          aria-hidden
          className={cn(
            "mt-5 h-[3px] rounded-full bg-gradient-to-r from-royal-500 via-accent-500 to-royal-600",
            align === "center" ? "mx-auto max-w-[12rem]" : "max-w-[14rem]",
          )}
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          style={{
            transformOrigin: align === "center" ? "center" : "left",
          }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
        />
      ) : null}

      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.section, delay: 0.1, ease: EASE_OUT }}
          className={cn(
            "text-base leading-relaxed text-muted sm:text-lg",
            titleUnderline ? "mt-5" : "mt-4",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}
