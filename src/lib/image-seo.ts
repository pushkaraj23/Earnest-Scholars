/**
 * Image SEO — Earnest Scholars Math Academy
 *
 * File naming (place files under `public/images/`):
 * - Blog: `blog/{slug}-cover.webp` e.g. `blog/how-to-score-95-plus-ssc-maths-cover.webp` (±1600×900, <200KB target)
 * - Dr. Aryani portrait: canonical `profile.jpeg` (see `siteConfig.drAryaniProfileSrc`; optional `dr-aryani-hero.svg` fallback in hero)
 * - Gallery: `gallery/{category}-{short-description}.webp` e.g. `gallery/classroom-doubt-session-ravet.webp`
 * - Results stories: `results/{slug-or-id}-story.webp` (consent + model release before real faces)
 * - OG default: `og-default.jpg` 1200×630, brand-safe, readable at small previews
 *
 * Alt text: specific, describes subject + context (location/academy), avoids "image1". Decorative gradients stay `aria-hidden`.
 */

import { blogCategoryLabels, type BlogPostMeta } from "@/lib/blog-placeholder";
import type { SuccessStory } from "@/lib/results-page-content";

/** Default Open Graph / social preview asset shape (document for designers). */
export const OG_IMAGE_RECOMMENDED = { width: 1200, height: 630, format: "jpg or webp" as const };

export function blogCoverImageAlt(post: BlogPostMeta): string {
  const custom = post.imageAlt?.trim();
  if (custom) return custom;
  const section = blogCategoryLabels[post.category];
  return `${post.title} — ${section} article cover, Earnest Scholars Math Academy maths blog, Ravet Pune`;
}

/** Blog index grid cards (below the fold vs featured band). */
export function blogListingCardImageAlt(post: BlogPostMeta): string {
  if (post.imageAlt?.trim()) return post.imageAlt.trim();
  const section = blogCategoryLabels[post.category];
  return `Blog listing thumbnail — ${post.title} (${section}), Earnest Scholars maths blog Ravet Pune`;
}

export function resultsSuccessStoryImageAlt(story: SuccessStory): string {
  const custom = story.imageAlt?.trim();
  if (custom) return custom;
  return `${story.title} — ${story.tag} learner outcome story, Earnest Scholars maths coaching, Pune region`;
}

/** Related-posts strip — alt signals relationship to the article the user is reading. */
export function blogRelatedCardImageAlt(post: BlogPostMeta): string {
  if (post.imageAlt?.trim()) return post.imageAlt.trim();
  const section = blogCategoryLabels[post.category];
  return `Related article: ${post.title} — ${section} maths blog, Earnest Scholars Math Academy Ravet Pune`;
}
