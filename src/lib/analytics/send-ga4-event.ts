import { GA4_PARAMS } from "@/lib/analytics/ga4-events";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type Ga4ParamRecord = Record<string, string | number | boolean | undefined>;

function appendPageTitle(params: Ga4ParamRecord): void {
  if (params[GA4_PARAMS.pageTitle] !== undefined) return;
  if (typeof document !== "undefined" && document.title) {
    params[GA4_PARAMS.pageTitle] = document.title;
  }
}

/**
 * Fire a GA4 event. Safe on server (no-op). Works once `gtag` stub exists (`beforeInteractive` in `Ga4Script`).
 * When measurement ID is unset, no-ops.
 */
export function sendGa4Event(eventName: string, params?: Ga4ParamRecord): void {
  if (typeof window === "undefined") return;
  if (!process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID) return;

  const payload = { ...params };
  if (payload[GA4_PARAMS.pagePath] === undefined && typeof window.location?.pathname === "string") {
    payload[GA4_PARAMS.pagePath] = window.location.pathname;
  }
  appendPageTitle(payload);

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    const cleaned = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined),
    ) as Record<string, string | number | boolean>;
    window.gtag("event", eventName, cleaned);
  } else {
    window.dataLayer.push({ event: eventName, ...payload });
  }
}
