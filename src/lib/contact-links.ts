import { siteConfig } from "@/lib/site-config";

export function telHref() {
  return `tel:${siteConfig.phoneE164}`;
}

export function waHref(prefill?: string) {
  const base = `https://wa.me/${siteConfig.whatsappE164}`;
  if (!prefill) return base;
  return `${base}?text=${encodeURIComponent(prefill)}`;
}

/** Demo / orientation — WhatsApp with a distinct prefill (swap for booking link later). */
export function demoWaHref() {
  return waHref(
    "Hi Earnest Scholars — I'd like a short demo or orientation for maths coaching. Please share available slots.",
  );
}
