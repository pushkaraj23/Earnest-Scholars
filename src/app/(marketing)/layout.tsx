import { Ga4ClickBridge } from "@/components/analytics/ga4-click-bridge";
import { MarketingShell } from "@/components/layout/marketing-shell";
import { Ga4Script } from "@/components/seo/ga4-script";
import { GlobalJsonLd } from "@/components/seo/global-json-ld";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MarketingShell>
      <>
        <GlobalJsonLd />
        <Ga4Script />
        <Ga4ClickBridge />
        {children}
      </>
    </MarketingShell>
  );
}
