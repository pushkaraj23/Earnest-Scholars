import { siteConfig } from "@/lib/site-config";

/**
 * Google-rich-results friendly: omit `telephone` until a real public number is configured.
 * Placeholder values like "+91 — —" or incomplete E.164 break trust and can violate structured-data quality.
 */
export function schemaTelephoneIfValid(): string | undefined {
  const disp = siteConfig.phoneDisplay.trim();
  if (!disp) return undefined;
  if (/[—–…]/.test(disp)) return undefined;

  const digits = siteConfig.phoneE164.replace(/\D/g, "");
  if (digits.length < 10) return undefined;

  return disp;
}
