"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/ui/cta-banner";
import {
  blogCategoryLabels,
  blogCategoryOrder,
  categoryGradient,
  getFeaturedBlogPost,
  type BlogCategoryId,
  type BlogPostMeta,
} from "@/lib/blog-placeholder";
import { blogCoverImageAlt, blogListingCardImageAlt } from "@/lib/image-seo";
import { waHref } from "@/lib/contact-links";
import { SECTION_Y } from "@/lib/design-system";
import { cn } from "@/lib/utils";
import { DURATION, EASE_OUT, staggerContainer, staggerItem, VIEWPORT_ONCE_LOOSE } from "@/lib/motion-presets";

type SortMode = "recent" | "popular" | "recommended";

function tagVariant(cat: BlogCategoryId): "royal" | "accent" | "muted" {
  if (cat === "board-exams" || cat === "olympiad") return "accent";
  if (cat === "maths-tips" || cat === "aptitude") return "royal";
  return "muted";
}

function sortPool(pool: BlogPostMeta[], mode: SortMode): BlogPostMeta[] {
  const copy = [...pool];
  if (mode === "popular") {
    return copy.sort((a, b) => b.readMinutes - a.readMinutes || (a.date < b.date ? 1 : -1));
  }
  if (mode === "recommended") {
    return copy.filter((p) => p.recommended).sort((a, b) => (a.date < b.date ? 1 : -1));
  }
  return copy.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function BlogCardPremium({ post }: { post: BlogPostMeta }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      whileTap={reduce ? undefined : { scale: 0.992 }}
      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
      className="h-full"
    >
      <Card className="group flex h-full flex-col overflow-hidden p-0 ring-1 ring-navy-950/[0.06] transition hover:shadow-[var(--shadow-soft)] hover:ring-royal-500/25">
        <Link href={`/blog/${post.slug}`} className="block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal-500/25 focus-visible:ring-offset-2">
          <div className={cn("relative aspect-[16/10] overflow-hidden bg-navy-950")}>
            {post.imageSrc ? (
              <Image
                src={post.imageSrc}
                alt={blogListingCardImageAlt(post)}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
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
          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              {post.date} · {post.readMinutes} min read
            </p>
            <h2 className="mt-3 font-display text-xl tracking-tight text-navy-950 transition group-hover:text-royal-800 sm:text-[1.35rem]">
              {post.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-royal-700 transition group-hover:gap-3">
              Read article
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      </Card>
    </motion.article>
  );
}

export function BlogIndexClient({ posts }: { posts: BlogPostMeta[] }) {
  const reduce = useReducedMotion();
  const featured = useMemo(() => getFeaturedBlogPost(), []);
  const pool = useMemo(
    () => posts.filter((p) => (featured ? p.slug !== featured.slug : true)),
    [posts, featured],
  );

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<BlogCategoryId | "all">("all");
  const [sort, setSort] = useState<SortMode>("recent");

  const filtered = useMemo(() => {
    let list = pool;
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          (p.keywords?.some((k) => k.toLowerCase().includes(q)) ?? false),
      );
    }
    return sortPool(list, sort);
  }, [pool, category, query, sort]);

  const [email, setEmail] = useState("");

  const newsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = email.trim()
      ? `Hi Earnest Scholars — please add ${email} to your blog / updates list (from website newsletter form).`
      : "Hi Earnest Scholars — I'd like to receive updates when new maths articles are published.";
    window.open(waHref(body), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {featured ? (
        <section className={cn("bg-gradient-to-b from-white to-navy-50/50", SECTION_Y)}>
          <Container>
            <SectionHeading
              eyebrow="Featured"
              title="Editor’s pick"
              subtitle="One deep read chosen for timeliness and parent relevance—updated as your editorial calendar evolves."
              titleUnderline
            />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: DURATION.section, ease: EASE_OUT }}
              className="mt-12 overflow-hidden rounded-[2rem] border border-navy-950/10 bg-white shadow-[var(--shadow-soft)] ring-1 ring-navy-950/[0.04]"
            >
              <div className="grid lg:grid-cols-12">
                <Link
                  href={`/blog/${featured.slug}`}
                  className="relative block min-h-[240px] bg-navy-950 lg:col-span-5 lg:min-h-[360px]"
                >
                  {featured.imageSrc ? (
                    <Image
                      src={featured.imageSrc}
                      alt={blogCoverImageAlt(featured)}
                      fill
                      priority
                      fetchPriority="high"
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                    />
                  ) : (
                    <div className={cn("absolute inset-0 bg-gradient-to-br", categoryGradient(featured.category))} aria-hidden />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent lg:bg-gradient-to-r" />
                  <div className="absolute bottom-0 left-0 p-8 lg:bottom-auto lg:left-0 lg:top-1/2 lg:-translate-y-1/2 lg:p-10">
                    <Tag variant="accent" className="border-white/20 bg-black/30 text-[11px] text-white ring-white/25">
                      {blogCategoryLabels[featured.category]}
                    </Tag>
                  </div>
                </Link>
                <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7 lg:p-12">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                    {featured.date} · {featured.readMinutes} min read
                  </p>
                  <h2 className="mt-4 font-display text-3xl tracking-tight text-navy-950 sm:text-4xl">
                    <Link href={`/blog/${featured.slug}`} className="transition hover:text-royal-800">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{featured.excerpt}</p>
                  <div className="mt-8">
                    <Button href={`/blog/${featured.slug}`} size="lg" className="gap-2">
                      Read featured article
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>
      ) : null}

      <section id="blog-explore" className={cn("scroll-mt-24 bg-white", SECTION_Y)}>
        <Container>
          <SectionHeading
            eyebrow="Library"
            title="All articles"
            subtitle="Search by topic, filter by category, or switch sorting—built for quick scanning on mobile and deep reading on desktop."
            titleUnderline
          />

          <div className="mt-10 space-y-8 rounded-[1.75rem] border border-navy-950/10 bg-navy-50/40 p-6 ring-1 ring-navy-950/[0.04] sm:p-8">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search titles, topics, keywords…"
                className={cn(
                  "w-full rounded-2xl border-0 bg-white py-3.5 pl-12 pr-4 text-sm font-semibold text-navy-950 shadow-sm",
                  "ring-1 ring-navy-950/10 outline-none transition focus:ring-4 focus:ring-royal-500/20",
                )}
                aria-label="Search blog articles"
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Category</p>
              <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
                <motion.button
                  type="button"
                  role="tab"
                  aria-selected={category === "all"}
                  onClick={() => setCategory("all")}
                  layout
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 28 }}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    category === "all"
                      ? "bg-navy-950 text-white shadow-md"
                      : "bg-white text-navy-950 ring-1 ring-navy-950/10 hover:ring-royal-500/35",
                  )}
                >
                  All
                </motion.button>
                {blogCategoryOrder.map((id) => (
                  <motion.button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={category === id}
                    onClick={() => setCategory(id)}
                    layout
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                      category === id
                        ? "bg-navy-950 text-white shadow-md"
                        : "bg-white text-navy-950 ring-1 ring-navy-950/10 hover:ring-royal-500/35",
                    )}
                  >
                    {blogCategoryLabels[id]}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Sort</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {(
                  [
                    { id: "recent" as const, label: "Recent" },
                    { id: "popular" as const, label: "Popular" },
                    { id: "recommended" as const, label: "Recommended" },
                  ] as const
                ).map((t) => (
                  <motion.button
                    key={t.id}
                    type="button"
                    onClick={() => setSort(t.id)}
                    layout
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 28 }}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                      sort === t.id
                        ? "bg-royal-600 text-white shadow-md ring-1 ring-royal-600/30"
                        : "bg-white text-navy-950 ring-1 ring-navy-950/10 hover:ring-royal-500/35",
                    )}
                  >
                    {t.label}
                    {t.id === "recent" ? <Clock className="h-3.5 w-3.5 opacity-80" aria-hidden /> : null}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="mt-12 text-center text-sm text-muted">
              No articles match your filters. Try clearing search or choosing <strong>All</strong> categories.
            </p>
          ) : (
            <motion.div
              className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              variants={staggerContainer(reduce ? 0 : 0.06)}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT_ONCE_LOOSE}
            >
              {filtered.map((post) => (
                <motion.div key={post.slug} variants={staggerItem}>
                  <BlogCardPremium post={post} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </Container>
      </section>

      <section className={cn("border-y border-navy-950/10 bg-navy-950 py-14 text-white sm:py-16", SECTION_Y)}>
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-royal-200">Stay in the loop</p>
            <h2 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">New articles & programme updates</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              We will route this through WhatsApp for now—swap for Mailchimp/Resend when your email stack is ready.
            </p>
            <form onSubmit={newsletterSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <label className="sr-only" htmlFor="blog-newsletter-email">
                Email (optional)
              </label>
              <input
                id="blog-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email (optional)"
                className="min-w-0 flex-1 rounded-2xl border-0 bg-white/10 px-4 py-3.5 text-sm font-semibold text-white placeholder:text-white/45 ring-1 ring-white/20 outline-none transition focus:ring-4 focus:ring-royal-400/30"
              />
              <Button type="submit" variant="accent" size="lg" className="shrink-0 justify-center">
                Request updates
              </Button>
            </form>
          </div>
        </Container>
      </section>

      <section className={cn("bg-gradient-to-b from-white to-navy-50/40 pb-4", SECTION_Y)}>
        <Container>
          <CtaBanner
            variant="light"
            eyebrow="Apply what you read"
            title="Turn insight into a personalised maths plan"
            description="If an article resonated, the next step is diagnostics—so recommendations match your child’s real level and goals."
            primaryLabel="Book free assessment"
            primaryHref="/assessment"
            secondaryLabel="Browse courses"
            secondaryHref="/courses"
          />
        </Container>
      </section>
    </>
  );
}
