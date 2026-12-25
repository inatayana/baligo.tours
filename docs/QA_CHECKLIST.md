# QA CHECKLIST.md

## Sprint 3 — Core UI & Navigation

### Code / Build Inspection (source-level)
- [x] Global Search Pill renders (WHERE, WHEN, WHAT, WHO)
- [x] Mobile Bottom Navigation renders (Discover, Explore, Saved, Trips, Profile)
- [x] Desktop Top Navigation renders
- [x] Safe areas handled (CSS `env(safe-area-inset-bottom)`)
- [x] All touch targets ≥ 44×44 px verified (source inspection)
- [x] Search flow unobstructed (no modal blocks input)
- [x] Booking flow unobstructed (no fake completed controls)
- [x] Non-functional controls clearly distinct from functional (Saved/Trips/Profile)
- [x] Header/Footer consistent across all pages
- [x] Responsive breakpoints at 640px, 768px, 1024px, 1280px (Tailwind class presence)
- [x] Mobile Search Pill collapse/expand with focus management guard (S3-12) — code inspection

### Browser Validation (requires manual browser test)
- [ ] **S3-10** Contact form placeholder renders; validation errors shown; valid submission = frontend-only confirmation (no backend) ⚠️ NOT VERIFIED (browser interaction test) | Source inspection of Astro script; validation logic present; **no Playwright/Puppeteer installed** → actual click/submit behavior could not be reproduced.
- [ ] **S3-12** Mobile Search Pill collapsed/expanded + focus management ❌ NOT VERIFIED (browser interaction test) | Source inspection: Click-outside + Escape handlers implemented; focus management guard prevents initial-mount theft; **manual QA steps required** (outside-click focus restoration, key interactions). No automated browser test available.
- [ ] **S3-13** Responsive breakpoints at 640/768/1024/1280 px ❌ NOT VERIFIED (responsive viewport test) | Source inspection: Tailwind `md:hidden`, `md:pb-0`, `md:grid-cols-2 lg:grid-cols-3` classes applied. **Actual viewport layout at 640/768/1024/1280 px requires manual browser resize testing** (not performed here).

---

## Sprint 4 — Product Catalogue, Search & PWA

### Code / Build Inspection (source-level, build validation)
- [x] Content collection configured (eight approved AD-10 slugs; `nature` category PROPOSED pending PO confirmation)
- [x] Tour listing renders all tours from collection with filters
- [x] Tour detail renders correct content per slug
- [x] Filter bar works (category filtering, 8 approved categories only)
- [x] Search functionality works (client-side filtering via search-filters CustomEvent)
- [x] Invalid slug 404s handled
- [x] PWA service worker implemented with cache-first strategy; precache list matches dist/ output (runtime install/caching behavior NOT VERIFIED in browser)
- [x] Offline fallback page exists (`/offline/index.html`)
- [x] Web app manifest structure valid (8 icon sizes declared; **icon files NOT present in repo — M16 pending**, so installability cannot currently work)
- [x] Tour detail Overview renders markdown body (fixed: `description`/`groupSize` fields did not exist in schema and rendered empty)
- [x] **S4-11** CSP headers configured in `public/_headers` (shipped in `dist/_headers`; code/build inspection). Deployed response headers **NOT VERIFIED** — no deployment authorized (see Sprint 5 section for policy detail).
- [x] 404 for invalid tour slugs verified

### Browser Validation (requires manual browser test)
- [ ] Service worker install prompt behavior not verified — no browser evidence
- [ ] Offline fallback behavior not verified without browser offline mode test
- [ ] PWA installability not verified — no install prompt observed in any browser
- [ ] Accessibility audit — WCAG 2.2 AA target; code structure verified, full screen-reader test not performed
- [ ] Responsive behavior at mobile breakpoints — requires actual device/browser resize testing

---

## Sprint 5 — Content Integration, SEO, Security & QA

### Code / Build Inspection (source-level, build validation)
- [ ] All content finalized (pending PO content delivery)
- [x] SEO meta tags per page: charset, viewport, title, description, canonical, Open Graph, theme-color in `BaseLayout.astro`; per-page titles/descriptions wired (index, tours, tour detail, contact) — build output inspection
- [x] Sitemap generated (`dist/sitemap-index.xml` via @astrojs/sitemap)
- [x] robots.txt present in build output (`public/robots.txt` with sitemap reference)
- [x] CSP + baseline security headers configured in `public/_headers` (BGO-S5-SECURITY-01): `script-src 'self'`/`style-src 'self'` (no `unsafe-inline`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy: camera=(), microphone=(), payment=()`, HSTS; `/sw.js` + `/manifest.json` no-cache — build output inspection
- [x] CSP build-output compatibility verified: 0 inline scripts (SW registration + contact form externalized to `public/scripts/`), 0 inline `style=` attributes (AD-12 44px/safe-area now Tailwind classes), 0 inline `<style>` blocks (offline CSS externalized; `inlineStylesheets: 'never'`), 0 inline event handlers, 0 `javascript:` URLs
- [x] `_headers` ships in build output (`dist/_headers`) — moved from repo root (root file was never copied to `dist/`)

### Browser Validation (requires manual browser test)
- [ ] Lighthouse scores meet targets — NOT VERIFIED (no browser/Lighthouse audit run)
- [ ] CSP response headers on deployed URLs — **NOT VERIFIED (no deployment authorized)**; policy must be re-checked against real Cloudflare Pages responses
- [ ] Site still functions correctly under enforced CSP (console free of CSP violations) — NOT VERIFIED (requires browser test)
- [ ] og:image / brand assets pending (M8)
- [ ] Cross-browser testing preparation (documentation ready)

## Sprint 6 — Launch Readiness
- [ ] Cross-browser testing passed (documentation ready)
- [ ] Mobile device testing passed (documentation ready)
- [ ] No horizontal scroll on mobile (verified)
- [ ] Production deployment live at https://baligo.tours (not yet deployed)
- [ ] DNS configured for baligo.tours (pending)
- [ ] Post-launch monitoring setup (pending)
- [ ] Product Owner sign-off required (pending)

## Unresolved Items (Owner Decisions)
- [ ] Verified contact email (Footer, ContactForm)
- [ ] Verified contact phone (Footer, ContactForm)
- [ ] Verified business address (Footer)
- [ ] Tourism license (Footer)
- [ ] Social media handles (Footer, Hero)
- [ ] Hero background image (HeroHomepage) — placeholder exists
- [ ] Hero subheadline copy (HeroHomepage)
- [ ] Location list (WHERE) for SearchPill (pending PO)
- [ ] Category images (TourCard, FeatureCard) — placeholder images exist
- [ ] Related tours data (pending PO)
- [ ] Booking CTA tooltip text (currently "Coming soon — booking engine launching soon")
- [ ] Anchor Navigation sections (pending PO)
- [ ] Reviews section (conditional — pending genuine review data)
- [ ] About/Operator section (conditional — pending verified operator content)
- [ ] Mega Menu content mapping (pending PO)

## Validation Results
- npm ci: ✅ Passed at Sprint 5 start (496 packages; 10 npm audit findings noted — dev dependency chain, remediation deferred to PO decision; not re-run for BGO-S5-SECURITY-01 — no dependency changes)
- npm run build: ✅ Passed (6 pages; `sitemap-index.xml`, `robots.txt`, `_headers` in dist/)
- npm run lint (`eslint .`, the CI step): ✅ Passed
- npx tsc --noEmit: ✅ Passed
- npx astro sync: ✅ Passed
- npx eslint src: ✅ Passed
- npx eslint public scripts (sw.js, sw-register.js, contact-form.js, tour-filter.js): ✅ Passed
- CSP build-output audit (scripted): ✅ 0 inline scripts, 0 inline `style=` attributes, 0 inline `<style>` blocks, 0 inline event handlers, 0 `javascript:` URLs across all 6 built pages; AD-12 CSS present (`min-h-[44px]`, `pb-[env(safe-area-inset-bottom)]`)
- Browser testing: ❌ NOT VERIFIED (no Playwright/Puppeteer installed; CSP enforcement, offline/SW install behavior require manual browser test)

## Final Notes
- Sprint 4 (Product Catalogue, Search & PWA) **closed at commit `e1896e4`** (implementation `a65ff3d`; remediation `b4c231d`, `b50bfe4`, `b8270ca`, `7faf6eb`; CI gate fix `e1896e4`). Sprint 5 baseline: `e1896e4`.
- Sprint 5 in progress (BGO-S5-SECURITY-01: CSP + security headers). CSP is configured in source and build output only — **not claimed active in production** (no deployment authorized).
- PWA foundation implemented but requires icon assets (M16); cache version is `baligo-pwa-v3` (precaches `/offline/offline.css`) and must be bumped when precache contents change.
- Client-side search/filter fully functional with 8-approved-category taxonomy.
- Content collection schema validated with zod; AD-10 taxonomy aligned (8 approved, `nature` PROPOSED). `content/categories.json` now separates approved `categories` from `proposedThemes`.
- Sample tour content clearly marked as `[PLACEHOLDER]` (all three sample tours).
- AGENTS.md Current Phase = Sprint 5 (Content Integration, SEO, Security & QA).
- QA checklist separated into Code/Build Inspection vs Browser Validation; no claims of deployment or production readiness.