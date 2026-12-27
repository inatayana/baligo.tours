# Sprint Plan — BaliGO Platform

> Sprint 0 planning document retained as sprint breakdown, timeline, and dependencies, reconciled under **EXEC-09** (2026-12-27, R-01/R-04/R-06/R-08/R-09).
> **Status reconciliation:** Sprint 0 is a **historical, completed planning phase** (not the current phase). The project is past Sprint 0 with a minimal Astro scaffold on `main`, failing `main` CI, and unmerged branches; **Sprint 3 remains IN PROGRESS — NOT ACCEPTED**; Sprint 4–6 work is not accepted; **Sprint 7 BUILD MODE is NOT AUTHORIZED** (G4; M26/G3 open). AD-20 governs platform scope and supersedes AD-9; platform-target capabilities are not implemented or authorized.
> **Canonical toolchain baseline (R-04):** Astro 5.18.2, Node 24, aligned lockfile (R3 recovery baseline); Tailwind v4 evaluation deferred.
> **Branch/CI disposition (R-08):** R3 baseline selected; PR #1 remains unmerged pending separate merge authorization; `main` branch protection/rulesets are not configured; no agent merge/delete/rewrite/settings change is authorized.
>
> **Scope layers (EXEC-10-R1):** This sprint plan describes the historical MVP Delivery Scope and Sprint-Level Implementation Scope (Sprint 3 Core UI & Navigation). It is not the Ecosystem Vision, Complete Platform Capability Scope (AD-20), or Deferred capabilities. See `docs/ECOSYSTEM_ROADMAP.md` §2 for all five scope layers.

## 1. Sprint Overview

| Sprint | Focus | Goal | Duration |
|--------|-------|------|----------|
| Sprint 0 | Discovery & Planning | Documentation, architecture, planning, risk and assumption register | 1 week |
| Sprint 1 | Product & Design Readiness | Brand, messaging, product structure, sitemap, wireframes, user journey, content strategy, design approval | 1 week |
| Sprint 2 | Engineering Foundation | Git baseline, Astro project scaffold, technical foundation and engineering setup | 1 week |
| Sprint 3 | Core UI & Navigation | Global Search Pill, bottom navigation, desktop top nav, safe areas, touch targets, unobstructed flows | 1 week |
| Sprint 4 | Product Catalogue, Search & PWA | Tour catalogue, search/filter, PWA service worker, caching, offline strategy | 1 week |
| Sprint 5 | Content Integration, SEO, Security & QA | Content population, SEO meta, sitemap, CSP, security audit, accessibility, performance | 1 week |
| Sprint 6 | Launch Readiness | Final QA, cross-browser/device testing, stakeholder review, production deployment | 1 week |

**Total estimated timeline: 7 weeks** (estimated delivery plan, not a guaranteed launch date)

## 2. Sprint 0 — Discovery & Planning (Historical / Completed Planning Phase)

> Historical record. Sprint 0 planning deliverables were completed and recorded as a documentation baseline lock (2026-12-20); this is not current project state, sprint acceptance of later sprints, or authorization to deploy. M12 is resolved (existing repo), Git/GitHub exists, AD-9 is superseded by AD-20, and D19 is resolved.

**Goal:** Complete and approved documentation package.

### Deliverables
- [ ] README.md — project overview
- [ ] TECHNICAL_ARCHITECTURE.md — Astro + React architecture
- [ ] SITEMAP.md — page hierarchy
- [ ] WIREFRAMES.md — wireframe descriptions
- [ ] DESIGN_SYSTEM.md — design tokens, CSS variables
- [ ] CONTENT_MATRIX.md — content inventory
- [ ] REPO_STRUCTURE.md — repository layout
- [ ] DEVELOPMENT_STANDARDS.md — coding standards
- [ ] SPRINT_PLAN.md — this document
- [ ] ACCEPTANCE_CRITERIA.md — acceptance criteria
- [ ] MISSING_INFO_ASSUMPTIONS.md — unresolved decisions
- [ ] BRAND_BUSINESS_ARCHITECTURE.md — brand architecture
- [ ] DECISION_LOG.md — decision register
- [ ] SECURITY_STANDARDS.md — security standards
- [ ] SEO_STANDARDS.md — SEO & performance standards
- [ ] QA_CHECKLIST.md — QA checklist
- [ ] PRD.md — Product Requirements Document
- [ ] PPS.md — Product & Platform Specification
- [ ] AGENTS.md — agent instructions

### Exit Criteria
- Product Owner approves all documentation (including Sprint 0 documentation closure package, recorded as ACCEPTED in `DECISION_LOG.md` Section 6)
- All unresolved decisions documented with owners and due dates
- Sprint 0 closure package accepted by Owner (DECISION_LOG.md Section 6)

## 3. Sprint 1 — Product & Design Readiness

**Goal:** Approved product and design specifications ready for engineering implementation.

### Tasks
- Brand messaging and positioning finalized (AD-1 through AD-3)
- Product structure defined: eight strategic categories (AD-10)
- Sitemap and page hierarchy approved
- Wireframes for all pages completed and reviewed
- User journey maps for key flows (search, tour discovery, inquiry)
- Content strategy and content matrix approved
- Design system (colors, typography, components) approved
- Mobile-first UX/navigation specification approved (AD-12)
- Accessibility target confirmed (WCAG 2.2 AA approved; D16)

### Exit Criteria
- Product Owner signs off on brand, product structure, sitemap, wireframes, design system
- All design decisions documented in DECISION_LOG.md
- Content matrix complete with owners and due dates

## 4. Sprint 2 — Engineering Foundation

**Goal:** Git baseline, Astro project scaffold, technical foundation and engineering setup.

**Reconciled status notes (EXEC-09):** M12 resolved (existing repository `inatayana/baligo.tours`); a minimal Astro scaffold and GitHub Actions CI exist on `main`, but `main` CI fails at `npm ci` (Astro `^6.0.0` vs `@astrojs/tailwind` peer; Node 20). The R3 recovery baseline fixes the toolchain (Astro 5.18.2, Node 24, aligned lockfile) and has a Tool-reported passing branch CI run, but remains unmerged on draft PR #1. D1 npm, D3 ESLint + Prettier, D4 Husky + lint-staged approved (pre-commit hook activation requires separate implementation verification). No preview/production deployment is verified.

### Technical Tasks
- Initialize Git repository (once M12 resolved) — **done: existing repository `inatayana/baligo.tours`**
- Initialize Astro project with React and Tailwind integrations
- Configure TypeScript, Tailwind, CSS variables (design system tokens)
- Set up ESLint, Prettier, Husky, lint-staged (D1/D3/D4 approved; hook activation requires implementation verification)
- Configure CI/CD pipeline for Cloudflare Pages (main CI currently failing; R3 recovery baseline unmerged)
- Establish branch strategy and commit conventions
- Create `BaseLayout.astro` and `DefaultLayout.astro`
- Set up content collections structure (`src/content/tours/`)
- Configure Astro integrations (React, Tailwind, Image, Sitemap)

### Exit Criteria
- `astro build` succeeds with zero errors
- TypeScript typecheck passes (`tsc --noEmit`)
- CI/CD pipeline runs on push (main failing; branch CI Tool-reported)
- Preview deployment to Cloudflare Pages works — **NOT VERIFIED**
- Repository structure matches REPO_STRUCTURE.md (actual minimal scaffold differs; see reconciled `REPO_STRUCTURE.md`)

## 5. Sprint 3 — Core UI & Navigation (**IN PROGRESS — NOT ACCEPTED**)

See `docs/SPRINT_0_CLOSURE_REPORT.md`, `docs/GOVERNANCE_HARDENING_AUDIT.md`, and `docs/DECISION_LOG.md` §11 for evidence. Sprint 3 implementation on `feature/sprint3-core-ui-navigation` is unmerged and unaccepted; acceptance requires classified evidence and Owner sign-off, never branch labels or agent reports.

**Goal:** Implement global navigation, search pill, and core UI components per AD-12 (historical MVP scope; platform target under AD-20 not implemented).

### Technical Tasks
- Implement Global Search Pill (WHERE, WHEN, WHAT, WHO) — mobile and desktop
- Implement Mobile Bottom Navigation: Discover, Explore, Saved, Trips, Profile
- Implement Desktop Top Navigation
- Implement iOS/Android safe area handling (CSS env())
- Implement minimum 44px touch targets on all interactive elements
- Ensure search and booking flows are unobstructed
- Non-functional controls not represented as completed features
- Create Header and Footer components
- Create reusable UI components (Button, Card, Input, Accordion)

### Exit Criteria
- Navigation works on all breakpoints (mobile, tablet, desktop)
- Search pill renders and functions (UI only, search logic Sprint 4)
- Bottom navigation works on mobile
- Touch targets ≥ 44px verified
- Safe areas handled correctly
- No non-functional controls appear as completed

## 6. Sprint 4 — Product Catalogue, Search & PWA

**Goal:** Tour catalogue, search/filter functionality, and PWA implementation.

### Technical Tasks
- Configure Astro content collection for tours (`src/content/tours/`)
- Create `src/pages/tours.astro` listing page with filter bar
- Create `src/pages/tours/[slug].astro` detail page
- Create `TourCard.astro` reusable component
- Implement search/filter functionality (client-side for static build)
- Implement PWA: service worker registration (Workbox or custom)
- Configure caching strategy (static assets, HTML, API responses)
- Configure offline fallback and content
- Add web app manifest with BaliGO branding
- Configure CSP headers via Cloudflare Pages `_headers`

### Content Tasks
- Product Owner supplies tour Markdown files (frontmatter + body) for all eight categories
- Placeholder images for tour cards

### Exit Criteria
- Tour listing page renders all tours from collection with filters
- Tour detail page renders correct content per slug
- Search/filter works on static build
- PWA installs on supported browsers (install prompt not required on every browser/device)
- Service worker registers and caches assets
- Offline fallback page works
- CSP headers configured
- 404 for invalid tour slugs

## 7. Sprint 5 — Content Integration, SEO, Security & QA

**Goal:** Content population, SEO, security hardening, accessibility, performance optimization.

### Technical Tasks
- Full content integration (replace all placeholders with final content)
- Add SEO meta tags (title, description, Open Graph) per page
- Configure `sitemap.xml` and `robots.txt` generation
- Implement CSP headers via Cloudflare Pages `_headers`
- Performance audit and optimization (LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms)
- Accessibility audit (WCAG 2.2 AA target; D16 approved)
- Security audit: no secrets, no user data, CSP configured
- Cross-browser testing preparation

### Content Tasks
- Product Owner supplies all final content: tour descriptions, contact details, FAQ, legal text, about story, brand copy

### Exit Criteria
- All pages have SEO meta tags
- Sitemap and robots.txt generated
- Lighthouse scores meet targets (LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms)
- Accessibility checklist passed (WCAG 2.2 AA)
- CSP headers active
- No secrets or user data in build output

## 8. Sprint 6 — Launch Readiness

**Goal:** Final QA, stakeholder review, production deployment.

### Tasks
- Full cross-browser testing (Chrome, Safari, Firefox, Edge)
- Mobile device testing (iOS Safari, Android Chrome)
- Touch targets ≥ 44px verified on devices
- No horizontal scroll on mobile
- Stakeholder review and sign-off
- Production deployment to Cloudflare Pages
- DNS configuration for `baligo.tours`
- Post-launch monitoring setup

### Exit Criteria
- All content finalized and approved
- Cross-browser testing passed
- Mobile testing passed
- Production deployment live at `https://baligo.tours`
- Product Owner signs off on launch

## 9. Dependencies

> **Historical MVP plan note (EXEC-09 R-01):** Sprint 1–6 structure and exit criteria below describe the historical static pre-launch website plan (AD-9). Under AD-20 (governing platform scope, superseding AD-9) the platform target includes discovery/booking/payment/admin/e-voucher; those capabilities are not implemented and Sprint 4–7 BUILD is NOT AUTHORIZED (G4; M26/G3 open; final Free Tier staging setup pending). This plan is not approval of any sprint.

### Internal Dependencies

| Dependent Sprint | Depends On | Description |
|-----------------|-----------|-------------|
| Sprint 1 | Sprint 0 | Architecture and design system approved |
| Sprint 2 | Sprint 1 | Product/design specifications approved |
| Sprint 3 | Sprint 2 | Engineering foundation (Git, Astro, CI/CD) established |
| Sprint 4 | Sprint 3 | Core UI/Navigation components ready |
| Sprint 5 | Sprint 4 | Product catalogue, search, PWA functional |
| Sprint 6 | Sprint 5 | Content, SEO, security, QA complete |

### External Dependencies

| Dependency | Purpose | Status | Risk |
|------------|---------|--------|------|
| Astro framework | Static site generator | Approved | Low |
| React | UI interactivity islands | Approved | Low |
| Tailwind CSS | Styling | Approved | Low |
| Cloudflare Pages | Hosting/deployment | Approved (baseline) | Low |
| GitHub | Version control, CI/CD | Approved | Low |
| Content (copy, images, legal) | Page content | **MISSING** | High |
| Brand assets (logo, colors) | Design system | **MISSING** | Medium |

### Blockers (Reconciled)
- ~~M12 (Repository name/GitHub org)~~ — **resolved** (existing repository `inatayana/baligo.tours`, EXEC-09 R-05); no longer blocks Git initialization
- **Toolchain/CI:** `main` CI failing at `npm ci`; R3 baseline (Astro 5.18.2, Node 24, aligned lockfile) selected but PR #1 unmerged pending separate merge authorization (R-04/R-08)
- **Gates:** G4 Sprint 7 BUILD MODE NOT AUTHORIZED; G3 staging access open; M26 admin identity/role designation open; M31 final Free Tier staging service setup pending
- **Pending platform decisions:** D22, D23, D24, D26–D29, D31–D33, D35 (see `docs/DECISION_LOG.md` §11.3) — do not implement by assumption
- M2 (Tour catalog) does **not** block structural templates — UI scaffolding uses clearly marked placeholders (historical MVP; AD-14 listing integrity applies to commercial listings)
- Content delays: cannot complete Sprint 4–5 without tour copy, contact details, FAQ, legal text
- Brand assets missing: cannot finalize design system without logo and approved colors

## 10. Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Content delays | High | High | Content matrix tracks owners/due dates; placeholder content enables UI dev |
| Scope creep / unauthorized platform implementation | High | Medium | AD-20 governs platform target but Sprint 4–7 BUILD is NOT AUTHORIZED; separate TAC/gates required; no implementation by assumption |
| Design changes mid-sprint | Medium | Medium | Design system locked after Sprint 1 approval |
| Cloudflare Pages configuration / deployment uncertainty | Medium | Medium | Cloudflare Pages retained (D19 resolved); deployment/Cloudflare/DNS NOT VERIFIED; requires separate authorization/spike (R-03/R-09) |
| PWA browser compatibility | Medium | Medium | Progressive enhancement; core features work without PWA |

## 11. Decisions Requiring Confirmation (Reconciled)

- [ ] Sprint start dates / scheduling for future platform work (not authorized by EXEC-09)
- [ ] Product Owner availability for content review
- [ ] Whether to add a dedicated content sprint before development
- [x] "BaliGO Curated Standard" internal quality framework — **D17 APPROVED** (framework existence approved; detailed criteria/scoring/thresholds require framework design and Owner approval; not an external certification)
- [x] Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers — **D19 RESOLVED** (EXEC-09 R-03): Cloudflare Pages retained; D21 Astro Hybrid direction recognized (not implemented/provisioned)
- [x] Governance framework — EXEC-05/07 framework **approved in principle** by Owner (EXEC-09 R-09), subject to reconciliation and independent verification; documented governance ≠ enforced controls (GitHub protections/rulesets/security settings require separate authorization)
- [ ] Platform pending decisions D22–D35, M26, G3/G4, M31 final Free Tier staging setup — see `docs/DECISION_LOG.md` §11.3