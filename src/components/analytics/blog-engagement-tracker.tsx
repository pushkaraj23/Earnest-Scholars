"use client";

import { useEffect, useRef } from "react";
import { sendGa4Event } from "@/lib/analytics/send-ga4-event";

const DEPTHS = [50, 90] as const;

type Props = { slug: string; title: string };

/**
 * One-shot scroll depth for article pages (complements GA4 Enhanced Measurement scroll at ~90% if enabled).
 */
export function BlogEngagementTracker({ slug, title }: Props) {
  const fired = useRef<Set<number>>(new Set());

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID) return;

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.round((window.scrollY / scrollable) * 100);

      for (const d of DEPTHS) {
        if (pct >= d && !fired.current.has(d)) {
          fired.current.add(d);
          sendGa4Event("blog_scroll_depth", {
            percent_scrolled: d,
            content_id: slug,
            page_title: title,
          });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [slug, title]);

  return null;
}
