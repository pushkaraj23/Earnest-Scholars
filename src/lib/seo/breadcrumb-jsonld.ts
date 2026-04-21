import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import type { BreadcrumbItem } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";

export type BreadcrumbJsonLdItem = BreadcrumbItem;

/** Legacy helper — returns a single-document graph containing only `BreadcrumbList`. */
export function breadcrumbJsonLd(items: readonly BreadcrumbJsonLdItem[]) {
  return jsonLdDocument([breadcrumbListNode(items)]);
}
