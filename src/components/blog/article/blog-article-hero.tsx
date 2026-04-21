import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, User } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Tag } from "@/components/ui/tag";
import { PageBreadcrumbs } from "@/components/about/page-breadcrumbs";
import { blogCategoryLabels, type BlogPostMeta } from "@/lib/blog-placeholder";
import { blogCoverImageAlt } from "@/lib/image-seo";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { BlogArticleShareClient } from "@/components/blog/article/blog-article-share-client";

const AUTHOR = {
  name: "Dr. Aryani Gangadhara",
  role: "Lead educator, Earnest Scholars Math Academy",
} as const;

function breadcrumbArticleTitle(title: string, max = 56) {
  if (title.length <= max) return title;
  return `${title.slice(0, max - 1).trimEnd()}…`;
}

function formatLongDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function BlogArticleHero({ post, canonicalUrl }: { post: BlogPostMeta; canonicalUrl: string }) {
  const catLabel = blogCategoryLabels[post.category];

  return (
    <header className="relative border-b border-navy-950/10">
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />
      <div className="pointer-events-none absolute inset-0 grid-math-bg opacity-40" />

      <Container className="relative max-w-4xl pb-10 pt-8 sm:pb-12 sm:pt-10 lg:max-w-6xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal-700 transition hover:gap-3"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
          Back to insights
        </Link>

        <PageBreadcrumbs
          className="mt-4"
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: breadcrumbArticleTitle(post.title), href: `/blog/${post.slug}` },
          ]}
        />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Tag variant="royal" className="text-[11px]">
            {catLabel}
          </Tag>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Earnest Scholars · {siteConfig.addressLine}
          </span>
        </div>

        <h1 className="mt-5 max-w-4xl font-display text-[2rem] font-normal leading-[1.12] tracking-tight text-navy-950 sm:text-5xl sm:leading-[1.08]">
          {post.title}
        </h1>

        {post.deck ? (
          <p className="mt-4 max-w-3xl text-base font-semibold leading-snug tracking-tight text-navy-900 sm:text-lg">
            {post.deck}
          </p>
        ) : null}

        <p className={cn("max-w-3xl text-lg leading-relaxed text-muted sm:text-xl", post.deck ? "mt-5" : "mt-6")}>
          {post.excerpt}
        </p>

        <div className="mt-8 flex flex-col gap-6 border-t border-navy-950/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2 font-semibold text-navy-950">
              <User className="h-4 w-4 text-royal-600" aria-hidden />
              {AUTHOR.name}
            </span>
            <span className="hidden h-4 w-px bg-navy-950/15 sm:block" aria-hidden />
            <time dateTime={post.date} className="font-medium">
              {formatLongDate(post.date)}
            </time>
            <span className="hidden h-4 w-px bg-navy-950/15 sm:block" aria-hidden />
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-4 w-4 text-royal-600" aria-hidden />
              {post.readMinutes} min read
            </span>
          </div>
          <BlogArticleShareClient canonicalUrl={canonicalUrl} title={post.title} slug={post.slug} layout="bar" />
        </div>
        <p className="mt-2 text-xs text-muted">{AUTHOR.role}</p>
      </Container>

      {post.imageSrc ? (
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[21/9] min-h-[200px] w-full overflow-hidden rounded-t-[1.75rem] bg-navy-950 sm:aspect-[2.4/1] sm:min-h-[260px] sm:rounded-t-[2rem]">
            <Image
              src={post.imageSrc}
              alt={blogCoverImageAlt(post)}
              fill
              priority
              fetchPriority="high"
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, min(1152px, 90vw)"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
