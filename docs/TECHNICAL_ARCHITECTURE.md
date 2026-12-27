# Technical Architecture — BaliGO Platform

> Sprint 0 planning document retained as the architecture baseline, reconciled under **EXEC-09** (2026-12-27, R-01/R-03/R-04).
> **Reconciled direction:** **Cloudflare Pages remains the hosting target (AD-7; D19 resolved).** **D21 records Astro Hybrid on Cloudflare Pages as Owner-approved architectural direction** (prerender evergreen public pages; SSR only for justified dynamic/transactional/server-only routes). **Adapter implementation, Workers changes, architecture spikes, and provisioning are NOT performed or authorized by EXEC-09.**
> **Scope note:** AD-20 governs platform scope and supersedes AD-9; D20/D21/D25/D30/D34 recognized, not implemented/provisioned. Current `main` implementation is a minimal Astro scaffold; no verified deployment exists.
> **Canonical toolchain baseline (R-04):** Astro **5.18.2**, Node **24**, aligned `package-lock.json` (R3 recovery branch `8a5046b`). Tailwind v4 evaluation remains deferred. App dependencies/CI not modified by EXEC-09.
>
> **Scope layers (EXEC-10-R1):** This architecture document covers the historical MVP Delivery Scope (static-first, islands architecture, AD-9 retained as historical record) and records the platform target (AD-20) as future direction only. It is not the Ecosystem Vision, Complete Platform Capability Scope, Sprint-Level Implementation Scope (Sprint 3 — IN PROGRESS — NOT ACCEPTED), or Deferred capabilities. See `docs/ECOSYSTEM_ROADMAP.md` §2 for all five scope layers.

## 1. Architecture Principles

> Historical MVP principles below remain valid for public content/rendering. The platform target adds Astro Hybrid/transactional server-side capability (D21/AD-20); no SSR/adapter implementation exists.

- **Static-first**: All pages pre-rendered at build time; deployed as static assets to Cloudflare Pages.
- **Islands architecture**: Astro for HTML/Content, React islands only where interactivity is required (nav toggle, contact form, FAQ accordion).
- **Progressive enhancement**: Core content and navigation work without JavaScript.
- **Future-expansion ready**: Architecture separates presentation from data layer so Supabase/Auth/booking can be added later without rewriting the frontend.

## 2. High-Level Architecture

```
Client (Browser)
    │
    ▼
Cloudflare Pages (CDN / Edge)
    │  serves static HTML/CSS/JS
    ▼
Build: astro build  →  dist/
    │
    ▼
Source: Astro (.astro) + React (.tsx) + Tailwind + TS
```

### Data Flow (Historical Sprint 0 Static MVP; Platform Target AD-20/D21)

> The static-only data flow below is the historical MVP scaffold description. Under AD-20/D21 the platform target adds Supabase PostgreSQL/Auth/Storage, server-side booking/payment/admin/e-voucher flows, and Astro Hybrid SSR for justified routes; none of that is implemented or authorized by EXEC-09.

- All content is authored in Markdown/MDX or hardcoded in Astro frontmatter.
- No external API calls at build or runtime on the historical static MVP scaffold.
- Form submissions (contact/lead capture) are handled by a serverless function endpoint **deferred in the historical MVP** — the static form uses a "coming soon" state. AD-18 records working inquiry CTAs for the platform target (not implemented; D8 pending).

### Future Expansion Path (Not Implemented Now)

| Future Feature | Integration Point | Sprint 0 Placeholder |
|---------------|-------------------|----------------------|
| Supabase Auth / DB | Edge functions or client SDK | Static auth links, no backend |
| Booking engine | Midtrans Snap + Supabase RLS | "Book Now" CTAs link to external/placeholder |
| Payments | Midtrans Snap | Payment button disabled / coming soon |
| Analytics | Sentry / Plausible | No analytics script injected |
| **PWA** | **Approved product requirement (AD-11)** | **Service worker / offline implementation details pending** |

## 3. Tech Stack Detail

### Astro
- Version: **Canonical baseline adopted under EXEC-09 R-04: Astro `5.18.2`** (R3 recovery baseline, Node 24, aligned lockfile). Note: current `main` scaffold `package.json` still records `^6.0.0` and `main` CI fails at `npm ci`; R3 branch fix is unmerged pending separate merge authorization.
- Output: currently `static` (`astro.config.mjs`); **D21 approved direction is Astro Hybrid on Cloudflare Pages** (prerendered public pages + SSR only for justified dynamic/transactional/server-only routes); no adapter/SSR implemented or authorized.
- Markdown/MDX support for tour pages and blog content
- Image optimization via Astro Assets (`<Image />`)
- Content collections: current `main` scaffold has no `src/content/tours`; conventions/implementation require separately authorized work

### React
- Used only for interactive islands: `client:load`, `client:visible`, `client:idle` hydration directives
- TypeScript for all `.tsx` component files
- No global React router; Astro handles routing via file-based pages

### Tailwind CSS + CSS Variables
- **Tailwind v4 evaluation remains deferred (EXEC-09 R-04).** Current canonical R3 baseline uses Tailwind `3.4.x` with existing configuration; no v4 migration is authorized.
- Design tokens exposed as CSS variables (`--color-primary`, `--spacing-4`, etc.)
- Tailwind config extends theme with BaliGO design tokens
- Arbitrary values avoided where a design token exists

### TypeScript
- `astro.config.mjs` with TypeScript
- All React components typed
- `strict: true` in `tsconfig.json`

## 4. Directory-Level Architecture (Source)

```
src/
  pages/          # Astro pages (file-based routing)
  components/     # Astro + React components
  layouts/        # Shared page layouts
  content/        # Markdown/MDX collections (tours, blog)
  assets/         # Images, fonts, icons
  styles/         # Global CSS + CSS variables
  scripts/        # Build-time utility scripts
```

## 5. Build & Deploy Pipeline (Planned)

1. `git push` to GitHub `main` branch
2. Cloudflare Pages detects push, runs `npm run build` (`astro build`)
3. Static output deployed to edge network
4. Preview deployments for pull requests

A GitHub Actions CI workflow exists, but `main` CI currently fails at `npm ci`; the R3 recovery branch has a passing branch CI run (Tool-reported) and remains unmerged on draft PR #1 pending separate merge authorization. No preview or production deployment is verified; Cloudflare Pages configuration/DNS not audited.

## 6. Performance Targets

| Metric | Target |
|--------|--------|
| LCP | ≤ 2.5s |
| CLS | ≤ 0.1 |
| **INP** | **≤ 200ms** |
| Build time | < 2 minutes |
| Page weight (initial) | < 500KB gzipped |

> **Documentation Debt**: Previous versions of this document and `DEVELOPMENT_STANDARDS.md` referenced FID < 100ms as a Core Web Vitals target. Per Rule 13 (Technical Corrections), the approved target is **INP ≤ 200ms**. FID references in `DEVELOPMENT_STANDARDS.md` §6 are preserved as documentation debt for a future approved update.

### LCP Asset Prioritization
- Do not blindly lazy-load the hero/LCP image. Prioritize the LCP asset appropriately (e.g., `fetchpriority="high"`, preload).
- Lazy-load non-critical below-the-fold images (`loading="lazy"`).

## 7. Security Considerations (Historical Static MVP / Platform Target)

- No secrets stored in frontend code
- No API keys committed to repository
- No user data collected or stored in the **historical static MVP scaffold**; the AD-20 platform target includes Supabase/auth/booking/payment/admin data, subject to D25/D33/M5/M6 and separate authorization (not implemented)
- CSP via Cloudflare Pages `_headers` — implementation details **pending**; deployed headers are **NOT VERIFIED** (no claim of active deployed CSP)
- D21 Astro Hybrid middleware/nonce CSP and private-route no-store handling are direction only, not implemented or authorized

## 8. Accessibility Targets

- **Approved target: WCAG 2.2 AA conformance (D16)**
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`)
- Keyboard-navigable menus and forms
- Sufficient color contrast (4.5:1 minimum)
- Focus-visible styles on all interactive elements
- Keyboard operation, focus visibility, contrast, labels, error identification, semantic structure per WCAG 2.2 requirements

## 9. Hosting Architecture Comparison (D19 — Resolved)

**Baseline**: **Cloudflare Pages retained as hosting target** (AD-7; D19 resolved under EXEC-09 R-03). **D21 records Astro Hybrid on Cloudflare Pages as Owner-approved direction** (Cloudflare Pages + Pages Functions, or Workers Static Assets if adapter requires), with prerendered public pages and SSR only for justified dynamic/transactional/server-only routes. No migration/adapter/provisioning is performed; adapter compatibility spike and Workers changes remain outside EXEC-09 and not authorized.

**Historical comparison retained for record**:

| Aspect | Cloudflare Pages | Cloudflare Workers |
|--------|------------------|-------------------|
| Static deployment model | Native static hosting | Requires Workers KV/R2 for assets |
| Routing & server-side capabilities | Limited (functions) | Full edge compute |
| Headers & CSP | Via `_headers` file | Programmatic via Workers |
| PWA compatibility | Service worker via static files | Full control via Workers |
| Preview deployments | Native Git integration | Manual or CI/CD |
| Operational complexity | Low | Medium-High |
| Cost | Free tier generous | Pay-per-request |

**Decision**: Cloudflare Pages retained (EXEC-09 R-03). Astro Hybrid direction recorded by D21; implementation/provisioning NOT authorized. External Cloudflare configuration and DNS remain NOT audited/verified; no deployment verified.

## 10. Decisions Requiring Confirmation

- [x] Exact Astro version pinning — **resolved: Astro 5.18.2, Node 24, aligned lockfile (R-04 / R3 baseline)**; not yet merged to `main`
- [ ] React hydration strategy per island (`client:load` vs `client:visible`)
- [ ] Image optimization strategy (Astro Assets vs manual optimization)
- [ ] Whether to use MDX for tour content or plain Markdown + frontmatter
- [x] Tailwind v4 vs v3 configuration approach — **deferred: Tailwind v4 evaluation deferred; current baseline Tailwind 3.4.x**
- [x] Hosting architecture: Cloudflare Pages retained; Astro Hybrid direction per D21 recognized (not implemented/provisioned)

### Ecosystem Alignment (EXEC-10)

BaliGO's technical architecture is intended to preserve the full ecosystem ambition while delivering incrementally. The ecosystem domain model, entity relationships, and architecture/data-model decisions requiring future evolution are documented in `docs/ECOSYSTEM_PRODUCT_ARCHITECTURE.md` (§3–§5). These include a possible future move from Markdown collections to a Supabase-backed catalog (D20), provider/supplier entity model (AD-14, D6), booking/payment/e-voucher lifecycle (AD-15/16/17), admin RBAC/MFA/RLS (D25), Astro Hybrid SSR for justified dynamic routes (D21), recovery objectives and storage separation (D30/D34), and analytics (D31). **None are implemented, authorized, or decided.** Documenting future evolution does not authorize it. Sprint 3 remains IN PROGRESS — NOT ACCEPTED; Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.