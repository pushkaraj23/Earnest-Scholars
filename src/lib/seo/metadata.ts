import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

const baseUrl = siteConfig.url.replace(/\/$/, "");

function absoluteOgImage(pathOrUrl: string) {
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  return `${baseUrl}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export type PageMetadataInput = {
  /** Visible title segment (site name appended automatically unless `titleAbsolute` is set) */
  title: string;
  description: string;
  /** Path including leading slash, e.g. `/about` */
  pathname: string;
  keywords?: readonly string[];
  /** When true, `title` is used as the full document title (no suffix) */
  titleAbsolute?: boolean;
  /** Open Graph / link-preview title (defaults to resolved document title) */
  openGraphTitle?: string;
  /** Open Graph description (defaults to `description`) */
  openGraphDescription?: string;
  /** Twitter card title (defaults to `openGraphTitle` then document title) */
  twitterTitle?: string;
  /** Twitter description (defaults to `openGraphDescription` then `description`) */
  twitterDescription?: string;
  /** Override default OG/Twitter image */
  ogImagePath?: string;
  authors?: Metadata["authors"];
  openGraphType?: "website" | "article";
  /** When `openGraphType` is `article` */
  article?: { publishedTime: string; modifiedTime?: string; section?: string };
  /** Override default indexable robots (e.g. drafts, tool-only routes) */
  robots?: Metadata["robots"];
};

/**
 * Consistent on-page SEO: canonical, robots, Open Graph, Twitter, keyword merge.
 * Use `titleAbsolute` for the homepage or any page that already includes the brand in `title`.
 */
export function createPageMetadata({
  title,
  description,
  pathname,
  keywords,
  titleAbsolute,
  openGraphTitle,
  openGraphDescription,
  twitterTitle,
  twitterDescription,
  ogImagePath,
  authors,
  openGraphType = "website",
  article,
  robots: robotsOverride,
}: PageMetadataInput): Metadata {
  const canonical = pathname === "/" || pathname === "" ? baseUrl : `${baseUrl}${pathname}`;
  const docTitle = titleAbsolute ? title : `${title} | ${siteConfig.name}`;
  const ogTitleResolved = openGraphTitle ?? docTitle;
  const ogDescResolved = openGraphDescription ?? description;
  const twitterTitleResolved = twitterTitle ?? ogTitleResolved;
  const twitterDescResolved = twitterDescription ?? ogDescResolved;
  const imageUrl = absoluteOgImage(ogImagePath ?? siteConfig.ogImage);

  const ogAuthorStrings =
    authors == null
      ? ["Dr. Aryani Gangadhara"]
      : Array.isArray(authors)
        ? authors.map((a) => (typeof a === "string" ? a : a.name))
        : typeof authors === "string"
          ? [authors]
          : [authors.name];

  return {
    /** Always absolute so root `title.template` never stacks a duplicate suffix. */
    title: { absolute: docTitle },
    description,
    keywords: keywords ? [...keywords] : undefined,
    authors,
    alternates: { canonical },
    robots:
      robotsOverride ?? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },
    openGraph: {
      title: ogTitleResolved,
      description: ogDescResolved,
      url: canonical,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: openGraphType,
      images: [{ url: imageUrl, alt: ogTitleResolved }],
      ...(openGraphType === "article" && article
        ? {
            publishedTime: article.publishedTime,
            modifiedTime: article.modifiedTime ?? article.publishedTime,
            ...(article.section ? { section: article.section } : {}),
            authors: ogAuthorStrings,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: twitterTitleResolved,
      description: twitterDescResolved,
      images: [imageUrl],
    },
  };
}
