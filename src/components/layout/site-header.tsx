"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import {
  siteConfig,
  headerNavEntries,
  resourceNav,
  type HeaderNavEntry,
} from "@/lib/site-config";
import { demoWaHref } from "@/lib/contact-links";
import { GA4_EVENTS } from "@/lib/analytics/ga4-events";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { CoursesDropdown } from "@/components/layout/courses-dropdown";
import { coursesSorted } from "@/lib/courses-data";
import { EASE_OUT, DURATION } from "@/lib/motion-presets";

function NavUnderlineLink({
  href,
  label,
  pathname,
  variant = "light",
}: {
  href: string;
  label: string;
  pathname: string;
  variant?: "light" | "dark";
}) {
  const active =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const isDark = variant === "dark";

  return (
    <Link
      href={href}
      className={cn(
        "group relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-semibold outline-none transition-colors xl:px-3 xl:py-2.5",
        isDark
          ? cn(
              "text-white hover:text-white focus-visible:ring-4 focus-visible:ring-royal-300/50",
              "drop-shadow-[0_1px_2px_rgba(10,22,40,0.9)]",
              active && "text-white",
            )
          : cn(
              "font-semibold text-navy-950 hover:text-navy-950 focus-visible:ring-4 focus-visible:ring-royal-500/35",
              active && "text-navy-950",
            ),
      )}
    >
      <span className="relative z-10">{label}</span>
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-1 left-2 right-2 h-0.5 origin-left rounded-full transition-transform duration-300 ease-out xl:left-3 xl:right-3",
          isDark ? "h-0.5 bg-royal-300" : "h-0.5 bg-royal-600",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
        )}
      />
    </Link>
  );
}

function renderDesktopNav(
  pathname: string,
  entries: HeaderNavEntry[],
  variant: "light" | "dark" = "light",
) {
  return entries.map((entry) => {
    if (entry.kind === "courses") {
      return (
        <li key="courses" className="flex shrink-0 list-none items-center">
          <CoursesDropdown pathname={pathname} variant={variant} />
        </li>
      );
    }
    return (
      <li key={entry.href} className="shrink-0 list-none">
        <NavUnderlineLink href={entry.href} label={entry.label} pathname={pathname} variant={variant} />
      </li>
    );
  });
}

export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesMobileOpen, setCoursesMobileOpen] = useState(false);
  const skipPathClose = useRef(true);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (skipPathClose.current) {
      skipPathClose.current = false;
      return;
    }
    const id = requestAnimationFrame(() => {
      setMobileOpen(false);
      setCoursesMobileOpen(false);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setCoursesMobileOpen(false);
  }, []);

  const showAnnouncement = siteConfig.headerAnnouncement.trim().length > 0;

  /** Top “patti” — always a dark, theme-forward ribbon (navy + royal accent), high-contrast copy */
  const announcementBarClass =
    "border-b border-royal-500/40 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950 px-4 py-2.5 text-center text-[11px] font-semibold leading-snug tracking-wide text-white antialiased shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_4px_24px_rgba(10,22,40,0.35)] transition-shadow duration-300 ease-out sm:text-xs";

  /** Same light frosted bar + dark nav on every route (matches home). */
  const mainBarClass =
    "border-b border-navy-950/10 bg-white/92 text-navy-950 shadow-[0_8px_30px_rgba(10,22,40,0.1)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/88 transition-[background-color,backdrop-filter,box-shadow,border-color,color] duration-300 ease-out motion-reduce:transition-none";

  return (
    <motion.header
      className="sticky top-0 z-50 text-navy-950 shadow-none transition-shadow duration-300 ease-out motion-reduce:transition-none"
    >
      {showAnnouncement ? (
        <div className={announcementBarClass}>{siteConfig.headerAnnouncement}</div>
      ) : null}

      <div className={cn(mainBarClass, "overflow-visible")}>
        <Container className="relative flex min-h-[3.65rem] items-center justify-between gap-3 overflow-visible py-2.5 sm:min-h-[4rem] sm:gap-5 sm:py-3">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2 sm:gap-3"
            onClick={closeMobile}
          >
            <motion.span
              className="relative block shrink-0"
              whileHover={reduce ? undefined : { scale: 1.02 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
            >
              <Image
                src={siteConfig.logoSrc}
                alt={siteConfig.logoAlt}
                width={772}
                height={227}
                priority
                sizes="(max-width: 480px) 260px, (max-width: 768px) 300px, 380px"
                className="h-auto w-auto max-h-10 max-w-[min(280px,72vw)] rounded-md bg-white object-contain object-left p-0.5 ring-1 ring-navy-950/10 sm:max-h-11 sm:max-w-[340px] lg:max-h-[3.25rem] lg:max-w-[400px]"
              />
            </motion.span>
            <span className="sr-only">
              {siteConfig.name} — {siteConfig.tagline}
            </span>
          </Link>

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center overflow-visible lg:flex"
            aria-label="Primary"
          >
            <ul
              className={cn(
                /* overflow-x-auto clips dropdowns; desktop nav needs visible overflow for Courses popover */
                "flex max-w-full flex-nowrap items-center justify-center gap-x-0.5 overflow-x-auto py-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:overflow-visible xl:gap-x-1.5 [&::-webkit-scrollbar]:hidden",
              )}
            >
              {renderDesktopNav(pathname, headerNavEntries, "light")}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <Button
              href="/assessment"
              size="sm"
              variant="primary"
              className="hidden lg:inline-flex"
              ga={{
                event: GA4_EVENTS.selectCta,
                ctaId: "header_free_diagnostic",
                ctaLabel: "Free diagnostic",
                placement: "site_header",
                linkType: "internal",
              }}
            >
              Free diagnostic
            </Button>

            <motion.button
              type="button"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-navy-950/15 bg-white text-navy-950 shadow-sm ring-1 ring-navy-950/10 transition hover:bg-navy-50 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              whileTap={reduce ? undefined : { scale: 0.94 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </motion.button>
          </div>
        </Container>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast }}
              className="fixed inset-0 z-[60] bg-navy-950/40 backdrop-blur-[2px] lg:hidden"
              aria-label="Close menu"
              onClick={closeMobile}
            />
            <motion.aside
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: reduce ? 0.15 : DURATION.section, ease: EASE_OUT }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(100%,22rem)] flex-col border-l border-navy-950/10 bg-white shadow-[var(--shadow-glow)] lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-navy-950/10 px-5 py-4">
                <span className="font-display text-lg font-semibold text-navy-950">Menu</span>
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center rounded-xl ring-1 ring-navy-950/10"
                  onClick={closeMobile}
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4" aria-label="Mobile primary">
                <ul className="flex flex-col gap-1">
                  {headerNavEntries.map((entry) => {
                    if (entry.kind === "courses") {
                      return (
                        <li key="courses-mobile" className="list-none">
                          <button
                            type="button"
                            className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-semibold text-navy-950 ring-1 ring-navy-950/10 hover:bg-navy-50"
                            aria-expanded={coursesMobileOpen}
                            onClick={() => setCoursesMobileOpen((v) => !v)}
                          >
                            Courses
                            <motion.span
                              animate={{ rotate: coursesMobileOpen ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="text-muted"
                            >
                              <ChevronDown className="h-5 w-5" aria-hidden />
                            </motion.span>
                          </button>
                          <AnimatePresence initial={false}>
                            {coursesMobileOpen ? (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: EASE_OUT }}
                                className="overflow-hidden"
                              >
                                <li className="mt-1 space-y-1 border-l-2 border-royal-500/35 pl-3">
                                  <Link
                                    href="/courses"
                                    className="block rounded-xl py-2 text-sm font-semibold text-royal-700 hover:underline"
                                    onClick={closeMobile}
                                  >
                                    All courses
                                  </Link>
                                  {coursesSorted()
                                    .slice(0, 12)
                                    .map((c) => (
                                    <Link
                                      key={c.slug}
                                      href={`/courses/${c.slug}`}
                                      className="block rounded-xl py-2 text-sm font-semibold text-navy-900/85 hover:text-royal-700"
                                      onClick={closeMobile}
                                    >
                                      {c.title}
                                    </Link>
                                  ))}
                                </li>
                              </motion.ul>
                            ) : null}
                          </AnimatePresence>
                        </li>
                      );
                    }
                    const active =
                      entry.href === "/"
                        ? pathname === "/"
                        : pathname === entry.href ||
                          pathname.startsWith(`${entry.href}/`);
                    return (
                      <li key={entry.href} className="list-none">
                        <Link
                          href={entry.href}
                          onClick={closeMobile}
                          className={cn(
                            "block rounded-2xl px-4 py-3 text-base font-semibold ring-1 ring-navy-950/10 transition-colors hover:bg-navy-50",
                            active
                              ? "bg-gradient-to-r from-navy-50 to-white text-navy-950 ring-royal-500/25"
                              : "text-navy-950",
                          )}
                        >
                          {entry.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-4 border-t border-navy-950/10 px-1 pt-4">
                  <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Centre & community
                  </p>
                  <ul className="flex flex-col gap-1">
                    {resourceNav.map((item) => {
                      const active =
                        pathname === item.href || pathname.startsWith(`${item.href}/`);
                      return (
                        <li key={item.href} className="list-none">
                          <Link
                            href={item.href}
                            onClick={closeMobile}
                            className={cn(
                              "block rounded-2xl px-4 py-3 text-base font-semibold ring-1 ring-navy-950/10 transition-colors hover:bg-navy-50",
                              active
                                ? "bg-gradient-to-r from-navy-50 to-white text-navy-950 ring-royal-500/25"
                                : "text-navy-950",
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </nav>

              <div className="border-t border-navy-950/10 bg-navy-50/80 p-4">
                <Button
                  href="/assessment"
                  variant="accent"
                  className="w-full justify-center shadow-[0_10px_32px_rgba(225,29,72,0.22)]"
                >
                  Book Free Assessment
                </Button>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Button
                    variant="secondary"
                    type="button"
                    className="justify-center gap-2"
                    onClick={() => {
                      window.open(`tel:${siteConfig.phoneE164}`, "_self");
                      closeMobile();
                    }}
                  >
                    <Phone className="h-4 w-4" aria-hidden />
                    Call
                  </Button>
                  <Button
                    href={demoWaHref()}
                    target="_blank"
                    rel="noreferrer"
                    variant="ghost"
                    className="justify-center ring-1 ring-navy-950/10"
                  >
                    Demo
                  </Button>
                </div>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
