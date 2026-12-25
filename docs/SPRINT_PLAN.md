# Sprint Plan — BaliGO Pre-Launch Website

> Sprint 0 planning document. Sprint breakdown, timeline, and dependencies.
> Planning only — no implementation.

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

## 2. Sprint 0 — Discovery & Planning (Current)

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

### Technical Tasks
- Initialize Git repository (once M12 resolved)
- Initialize Astro project with React and Tailwind integrations
- Configure TypeScript, Tailwind, CSS variables (design system tokens)
- Set up ESLint, Prettier, Husky, lint-staged
- Configure CI/CD pipeline for Cloudflare Pages
- Establish branch strategy and commit conventions
- Create `BaseLayout.astro` and `DefaultLayout.astro`
- Set up content collections structure (`src/content/tours/`)
- Configure Astro integrations (React, Tailwind, Image, Sitemap)

### Exit Criteria
- `astro build` succeeds with zero errors
- TypeScript typecheck passes (`tsc --noEmit`)
- CI/CD pipeline runs on push
- Preview deployment to Cloudflare Pages works
- Repository structure matches REPO_STRUCTURE.md

## 5. Sprint 3 — Core UI & Navigation

**Goal:** Implement global navigation, search pill, and core UI components per AD-12.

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

## 7. Sprint 5 - Content Integration, SEO, Security & QA

**Goal:** Content population, SEO, security hardening, accessibility, performance optimization.

**Status (updated BGO-S5-CONTENT-SEO-03 + BGO-S5-PERF-04):** SEO meta, sitemap, robots, CSP, the technical content-integration structure, and the automated performance/accessibility audits are implemented and build-audited (see `QA_CHECKLIST.md` Sprint 5 results). Final content itself (tours, FAQ, legal, about story, contact details) remains blocked on Product Owner input (M2–M6, M8, M16); manual accessibility QA and real-device/field verification remain for Sprint 6.

### Technical Tasks
- Full content integration (replace all placeholders with final content) — **structure complete; final content blocked on PO (M2–M6)**
- Add SEO meta tags (title, description, Open Graph) per page — ✅ done (all 14 pages, unique, build-audited; og:image pending M8)
- Configure `sitemap.xml` and `robots.txt` generation — ✅ done (sitemap auto-generated; robots.txt static with `/offline/` disallowed)
- Implement CSP headers via Cloudflare Pages `_headers` — ✅ done in source + build output + local browser verification (deployed behavior pending)
- Performance audit and optimization (LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms) — ✅ automated (BGO-S5-PERF-04): Lighthouse mobile+desktop on 5 routes — **CLS 0 everywhere**, desktop performance 100, mobile 91–97; LCP 2.6 s in lab-simulated 4G (0.1 s over target; unthrottled ~0.3–0.7 s); INP not lab-measurable (field metric) — TBT proxy 30–290 ms mobile; real-device field verification post-launch
- Accessibility audit (WCAG 2.2 AA target; D16 approved) — ✅ automated (BGO-S5-PERF-04): axe-core 0 violations across all 15 routes; Lighthouse Accessibility 100 everywhere; **manual QA (screen reader, keyboard-only, real devices) still pending**
- Security audit: no secrets, no user data, CSP configured — ✅ configured; deployed verification pending
- Cross-browser testing preparation — pending

### Content Tasks
- Product Owner supplies all final content: tour descriptions, contact details, FAQ, legal text, about story, brand copy — **PENDING (M2, M3, M4, M5, M6, M8)**; placeholder shells exist and are `noindex`ed until approved

### Exit Criteria
- All pages have SEO meta tags — ✅ (build-audited)
- Sitemap and robots.txt generated — ✅
- Lighthouse scores meet targets (LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms) — pending
- Accessibility checklist passed (WCAG 2.2 AA) — pending
- CSP headers active — ✅ in source/build; deployed behavior pending (D11)
- No secrets or user data in build output — ✅ (verified; no backend, no analytics, no tracking)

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

### Blockers
- M12 (Repository name/GitHub org) blocks **Git initialization only** — Sprint 1 product/design work can proceed in parallel
- M2 (Tour catalog) does **not** block structural templates — UI scaffolding uses clearly marked placeholders
- Content delays: cannot complete Sprint 4–5 without tour copy, contact details, FAQ, legal text
- Brand assets missing: cannot finalize design system without logo and approved colors

## 10. Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Content delays | High | High | Content matrix tracks owners/due dates; placeholder content enables UI dev |
| Scope creep (booking/payments) | High | Medium | Strict scope enforcement; future features explicitly excluded |
| Design changes mid-sprint | Medium | Medium | Design system locked after Sprint 1 approval |
| Cloudflare Pages configuration issues | Low | Low | Early spike in Sprint 2 to verify deployment |
| PWA browser compatibility | Medium | Medium | Progressive enhancement; core features work without PWA |

## 11. Decisions Requiring Confirmation

- [ ] Sprint start date
- [ ] Product Owner availability for content review
- [ ] Whether to add a dedicated content sprint before development
- [ ] Proposed strategic direction: "BaliGO Curated Standard" internal quality framework
- [ ] Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers (D19, Sprint 2)