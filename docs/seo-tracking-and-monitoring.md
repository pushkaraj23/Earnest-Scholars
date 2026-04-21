# SEO tracking & monitoring — Earnest Scholars Math Academy

Practical setup for **Google Search Console (GSC)**, **Google Analytics 4 (GA4)**, event tracking, and **post-launch** SEO checks.  
Code references: `src/components/seo/ga4-script.tsx`, `src/lib/analytics/*`, `src/components/analytics/*`, `src/app/layout.tsx` (Search Console meta).

---

## 1. Google Search Console readiness

| Step | Action |
|------|--------|
| Property | Add **Domain** property (`earnestscholars.com` or your apex) *or* **URL-prefix** (`https://www.…`) — match how the live site resolves (single canonical host). |
| Verification | Set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in production env → outputs `<meta name="google-site-verification" …>` from `src/app/layout.tsx`. Alternatively use DNS TXT in GSC. |
| Sitemaps | Submit `https://<your-domain>/sitemap.xml` in GSC → **Sitemaps**. |
| Ownership | Link GSC ↔ GA4 (GA4 Admin → Product links) for combined reporting. |
| Users | Grant owner/full user to stakeholders; use least privilege for agencies. |

---

## 2. Google Analytics 4 readiness

| Step | Action |
|------|--------|
| Property & stream | Create GA4 property → **Web** data stream → copy **Measurement ID** (`G-XXXXXXXX`). |
| Env | Set `NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXX` in **production** only (omit on staging to avoid noise). |
| Implementation | Site loads `Ga4Script` + `Ga4ClickBridge` from `src/app/(marketing)/layout.tsx`. Stub `gtag` is `beforeInteractive`; library loads `lazyOnload`. |
| IP | `anonymize_ip: true` is set in `ga4-script.tsx`. |
| Enhanced measurement | In GA4 **Admin → Data streams → Enhanced measurement**, enable **Page views**, **Scrolls** (90%), **Outbound clicks**, **Site search** only if you add `/search`. |
| Conversions | Mark **`generate_lead`** as a **Key event** (conversion). Optionally key `click_whatsapp`, `click_to_call`, `select_cta`. |
| Custom definitions | Register **Custom dimensions** (event-scoped) for: `form_id`, `cta_id`, `placement`, `content_id`, `method` — match param names sent from the site (snake_case). |
| Data retention | Set **Data retention** (e.g. 14 months) per policy. |
| BigQuery | Optional: link **BigQuery** export for long-term SEO + CRM joins. |

---

## 3. Event tracking opportunities (roadmap)

Already implemented in code:

| Event | When | Params (examples) |
|-------|------|---------------------|
| `generate_lead` | Assessment form valid submit; contact form WhatsApp submit | `form_id`, `method`, `subject_focus`, `class_level`, `page_path`, `page_title` |
| `click_whatsapp` | Sticky bar, FAB, hero WhatsApp CTA | `placement`, `cta_id`, `link_url` |
| `click_to_call` | Sticky bar, FAB, hero call CTA | same |
| `select_cta` | Sticky internal links, FAB diagnostic, hero “Book assessment” | `cta_id`, `cta_label`, `placement`, `link_type` |
| `share` | Blog share / copy / WA share chips | `method`, `content_id`, `link_url` |
| `blog_scroll_depth` | Article scroll 50% / 90% once | `percent_scrolled`, `content_id`, `page_title` |

**Next implementations (recommended):**

- **`view_item` / `select_item`** on course cards with `item_id` = course slug.
- **`file_download`** when you add PDF brochures / syllabus downloads.
- **`phone_click`** on `tel:` in footer / contact cards (if not already covered — duplicate with sticky is OK; filter by `placement` in reports).
- **Server-side** lead tagging when you replace WhatsApp-only forms with API → use **Measurement Protocol** for deduplicated `generate_lead`.

**Pattern for new CTAs:** use `Button` `ga={{ event, ctaId, placement, … }}` (see `src/components/sections/home/hero.tsx`) or call `sendGa4Event()` from client handlers.

---

## 4. Enquiry / form submission tracking

- **Assessment:** `AssessmentForm` → `generate_lead` with `form_id: assessment_registration`, `method: whatsapp | call | email`, plus `subject_focus`, `class_level`.
- **Contact:** `ContactEnquiryForm` → `generate_lead` with `form_id: contact_whatsapp_enquiry`, `method: whatsapp`, `placement: contact_page`.

**Attribution:** every event auto-adds `page_path` and `page_title` in `sendGa4Event` where possible — use GA4 **Landing page** + **Session source/medium** for channel attribution.

---

## 5. WhatsApp & 6. Call click tracking

- **Sticky bar:** `sticky-cta.tsx` → `click_whatsapp` / `click_to_call` / `select_cta` by link type.
- **FAB:** `floating-lead-actions.tsx` → same events, `placement: fab`.

---

## 7. CTA button tracking

- **Delegated:** `Ga4ClickBridge` listens for `[data-ga-event]` on any link (including `Button` with `ga={…}`).
- **Example:** Home hero primary/secondary CTAs use `ga={{ event: GA4_EVENTS.selectCta | clickWhatsapp | clickToCall, … }}`.

---

## 8. Blog engagement tracking

- **Scroll depth:** `BlogEngagementTracker` on `/blog/[slug]` → custom `blog_scroll_depth` at **50%** and **90%** (once each).
- **Share:** `BlogArticleShareClient` → `share` with `method: web_share | copy_link | whatsapp_prefill` and `content_id` = slug.

Enable GA4 **Enhanced scroll** to compare with native 90% behaviour.

---

## 9. Page-level lead attribution readiness

| Mechanism | Use |
|-----------|-----|
| GA4 default | `page_location`, `page_referrer`, `session_source`, `session_medium`, `landing_page`. |
| Custom params | Always send `placement`, `cta_id`, `form_id` from the site (already on key events). |
| UTM | Add `?utm_source=…&utm_medium=…&utm_campaign=…` to paid / email / WhatsApp broadcast links; GA4 picks them up automatically. |
| GSC | Query/page dimensions show **organic landing queries**; join manually with GA4 landing page in Looker Studio or Sheets export. |
| Future | **GBRAID/WBRAID** / Google Ads clicks — only if you run Ads. |

---

## 10. Key SEO KPIs to monitor after launch (first 4–8 weeks)

**Search Console**

- **Total impressions / clicks** (whole property + filter `/blog`, `/courses`).
- **Average position** for branded vs non-branded queries (separate saved filters).
- **Top queries** gaining impressions without clicks → title/meta tuning.
- **Pages with declining clicks** week-over-week.

**GA4**

- **Organic sessions** (default channel group).
- **Key events:** `generate_lead` count and **conversion rate** by `landing_page` + `session_source`.
- **Engagement rate** on blog vs commercial URLs.
- **Events per session** on `/assessment`, `/contact`.

**Business**

- Qualified enquiries / week vs **generate_lead** (validate tracking completeness).

---

# Post-launch SEO monitoring checklist

Run **weekly** for the first month, then **monthly**.

## Indexing & coverage

- [ ] GSC **Pages** → valid / indexed vs excluded (soft 404, duplicate, crawled not indexed).
- [ ] Spot-check important URLs with **URL Inspection** (live URL).
- [ ] New blog posts: request indexing after publish (optional; crawl usually follows sitemap).

## Sitemap

- [ ] `https://<domain>/sitemap.xml` loads, returns **200**, lists all public routes.
- [ ] GSC sitemap status = **Success**; fix errors if any.

## Metadata

- [ ] Spot-check `/`, `/courses`, `/courses/[slug]`, `/blog/[slug]`, `/assessment`, `/contact` — unique `<title>`, meta description, canonical.
- [ ] OG / Twitter cards in **Rich Results Test** or Facebook Debugger for share previews.

## Broken links & UX

- [ ] Run crawler (Screaming Frog, Sitebulb, or Cloudflare) — fix **4xx/5xx** internal links.
- [ ] External links to institutes/partners still valid.

## Ranking & landing pages

- [ ] GSC **Performance** → filter **Search type: Web** → export top **landing pages** + queries.
- [ ] Compare **MoM** clicks/impressions for money pages: home, top courses, assessment.

## CTR opportunities

- [ ] Sort by **impressions DESC**, **CTR low** — improve title + meta (clear benefit, location, intent).
- [ ] **Rich results** where applicable (FAQ schema already on several templates — validate in Rich Results Test).

## High-impression, low-click pages

- [ ] Identify URLs with **high impressions, position 6–15, CTR &lt; 2%** — test new titles (still honest, non-clickbait).
- [ ] Check **mobile SERP preview** (title truncation).

## Content updates

- [ ] Blog posts with traffic but **high bounce / low engagement** in GA4 → refresh intro, FAQs, internal links to `/assessment` and relevant courses.
- [ ] **Stale dates** in articles — update “last reviewed” where facts change.
- [ ] Add internal links from new blogs to **pillar** course pages.

## Technical regression

- [ ] **Core Web Vitals** (CrUX / PageSpeed) on `/` and `/blog/[slug]`.
- [ ] **robots.txt** allows crawling; no accidental `noindex` on production.

---

## Quick reference — environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID` | GA4 Measurement ID |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | GSC HTML meta verification token |

---

## Files touched by this implementation

- `src/lib/analytics/ga4-events.ts` — event name + param constants  
- `src/lib/analytics/send-ga4-event.ts` — `sendGa4Event()`  
- `src/components/seo/ga4-script.tsx` — stub + lazy load  
- `src/components/analytics/ga4-click-bridge.tsx` — delegated `data-ga-*` clicks  
- `src/components/analytics/blog-engagement-tracker.tsx` — scroll milestones  
- `src/components/ui/button.tsx` — optional `ga` prop  
- `src/components/forms/assessment-form.tsx`, `contact-enquiry-form.tsx`  
- `src/components/layout/sticky-cta.tsx`, `ui/floating-lead-actions.tsx`  
- `src/components/sections/home/hero.tsx`  
- `src/components/blog/article/blog-article-share-client.tsx`  
- `src/app/(marketing)/layout.tsx`, `blog/[slug]/page.tsx`
