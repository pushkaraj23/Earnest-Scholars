import Link from "next/link";
import { cn } from "@/lib/utils";

/** Optional GA4 delegated tracking — consumed by `Ga4ClickBridge` via `data-ga-*` attributes. */
export type ButtonGaProps = {
  event: string;
  ctaId?: string;
  ctaLabel?: string;
  placement?: string;
  linkType?: string;
  contentId?: string;
};

const variants = {
  primary:
    "bg-gradient-to-r from-royal-600 to-navy-800 text-white shadow-[var(--shadow-glow)] hover:shadow-[0_18px_70px_rgba(37,99,235,0.25)] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.985]",
  secondary:
    "bg-white/90 text-navy-950 ring-1 ring-navy-950/10 hover:bg-white hover:ring-navy-950/15 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.985]",
  outline:
    "border-2 border-navy-950/15 bg-transparent text-navy-950 hover:border-royal-500/50 hover:bg-navy-50/80 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.985]",
  accent:
    "bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-[var(--shadow-soft)] hover:shadow-[0_18px_70px_rgba(225,29,72,0.22)] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.985]",
  ghost:
    "text-navy-900 hover:bg-white/70 ring-1 ring-transparent hover:ring-navy-950/10 motion-safe:active:scale-[0.985]",
} as const;

export type ButtonVariant = keyof typeof variants;

type Base = {
  className?: string;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  ga?: ButtonGaProps;
};

export function Button(
  props: Base &
    (
      | ({ href: string } & Omit<React.ComponentProps<typeof Link>, "children">)
      | ({ href?: undefined } & React.ComponentProps<"button">)
    ),
) {
  const {
    className,
    variant = "primary",
    size = "md",
    children,
    ga,
    ...rest
  } = props;

  const gaAttrs = ga
    ? ({
        "data-ga-event": ga.event,
        ...(ga.ctaId ? { "data-ga-cta-id": ga.ctaId } : {}),
        ...(ga.ctaLabel ? { "data-ga-cta-label": ga.ctaLabel } : {}),
        ...(ga.placement ? { "data-ga-placement": ga.placement } : {}),
        ...(ga.linkType ? { "data-ga-link-type": ga.linkType } : {}),
        ...(ga.contentId ? { "data-ga-content-id": ga.contentId } : {}),
      } as const)
    : {};

  const sizes =
    size === "sm"
      ? "px-4 py-2 text-sm rounded-xl"
      : size === "lg"
        ? "px-7 py-3.5 text-base rounded-2xl"
        : "px-5 py-3 text-sm rounded-2xl";

  const cls = cn(
    "inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-[transform,box-shadow,background-color,border-color,opacity] duration-300 motion-safe:duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/25 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes,
    className,
  );

  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={cls} {...linkProps} {...gaAttrs}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...gaAttrs} {...(rest as React.ComponentProps<"button">)}>
      {children}
    </button>
  );
}

export type ButtonProps = Parameters<typeof Button>[0];

/** Semantic alias — primary royal→navy CTA */
export function PrimaryButton(props: Omit<ButtonProps, "variant">) {
  return <Button {...(props as ButtonProps)} variant="primary" />;
}

/** Semantic alias — secondary glass / neutral */
export function SecondaryButton(props: Omit<ButtonProps, "variant">) {
  return <Button {...(props as ButtonProps)} variant="secondary" />;
}

/** Semantic alias — outline for tertiary actions */
export function OutlineButton(props: Omit<ButtonProps, "variant">) {
  return <Button {...(props as ButtonProps)} variant="outline" />;
}
