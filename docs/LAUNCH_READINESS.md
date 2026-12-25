# Launch Readiness — BaliGO First Production Deployment

> BGO-S6-LAUNCH-READINESS-01 deliverable. Owner decision package + deployment readiness status.
> **Nothing in this document deploys, merges, or publishes anything.** Every LR item below requires explicit Owner approval before the corresponding action is taken.

---

## 1. Executive Summary

The codebase is **technically ready for a first controlled deployment** to Cloudflare Pages: builds are reproducible (`npm ci` verified), the full check chain (lint, TypeScript, CSP hash injection, SEO audit gate) passes, the PWA works offline (browser-verified), accessibility is clean in automated audits, and security headers ship in the build output.

What is **not** ready is the **content**: the live site would publish sample tours, a non-functional demo contact form, placeholder legal pages, and placeholder brand assets. Every one of those gaps is an Owner decision (below), not an engineering task. Publishing "as-is" is *possible* today only because every placeholder is honestly labeled — the Owner must decide whether that is acceptable for a first controlled launch or whether specific items must land first.

**Recommended minimum launch bar (Owner call, LR-24):** final contact channel (LR-02) + final tour content or explicit approval of the sample catalogue (LR-01) + indexing policy (LR-14). Everything else can ship as an approved placeholder or be noindexed/deferred.

---

## 2. Verification Status Levels (how each claim was verified)

| Level | Meaning | Evidence in this repo |
|---|---|---|
| **Source-verified** | Read in the source code | Code review comments in commits |
| **Build-verified** | Verified in `dist/` after `npm run build` | `scripts/audit-seo.mjs` (runs in the build, fails the build), CSP hash injection output |
| **Browser-verified** | Executed in a real local browser against `dist/` served with `dist/_headers` enforced | `QA_CHECKLIST.md` Sprint 4–6 harness results (25/25 functional, 15-route axe, 7/7 offline) |
| **CI-verified** | Will run on GitHub Actions | `.github/workflows/ci.yml` (npm ci, lint, tsc, build) — **triggers on push/PR to `main` only; first real run happens at merge** |
| **Production-unverified** | Not verifiable until a real deployment exists | All Cloudflare Pages behavior (header delivery, CDN caching, domain, HTTPS, HSTS effect) |

No production, real-device, or real-user (CrUX/INP field) verification has been performed. **Deployed-header behavior and production performance remain explicitly unverified until after first deployment.**

---

## 3. Owner Decision Package

Format per decision: current state → why it matters → options (where a genuine choice exists) → recommendation + rationale → impact if deferred → blocks launch?

### A. Content & Business Facts (must not be fabricated — Owner-supplied)

**LR-01 — Final tour catalogue content (M2)** — *BLOCKS LAUNCH (per recommendation)*
- **State**: 3 sample tours (`src/content/tours/*.md`), each marked with a `PLACEHOLDER` comment: sample data for scaffolding; final copy, images, and operational details pending PO.
- **Why**: The tour listing/detail pages are the product. Publishing invented tours, prices, or itineraries would be fabricating commercial claims (prohibited).
- **Options**: (a) Owner supplies final catalogue before launch; (b) Owner explicitly approves publishing the sample catalogue as-is (each page already says "Pre-launch sample catalogue"); (c) reduce public exposure (see LR-14) until content lands.
- **Recommendation**: (a) or (b) — but it must be an explicit Owner choice. The technical pipeline (content collection, slug validation, SEO metadata) is ready; adding a tour is: add a Markdown file, add its slug to `public/sw.js` precache, bump `CACHE_NAME` (all documented in-file).
- **Deferred impact**: Site publishes sample products; brand risk if visitors mistake samples for bookable offers. Mitigated by explicit "Contact for pricing" + sample disclaimers.
- **Blocks launch**: Yes (decision required; either outcome is shippable).

**LR-02 — Contact channel (M3)** — *BLOCKS LAUNCH (per recommendation)*
- **State**: `/contact/` has a **frontend-only demo form** (no message is sent — labeled "Demo: no backend submission"). No address, email, phone, or WhatsApp anywhere on the site.
- **Why**: A public business site with no working contact channel cannot serve its purpose (lead capture is the site's stated role).
- **Options**: (a) Owner supplies real contact details (email/WhatsApp/address) and we publish them alongside the form; (b) approve launching with the demo form + its honest labeling and no other channel; (c) wire a form endpoint — **new scope** (backend/service), requires a privacy policy (LR-05) first and explicit approval.
- **Recommendation**: (a) — minimal, zero engineering, unblocks the site's core purpose. (c) is out of current MVP scope.
- **Deferred impact**: Site is informational-only; leads are lost.
- **Blocks launch**: Yes (decision required).

**LR-03 — Homepage hero copy (M1)** — *Does not block*
- **State**: Approved tagline AD-3 ("Discover Bali Beyond the Ordinary") + factual descriptor copy; the full hero headline/subheadline design copy is pending.
- **Recommendation**: approve current factual copy or supply final copy (a content-only edit).
- **Deferred impact**: Cosmetic; current copy is honest and on-brand.

**LR-04 — FAQ content (M4)** — *Does not block (already noindexed)*
- **State**: `/faq/` shell with a "content in preparation" note; `noindex` and excluded from the sitemap.
- **Recommendation**: publish final Q&A (then remove `noindex` + the sitemap filter entry — a 2-line change, documented in `SEO_STANDARDS.md` §5), or leave the shell noindexed at launch.
- **Deferred impact**: None while noindexed.

**LR-05 — Privacy Policy text (M5, legal review)** — *Owner/legal call*
- **State**: `/privacy/` noindexed shell; the pre-launch site **collects no user data** (no backend, no analytics, no cookies, no tracking).
- **Why**: If the site stays data-free, a privacy policy is a best practice rather than a legal necessity in most regimes — but only the Owner's legal counsel can confirm for the operating jurisdiction.
- **Recommendation**: publish approved policy text before launch if any data capture (analytics, form endpoint, CRUX is passive) is ever planned; otherwise the noindexed shell is defensible short-term.
- **Deferred impact**: Legal exposure risk assessment is outside engineering scope; flag for counsel.
- **Blocks launch**: Owner/legal to determine.

**LR-06 — Terms of Service text (M6, legal review)** — same structure as LR-05 (noindexed shell; nothing is sold through the pre-launch site).

**LR-07 — Footer copyright line (M7)** — *Does not block*
- **State**: "© BaliGO — Destination & Hospitality" (approved brand AD-1/AD-2 only; no year, no legal entity).
- **Recommendation**: Owner confirms or supplies the final form (e.g., year + legal entity name from M13).

**LR-08 — Brand assets: logo, og:image, final favicon (M8)** — *Does not block (placeholders shipped, marked)*
- **State**: Text wordmark in header (not an image asset); placeholder `public/favicon.svg` (pink rounded square + "B", explicitly marked "placeholder pending M8"); **no og:image** — social shares render without an image; hero/tour images are honest "coming soon" blocks.
- **Recommendation**: supply final assets (logo SVG/PNG, 1200×630 og:image, favicon) before or shortly after launch. og:image is the highest-value missing asset for link sharing.
- **Deferred impact**: Degraded social/link previews; favicon is functional but placeholder-branded.

**LR-09 — Final color palette (M9)** — *Does not block; approval recommended*
- **State**: Interactive small-text elements use `--color-brand-600` `#C8044C` (5.87:1, WCAG AA) since BGO-S5-PERF-04 because the primary `#FA055F` measures **3.99:1 on white** (fails the 4.5:1 AA text threshold — the old design-token claim of 4.5:1 was wrong and has been corrected in `DESIGN_TOKENS.md`). `#FA055F` is retained for large/bold text (logo, h1), decorative accents, and focus rings (passes the 3:1 large-text/UI rule). D16 (WCAG 2.2 AA) is the approved constraint that drove this.
- **Options**: (a) approve the current split (pink for display, brand-600 for interactive); (b) choose a different AA-passing brand pink (needs a design pass + re-audit).
- **Recommendation**: (a) — already implemented, audited (axe 0 violations), and derived from an existing approved token.
- **Deferred impact**: None technically; M9 stays open until the Owner blesses the palette formally.

**LR-10 — Social media handles (M11)** — *Does not block* — none on the site; supply handles to add to the footer, or publish without.

**LR-11 — Legal/business identity on About (M13, M14)** — *Does not block (content is generic by design)*
- **State**: `/about/` uses only approved facts (brand, descriptor, tagline, 8 categories, pre-launch status). No company registration, address, or trademark claims — correctly not fabricated.
- **Recommendation**: Owner supplies verified identity text when ready; until then the page makes no business claims, which is safe.

### B. PWA (AD-11 — approved requirement)

**LR-12 — PWA icons + installability (M16)** — *Does not block launch; blocks PWA installability*
- **State**: `manifest.json` references 8 PNG icons (`/icons/icon-*.png`) that **do not exist** (console 404 on load; PWA not installable). No icons have been invented (correct — brand assets).
- **Recommendation**: Owner supplies icon PNGs (72–512, incl. 192 + 512 maskable) → drop into `public/icons/` → installability works with no code change. Alternatively, if icons will take time, remove the icon array temporarily — **Owner call, not recommended** (installability is an approved requirement AD-11).
- **Deferred impact**: No install prompt anywhere (per Rule 13, never guaranteed on all browsers anyway); one console 404 per page load (documented in QA checklist).

**LR-13 — Offline fallback content (M17)** — *Does not block*
- **State**: Generic but functional offline page ("You are currently offline…"), precached and **browser-verified (7/7 offline tests)**: precached pages serve full content offline; uncached routes serve the fallback.
- **Recommendation**: optional branding pass on the fallback copy; functionally complete.

### C. Site & Strategy

**LR-14 — Pre-launch indexing policy** — *BLOCKS LAUNCH (per recommendation)*
- **State**: Site is fully crawlable (`Allow: /` + sitemap with all 10 indexable URLs) while content is sample/pending.
- **Options**: (a) **Launch indexed as-is** — every page honestly labels sample content; fastest, matches "controlled launch of a pre-launch site"; (b) **Hold indexing** — add `noindex` for all pages (one `_headers` rule) until final content lands, then flip; sitemap can stay (harmless) or be deferred; (c) CF Pages "serve but discourage" via `X-Robots-Tag` header — same effect as (b), header-level.
- **Recommendation**: (a) if the Owner approves LR-01(b) sample publishing and wants early SEO presence; (b) if launch is a technical milestone before content. Either is a 1-line change; must be an explicit Owner decision because it affects what Google indexes for the domain long-term.
- **Deferred impact**: If no decision is made, the site launches crawlable by default — the de-facto current policy.

**LR-15 — Category URL pattern `/categories/{slug}/`** — *Does not block; approval requested*
- **State**: Implemented in BGO-S5-CONTENT-SEO-03 (data-driven, only for categories with ≥1 tour, fully linked, in sitemap). New URLs relative to the approved Sprint 1 sitemap inventory.
- **Recommendation**: approve (or propose an alternative pattern — a rename is cheap now, expensive after indexing).

**LR-16 — Contact form disposition** — *Blocks nothing by itself; pairs with LR-02*
- **State**: Demo form, frontend-only, honest labeling. Options folded into LR-02.

**LR-17 — Caching strategy for hashed assets** — *Does not block; recommended approval*
- **State**: Governance keeps caching details explicitly pending. `/_astro/*` files are content-hashed but currently served with default (short-lived) caching → repeat visitors revalidate assets unnecessarily.
- **Recommendation**: add one `_headers` rule: `/_astro/*  Cache-Control: public, max-age=31536000, immutable`. Safe (hash-named files change URLs when content changes). Requires Owner approval because caching strategy is a pending-decision area per governance.

**LR-18 — HSTS subdomain readiness** — *Deployment-day checklist item (not a content decision)*
- **State**: HSTS ships with `includeSubDomains` (1-year browser cache). `SECURITY_STANDARDS.md` §2 documents the prerequisites. Before flipping DNS/deploying: confirm every current and planned subdomain of `baligo.tours` serves valid HTTPS (including any `www`, staging, or preview subdomains). `preload` is deliberately not sent.

**LR-19 — Domain, DNS, and Cloudflare Pages project (Owner dashboard actions)** — *BLOCKS LAUNCH (mechanically)*
- **State**: Nothing deployed; no Pages project exists yet. Engineering cannot perform these (they are account actions).
- **Owner steps (documented for the deployer)**: create Pages project from the GitHub repo (production branch `main` after merge), build command `npm run build`, build output `dist`, root `/`, Node version from `.nvmrc` (24; alternatively set `NODE_VERSION=24` env), add custom domain `baligo.tours` (+ `www` redirect decision), verify SSL/HTTPS, then run the production smoke test list in `QA_CHECKLIST.md` §Launch.

**LR-20 — Toolchain vulnerability disposition (npm audit: 10 findings)** — *Does not block (build-time only); Owner acknowledgment requested*
- **State**: All findings are in **build-time toolchain dependencies** (astro, esbuild, svgo, css-what, domutils, zod chains). **None ship to the browser** — the output is static HTML/CSS/JS. The advisories target Astro features this site does not use (server rendering, server islands, image endpoints, MDX, View Transitions). The automated fix (`astro@7`) is a **breaking major upgrade**.
- **Recommendation**: acknowledge and ship; schedule a post-launch upgrade task (astro 5 → 7 migration with re-verification). Do **not** force-upgrade during launch prep.

**LR-21 — Analytics & Google Search Console** — *Does not block; opt-in*
- **State**: None implemented (correct default — the site collects nothing; adding analytics requires the privacy decision LR-05 first).
- **Recommendation**: submit `sitemap-index.xml` in Search Console after launch (free, no user tracking). Analytics only if the Owner approves a tool + the privacy policy covers it.

**LR-22 — Merge to `main` + branch protection** — *BLOCKS LAUNCH (mechanically)* — Owner action. Note: CI runs on push/PR to `main`, so the merge itself triggers the first full CI pass (npm ci, lint, tsc, build with both audit gates).

**LR-23 — Deployment authorization** — *BLOCKS LAUNCH* — the final gate per AGENTS.md §5. Owner (or Owner + Architect per the gate table).

**LR-24 — Launch minimum bar** — *Owner call that selects between the options above*: recommended minimum = LR-02 (real contact channel) + LR-01 decision (final catalogue or explicit sample approval) + LR-14 (indexing choice). All other items can launch as approved-placeholders or stay noindexed/deferred.

---

## 4. Deployment Readiness Summary

| Area | Status | Evidence |
|---|---|---|
| Build reproducibility | ✅ `npm ci` verified (Node 24, `.nvmrc`, CI aligned) | BGO-S6 run |
| Build + SEO audit gate | ✅ 14 pages, 0 problems, 305 internal refs | `scripts/audit-seo.mjs` in every build |
| CSP + security headers | ✅ Source/build/browser-verified; **production-unverified** | QA_CHECKLIST Sprint 5–6 |
| Hydration, search, filters, forms | ✅ Browser-verified (25/25) | QA_CHECKLIST |
| Offline / PWA core | ✅ Browser-verified (7/7 offline tests, SW cache-key fix) | BGO-S6 evidence |
| Accessibility (automated) | ✅ axe 0/15 routes, Lighthouse 100 | BGO-S5-PERF-04 |
| Accessibility (manual: screen reader, keyboard-only, devices) | ⚠️ NOT PERFORMED | Residual |
| Performance | ✅ Lab: CLS 0, desktop 100, mobile 91–97; INP field data pending post-launch | QA_CHECKLIST |
| Content (tours, contact, legal, brand) | ⛔ **OWNER-PENDING** | LR-01…LR-13 |
| Cloudflare Pages project, DNS, HTTPS, HSTS | ⛔ **OWNER ACTION** | LR-18, LR-19 |
| Merge + deploy authorization | ⛔ **OWNER ACTION** | LR-22, LR-23 |

**Verdict**: technically ready; content-readiness is an Owner decision package, and the deployment mechanics (LR-19/22/23) are Owner dashboard/gate actions.

---

## 5. Decisions Requiring Confirmation

All LR-01…LR-24 items above. The task-mandated decisions that cannot be delegated or assumed: LR-01, LR-02, LR-14, LR-24 (content/contact/indexing/minimum-bar), plus the mechanical gates LR-19, LR-22, LR-23.

**Document Status:** BGO-S6-LAUNCH-READINESS-01 — prepared for Owner review; no deployment, merge, or configuration change performed.
**Dependencies:** MISSING_INFO_ASSUMPTIONS (M1–M18), DECISION_LOG (D16–D19), QA_CHECKLIST.md (launch checklist), SECURITY_STANDARDS.md §2 (HSTS), SEO_STANDARDS.md (indexing policy).
