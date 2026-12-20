# SEO & Performance Standards — BaliGO Pre-Launch Website

> Sprint 0 planning document. SEO meta tags, performance optimization, and polish requirements.

## 1. Core Web Vitals (Target)
- LCP ≤ 2.5s
- CLS ≤ 0.1
- **INP ≤ 200ms** (Core Web Vitals target; INP replaces FID metric)

## 2. SEO Meta Tags
- Every page: `<title>`, `<meta description>`, Open Graph tags.
- Per-page SEO meta tags (S5-2).

## 3. Sitemap & Robots
- `sitemap.xml` generated via `astro build`.
- `robots.txt` generated via `astro build`.
- Sitemap and robots.txt generated (S5-3, S5-4).

## 4. Performance Audit
- Lighthouse scores meet targets (S5-5): LCP < 2.5s, CLS < 0.1.
- **Accessibility audit: WCAG 2.2 AA approved target (D16)** (S5-6).

## 5. PWA Installation Prompt
- Install prompt **NOT** required on every browser or device (Rule 13).
- PWA remains an approved product requirement; implementation details pending.

## 6. CSP & Caching
- CSP headers via Cloudflare Pages `_headers` — **explicitly pending**.
- Caching strategy — **explicitly pending**.

## 7. Cross-References
- SITEMAP.md §6, ACCEPTANCE_CRITERIA.md S5-2/S5-3/S5-5, DEVELOPMENT_STANDARDS.md §6.

## 8. Decisions Requiring Confirmation
- [ ] Whether to implement caching (pending).
- [ ] Whether to register a PWA service worker (approved, details pending).
- [ ] Open Graph tags per page (pending).