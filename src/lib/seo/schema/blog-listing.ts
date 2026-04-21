import type { BlogPostMeta } from "@/lib/blog-placeholder";
import { blogCategoryLabels } from "@/lib/blog-placeholder";
import { siteConfig } from "@/lib/site-config";
import { breadcrumbListNode } from "@/lib/seo/schema/breadcrumb";
import { jsonLdDocument } from "@/lib/seo/schema/context";
import { personDrAryaniGraphId, schoolGraphId, schemaBaseUrl } from "@/lib/seo/schema/ids";
import { blogIndexMetaDescription } from "@/lib/seo/page-metadata-registry";

/**
 * Blog index — `Blog` + `BreadcrumbList` in one `@graph` document.
 * Each listed post references the sitewide `Person` for consistent E-E-A-T across index + articles.
 */
export function blogListingJsonLdDocument(posts: readonly BlogPostMeta[]) {
  const base = schemaBaseUrl();
  const description = blogIndexMetaDescription();

  const blog = {
    "@type": "Blog",
    "@id": `${base}/blog#blog`,
    name: `${siteConfig.shortName} — Maths insights`,
    description,
    url: `${base}/blog`,
    publisher: { "@id": schoolGraphId() },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      datePublished: p.date,
      url: `${base}/blog/${p.slug}`,
      author: { "@id": personDrAryaniGraphId() },
      articleSection: blogCategoryLabels[p.category],
      ...(p.keywords?.length ? { keywords: p.keywords.join(", ") } : {}),
    })),
  };

  return jsonLdDocument([
    blog,
    breadcrumbListNode([
      { name: "Home", pathname: "/" },
      { name: "Blog", pathname: "/blog" },
    ]),
  ]);
}
