"use client";

import { useEffect } from "react";
import { sendGa4Event } from "@/lib/analytics/send-ga4-event";
import { GA4_PARAMS } from "@/lib/analytics/ga4-events";

/**
 * Delegated click tracking for elements with `data-ga-event` (works from Server Components via `Button` `ga` prop).
 */
export function Ga4ClickBridge() {
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID) return;

    const handler = (ev: MouseEvent) => {
      const el = (ev.target as HTMLElement | null)?.closest("[data-ga-event]");
      if (!el || !(el instanceof HTMLElement)) return;

      const name = el.dataset.gaEvent;
      if (!name) return;

      const d = el.dataset;
      const params: Record<string, string | number | boolean> = {};
      if (d.gaCtaId) params[GA4_PARAMS.ctaId] = d.gaCtaId;
      if (d.gaCtaLabel) params[GA4_PARAMS.ctaLabel] = d.gaCtaLabel;
      if (d.gaPlacement) params[GA4_PARAMS.placement] = d.gaPlacement;
      if (d.gaLinkType) params[GA4_PARAMS.linkType] = d.gaLinkType;
      if (d.gaContentId) params[GA4_PARAMS.contentId] = d.gaContentId;
      if (el instanceof HTMLAnchorElement && el.href) {
        params[GA4_PARAMS.linkUrl] = el.href;
      }

      sendGa4Event(name, params);
    };

    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, []);

  return null;
}
