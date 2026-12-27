# Security Standards — BaliGO Platform

> Sprint 0 planning document retained as security standards, reconciled under **EXEC-09** (2026-12-27, R-01/R-03/R-07).
> **Scope note:** AD-20 is the governing platform scope and supersedes AD-9 (historical MVP static scope retained below for history). Platform-target services/security controls are **not implemented or provisioned**; Sprint 4–7 BUILD is NOT AUTHORIZED. No external configuration, deployed CSP, PWA installability, service-worker runtime, or manual accessibility validation is claimed without evidence.

## 1. Secrets & Credentials
- No secrets stored in frontend code.
- No API keys committed to repository.
- No user data collected or stored **in the historical static MVP scaffold**; platform target (AD-20) includes Supabase/auth/booking/payment/admin data subject to D25/D33/M5/M6 and separate authorization (not implemented).

## 2. CSP Headers
- CSP via Cloudflare Pages `_headers`. Implementation details **pending**; deployed CSP headers are **NOT VERIFIED** and no claim of active deployed CSP is made. CSP, caching, and PWA implementation details remain explicitly pending per Rule 13.
- D21 Astro Hybrid direction records SSR nonce/middleware CSP and private-route no-store as direction only; not implemented or authorized. D19 resolved: Cloudflare Pages retained.

## 3. Data Privacy
- **Historical static MVP scaffold:** no user data collected or stored; no external API calls at build or runtime.
- **Platform target (AD-20):** inquiry/booking/payment/account data will be collected and stored using Supabase/approved services (D20/D25/D34) once separately authorized; privacy policy, consent, retention, and DSAR processes (D33/M5/M6) remain pending. Not implemented; no production data exists.

## 4. Historical MVP Exclusions (AD-9 — Superseded by AD-20)
> Retained as historical MVP scope; under AD-20 these are platform-target capabilities (not implemented/provisioned; separate authorization and gates required).

- Supabase (PostgreSQL, Auth, RLS, Edge Functions): historical AD-9 exclusion; platform target under D20/D25 (not provisioned).
- Midtrans Snap / payment processing: historical AD-9 exclusion; platform target under AD-16/D22 (gateway pending; not implemented).
- Analytics (Sentry/Plausible): historical AD-9 exclusion; pending D31.
- User authentication / accounts: historical AD-9 exclusion; platform target under AD-20/D25/D26 (not implemented).
- Booking engine / reservation system: historical AD-9 exclusion; platform target under AD-15/AD-20 (not implemented).
- Admin / CMS dashboard: historical exclusion; platform admin under AD-20/D25 (not implemented).
- Server-side rendering beyond Astro static output: historical static-MVP exclusion; D21 Astro Hybrid direction recognized (not implemented/authorized).

**PWA** is an approved product requirement (AD-11). Service worker / offline capabilities are **not** excluded; implementation details (service worker strategy, caching, offline content, CSP, update handling, installation UX, browser-specific behavior) remain pending. No manifest/SW exists on `main`; feature-branch PWA runtime/installability is NOT VERIFIED (icons/M16 missing).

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
- **Do not blindly lazy-load the hero/LCP image; prioritize the LCP asset appropriately (e.g., `fetchpriority="high"`, preload).** Lazy-load non-critical below-the-fold images (`loading="lazy"`). (Rule 13 alignment, EXEC-09 R-07.)
- No render-blocking resources above fold.
- CSS/JS minified in production build.
- Total page weight < 500KB gzipped (initial load).

## 7. Sign-Off (Evidence Required; Not Claimed Complete)
- [ ] No secrets/API keys in commits.
- [ ] CSP headers via Cloudflare Pages `_headers` implemented — **PENDING; deployed CSP NOT VERIFIED**.
- [ ] No user data stored — applies only to current static scaffold; platform data controls require separate authorization/verification.

## 8. Decisions Requiring Confirmation
- [ ] Exact CSP header configuration (pending).
- [ ] Caching strategy details (pending D12).
- [ ] PWA service worker registration/runtime details (AD-11 approved; details pending; NOT VERIFIED).
- [ ] Platform security controls (Supabase Auth/TOTP MFA/RBAC/RLS, payment verification, private voucher storage) — Owner-approved direction D25/D30/D34, not implemented; require separate BUILD/verification authorization.
- [ ] Whether to use MDX for tour content or plain Markdown + frontmatter (future).