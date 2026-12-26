# QA CHECKLIST.md

## Sprint 3 — Core UI & Navigation

### Code / Build Inspection (source-level)
- [x] Global Search Pill renders (WHERE, WHEN, WHAT, WHO)
- [x] Mobile Bottom Navigation renders (Discover, Explore, Saved, Trips, Profile)
- [x] Desktop Top Navigation renders
- [x] Safe areas handled (CSS `env(safe-area-inset-bottom)`)
- [x] All touch targets ≥ 44×44 px verified (source inspection + headless-browser measurement, EXEC-03)
- [x] Search flow unobstructed (no modal blocks input)
- [x] Booking flow unobstructed (no fake completed controls)
- [x] Non-functional controls clearly distinct from functional (Saved/Trips/Profile)
- [x] Header/Footer consistent across all pages
- [x] Responsive breakpoints at 640px, 768px, 1024px, 1280px (Tailwind class presence)
- [x] Mobile Search Pill collapse/expand with focus management guard (S3-12) — code inspection

### Browser Validation (executed on local harness — headless Chrome via puppeteer-core, served `dist/` with `dist/_headers` enforced; see Validation Results)
- [x] **S3-10** Contact form: empty submit shows all 4 validation errors; valid submit shows frontend-only placeholder message — ✅ VERIFIED (local browser test, BGO-S5-QA-02)
- [x] **S3-11** Saved/Trips/Profile tabs show "requires an account" toast on click (post-hydration) — ✅ VERIFIED (local browser test, BGO-S5-QA-02)
- [x] **S3-12** Mobile Search Pill: expand sets `aria-expanded="true"` and focuses the WHERE input; click-outside and Escape collapse and return focus to the toggle — ✅ VERIFIED (local headless Chrome at 390×844, EXEC-03; all four fields visible/44 px tall in expanded column, 0 horizontal overflow)
- [x] **S3-13** Responsive breakpoints at 640/768/1024/1280 px — ✅ VERIFIED (EXEC-03 local headless Chrome matrix: 14 routes × 390/640/768/1024/1280 px, 0 horizontal overflow; mobile bottom nav visible <768 px, desktop top nav visible ≥768 px)

### EXEC-03 CI Recovery & Sprint 3 Remediation Verification (2026-12-27)
- [x] **CI dependency recovery** — `astro` floor aligned to `^5.18.2` in `package.json` + `package-lock.json`; resolved `astro@5.18.2` satisfies `@astrojs/tailwind@6.0.2` peer `^3 || ^4 || ^5`. `npm ci` PASS (Node 24.19.0 / npm 11.17.0; 496 packages; no `--force`/`--legacy-peer-deps`).
- [x] **Engineering gates** — `npm run lint` PASS; `npx tsc --noEmit` PASS; `npm run build` PASS (14 pages, CSP hash injection, SEO audit 15 pages / 0 problems / 305 internal references).
- [x] **Sprint 3 browser matrix (EXEC-03)** — headless Chrome against `dist/`, touch-target sweep at 390×844 and 1280×900 over 10 routes: 0 interactive elements <44×44 px (expanded mobile search fields 242×44 px, submit 242×44 px); S3-10 4 validation errors + placeholder feedback; S3-11 `aria-disabled="true"`, tooltip `Coming soon — requires account`, toast exact copy; S3-7/S3-8 booking CTA is a disabled `<button>` labelled `Book This Tour (Coming soon)`; S3-9 header/footer present on all 14 routes with identical footer link set.
- [x] **Sprint 3 defect fixes applied** — header/search/filter layout overflow at 640–1024 px; mobile search expanded fields stack without overflow; SearchPill toggle, FilterBar chips, footer/breadcrumb/card/CTA links, contact inputs/submit, tour detail CTAs sized to ≥44×44 px; contact submit styled as CTA; Saved/Trips/Profile tooltip aligned to criteria text.
- [ ] **Owner acceptance** — Sprint 3 is NOT marked ACCEPTED by EXEC-03; Owner acceptance review remains required. S3-1 wording ("fields visible on mobile and desktop") vs S3-12 (mobile collapsed by default) is recorded as an interpretation note for Owner clarification.
- [ ] **Residual manual QA** — real-device touch-target verification, screen-reader/keyboard-only pass, and real-device breakpoint matrix remain future manual QA (not claimed by EXEC-03).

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

### Browser Validation (executed on local harness — headless Chrome, `dist/` served with `dist/_headers` enforced)
- [x] Service worker registers under the enforced CSP (scope `/`) — ✅ VERIFIED (local browser test, BGO-S5-QA-02)
- [ ] Service worker install prompt behavior NOT VERIFIED — no install prompt (icons missing: M16)
- [x] Offline fallback behavior — ✅ **VERIFIED LATER (BGO-S6-LAUNCH-READINESS-01, 7/7 offline tests)**: see the Sprint 6 launch checklist. Precached pages serve full content offline (incl. a service-worker cache-key normalization fix — canonical `/tours/` now resolves precached `/tours/index.html`); uncached routes serve the fallback page.
- [ ] PWA installability NOT VERIFIED — icon files absent (M16 pending)
- [ ] Accessibility audit — WCAG 2.2 AA target; code structure verified, full screen-reader test not performed
- [ ] Responsive behavior at mobile breakpoints — spot-checked 390 px only; device matrix pending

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
- [x] **React hydration corrected (BGO-S5-QA-02)**: `SearchPill client:load` (Header + tours listing — Global Search Pill, AD-12) and `MobileBottomNav client:idle` (toast, S3-11) previously rendered with no client directive → static, all React handlers dead. `FilterBar` intentionally left static: filtering is driven by `tour-filter.js` DOM listeners and the `onSelect` prop is not passed (hydrating it would throw on click).
- [x] **Layout overflow bug fixed (BGO-S5-QA-02)**: `BaseLayout` body `justify-center` pushed the entire header (incl. Global Search Pill) above the viewport on pages taller than the viewport (mobile `/tours`: 1074 px > 844 px) — unreachable content, AD-12 violation. Fixed with `[justify-content:safe_center]` (centers when content fits, top-aligns when it overflows).
- [x] **CSP hash injection (BGO-S5-QA-02)**: Astro islands require 3 inline runtime scripts + 1 inline `<style>`. `scripts/update-csp-hashes.mjs` (runs in `npm run build`) hashes every inline payload and injects `sha256-…` sources into `script-src`/`style-src` in `dist/_headers`; the source `public/_headers` stays hash-free. No `unsafe-inline`; hashes can never drift from build output.
- [x] `showToast()` CSP compatibility reviewed: uses CSSOM (`el.style.display`), `className`, `setAttribute` — all permitted under `style-src 'self'` (CSP governs markup-delivered styles, not JS CSSOM). No change needed; verified in browser.
- [x] **SEO & content integration (BGO-S5-CONTENT-SEO-03)**: 14 pages built (was 6) — `/about/`, `/faq/` + `/privacy/` + `/terms/` (noindex placeholder shells, M4/M5/M6 pending), `/404` (utility, excluded from sitemap), and 3 data-driven category landing pages `/categories/{tours,culinary,retreats}/` emitted only for categories with ≥1 tour.
- [x] **AD-10 taxonomy single source of truth**: `src/content/categories.json` (8 approved categories + `nature` under `proposedThemes`); `content.config.ts` zod enum, FilterBar labels, category pages, tour card labels, and breadcrumbs all import it. `tour-filter.js` label map documented as sync-required.
- [x] **Slug validation**: optional frontmatter `slug` (kebab-case regex, schema-validated) must match the filename slug — enforced in `getStaticPaths`; mismatch fails the build.
- [x] **Structured data**: WebSite + Organization JSON-LD on home; BreadcrumbList on tour detail + category pages. Inline JSON-LD is CSP `script-src`-governed — covered automatically by the BGO-S5-QA-02 hash injection; browser-verified (0 CSP violations).
- [x] **robots.txt policy**: `/offline/` disallowed (SW fallback utility page, not a landing page); sitemap declared.
- [x] **Post-build SEO audit gate**: `scripts/audit-seo.mjs` chained into `npm run build` — verifies unique title/description/canonical per page, canonical↔sitemap↔noindex consistency, sitemap coverage of indexable pages, and internal link resolution; any failure fails the build. Current: **15 pages audited, 0 problems; 10 indexable sitemap URLs; 291 internal references, 0 broken.**
- [x] **Broken asset fix**: tour detail `<img src="/placeholder-hero.jpg">` referenced a non-existent file (404 on every tour page) — replaced with an honest "Tour image coming soon" placeholder block (M2/M8 pending).
- [x] **SW precache updated** to cover the new pages (`/about/`, `/faq/`, `/privacy/`, `/terms/`, `/categories/*`); `CACHE_NAME` bumped `baligo-pwa-v3` → `baligo-pwa-v4` per the sw.js maintenance rule.
- [x] **SEO remediation (BGO-S5-PERF-04)**: all internal links now use the canonical trailing-slash form — `TourCard` card links (`/tours/{slug}/`), `Header` nav, `MobileBottomNav` Explore link, dead-code `BottomNav` (hygiene). `scripts/audit-seo.mjs` extended: every internal href/src must match the canonical URL form of the file it resolves to (directory routes end with `/`, bare files do not) — the check was demonstrated against the pre-fix baseline (it caught 40+ non-canonical links), all prior checks (resolution, sitemap, noindex, metadata uniqueness) retained. Current: **305 internal references, 0 broken, 0 non-canonical.**

### Performance & Accessibility Audit (BGO-S5-PERF-04 — local harness: Lighthouse 12.8 via system Chrome against `dist/` served with `_headers` enforced; axe-core 4.10 at 390×844)
- [x] **Lighthouse (5 routes × mobile + desktop)**: Accessibility **100** and SEO **100** on every route/form factor; Best Practices 96; Performance: **desktop 100 on all 5 routes**, mobile 91–97 (single noisy home run at TBT 660 ms re-measured twice at 200/290 ms — run variance).
- [x] **CLS fixed — 0 on every page** (was 0.097 on all pages, just under the 0.1 target): root cause was the QA-02 `[justify-content:safe_center]` body vertical centering — first-paint content centered vertically while the document parsed, then jumped to the top once content exceeded the viewport (PerformanceObserver-verified: header moved `top:391.5→0` at t≈250 ms on every load). Fix: removed body vertical centering (top-aligned flow; `main` is still `flex-1` so the footer stays at the bottom on short pages). Post-fix shift trace: 0.0003 (negligible logo micro-shift during header parse).
- [x] **axe-core WCAG 2.2 AA automated audit: 0 violations across all 15 routes** (was 66 nodes / 4 rules). Fixes applied:
  - color-contrast [serious]: brand pink `#FA055F` measures **3.99:1 on white** (fails the 4.5:1 AA threshold for normal text) — all interactive small-text elements (CTA buttons, View Details, Featured badges, Search button, outline CTAs, bottom-nav Discover label) switched to `--color-brand-600` `#C8044C` (5.87:1 ✓, an existing approved design token) with hover `#A60340`; `#FA055F` retained for large/bold text (logo, h1 — passes ≥3:1 large-text rule), decorative accents, and focus rings. `DESIGN_TOKENS.md` contrast claims corrected (previous 4.5:1 claim was wrong); final palette still pending (M9). "Tour image coming soon" gray-500-on-gray-100 (4.39:1) → gray-600.
  - heading-order [moderate]: `/tours/` h1→h3 jump fixed with sr-only `h2 "All tours"` before the grid; tour detail `Key Facts` h3→h2 and `Contact for Inquiry` h4→h3 (h1→h2→h3→h2 flow).
  - landmark-one-main / region [moderate] on `/offline/`: `.container` div → `<main class="container">`.
- [x] **Console errors**: missing `favicon.ico` (404 on every page, Best Practices deduction) fixed with a placeholder `public/favicon.svg` (pink rounded square + "B", `<link rel="icon">` in BaseLayout) — **marked placeholder pending M8 brand assets**. Remaining console 404: `icons/icon-144x144.png` from `manifest.json` (M16 PWA icons pending — known, cannot invent icon assets).
- [x] **LCP**: 2.6 s mobile (lab-simulated slow 4G — marginal 0.1 s over the 2.5 s target; unthrottled local trace paints LCP at ~300–700 ms; desktop 0.4–0.7 s ✓). Primary lab drivers: simulated 4G round trips for render-blocking CSS + the React runtime module chain, with the harness serving assets **uncompressed** (Cloudflare Pages compresses in production — the `uses-text-compression` 174 KiB finding is a harness artifact).
- [x] **INP**: **not measurable in a lab audit** (INP is a field metric from real-user Chrome data; no simulated number is reported). TBT used as the diagnostic proxy: mobile 30–290 ms (excluding one variance run), desktop 0–20 ms. Real-device field data (CrUX/RUM) required post-launch to confirm the ≤ 200 ms target.
- [x] **Findings accepted as-is (tooling/architecture, documented)**: `unused-javascript` 129 KiB (React island runtime on every page — approved architecture AD-8/AD-12, SearchPill requires immediate interactivity; a vanilla-JS SearchPill would be a PO design decision); `uses-long-cache-ttl`/`cache-insight` (caching strategy explicitly pending per governance — recommendation recorded: add `Cache-Control: immutable` for `/_astro/*` hashed assets pending PO approval); `document-latency` (harness artifact); `forced-reflow` 42 ms [unattributed] on `/tours/` (sub-threshold, tour-filter initial render).
- [x] `CACHE_NAME` bumped `baligo-pwa-v4` → `baligo-pwa-v5` (v4 was the last released version; this task's site-wide content changes require the bump per the sw.js maintenance rule).

### Accessibility — residual manual QA (automated ≠ full WCAG compliance)
- [ ] Screen-reader testing (NVDA/VoiceOver/TalkBack) — not performed
- [ ] Keyboard-only navigation pass over all interactive elements — not performed (axe keyboard rules pass; real tab-through pending)
- [ ] Real-device touch-target verification (AD-12 44 px: source + EXEC-03 local headless-browser measurement now show all visible interactive elements ≥44×44 px at 390×844 and 1280×900 across 10 routes, including SearchPill toggle, FilterBar chips, footer/breadcrumb links and CTAs; real-device verification still pending)
- [ ] Reduced-motion / high-contrast / zoom 200% testing — not performed
- [ ] axe excludes `aria-disabled` elements from contrast checks — the Saved/Trips/Profile buttons are marked `aria-disabled` but remain clickable (toast); manual contrast review recommended when M9 palette lands

### Browser Validation (executed on local harness — headless Chrome, `dist/` served with `dist/_headers` enforced)
- [x] Site functions correctly under enforced CSP — ✅ VERIFIED (local browser test, BGO-S5-QA-02): **0 CSP violations / 0 CSP console errors** across all pages; islands hydrate; SW registers; search, filters, toasts, contact form all work. NOTE: headers were applied by the local harness server, not by Cloudflare Pages.
- [x] **BGO-S5-CONTENT-SEO-03 browser QA (same harness, sweep extended to all 15 routes)**: ✅ **25/25 assertions passed** — all BGO-S5-QA-02 regressions (S3-10/11/12, S4-3/4/5) plus: category page renders h1/tour card/breadcrumb; JSON-LD BreadcrumbList present on category + tour detail; `og:type=article` on tour detail; home featured grid + category links + WebSite/Organization JSON-LD; FAQ noindex meta; footer links; 404 page renders. 0 CSP violations with the new inline JSON-LD payloads (hash-injected).
- [ ] CSP response headers on deployed URLs — **NOT VERIFIED (no deployment authorized)**; must be re-checked against real Cloudflare Pages responses before launch
- [ ] Lighthouse scores meet targets — NOT VERIFIED (no Lighthouse audit run)
- [ ] og:image / brand assets pending (M8)
- [ ] Cross-browser testing preparation (documentation ready)

## Sprint 6 — Production Launch Checklist (BGO-S6-LAUNCH-READINESS-01)

Status legend: **PASS** (verified at the stated level) · **FAIL** · **BLOCKED BY OWNER** (needs an LR decision/asset, see `docs/LAUNCH_READINESS.md`) · **NOT VERIFIED** (requires a real deployment or real devices).

### Engineering gates (reproducible on every build)
- [x] **PASS** — `npm ci` reproducible install (Node 24, `.nvmrc`; CI workflow aligned to 24) — verified BGO-S6
- [x] **PASS** — `npm run build`: 14 pages, CSP hash injection, SEO audit gate (15 pages, 0 problems, 305 internal refs, 0 broken, 0 non-canonical)
- [x] **PASS** — `npm run lint` (the CI step) — verified BGO-S6
- [x] **PASS** — `npx tsc --noEmit` — verified BGO-S6
- [x] **PASS** — `npx astro sync` — verified BGO-S6
- [x] **PASS** — Canonical URLs, sitemap (10 indexable URLs), robots.txt (sitemap declared, `/offline/` disallowed), noindex policy (faq/privacy/terms/404 excluded) — build-audited every build
- [x] **PASS** — Broken links & missing assets in HTML: none (audit-enforced); **BLOCKED BY OWNER**: `/icons/icon-*.png` (manifest, M16) and og:image (M8)

### Security
- [x] **PASS** (source + build + local-browser) — CSP `script-src 'self'` + hashes (no `unsafe-inline`), `style-src 'self'` + hash, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS; `/sw.js` + `/manifest.json` no-cache
- [ ] **NOT VERIFIED** — CSP/security headers as delivered by Cloudflare Pages on `https://baligo.tours` (post-deploy smoke test)
- [ ] **BLOCKED BY OWNER** — HSTS `includeSubDomains` subdomain-HTTPS confirmation (deployment-day item, LR-18)

### PWA (AD-11)
- [x] **PASS** — Service worker registers under enforced CSP; scope `/`
- [x] **PASS** — **Offline capability browser-verified (BGO-S6, 7/7)**: precached pages serve **full content** offline for canonical directory URLs (SW cache-key normalization fix: `/tours/` → precached `/tours/index.html` — previously every non-home page fell back to the generic offline page); unknown routes serve the offline fallback; precached assets (CSS) serve offline; `response.fromServiceWorker()` asserted on all cached navigations
- [ ] **BLOCKED BY OWNER** — Installability: manifest references 8 PNG icons that do not exist (M16 — Owner supplies icon assets; no code change needed)
- [ ] **NOT VERIFIED** — Install prompt behavior on real devices (M16 + Rule 13: not required on every browser)

### Responsive & mobile
- [x] **PASS** (local-browser, spot viewports 390×844 + 1280×900) — no horizontal overflow observed; mobile bottom nav, SearchPill collapse/expand, safe-area padding
- [x] **PASS** (local-browser, EXEC-03) — Full breakpoint matrix 390/640/768/1024/1280 px across 14 routes: 0 horizontal overflow; mobile/desktop navigation visibility correct at md boundary
- [ ] **NOT VERIFIED** — Real-device matrix (iOS Safari, Android Chrome) — Sprint 6/17 manual QA

### Accessibility
- [x] **PASS** (automated) — axe-core: 0 violations across all 15 routes; Lighthouse Accessibility 100 (all routes, mobile + desktop)
- [ ] **NOT VERIFIED** — Manual: screen reader (NVDA/VoiceOver/TalkBack), keyboard-only pass, 200% zoom, reduced-motion, real devices
- [x] **PASS (local-browser, EXEC-03)** — AD-12 44px touch targets implemented and measured ≥44×44 px on all visible interactive elements (SearchPill toggle, FilterBar chips, footer/breadcrumb/card links, form controls, CTAs); real-device verification remains Sprint 6/17 manual QA

### Cloudflare Pages deployment configuration (Owner dashboard actions — LR-19)
- [ ] **BLOCKED BY OWNER** — Create Pages project from GitHub repo (production branch `main` after merge), build command `npm run build`, output `dist`, root `/`, Node 24 (`.nvmrc` committed; or set `NODE_VERSION=24`)
- [ ] **BLOCKED BY OWNER** — Custom domain `baligo.tours` + `www` handling; DNS on Cloudflare; SSL active
- [ ] **NOT VERIFIED** — Production smoke tests (run after deploy, see below)

### Production smoke test plan (execute after first deployment)
1. `curl -sI https://baligo.tours/` → 200; CSP header present and hash-bearing; all security headers present
2. `curl -sI https://baligo.tours/sw.js` and `/manifest.json` → `Cache-Control: public, max-age=0, must-revalidate`
3. `curl -s https://baligo.tours/sitemap-index.xml` → reachable, lists `sitemap-0.xml`
4. `https://baligo.tours/robots.txt` → `Allow: /`, `Disallow: /offline/`, sitemap line
5. Navigate home, `/tours/`, one tour detail, one category page, `/contact/`, `/about/` → render correctly; console free of CSP violations (except the known M16 icon 404)
6. Unknown URL (e.g. `/no-such-page/`) → CF Pages serves `/404.html` with a 404 status
7. Lighthouse run against production URL (mobile): compare with lab baseline (CLS 0, A11y 100)
8. After content decisions land: re-run Search Console submission (LR-21)

### Rollback procedure
- **Cloudflare Pages instant rollback**: Pages dashboard → project → Deployments → previous deployment → "Rollback to this deployment" (per-deployment, no rebuild needed). Because the site is static with no data layer, a rollback fully reverts code and content.
- **Emergency header/policy change**: `_headers`/`robots.txt`/`noindex` are source files — a 1-line commit + push re-deploys in minutes.
- **SW caveat**: returning visitors hold a cached `baligo-pwa-vN` until the SW byte-diff updates; the activate handler purges old caches. Emergency content rollback reaches PWA users on next SW check (documented in `public/sw.js`).

### Analytics & Search Console
- [ ] **BLOCKED BY OWNER** (LR-21) — none implemented (site is tracking-free); Search Console submission recommended after launch; analytics requires privacy decision (LR-05) first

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
- npm ci: ✅ Passed at Sprint 5 start (496 packages); **re-run fresh at BGO-S6-LAUNCH-READINESS-01 (Node 24) — reproducible install confirmed** (sharp install-script warnings are npm-11 policy notices only, unused by this build)
- **npm audit (BGO-S6)**: 10 findings (2 low, 2 moderate, 5 high, 1 critical) — **all in build-time toolchain dependencies** (astro/esbuild/svgo/css-what/domutils/zod chains); none ship to the browser (static output only); advisories target Astro features not in use; the automated fix is a breaking astro@7 major — deferred to a post-launch upgrade task, Owner acknowledgment requested (LR-20)
- npm run build: ✅ Passed (**14 pages**; `sitemap-index.xml` + `sitemap-0.xml`, `robots.txt`, `_headers` in dist/; build chain now: astro build → CSP hash injection → SEO audit)
- npm run lint (`eslint .`, the CI step): ✅ Passed
- npx tsc --noEmit: ✅ Passed
- npx astro sync: ✅ Passed
- npx eslint src: ✅ Passed
- npx eslint public scripts (sw.js, sw-register.js, contact-form.js, tour-filter.js): ✅ Passed
- CSP build-output audit (scripted): ✅ inline payload set = 3 island runtime scripts + 1 island `<style>` + **8 inline JSON-LD data blocks (BGO-S5-CONTENT-SEO-03)**, all hash-allowed via build-time injection (11 script hashes + 1 style hash in `dist/_headers`); 0 inline `style=` attributes, 0 inline event handlers, 0 `javascript:` URLs across all 14 built pages; AD-12 CSS present (`min-h-[44px]`, `pb-[env(safe-area-inset-bottom)]`)
- **SEO audit (`scripts/audit-seo.mjs`, every build): ✅ PASSED — 15 pages audited, 0 problems** (unique titles/descriptions/canonicals, canonical↔sitemap↔noindex consistency, sitemap coverage, 291 internal references resolved)
- Browser QA (BGO-S5-QA-02 + BGO-S5-CONTENT-SEO-03, local harness: headless Chrome, `dist/` served with `dist/_headers` enforced incl. injected hashes; viewports 390×844 and 1280×900; sweep over all 15 routes): ✅ **25/25 assertions passed** — security headers present on responses; SW registers under CSP; 0 CSP violations/console errors (incl. inline JSON-LD); islands hydrate; S3-10/S3-11/S3-12 interactions; S4-3/S4-4/S4-5 functional; category pages, breadcrumbs, JSON-LD, noindex, footer links, 404 page verified; `/sw.js` + `/manifest.json` no-cache. Harness was ad-hoc (puppeteer-core outside the repo — not a committed dependency); evidence recorded here.
- NOT covered by local browser QA: real devices/other browsers, install prompt (icons missing, M16), screen-reader audit, production header delivery by Cloudflare Pages. (Offline simulation was subsequently covered — see the BGO-S6 offline tests in the Sprint 6 launch checklist.)

## Final Notes
- Sprint 4 (Product Catalogue, Search & PWA) **closed at commit `e1896e4`** (implementation `a65ff3d`; remediation `b4c231d`, `b50bfe4`, `b8270ca`, `7faf6eb`; CI gate fix `e1896e4`).
- Sprint 5 complete: BGO-S5-SECURITY-01 (CSP) at `fdaa629`; BGO-S5-QA-02 (hydration + CSP runtime QA) at `a24f146`; BGO-S5-CONTENT-SEO-03 (SEO & content integration) at `d52dbfe`; BGO-S5-PERF-04 (performance + accessibility audit + SEO link remediation) at `a82b8e6`. CSP configured in source and verified locally under an enforced-policy harness — **not claimed active in production** (no deployment authorized).
- SearchPill is rendered on every page via `Header.astro` (Global Search Pill, AD-12) plus once more on the `/tours` listing. S3-1 acceptance criteria text says "Home page" — current placement decision confirmed workable; Owner may revisit with HeroHomepage spec (M1).
- PWA foundation implemented; offline capability browser-verified at BGO-S6 (7/7). Icon assets still required for installability (M16). Cache version is `baligo-pwa-v5` (v4 was the last released version; v5 covers the BGO-S5-CONTENT-SEO-03 + PERF-04 content changes) and must be bumped when precache contents or site content change.
- Client-side search/filter fully functional with 8-approved-category taxonomy.
- Content collection schema validated with zod; AD-10 taxonomy aligned (8 approved, `nature` PROPOSED). `content/categories.json` now separates approved `categories` from `proposedThemes`.
- Sample tour content clearly marked as `[PLACEHOLDER]` (all three sample tours).
- AGENTS.md Current Phase = Sprint 5 (Content Integration, SEO, Security & QA).
- QA checklist separated into Code/Build Inspection vs Browser Validation; no claims of deployment or production readiness.

---

# PART 2 — FULL PLATFORM QA CHECKLIST (BGO-ARCH-01)

> Applies to Sprints 7–18 (full booking/payment/admin/e-voucher platform). All items below are **PENDING** until
> executed and evidenced. Historical Sprint 3–6 results above remain as the static-site baseline only.
> Status legend: `[ ]` pending · `[x]` verified with evidence noted · `[ ] N/A` not applicable (reason).

## Sprint 7 — Platform Foundation
- [ ] Staging Supabase project + Cloudflare preview isolated; access-protected; noindex verified
- [ ] Migrations apply cleanly to empty database and re-run reproducibly
- [ ] RLS default-deny tests: anon cannot read/write internal tables
- [ ] Admin login requires TOTP MFA; inactive admin blocked immediately
- [ ] `has_permission`/role checks enforced on server (not UI only)
- [ ] Hybrid SSR spike builds/deploys; prerendered routes remain static
- [ ] Security headers + nonce CSP present on SSR test route; no CSP violations
- [ ] No secrets in repo or client build output; env vars documented
- [ ] Existing lint / tsc / build / SEO audit gate pass

## Sprint 8 — Product Data & Admin Catalog
- [ ] Product draft validation shows missing required fields
- [ ] Content role cannot verify/approve/publish (negative tests)
- [ ] Operations verification requires complete checklist; audit logged
- [ ] Owner approval records approver/timestamp/note
- [ ] Publish blocked for unverified/unapproved products
- [ ] Editing critical field on published product creates new version; live unchanged
- [ ] Media upload rejects invalid MIME/size/missing alt; generates variants
- [ ] Supplier records internal-only; payout details restricted
- [ ] Audit log append-only; before/after captured
- [ ] Product lifecycle transition matrix tested (allowed + forbidden)

## Sprint 9 — Pricing, Availability & Inventory
- [ ] Quote calculation tested for all participant categories/options/add-ons/pickup surcharge
- [ ] Client-side price tampering ignored by server
- [ ] Concurrency test: two holds on capacity 1 → one succeeds, one rejected
- [ ] Capacity invariant holds under repeated parallel runs; no negative availability
- [ ] Hold expiry releases capacity and is reflected in calendar
- [ ] Blackout dates/exceptions block slots correctly
- [ ] Cut-off and advance-window rules enforced
- [ ] Timezone: UTC storage + Asia/Makassar display verified around midnight boundaries
- [ ] Admin capacity override requires reason and is audited
- [ ] Money values are integer IDR; rounding/tax display matches D35 when approved

## Sprint 10 — Public Catalog, Search & Content Platform
- [ ] Only PUBLISHED products reachable at `/tours/{slug}/`; others 404/410
- [ ] Unpublished/archived products absent from sitemap and search results
- [ ] Category page generated/linked only with ≥1 published product
- [ ] Metadata: unique title/description/canonical (trailing slash)/OG on every indexable page
- [ ] JSON-LD valid: Product/TouristTrip + Offer (real price IDR), BreadcrumbList; no fake ratings
- [ ] Dynamic sitemap updates on publish/unpublish; only indexable URLs included
- [ ] Search/filter results correct; parameterized URLs canonical/noindex per standard
- [ ] FAQ/legal pages noindex until approved; removed from noindex + added to sitemap only after approval
- [ ] Product images have alt, dimensions, srcset; LCP image prioritized
- [ ] Cache purge on publish verified; no stale unpublished content
- [ ] No sample/placeholder products in production-bound build
- [ ] SEO audit gate extended and passing

## Sprint 11 — Booking Request & Admin Confirmation
- [ ] Booking form submits → PENDING_CONFIRMATION with immutable price snapshot and reference
- [ ] Payment attempt from PENDING_CONFIRMATION rejected (unsafe workflow blocked)
- [ ] Double-submit with same idempotency key returns same booking
- [ ] Admin approve → APPROVED_AWAITING_PAYMENT + ACTIVE hold + payment deadline
- [ ] Admin reject → REJECTED with reason; no hold; notification queued
- [ ] Capacity conflict at approval rejected; no oversell
- [ ] Guest status page requires reference + email/token; IDOR tests pass for other bookings
- [ ] Request expiry job transitions to EXPIRED
- [ ] Inquiry endpoint persists + queues admin notification; Turnstile/rate limit active
- [ ] WhatsApp CTA opens correct number with prefilled context; email alternative visible
- [ ] Booking form keyboard/screen-reader accessible; 44px targets
- [ ] Status history append-only with actor/reason/timestamp

## Sprint 12 — Payment Integration
- [ ] Server-created gateway transaction amount equals booking total
- [ ] Client amount tamper ignored; gateway amount validated server-side
- [ ] Valid webhook signature processed once; booking CONFIRMED + voucher created in one transaction
- [ ] Invalid/missing signature rejected; security event logged; no state change
- [ ] Duplicate/replayed webhook returns 200 no-op; no duplicate email/voucher
- [ ] Browser success redirect alone never changes booking state
- [ ] Failure/deny path → PAYMENT_FAILED; retry allowed before deadline (max attempts enforced)
- [ ] Gateway expiry before deadline → APPROVED_AWAITING_PAYMENT retry allowed
- [ ] Deadline expiry → EXPIRED; hold released; open attempts closed
- [ ] Late payment after expiry/cancel → NOT revived; exception LATE_PAID; finance alert
- [ ] Amount mismatch → not confirmed; exception; alert
- [ ] Reconciliation job applies missed status via status API idempotently
- [ ] CSP allowlist minimal; server key absent from client; Permissions-Policy reviewed
- [ ] Sandbox E2E happy path, failure, expiry, retry verified

## Sprint 13 — Notifications & E-Voucher
- [ ] Outbox row created in same transaction as business event
- [ ] Worker claims/retries with backoff; failed sends alert admin
- [ ] Duplicate event key produces single send
- [ ] Provider delivery/bounce webhook updates status
- [ ] All required templates exist and reviewed (request, approved/payment, rejected, expired, failed, receipt,
      confirmed+voucher, reminder, operational update, cancellation/refund, inquiries, admin alerts)
- [ ] Voucher issued only on CONFIRMED; exactly one ACTIVE voucher (race test)
- [ ] Voucher content complete: reference, product, date/time, participants, meeting/pickup, instructions, QR,
      support contact, status
- [ ] Verification page minimal-info, noindex, no-store, rate-limited; invalid/revoked shown correctly
- [ ] Resend keeps voucher; reissue invalidates old token and issues new; both audited
- [ ] Redemption staff-only, idempotent, sets REDEEMED/COMPLETED; duplicate rejected
- [ ] Cancellation invalidates voucher immediately
- [ ] Reminder jobs send once per booking/reminder event
- [ ] SPF/DKIM/DMARC configured for sending domain; DMARC policy verified

## Sprint 14 — Cancellation, Refund & Exceptions
- [ ] Cancellation refund calculated from booking policy snapshot (boundary tests)
- [ ] Cancellation cancels voucher and creates refund row; unpaid cancellation creates none
- [ ] Refund approval role/threshold enforced; above threshold requires Owner
- [ ] Refund sum cannot exceed captured payment (DB constraint + race test)
- [ ] Refund completion only after gateway/bank verification; otherwise stays REFUND_PENDING
- [ ] Refund failure alerts finance and remains retryable
- [ ] Rejected refund restores CONFIRMED + reissued voucher only when valid
- [ ] Manual bank transfer requires reference/proof and audit
- [ ] Reschedule atomic: slot release/acquire and voucher reissue
- [ ] No-show/completed transitions audited; voucher consistent
- [ ] Exception queue surfaces late payment/excess/mismatch/refund failures
- [ ] Expiry sweep job complete/idempotent; failure alerting works

## Sprint 15 — Security, Privacy & Hardening
- [ ] RLS matrix all tables passes (anon/auth/roles)
- [ ] Auth: MFA enforced, lockout/backoff, session timeout, deactivation immediate
- [ ] RBAC negative tests across all roles/routes/RPCs
- [ ] Rate limits + Turnstile on booking/inquiry/login/voucher verify
- [ ] SSR CSP nonces + security headers; static CSP hashes; 0 violations sweep
- [ ] Private routes no-store + noindex + robots disallow (except noindex-crawl rule)
- [ ] Secret scan clean; no service keys in client bundles
- [ ] Privacy Policy + Terms approved/published; consent/marketing opt-in handled
- [ ] Retention/anonymization jobs tested
- [ ] Backup restore drill passed within RTO; PITR configured
- [ ] Incident response runbook + contacts confirmed
- [ ] Staging access-protected/noindex/separate keys verified
- [ ] `npm audit` reviewed and disposition recorded

## Sprint 16 — SEO, Content & Publication Readiness
- [ ] Every published product operationally verified + Owner approved (spot audit all)
- [ ] Zero placeholder/sample/coming-soon commercial content in production-bound build
- [ ] Full SEO audit gate green on production-bound build
- [ ] Structured data validated with real data; no fabricated reviews/ratings
- [ ] Sitemap contains only indexable URLs; robots.txt does not hide noindex-needed pages
- [ ] GSC + Bing verification prepared; sitemap submission staged; analytics per D31 privacy stance
- [ ] Redirects from changed/legacy URLs are 301 without chains
- [ ] Publish workflow updates page/sitemap/metadata and purges cache automatically
- [ ] Final content reviewed by Owner (catalog, FAQ, legal, contact, about, brand assets)
- [ ] Accessibility content pass (alt text, labels, contrast, touch targets)

## Sprint 17 — E2E QA, UAT & Operational Readiness
- [ ] Full E2E: public browse → request → admin approve → pay → confirm → email → voucher → redeem
- [ ] E2E negative paths: reject, expire, payment fail/retry, cancel before/after pay, refund, reschedule, no-show
- [ ] State machine matrix exhaustive (T1–T24 allowed/forbidden)
- [ ] Cross-browser: Chrome, Safari, Firefox, Edge; mobile iOS Safari + Android Chrome
- [ ] Responsive breakpoints 640/768/1024/1280 verified (historical residual closed)
- [ ] WCAG 2.2 AA automated + manual: keyboard, screen reader, 200% zoom, reduced motion, contrast
- [ ] 44px touch targets verified on devices incl. filter chips/SearchPill residual review
- [ ] Core Web Vitals lab targets on public + booking pages (LCP/CLS; INP proxy)
- [ ] PWA: public offline works; private routes never cached
- [ ] UAT completed by Owner/Admin/Ops/Finance/Support with role test accounts; sign-offs recorded
- [ ] SOP training delivered; incident/rollback runbooks reviewed
- [ ] Zero open blocker/critical/high security defects
- [ ] Go-live rehearsal completed (production-like config)

## Sprint 18 — Production Launch Smoke Tests
- [ ] `https://baligo.tours` live; HTTPS/HSTS; static + SSR routes load
- [ ] CSP + security headers present on static AND SSR responses; 0 browser CSP violations
- [ ] Home, tours, product, category, contact, booking flow render correctly on mobile + desktop
- [ ] Booking request → admin approval → real payment (small live test) → confirmation email received
- [ ] Payment webhook processed on production; receipt + voucher delivered; voucher verifies
- [ ] Voucher redemption works for staff; second redeem rejected
- [ ] Live refund test completed and reconciled
- [ ] Admin MFA login verified; each role permission spot-checked
- [ ] `/sitemap-index.xml` + `/robots.txt` correct; GSC property verified; sitemap submitted
- [ ] Transactional email delivered (not spam), SPF/DKIM/DMARC pass
- [ ] Unknown URL returns 404; archived/unpublished product returns 404/410
- [ ] Monitoring/alerts active; backup/PITR status confirmed
- [ ] Owner written launch approval recorded in DECISION_LOG
- [ ] Post-launch hypercare owner + rollback procedure confirmed

## Cross-Platform Evidence & Residual Items
- [ ] `QA_CHECKLIST.md` evidence recorded per executed item (date, level: source/build/browser/CI/production)
- [ ] `ACCEPTANCE_CRITERIA.md` fully traced to evidence
- [ ] No claim of "done" without independent verification per AGENTS.md §14
- [ ] Residual manual/field items documented (e.g., real-device INP/CrUX post-launch)
