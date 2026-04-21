import { JsonLd } from "@/components/seo/json-ld";
import { globalSchemaJsonLd } from "@/lib/seo/global-schema";

/** Sitewide structured data — injected once in the marketing layout. */
export function GlobalJsonLd() {
  return <JsonLd data={globalSchemaJsonLd()} />;
}
