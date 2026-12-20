# Security Standards — BaliGO Pre-Launch Website

> Sprint 0 planning document. Security and compliance standards for the MVP.

## 1. Secrets & Credentials
- No secrets stored in frontend code.
- No API keys committed to repository.
- No user data collected or stored (static-only architecture).

## 2. CSP Headers
- CSP configured via Cloudflare Pages `_headers`. Implementation details **pending** (CSP, caching, PWA implementation details remain explicitly pending per Rule 13).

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
- [ ] No secrets/API keys in commits.
- [ ] CSP headers via Cloudflare Pages `_headers` implemented (pending detail).
- [ ] No user data stored.

## 8. Decisions Requiring Confirmation
- [ ] Exact CSP header configuration (pending).
- [ ] Whether to implement caching (pending).
- [ ] Whether PWA service worker registered (approved, details pending).
- [ ] Whether to use MDX for tour content or plain Markdown + frontmatter (future).