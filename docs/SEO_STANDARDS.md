# SEO, Discovery & Content Engineering Standards — BaliGO Full Platform

> BGO-ARCH-01 consolidated standards. Retains the implemented Sprint 5 SEO foundation and extends it to the
> DB-driven product lifecycle, booking platform, and content publication workflow (AD-19).
> **Scope**: Full platform per AD-13..AD-21 (AD-20 supersedes the former static-only/MVP exclusions); SEO is part
> of the booking/payment/admin platform architecture (`docs/BOOKING_COMMERCE_ARCHITECTURE.md`).
> **Status**: TARGET STANDARDS for Sprints 10–18; existing static-site SEO gates remain active.

## 1. Principles (AD-19)

1. SEO and discovery are built in from the beginning — never deferred.
2. Real, accurate, approved product catalog content is the basis of SEO; never fabricate descriptions, prices,
   itineraries, reviews, ratings, or availability for rankings.
3. Only approved, operationally verified, published content is indexable.
4. Incomplete legal/FAQ/temporary/private pages are `noindex` — **never use `robots.txt` Disallow as a substitute**
   for `noindex` on pages that must remain crawlable so the noindex directive can be discovered.
5. `robots.txt` disallow is reserved for non-content/private paths that should not be crawled at all
   (`/admin/`, `/api/`, `/booking/`, `/trips/`, `/voucher/`, `/offline/`); private pages also send `noindex`.
6. Technical SEO is enforced by automated audits in CI; content quality is enforced by the publication workflow.

## 2. Core Web Vitals & Performance Targets

| Metric | Target |
|--------|--------|
| LCP | ≤ 2.5s |
| CLS | ≤ 0.1 |
| INP | ≤ 200ms (Rule 13; INP replaces FID) |
| Initial page weight | < 500KB gzipped |
| Build/deploy | Green CI; staging/production deploy within minutes |

- Do not blindly lazy-load the hero/LCP image; prioritize it (`fetchpriority="high"`, preload where appropriate).
- Below-the-fold images lazy-loaded; explicit `width`/`height` or aspect-ratio to prevent CLS.
- Public catalog SSR cached at CDN; private/transactional routes never cached publicly.

## 3. URL Strategy & Taxonomy

- **English only** at launch (AD-5); no hreflang needed.
- **Trailing-slash directory format** is canonical (`/tours/`, `/tours/{slug}/`, `/categories/{slug}/`) — matches
  existing canonicals, sitemap, and internal links.
- **Taxonomy single source of truth**: eight approved AD-10 categories (`tours`, `experiences`, `activities`,
  `culinary`, `crafted` label "Workshops & Classes", `retreats`, `mobility`, `hospitality`). Nature remains a
  discovery theme, never a primary product category.
- Product URLs: `/tours/{slug}/`; slug lowercase kebab-case, unique forever; changes after publish require a
  `redirects` entry (301 old → new, no chains).
- Category URLs: `/categories/{slug}/` (LR-15 pending final Owner approval; recommended retained). Only categories
  with ≥1 published product are generated, linked, and indexed.
- Private/utility URLs: `/booking/*`, `/trips/*`, `/voucher/{token}/`, `/admin/*`, `/api/*` — `noindex`, not in
  sitemap, robots disallowed where appropriate; `/404` noindex and excluded.
- Search/filter query parameters: filtered/sorted search result URLs must not create indexable duplicate thin
  pages — canonicalize to base listing or send `noindex` on parameterized results per implementation standard
  (decide in Sprint 10, consistent with M18).
- Redirects managed in `redirects` table; 404 for unknown, 410 for archived-without-replacement where appropriate.

## 4. Product Lifecycle & Indexability (AD-14/AD-19)

| Product state | Public route behavior | Indexability | Sitemap |
|---------------|-----------------------|--------------|---------|
| `DRAFT`, `OPERATIONALLY_VERIFIED`, `OWNER_APPROVED` | 404 (not publicly available) | Not indexable | Excluded |
| `PUBLISHED` | Renders full product page + booking CTA | Indexable | Included |
| `TEMPORARILY_UNAVAILABLE` | Policy decision: either page remains with "temporarily unavailable" (noindex until bookable again) or 404/410; must be consistent, never misleading "Book" CTA | Noindex while unavailable | Excluded |
| `ARCHIVED` | 410 or 301 to approved replacement | Not indexable | Excluded |

- A product is published only after operational verification + Owner approval (see `PRODUCT_DATA_MODEL.md`).
- Category page appears/indexes only when it contains ≥1 `PUBLISHED` product.
- Content pages (`content_pages`: FAQ, privacy, terms, about) are indexable only when `status='PUBLISHED'` and
  `noindex=false`; drafts/incomplete stay noindex and out of sitemap.
- No placeholder/sample products in production builds; staging is entirely noindex and access-protected.

## 5. Metadata & Structured Data

- Every indexable page: unique `<title>` (≤70 chars, pattern `{Page} — BaliGO` / `{Product title} — BaliGO`),
  unique meta description (≤165 chars), `<link rel="canonical">` absolute `https://baligo.tours/...`,
  Open Graph (`og:site_name`, `og:type`, `og:title`, `og:description`, `og:url`, `og:image` with approved
  1200×630 asset), Twitter card meta, `<html lang="en">`.
- `og:type=article` only for editorial content; product pages use `product`/`website` consistent with validation.
- **JSON-LD from real approved DB data only**:
  - Product `TouristTrip` / `Product` + `Offer` (`price`, `priceCurrency: IDR`, `availability`/booking URL) only
    when a real published price exists; never emit fake offers.
  - `BreadcrumbList` matching visible breadcrumbs (Home → Tours → Category → Product).
  - `Organization` + `WebSite` (approved facts only).
  - `FAQPage` only for approved FAQ content; `AggregateRating`/`Review` **only** if genuine verified reviews exist
    — never fabricated.
- Metadata and JSON-LD generated server-side from the published product version; validated automatically
  (schema/JSON parse + required fields) in the SEO audit.
- `og:image` and product images require brand/asset deliverables (M8/M24); fall back to approved brand image only.

## 6. Sitemap & Robots

- **Dynamic sitemap** (`/sitemap-index.xml` / `/sitemap-0.xml` generated from DB + static indexable routes):
  includes only indexable `PUBLISHED` products, non-empty categories, approved published content pages, and
  core pages. Excludes private/transactional/noindex/404 pages.
- Sitemap regenerated/cached and invalidated when products/content are published/unpublished.
- `robots.txt`: allow public pages; disallow `/admin/`, `/api/`, `/booking/`, `/trips/`, `/voucher/`, `/offline/`;
  declare sitemap; **do not disallow** `/faq/`, `/privacy/`, `/terms/` if they carry noindex (crawlers must be able
  to see noindex).
- Automated audit gate (extended `scripts/audit-seo.mjs` / server-rendered audit in CI) verifies:
  unique titles/descriptions/canonicals, canonical ↔ sitemap ↔ noindex consistency, no placeholder content in
  production-bound output, structured-data validity, internal link resolution + trailing-slash canonical form,
  no broken images/assets, no indexable private route.

## 7. Content Quality & Search Intent

- Each published product has: factual unique overview (recommended ≥120 words), highlights, itinerary, duration,
  inclusions/exclusions, meeting/pickup info, pricing, real images with alt text, cancellation policy, FAQ if
  relevant. Written for the guest's search intent (activity + location + date/traveler context) without keyword
  stuffing.
- Category pages include curated intro content (approved) when published; avoid thin duplicate pages.
- Internal linking: header/footer nav, breadcrumbs, related products (curated), category links, contextual links
  from guides/FAQ where approved; every published product reachable within ≤3 clicks from home.
- Image optimization: responsive variants (srcset/sizes), modern formats (WebP/AVIF), explicit dimensions,
  descriptive alt text (required), meaningful filenames, orig images compressed; no placeholder/stock mislabeling.
- Content publication workflow: Content drafts → Operations verifies operational facts → Owner approves →
  Publisher publishes (product/content); editorial copy for static pages follows Owner approval too.
- Never publish unverifiable claims (eco/sustainability/awards/licences), fake urgency/scarcity, or copied
  third-party content/images without rights.

## 8. Booking Flow SEO & Conversion Hygiene

- Booking/status/payment pages are private → `noindex`, no canonical/sitemap, no caching; never block checkout
  from crawl if not needed because they're not linked publicly.
- Product page "Book now" CTA works only for `PUBLISHED` products; inquiry CTA (WhatsApp/email) always works.
- Mobile-first: 44px targets (AD-12), sticky/accessible CTAs, no intrusive modals interrupting content; booking
  flow accessible (WCAG 2.2 AA) and fast on mobile.
- Page experience: avoid layout shifts from late-loading availability widgets/prices; render server-side.

## 9. Analytics, Search Console & Monitoring

- Google Search Console (domain verification prepared Sprint 16, verified on production at Sprint 18) + Bing
  Webmaster; submit sitemap; monitor coverage/errors/Core Web Vitals.
- Analytics: cookieless Cloudflare Web Analytics recommended (D31) — no ad/behavioral tracking; if any additional
  analytics/cookies are later approved, update privacy policy + consent mechanism first.
- Conversion events (if approved): booking request submitted, payment completed, inquiry CTA clicked, WhatsApp
  click — privacy-safe, no PII in URLs/events.
- Weekly SEO monitoring post-launch: index coverage, sitemap status, structured-data errors, 404/5xx, Core Web
  Vitals, top queries/products; monthly content/technical review.
- Rank tracking/backlink tools optional, no PII impact.

## 10. Existing Implementation Retained (Historical)

The current static site already implements: per-page metadata/canonical/OG, `@astrojs/sitemap`,
`scripts/audit-seo.mjs` build gate, `public/robots.txt`, noindex for placeholder FAQ/privacy/terms, JSON-LD for
WebSite/Organization/BreadcrumbList, trailing-slash canonical links, taxonomy single source (`categories.json`),
category pages for non-empty categories, and PWA precache maintenance. These remain until replaced by the
DB-driven implementations above, with no regression in audit coverage.

## 11. Decisions Requiring Confirmation

- [ ] LR-15 category URL pattern `/categories/{slug}/` (recommend approve)
- [ ] `TEMPORARILY_UNAVAILABLE` indexing policy (recommend noindex + maintain page until bookable again, or 404/410 if long-term; decide per case with standard)
- [ ] M18 search/filter query parameter convention and indexability rule
- [ ] M1/M2/M4/M5/M6/M8/M24 final content, legal text, brand assets, product data (production Indexability requires approved content)
- [ ] D31 analytics tool and privacy stance
- [ ] Final indexing policy for launch (index approved catalog/pages only; no pre-launch public staging)

## 12. Cross-References

- `docs/PRODUCT_DATA_MODEL.md` — product fields/lifecycle
- `docs/TECHNICAL_ARCHITECTURE.md` — rendering/routes
- `docs/BOOKING_COMMERCE_ARCHITECTURE.md` — platform
- `docs/SPRINT_PLAN.md` (Sprint 10, 16), `docs/ACCEPTANCE_CRITERIA.md`, `docs/QA_CHECKLIST.md`
- `docs/DECISION_LOG.md` — AD-19, LR-15, D31, M18
