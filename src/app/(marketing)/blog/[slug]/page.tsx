import { notFound } from "next/navigation";
import { BlogEngagementTracker } from "@/components/analytics/blog-engagement-tracker";
import { BlogArticleAuthorBox } from "@/components/blog/article/blog-article-author-box";
import { BlogArticleBody } from "@/components/blog/article/blog-article-body";
import { BlogArticleClosing } from "@/components/blog/article/blog-article-closing";
import { BlogArticleFaqSection } from "@/components/blog/article/blog-article-faq-section";
import { BlogArticleResourceLinks } from "@/components/blog/article/blog-article-resource-links";
import { BlogArticleRelatedProgrammes } from "@/components/blog/article/blog-article-related-programmes";
import { BlogArticleHero } from "@/components/blog/article/blog-article-hero";
import { BlogArticleMobileCta } from "@/components/blog/article/blog-article-mobile-cta";
import { BlogArticleStickyAside } from "@/components/blog/article/blog-article-sticky-aside";
import { BlogRelatedPosts } from "@/components/blog/article/blog-related-posts";
import { Container } from "@/components/ui/container";
import { articleFaqPairsForPost, mergedResourceLinksForPost } from "@/lib/blog-article-template";
import { blogCategoryLabels, blogPosts, getRelatedBlogPosts } from "@/lib/blog-placeholder";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import { blogArticleJsonLdDocument } from "@/lib/seo/schema/blog-article-graph";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

function canonicalUrl(slug: string) {
  return `${siteConfig.url}/blog/${slug}`;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return createPageMetadata({
    title: post.title,
    description: post.excerpt,
    pathname: `/blog/${slug}`,
    keywords: post.keywords,
    authors: [{ name: "Dr. Aryani Gangadhara" }],
    openGraphType: "article",
    article: {
      publishedTime: post.date,
      modifiedTime: post.date,
      section: blogCategoryLabels[post.category],
    },
    ...(post.imageSrc ? { ogImagePath: post.imageSrc } : {}),
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const url = canonicalUrl(slug);
  const related = getRelatedBlogPosts(slug, 3);
  const faqPairs = articleFaqPairsForPost(post);
  const resourceLinks = mergedResourceLinksForPost(post);

  return (
    <article className="bg-[var(--background)]">
      <JsonLd data={blogArticleJsonLdDocument(post, url)} />

      <BlogEngagementTracker slug={slug} title={post.title} />
      <BlogArticleHero post={post} canonicalUrl={url} />

      <div className="border-b border-navy-950/8 bg-white pb-16 pt-12 sm:pb-20 sm:pt-14">
        <Container className="max-w-[100rem] px-2 sm:px-3 lg:px-4">
          <div
            className={cn(
              "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,21rem)] lg:justify-center lg:gap-12",
              "xl:grid-cols-[minmax(0,52rem)_minmax(0,336px)] xl:gap-16",
            )}
          >
            <div className="min-w-0">
              <BlogArticleMobileCta post={post} />
              <BlogArticleBody post={post} />
              <BlogArticleResourceLinks links={resourceLinks} />
              <BlogArticleFaqSection faqPairs={faqPairs} />
              <div className="mt-16 border-t border-navy-950/10 pt-16">
                <BlogArticleAuthorBox />
              </div>
            </div>
            <BlogArticleStickyAside canonicalUrl={url} title={post.title} slug={slug} />
          </div>
        </Container>
      </div>

      <BlogRelatedPosts posts={related} />
      <BlogArticleRelatedProgrammes category={post.category} />
      <BlogArticleClosing post={post} />
    </article>
  );
}
