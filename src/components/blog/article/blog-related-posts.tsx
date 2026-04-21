import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { blogCategoryLabels, categoryGradient, type BlogPostMeta } from "@/lib/blog-placeholder";
import { blogRelatedCardImageAlt } from "@/lib/image-seo";
import { cn } from "@/lib/utils";
import { SECTION_Y } from "@/lib/design-system";

function tagVariant(cat: BlogPostMeta["category"]): "royal" | "accent" | "muted" {
  if (cat === "board-exams" || cat === "olympiad") return "accent";
  if (cat === "maths-tips" || cat === "aptitude") return "royal";
  return "muted";
}

export function BlogRelatedPosts({ posts }: { posts: BlogPostMeta[] }) {
  if (posts.length === 0) return null;

  return (
    <section className={cn("border-t border-navy-950/10 bg-gradient-to-b from-white to-navy-50/40", SECTION_Y)}>
      <Container>
        <SectionHeading
          eyebrow="Keep reading"
          title="Related articles"
          subtitle="Same editorial standard—topics that pair well with what you just read."
          titleUnderline
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Card
              key={post.slug}
              className="group flex h-full flex-col overflow-hidden p-0 ring-1 ring-navy-950/[0.06] transition hover:shadow-[var(--shadow-soft)] hover:ring-royal-500/20"
            >
              <Link href={`/blog/${post.slug}`} className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/25 focus-visible:ring-offset-2">
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                  {post.imageSrc ? (
                    <Image
                      src={post.imageSrc}
                      alt={blogRelatedCardImageAlt(post)}
                      fill
                      loading="lazy"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                  ) : (
                    <div className={cn("absolute inset-0 bg-gradient-to-br", categoryGradient(post.category))} aria-hidden />
                  )}
                  <div className="absolute left-4 top-4">
                    <Tag variant={tagVariant(post.category)} className="border-white/20 bg-black/30 text-[10px] text-white ring-white/25">
                      {blogCategoryLabels[post.category]}
                    </Tag>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    {post.date} · {post.readMinutes} min
                  </p>
                  <h3 className="mt-2 font-display text-lg tracking-tight text-navy-950 transition group-hover:text-royal-800">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted line-clamp-3">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal-700">
                    Read
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
