import type { BlogPostMeta } from "@/lib/blog-placeholder";
import { blogCategoryLabels } from "@/lib/blog-placeholder";
import { articleFaqPairsForPost } from "@/lib/blog-article-template";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { faqMainEntity, faqPageNode } from "@/lib/seo/schema/faq";
import { personDrAryaniGraphId, schoolGraphId } from "@/lib/seo/schema/ids";
import { siteConfig } from "@/lib/site-config";

/**
 * Single JSON-LD document for article pages: BlogPosting + BreadcrumbList + optional FAQPage.
 * FAQ pairs mirror the on-page accordion (`articleFaqPairsForPost`); omit FAQPage when empty.
 * `Person` is emitted sitewide in `globalSchemaGraphDocument` (marketing layout) for author `@id` resolution.
 */
export function blogArticleJsonLdDocument(post: BlogPostMeta, articleUrl: string) {
  const base = siteConfig.url.replace(/\/$/, "");
  const image =
    post.imageSrc != null
      ? post.imageSrc.startsWith("http")
        ? post.imageSrc
        : `${siteConfig.url.replace(/\/$/, "")}${post.imageSrc.startsWith("/") ? post.imageSrc : `/${post.imageSrc}`}`
      : undefined;

  const blogPosting: Record<string, unknown> = {
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@id": personDrAryaniGraphId() },
    publisher: { "@id": schoolGraphId() },
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    articleSection: blogCategoryLabels[post.category],
    ...(post.keywords?.length ? { keywords: post.keywords.join(", ") } : {}),
    ...(image ? { image: [image] } : {}),
    ...(post.deck ? { alternativeHeadline: post.deck } : {}),
  };

  const faqPairs = articleFaqPairsForPost(post);

  return jsonLdDocument([
    blogPosting,
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Blog", pathname: "/blog" },
      { name: post.title, pathname: `/blog/${post.slug}` },
    ]),
    ...(faqPairs.length ? [faqPageNode(faqMainEntity(faqPairs))] : []),
  ]);
}
