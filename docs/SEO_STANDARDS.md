# SEO & Performance Standards — BaliGO Pre-Launch Website

> Sprint 0 planning document. SEO meta tags, performance optimization, and polish requirements.
> §2–§5 document the implemented SEO strategy (BGO-S5-CONTENT-SEO-03, S5-2/S5-3/S5-4).

## 1. Core Web Vitals (Target)
- LCP ≤ 2.5s
- CLS ≤ 0.1
- **INP ≤ 200ms** (Core Web Vitals target; INP replaces FID metric)

## 2. SEO Meta Tags (implemented)
- Every page: `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph tags (`og:site_name`, `og:type`, `og:title`, `og:description`, `og:url`), `<html lang="en">` (AD-5) — rendered by `BaseLayout.astro`.
- **Title pattern**: `{Page} — BaliGO`; `{Tour title} — BaliGO` on tour detail. Unique per page, ≤ 70 chars.
- **Meta description**: unique per page, ≤ 165 chars (budget 155; tour detail descriptions are derived from the body's first prose paragraph, truncated at a word boundary).
- **Canonical URL**: absolute `https://baligo.tours/...` built from `Astro.url.pathname` + `site` in `astro.config.mjs`. Trailing-slash directory format (see `SITEMAP.md` §4) — canonical, sitemap entries, and internal links all use the same form.
- **og:type**: `website` everywhere except tour detail (`article`).
- **og:image**: pending brand assets (M8) — not emitted until assets exist.
- Per-page SEO meta tags (S5-2): ✅ implemented on all 14 built pages.

## 3. Sitemap & Robots (implemented)
- `sitemap-index.xml` + `sitemap-0.xml` generated at build via `@astrojs/sitemap` (S5-3): ✅.
- `robots.txt` is a static `public/robots.txt` (not build-generated) (S5-4): ✅ — allows all public pages, **disallows `/offline/`** (service-worker fallback utility page, not a public landing page), and declares the sitemap.
- Sitemap contains **only indexable public URLs**: `/404`, `/faq`, `/privacy`, `/terms` are filtered out (`astro.config.mjs` sitemap `filter`). Category landing pages with zero tours are not built at all (see §4), so they never appear as thin empty pages.
- `scripts/audit-seo.mjs` (chained into `npm run build`) enforces sitemap↔noindex↔coverage consistency on every build — a mismatch fails the build. Since BGO-S5-PERF-04 it also enforces **canonical URL-form consistency for every internal reference**: each internal href/src must match the canonical form of the file it resolves to (directory routes end with `/`, bare files do not) — missing trailing slashes fail the build.

## 4. URL & Taxonomy Strategy (implemented)
- **Approved taxonomy single source of truth**: `src/content/categories.json` (8 approved AD-10 categories: slug, displayLabel, filterChipLabel, description; `crafted` slug keeps the customer-facing label "Workshops & Classes"; `nature` listed under `proposedThemes` only — proposed, not approved). `content.config.ts` derives the zod `category` enum from this file; FilterBar labels, category pages, tour card labels, and breadcrumbs all import the same file. `public/scripts/tour-filter.js` keeps a label→slug map for client-side filtering (must stay in sync — documented in both files).
- **Category landing pages**: `/categories/{slug}/` — emitted only for categories with ≥ 1 tour (`src/pages/categories/[slug].astro`). Empty categories are neither built, linked, nor indexed; they appear automatically when the Product Owner adds tours to them. **This URL pattern is NEW relative to the approved `SITEMAP.md` page inventory — PO review of the pattern is pending.**
- **Slug validation**: tour frontmatter `slug` (optional, kebab-case regex in schema) must match the filename-derived slug — enforced in `getStaticPaths` (`src/pages/tours/[slug].astro`); a mismatch fails the build.
- **Trailing slashes**: build format is Astro `directory` → `/tours/` etc. (SITEMAP.md §4 originally said "no trailing slashes"; the actual adopted convention is trailing-slash directory format, consistent across canonical, sitemap, and internal links).

## 5. Noindex Policy (implemented)
Placeholder/utility pages must not be indexed or listed in the sitemap:
- `/faq`, `/privacy`, `/terms` — placeholder shells pending PO content (M4/M5/M6) → `<meta name="robots" content="noindex">` via the `noindex` layout prop; excluded from the sitemap. When the PO approves final content, remove the `noindex` prop **and** the sitemap filter entry for that path.
- `/404` — utility error page (Cloudflare Pages serves `404.html` with a 404 status); `noindex` + excluded from the sitemap.
- `/offline/` — robots.txt `Disallow` (utility fallback page; not in the sitemap, no indexing metadata required — the build audit skips robots-disallowed pages).

## 6. Structured Data (implemented)
- schema.org JSON-LD via the `schema` layout prop, rendered as inline `application/ld+json` data blocks:
  - Home: `WebSite` + `Organization` (name, URL, descriptor — approved facts only, no invented business data).
  - Tour detail + category pages: `BreadcrumbList` matching the visible breadcrumb (Home → Tours → {Category} → {Page}).
  - No `Product`/`TouristTrip` schema yet — offers/prices would require approved product data ("Contact for pricing" is not a schema-valid offer); revisit with M2 content.
- **CSP interplay**: inline JSON-LD blocks are subject to `script-src`. `scripts/update-csp-hashes.mjs` (BGO-S5-QA-02) hashes every inline payload in `dist/` and injects `sha256-…` sources into `dist/_headers` — JSON-LD payloads are covered automatically. Browser-verified: 0 CSP violations with JSON-LD present (BGO-S5-CONTENT-SEO-03 harness, 25/25 assertions).

## 7. Internal Linking (implemented)
- Header: logo → Home; desktop nav → About, Tours, Contact.
- Footer (all pages): Home, Tours, About, Contact, FAQ, Privacy Policy, Terms of Service (per `SITEMAP.md` §5 linking strategy).
- Home: CTA → Tours/About; Featured Tours grid (cards → tour detail); Browse by Category (→ category pages that exist).
- Tours listing: cards → tour detail; Browse by Category section; FilterBar chips remain client-side (not links).
- Tour detail: visible breadcrumb (Home / Tours / Category / Tour) with category link → category page; Related Tours; Send Inquiry → Contact.
- Tour cards: Category label links to the category landing page.
- `scripts/audit-seo.mjs` verifies all internal href/src references resolve to built files (291 references, 0 broken) on every build.

## 8. Performance Audit (pending)
- Lighthouse scores meet targets (S5-5): LCP < 2.5s, CLS < 0.1, **INP ≤ 200ms** — NOT VERIFIED (no Lighthouse audit run).
- **Accessibility audit: WCAG 2.2 AA approved target (D16)** (S5-6) — full audit pending.

## 9. PWA Installation Prompt
- Install prompt **NOT** required on every browser or device (Rule 13).
- PWA remains an approved product requirement; implementation details pending.

## 10. CSP & Caching
- CSP headers via Cloudflare Pages `_headers` — configured and locally verified; deployed behavior pending (no deployment authorized).
- Caching strategy — **explicitly pending**.

## 11. Cross-References
- SITEMAP.md §1/§4/§5, ACCEPTANCE_CRITERIA.md S5-2/S5-3/S5-5, DEVELOPMENT_STANDARDS.md §6, QA_CHECKLIST.md (Sprint 5 validation results).

## 12. Decisions Requiring Confirmation
- [ ] Category landing-page URL pattern `/categories/{slug}/` — implemented; PO review pending (new URLs not in the approved Sprint 1 sitemap inventory).
- [ ] og:image per page (pending brand assets — M8).
- [ ] Pre-launch indexing policy: site is currently fully crawlable (`Allow: /` + sitemap) despite being pre-launch with sample content — confirm whether the PO wants a `noindex` until launch.
- [ ] Whether to implement caching (pending).
- [ ] Whether to register a PWA service worker (approved, details pending).
- [ ] Final marketing copy for all meta descriptions (current copy is structural, factual, and marked pre-launch; M1/M2).
