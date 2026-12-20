# Technical Architecture — BaliGO Pre-Launch Website

> Sprint 0 planning document. Describes the target architecture without implementing it.

## 1. Architecture Principles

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

### Data Flow (Sprint 0 — Static Only)

- All content is authored in Markdown/MDX or hardcoded in Astro frontmatter.
- No external API calls at build or runtime.
- Form submissions (contact/lead capture) are handled by a serverless function endpoint **deferred to a future sprint** — in Sprint 0 the form is a static UI with a "coming soon" state.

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
- Version: **pinned during Sprint 2; do not assume "latest stable (Astro 4.x)" without verification**
- Output: `static` adapter (`adapter-static`)
- Markdown/MDX support for tour pages and blog content
- Image optimization via Astro Assets (`<Image />`)
- Content collections: review current conventions before implementation (Sprint 2)

### React
- Used only for interactive islands: `client:load`, `client:visible`, `client:idle` hydration directives
- TypeScript for all `.tsx` component files
- No global React router; Astro handles routing via file-based pages

### Tailwind CSS + CSS Variables
- **Tailwind v4 CSS-first configuration and official integration options to be reviewed in Sprint 2; do not blindly retain legacy Tailwind v3 configuration assumptions**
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

CI/CD configuration is defined in Sprint 0 but implemented in Sprint 2.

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

## 7. Security Considerations (Sprint 0)

- No secrets stored in frontend code
- No API keys committed to repository
- No user data collected or stored (static only)
- CSP headers configured via Cloudflare Pages `_headers`

## 8. Accessibility Targets

- **Approved target: WCAG 2.2 AA conformance (D16)**
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`)
- Keyboard-navigable menus and forms
- Sufficient color contrast (4.5:1 minimum)
- Focus-visible styles on all interactive elements
- Keyboard operation, focus visibility, contrast, labels, error identification, semantic structure per WCAG 2.2 requirements

## 9. Hosting Architecture Comparison (D19 — Pending Review)

**Baseline**: Cloudflare Pages (AD-7 approved)

**Comparison to document in Sprint 2**:

| Aspect | Cloudflare Pages | Cloudflare Workers |
|--------|------------------|-------------------|
| Static deployment model | Native static hosting | Requires Workers KV/R2 for assets |
| Routing & server-side capabilities | Limited (functions) | Full edge compute |
| Headers & CSP | Via `_headers` file | Programmatic via Workers |
| PWA compatibility | Service worker via static files | Full control via Workers |
| Preview deployments | Native Git integration | Manual or CI/CD |
| Operational complexity | Low | Medium-High |
| Cost | Free tier generous | Pay-per-request |

**Decision**: Not made on behalf of Product Owner. Documented for Sprint 2 review.

## 10. Decisions Requiring Confirmation

- [ ] Exact Astro version pinning (Sprint 2)
- [ ] React hydration strategy per island (`client:load` vs `client:visible`)
- [ ] Image optimization strategy (Astro Assets vs manual optimization)
- [ ] Whether to use MDX for tour content or plain Markdown + frontmatter
- [ ] Tailwind v4 vs v3 configuration approach (Sprint 2 review)
- [ ] Hosting architecture: Cloudflare Pages vs Workers (D19, Sprint 2)