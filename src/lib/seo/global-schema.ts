/**
 * Backward-compatible re-exports for sitewide + Person JSON-LD.
 * Primary implementations live in `@/lib/seo/schema/*`.
 */
import { globalSchemaGraphDocument, personDrAryaniNode } from "@/lib/seo/schema/global-graph";

export function globalSchemaJsonLd() {
  return globalSchemaGraphDocument();
}

/** Standalone Person document (legacy) — prefer `jsonLdDocument` + `personDrAryaniNode` on `/dr-aryani`. */
export function personDrAryaniJsonLd() {
  return {
    "@context": "https://schema.org",
    ...personDrAryaniNode(),
  };
}
