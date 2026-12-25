# Security Standards — BaliGO Pre-Launch Website

> Sprint 0 planning document. Security and compliance standards for the MVP.

## 1. Secrets & Credentials
- No secrets stored in frontend code.
- No API keys committed to repository.
- No user data collected or stored (static-only architecture).

## 2. CSP Headers
- CSP configured via Cloudflare Pages `_headers` (implemented in Sprint 5, BGO-S5-SECURITY-01). The file lives in `public/_headers` so the Astro build copies it into `dist/`, the Cloudflare Pages output directory.
- **Policy** (no `unsafe-inline`):
  `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
- **Baseline security headers**: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), payment=()`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`. `/sw.js` and `/manifest.json` are served with `Cache-Control: public, max-age=0, must-revalidate` so updates propagate.
- **Build-output compatibility (verified)**: SW registration and contact form are external same-origin files in `public/scripts/`; zero inline `style=` attributes (AD-12 44px touch targets and safe-area insets are Tailwind classes: `min-h-[44px]`, `pb-[env(safe-area-inset-bottom)]`); offline page CSS externalized; `astro.config.mjs` sets `build.inlineStylesheets: 'never'`; zero inline event handlers. React islands (approved architecture, AD-8) require three small inline runtime scripts and one inline `<style>` from Astro — `scripts/update-csp-hashes.mjs` runs as part of `npm run build`, hashes every inline `<script>`/`<style>` payload in the build output, and injects `sha256-…` sources into `script-src`/`style-src` in `dist/_headers`. The source `public/_headers` stays hash-free; hashes can never drift from the actual build output. Verified in a real browser: 0 CSP violations across all pages (BGO-S5-QA-02 harness).
- **HSTS `includeSubDomains` — deployment prerequisites (reviewed, policy unchanged, BGO-S5-QA-02)**: the header is justified for a single-origin HTTPS static site, but before the first production deployment the Owner must confirm: (1) every current and planned subdomain of `baligo.tours` serves valid HTTPS — browsers that cached the HSTS policy will refuse plain-HTTP subdomains for the `max-age` window (1 year); (2) apex, `www`, and any preview subdomains are fully HTTPS before launch; (3) HSTS is browser-cached for up to 1 year — removing the header later does not immediately clear it, so domain strategy changes need planning. `preload` is deliberately NOT sent (no hstspreload.org commitment).
- **Deployed header behavior NOT VERIFIED** — no deployment is authorized yet; PO review of the deployed policy remains pending (D11).

## 3. Data Privacy
- No user data collected or stored.
- No external API calls at build or runtime.

## 4. Future Expansion (Excluded from MVP)
- Supabase (PostgreSQL, Auth, RLS, Edge Functions): excluded.
- Midtrans Snap / payment processing: excluded.
- Analytics (Sentry/Plausible): excluded.
- User authentication / accounts: excluded.
- Booking engine / reservation system: excluded.
- Admin / CMS dashboard: excluded.
- Server-side rendering beyond Astro static output: excluded.

**PWA** is an approved product requirement (AD-11). Service worker / offline capabilities are **not** excluded; implementation details (service worker strategy, caching, offline content, CSP, update handling, installation UX, browser-specific behavior) remain pending.

## 5. Accessibility
- **Approved target: WCAG 2.2 AA conformance (D16)**
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`).
- Keyboard-navigable menus and forms.
- Focus-visible styles.
- Contrast ratio 4.5:1 minimum.
- Touch targets minimum 44x44px.
- Skip-to-content link first focusable element.
- All images have alt attributes (empty for decorative).
- Focus visibility, error identification, and WCAG 2.2 specific requirements implemented.

## 6. Performance Targets
- LCP < 2.5s, CLS < 0.1, **INP ≤ 200ms** (Core Web Vitals target; INP replaces FID).
- Images lazy-loaded (`loading="lazy"`).
- No render-blocking resources above fold.
- CSS/JS minified in production build.
- Total page weight < 500KB gzipped (initial load).

## 7. Sign-Off
- [x] No secrets/API keys in commits (code inspection; static-only site, no secrets in build output).
- [x] CSP headers via Cloudflare Pages `_headers` implemented (see Section 2; deployed behavior NOT VERIFIED).
- [x] No user data stored (static-only architecture; contact form is frontend-only).

## 8. Decisions Requiring Confirmation
- [x] Exact CSP header configuration — MVP baseline implemented (Section 2); PO review of deployed policy pending (D11).
- [ ] Whether to implement caching (pending; SW runtime caching + `/sw.js`/`/manifest.json` no-cache headers implemented, broader caching strategy pending).
- [ ] Whether PWA service worker registered (approved, details pending; registration implemented, browser behavior NOT VERIFIED).
- [ ] Whether to use MDX for tour content or plain Markdown + frontmatter (future).