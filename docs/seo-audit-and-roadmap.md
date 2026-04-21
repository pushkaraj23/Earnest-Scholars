# SEO audit summary & execution roadmap — Earnest Scholars Math Academy

This document complements the live codebase. **Highest-priority technical fixes** from the latest audit are implemented in:

- `src/lib/seo/schema/contact-fields.ts` + `global-graph.ts` — valid `telephone` in LocalBusiness schema only when real numbers exist.
- `src/app/sitemap.ts` + `src/lib/seo/sitemap-dates.ts` — stable `lastModified` (no fake “everything changed today” on static deploys).
- `src/lib/seo/schema/blog-listing.ts` — blog index JSON-LD as `@graph` with **BreadcrumbList** + **author** `@id` on listed posts.
- `src/lib/site-config.ts` — nav label **Blog** (singular) for consistency with `/blog`.

Full narrative audit, priorities, and backlog live in the project **SEO / strategy response** (chat) and in `docs/seo-tracking-and-monitoring.md` for measurement.

### Implementation order (recommended)

1. **Launch blockers** — real `phoneDisplay` / `phoneE164`, real `socialLinks` URLs, `og-default.jpg` live, single canonical host (www vs apex + HTTPS).
2. **GSC + GA4** — verification, sitemap submit, conversions (`docs/seo-tracking-and-monitoring.md`).
3. **Content** — replace blog placeholders; add `imageSrc` + WebP covers per `src/lib/image-seo.ts`.
4. **Internal links** — course ↔ blog pairs from GSC query data.
5. **Programmatic expansion** — new slugs from CMS with stable `lastModified`.

### Quick wins (non-code)

- Google Business Profile aligned with `addressLine`, hours, phone, website URL.
- Whatsapp Business profile + click-to-chat links with UTM on campaigns.

### Medium-term

- `Course` + `ItemList` on `/courses` hub; `HowTo` only where steps are visible on-page.
- Server-side lead endpoint + Measurement Protocol for deduped `generate_lead`.

### Long-term

- Topic clusters (board / Olympiad / aptitude) with hub pages and FAQ refresh cycles.
- Earned links: local `.edu` partnerships, parent associations, scholarship directories.
