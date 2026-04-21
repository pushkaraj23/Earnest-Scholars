"use client";

import { usePathname } from "next/navigation";
import { FloatingLeadActions } from "@/components/ui/floating-lead-actions";
import { marketingLeadLayerConfig } from "@/lib/conversion-cta";
import { telHref } from "@/lib/contact-links";

/**
 * Path-aware lead capture: vertical FAB only (WhatsApp prefill varies by route).
 */
export function MarketingLeadLayer() {
  const pathname = usePathname() ?? "/";
  const { floatingWhatsappHref, hideAssessmentFab } = marketingLeadLayerConfig(pathname);

  return (
    <FloatingLeadActions
      callHref={telHref()}
      whatsappHref={floatingWhatsappHref}
      assessmentHref="/assessment"
      hideAssessment={hideAssessmentFab}
    />
  );
}
