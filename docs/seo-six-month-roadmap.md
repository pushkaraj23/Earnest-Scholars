# 6-month SEO roadmap — Earnest Scholars Math Academy

**Purpose:** Build rankings, organic traffic, and **qualified leads** in a controlled sequence after launch—technical base first, then pages and content, then authority and refinement.

**Assumptions:** Site is live on a **single canonical host** (HTTPS, www vs apex resolved), real **NAP** (name, address, phone) and **WhatsApp** where used for business. This roadmap complements `docs/seo-audit-and-roadmap.md` (technical backlog) and `docs/seo-tracking-and-monitoring.md` (events and dashboards).

---

## How to use each month

For every month below:

| Column | Meaning |
|--------|---------|
| **Priority tasks** | Do these in order where dependencies exist; parallelize only when safe. |
| **Expected outcome** | What “good” looks like at month-end—not guarantees, but directionally correct targets. |
| **Dependencies** | What must already be true or what blocks progress. |
| **What to measure** | Minimum viable reporting; expand in GA4 / GSC as properties mature. |

---

## Month 1 — Foundation (technical + local + measurement)

### Priority tasks

1. **Technical setup** — Core Web Vitals baseline (LCP, INP, CLS); fix regressions; ensure no accidental `noindex` on marketing routes; `robots.txt` + `sitemap.xml` submitted in Google Search Console (GSC); Bing Webmaster Tools optional but recommended.
2. **Metadata** — Unique `<title>` and meta description per template (home, hub pages, course pages, blog, contact); Open Graph / Twitter cards; canonical URLs consistent with `siteConfig.url`.
3. **Foundational on-page SEO** — One clear H1 per page; logical H2/H3; primary intent in first screen + first paragraph; internal links from home and nav to money pages (`/courses`, `/assessment`, priority course URLs).
4. **Schema** — Valid JSON-LD for `Organization` / `LocalBusiness` (or `EducationalOrganization` as implemented), sitewide `Person` for Dr. Aryani where applicable, `BlogPosting` + breadcrumbs + FAQ only where content matches the page (see `docs/blog-article-template.md`).
5. **Local SEO setup** — NAP identical across site footer, contact page, and schema; embedded map or clear service area copy if relevant; location pages only if you truly serve them (avoid doorway pages).
6. **Google Business Profile (GBP) readiness** — Claim/verify profile; categories (tutor / education centre as appropriate); hours; phone; website URL = canonical; business description aligned with site; photo set (exterior, interior, teaching); **Q&A** seeded with real parent questions; disable or monitor auto-suggested incorrect attributes.

### Expected outcome

- GSC property verified; sitemap processed without critical errors.
- GBP **verified** and **published** with consistent NAP and website.
- Baseline GA4 + key events documented (`docs/seo-tracking-and-monitoring.md`).
- No major technical blockers to crawling or rendering.

### Dependencies

- Live domain + SSL + redirect rules finalized.
- Real phone numbers and address for schema and GBP (invalid `telephone` must not ship in schema).

### What to measure

- GSC: **indexed pages**, **coverage** issues, impressions (will be low early—trend matters).
- GA4: **sessions** by channel, **engaged sessions**, **key conversions** (form submit, WhatsApp/call clicks if tracked).
- PageSpeed / CrUX or lab LCP for home + `/courses` + one course + one blog URL.
- GBP: **views**, **calls**, **direction requests**, **website clicks** (Insights).

---

## Month 2 — Page depth + internal links + first content wave

### Priority tasks

1. **Course page optimization** — Unique intros per programme; clear outcomes (board / Olympiad / aptitude); syllabus “what you get”; trust blocks (methodology, Dr. Aryani link); FAQ aligned with visible copy; CTAs to diagnostic and contact.
2. **Internal linking** — Hub model: `/courses` → each course; each course → related blog posts and back to assessment; blog posts → relevant courses and `/assessment` (use presets + `resourceLinks` per `docs/blog-article-template.md`).
3. **Image SEO** — WebP/AVIF heroes; descriptive filenames; `alt` text that describes the learning context, not keyword stuffing; consistent aspect ratios for social previews where posts use `imageSrc`.
4. **FAQ SEO** — One FAQ block per major template where answers are **specific**; FAQ schema only if every question is on-page; avoid duplicate thin FAQs across URLs.
5. **First blog batch** — **4–6** articles targeting **clear intents** (e.g. SSC revision architecture, Class 8 foundation, Olympiad habits, scholarship pacing, parent anxiety, aptitude accuracy-first). Each with `deck`/`excerpt`, optional cover, and internal links block populated.

### Expected outcome

- Course URLs show **distinct** titles/descriptions in SERP previews.
- Site-wide internal link graph points crawlers and users toward **diagnostic** and **top courses**.
- First indexed long-tail queries appear in GSC for blog and course pages (often long-tail first).

### Dependencies

- Month 1 indexing and GBP live (reviews come in Month 3, but profile must exist).
- Editorial calendar and author time for batch 1.

### What to measure

- GSC: impressions/clicks by **page** and **query**; average position for branded vs non-branded.
- GA4: landing pages from **Organic Search**; scroll / engagement on blog if tracked.
- Conversion rate from organic sessions to **lead actions** (absolute numbers will be small—watch **rate** and **trend**).

---

## Month 3 — Scale content + local relevance + trust

### Priority tasks

1. **Blog expansion** — **+4–6** posts; start **mini-clusters** (e.g. board revision calendar + mistake hygiene + mock spacing) with cross-links and consistent author voice.
2. **Local content** — **1–2** pieces explicitly for **Pune / Ravet** intent (commute, batch timing, “how we communicate progress”) without spamming city names; link to contact and GBP-relevant landing behavior.
3. **Trust pages optimization** — `/about`, `/dr-aryani`, `/results`, `/testimonials`: clear proof, specificity (outcomes, process), updated dates where “last reviewed” is claimed; schema where it reflects visible content.
4. **Review collection strategy** — Post-diagnostic or milestone **SMS/WhatsApp** template asking for Google review; train staff on **policy-compliant** requests (no incentives for positive reviews); respond to all GBP reviews within a few days.

### Expected outcome

- **Steady publishing rhythm** (e.g. 1–2 posts/week equivalent in batching).
- GBP **review velocity** increases; trust pages support **branded + “near me”** queries.
- More **long-tail** coverage in GSC for parent- and student-intent queries.

### Dependencies

- Operational bandwidth to request reviews and reply.
- Permissions to publish location-specific claims (only what is true).

### What to measure

- GBP: review count, rating distribution, **review keywords** in customer language.
- GSC: growth in **queries** and **pages** with impressions; filter “pune”, “ravet”, “class 10”, etc.
- GA4: organic sessions to `/assessment` and contact events.

---

## Month 4 — Refresh, CTR, and justified new URLs

### Priority tasks

1. **Content refresh** — Update top 5 URLs by impressions with stronger intros, FAQs, internal links, and “last updated” where honest; fix **title/description** mismatch if CTR is poor vs position.
2. **CTR optimization** — Rewrite meta titles for **clarity + intent** (numbers, level, outcome); test one variant per week on high-impression pages; align H1 and title without keyword stuffing.
3. **New long-tail landing pages (if justified)** — Add **only** when GSC shows repeated queries with no good landing page, or clear paid/organic demand (e.g. “SSC maths Ravet”, “Olympiad foundation Class 7”) **and** you can deliver **unique** copy and a real CTA—not thin duplicates of `/courses`.

### Expected outcome

- Improved **CTR** from same average positions on refreshed URLs.
- 0–3 **new** high-quality landing pages live (quality over count).

### Dependencies

- **8–12 weeks** of GSC data to prioritize refresh targets.
- Legal/brand approval for new page claims.

### What to measure

- GSC: **CTR** by page; impressions vs clicks before/after rewrites (annotate in GSC or a simple changelog).
- Bounce rate / engaged sessions on refreshed URLs (GA4).
- Lead volume from **new** landing pages specifically (UTM or landing page segment).

---

## Month 5 — Authority + location signals + clusters

### Priority tasks

1. **Authority building** — **Digital PR / partnerships**: local schools, parent associations, scholarship fair listings, guest posts on reputable local/education sites; **one** high-quality external link beats many spammy directories.
2. **Location signal strengthening** — Consistent citations (same NAP) on **legitimate** directories; local event participation pages or recaps (with photos, real dates); optional: **one** strong “service area” or city page if it adds value beyond GBP.
3. **Blog cluster expansion** — Complete **one cluster per pillar** (board / competitive / aptitude / parent guidance): hub-style index section on `/blog` or pillar page + 6–10 interlinked articles with shared glossary and FAQ patterns.

### Expected outcome

- Referring domains and **quality** backlinks increase slowly but measurably.
- Stronger **local pack** relevance for branded + category searches where GBP competes.
- Clusters rank as a **group** (multiple URLs winning impressions for related queries).

### Dependencies

- Relationships and time for outreach (often the bottleneck).
- No conflicting NAP on old listings—audit and fix first.

### What to measure

- GSC: **links** report (Google’s view), impressions for cluster URLs.
- Third-party: Ahrefs/Semrush/Moz **referring domains** (if subscribed)—track monthly.
- GBP: local pack ranking for 5–10 tracked queries (manual incognito checks + tools if used).

---

## Month 6 — Review, gaps, and conversion from SEO traffic

### Priority tasks

1. **Performance review** — Compare Months 1–6: traffic, rankings (GSC buckets), Core Web Vitals, indexation, crawl errors; document wins and losses.
2. **Ranking review** — Top 20 queries and top 20 landing pages; identify **striking distance** keywords (position 11–20) for targeted on-page improvements.
3. **Content gap fill** — Map queries with impressions but **no satisfying page**; schedule articles or FAQ expansions; deprioritize zero-impression vanity topics.
4. **Conversion optimization from SEO traffic** — A/B or sequential tests on **headline + first screen** of `/assessment` and key course pages; shorten forms; strengthen **trust** above the fold for cold organic visitors; align WhatsApp prefills with article/campaign context.

### Expected outcome

- A written **6-month retrospective** with data and next 90-day plan.
- Measurable improvement in **organic → lead** conversion efficiency—not just traffic.
- Backlog of content and technical tasks for **Months 7–9** prioritized by impact/effort.

### Dependencies

- Enough volume for meaningful conversion analysis (if traffic is still low, extend test windows and focus on top-of-funnel + GBP).

### What to measure

- Full-funnel: organic sessions → **micro-conversions** (scroll, FAQ expand) → **macro** (form, call, WhatsApp).
- Cost per lead from organic (internal): time + tools + content cost vs leads attributed.
- Revenue / enrolment outcomes if CRM ties exist (even simple spreadsheet attribution).

---

## Cross-cutting success metrics (rolling)

| Area | KPI examples |
|------|----------------|
| Visibility | GSC impressions/clicks, branded vs non-branded split |
| Relevance | Average position on target query set (manual list of ~30 terms) |
| Local | GBP actions, review count/rating, local pack presence |
| Authority | Quality referring domains, linked brand mentions |
| Leads | Organic-assisted form/WhatsApp/call, diagnostic bookings |
| Experience | LCP/INP/CLS, mobile usability in GSC |

---

## Risk register (short)

- **Thin location pages** — Hurts trust and can trigger quality issues; prefer one strong local story + GBP.
- **FAQ schema mismatch** — Only schema what users see (`articleFaqs` / visible accordion).
- **Over-optimizing titles** — CTR can drop if titles read as spam; keep human-readable.
- **Stale NAP** — Any rebrand or phone change must update site, schema, GBP, and top citations same week.

---

## Suggested operating rhythm

- **Weekly:** Publish or update content; check GSC coverage and GA4 organic landing pages; respond to GBP reviews.
- **Monthly:** Rankings/export snapshot; internal link pass on new posts; one technical health check (redirects, 404s, schema validation).
- **Quarterly:** Full roadmap review (this document), competitor SERP check for Pune maths / board tutoring intents, refresh top URLs.

---

*Document version: initial. Owner: marketing + technical lead. Next review: end of Month 3 and Month 6.*
