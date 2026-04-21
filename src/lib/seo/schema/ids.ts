import { siteConfig } from "@/lib/site-config";

export function schemaBaseUrl() {
  return siteConfig.url.replace(/\/$/, "");
}

/** Matches `global` graph — referenced by other JSON-LD on the page. */
export function schoolGraphId() {
  return `${schemaBaseUrl()}/#school`;
}

export function websiteGraphId() {
  return `${schemaBaseUrl()}/#website`;
}

/** Stable Person @id for BlogPosting.author and cross-page references. */
export function personDrAryaniGraphId() {
  return `${schemaBaseUrl()}/#person-dr-aryani`;
}
