import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MarketingLeadLayer } from "@/components/layout/marketing-lead-layer";
import { STICKY_CTA_CLEARANCE } from "@/lib/design-system";
import { cn } from "@/lib/utils";

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className={cn("min-w-0 flex-1 overflow-x-clip", STICKY_CTA_CLEARANCE)}>{children}</main>
      <SiteFooter />
      <MarketingLeadLayer />
    </>
  );
}
