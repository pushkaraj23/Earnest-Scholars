# Blog article template — Earnest Scholars Math Academy

Editorial and SEO checklist for long-form articles. The live template composes: **hero (H1 + optional deck + excerpt + share + cover)** → **body (prose + mid-article CTA)** → **internal links** → **FAQ** → **author credibility** → **related posts** → **related programmes** → **closing CTA + footer nav**.

---

## Title & H1

- **One H1** per URL; it must match the article promise (same string as `title` in `BlogPostMeta`).
- Front-load the primary intent (exam, level, outcome). Avoid empty superlatives (“ultimate”, “amazing”).
- Target **~45–65 characters** where possible so the SERP title is not truncated mid-thought.
- See `BLOG_TITLE_PATTERNS` in `src/lib/blog-article-template.ts`.

---

## Subtitle / intro pattern

| Field | Role | Guidance |
|--------|------|------------|
| `deck` | Optional **dek** under H1 | One sentence, outcome-led; distinct angle from `excerpt`. Rendered in hero; emitted as `alternativeHeadline` in BlogPosting JSON-LD. |
| `excerpt` | **Meta description + hero intro** | 1–2 sentences: who it’s for, what they’ll leave with. Used for OG/Twitter description and `description` in schema. |

---

## Heading hierarchy (in-body)

- **H2**: major sections; add stable `id` for deep links and future table of contents (e.g. `id="mistake-hygiene"`).
- **H3**: only under the preceding H2; do not skip from H2 to H4.
- Never add a second H1 in the body component.

Constants: `BLOG_HEADING_HIERARCHY` in `src/lib/blog-article-template.ts`.

---

## Featured image

- Prefer **WebP** (or AVIF), **~1600×900** (≈16:9), under **~200 KB** after compression where feasible.
- Path: `public/...`; set `imageSrc` on the post (e.g. `/images/blog/{slug}-cover.webp`).
- Set **`imageAlt`** when the default heuristic in `blogCoverImageAlt()` is not specific enough; describe the *concept*, not “image of”.
- Hero uses `priority` / `fetchPriority="high"` for LCP—avoid huge originals.

---

## Internal links block

- **Automatic**: `mergedResourceLinksForPost(post)` merges **post-specific** `resourceLinks` (first, deduped) with **category presets** in `src/lib/blog-article-template.ts`.
- **Manual**: add `resourceLinks` on `BlogPostMeta` with `{ href, label, description? }`. Labels must read as **sentence case titles**, not “click here”.
- Section `#further-reading` — good target for in-body “jump” links when useful.

---

## FAQ block

- Default FAQs live in `src/lib/blog-article-faq-content.ts` and feed both **UI** and **FAQPage** JSON-LD via `articleFaqPairsForPost`.
- **Per-article override**: set `articleFaqs: [{ question, answer }]` on the post. **Rule:** JSON-LD must match **exactly** what is visible (Google policy). Do not add schema-only FAQs.
- Section `#article-faq`.

---

## CTA blocks

1. **Mid-article** (inside body): soft conversion after value.
2. **Closing** (`BlogArticleClosing`): primary **CtaBanner** (diagnostic, WhatsApp, call) + discussion card + keyword chips + footer nav.

---

## Author credibility

- `BlogArticleAuthorBox`: E-E-A-T copy, credentials, links to `/dr-aryani` and `/about`.
- Semantic: `<aside id="article-author" aria-labelledby="article-author-heading">`.

---

## Related posts & programmes

- **Related posts**: `getRelatedBlogPosts` — keep sibling topics aligned for session depth.
- **Related programmes**: category-driven hub links after related posts.

---

## Schema readiness

`blogArticleJsonLdDocument` (`src/lib/seo/schema/blog-article-graph.ts`) emits:

- **BlogPosting** (`headline`, `description`, dates, `author` @id, `publisher` @id, `articleSection`, `keywords`, `image`, optional `alternativeHeadline` from `deck`).
- **BreadcrumbList**
- **FAQPage** only when FAQ pairs are non-empty; pairs from `articleFaqPairsForPost(post)`.

Sitewide **Person** graph resolves author `@id`.

---

## Shareability

- Hero + sticky rail share components use canonical URL and title.
- Strong `title` + `excerpt` improve link previews; **og:image** from `imageSrc` when set.
- Meaningful **H2 ids** improve pasted deep links (`...#mistake-hygiene`).

---

## Semantic content flow (implementation order)

1. `<article>` page shell  
2. `<header>` — `BlogArticleHero`  
3. Main column: body → `#further-reading` → `#article-faq` → `#article-author`  
4. Aside: sticky share / secondary CTA  
5. `BlogRelatedPosts`  
6. `BlogArticleRelatedProgrammes`  
7. Closing CTA section  

---

## Code touchpoints

| Concern | Location |
|---------|-----------|
| Post shape (`deck`, `resourceLinks`, `articleFaqs`, images) | `src/lib/blog-placeholder.ts` |
| FAQ + resource resolution, title/heading hints | `src/lib/blog-article-template.ts` |
| Default FAQ copy | `src/lib/blog-article-faq-content.ts` |
| Article JSON-LD | `src/lib/seo/schema/blog-article-graph.ts` |
| Page composition | `src/app/(marketing)/blog/[slug]/page.tsx` |

---

## Pre-publish checklist

- [ ] H1 = title; deck (if any) ≠ duplicate of excerpt  
- [ ] H2s have ids; hierarchy H2 → H3 only  
- [ ] Cover image size/format/alt  
- [ ] `articleFaqs` override matches accordion text exactly  
- [ ] `resourceLinks` point to live routes; no orphan slugs  
- [ ] Primary keyword appears naturally in title, first paragraph, one H2  
