import { NotFoundBody } from "@/components/seo/not-found-body";
import { marketingNotFoundMetadata } from "@/lib/seo/not-found-metadata";

export const metadata = marketingNotFoundMetadata;

/**
 * Shown when `notFound()` is called from a route under the marketing layout.
 * Shell (header/footer) comes from the parent layout — do not nest MarketingShell here.
 */
export default function MarketingNotFound() {
  return <NotFoundBody />;
}
