import { schemaBaseUrl } from "@/lib/seo/schema/ids";

export type BreadcrumbItem = { name: string; pathname: string };

function itemUrl(pathname: string) {
  const base = schemaBaseUrl();
  if (pathname === "/" || pathname === "") return `${base}/`;
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${base}${path}`;
}

export function breadcrumbListNode(items: readonly BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: itemUrl(item.pathname),
    })),
  };
}
