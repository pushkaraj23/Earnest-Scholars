import { MarketingShell } from "@/components/layout/marketing-shell";
import { Ga4Script } from "@/components/seo/ga4-script";
import { GlobalJsonLd } from "@/components/seo/global-json-ld";
import { NotFoundBody } from "@/components/seo/not-found-body";
import { marketingNotFoundMetadata } from "@/lib/seo/not-found-metadata";

export const metadata = marketingNotFoundMetadata;

/**
 * Unmatched URLs only get the root layout — include full marketing chrome + sitewide scripts here.
 * For `notFound()` from marketing routes, `(marketing)/not-found.tsx` is used instead.
 */
export default function RootNotFound() {
  return (
    <MarketingShell>
      <>
        <GlobalJsonLd />
        <Ga4Script />
        <NotFoundBody />
      </>
    </MarketingShell>
  );
}
