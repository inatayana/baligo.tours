# REQUIREMENTS TRACEABILITY MATRIX

**Purpose:** Map Owner decisions to product requirements, technical specifications, design specifications, source code, tests, QA evidence, and owner acceptance. Each row represents one requirement trace.

---

## A. Traceability Matrix

| Owner Decision | Business Requirement | Product Requirement | Technical Specification | Source Code / Config | Test Evidence | QA Evidence | Owner Acceptance |
|----------------|---------------------|---------------------|--------------------------|----------------------|---------------|--------------|------------------|
| AD‑1 Master Brand | Provide distinct brand identity | Define brand name, tagline, visual identity | Brand assets in `BRAND_BUSINESS_ARCHITECTURE.md`; assets in `mockups/` | No code changes; assets exist | Visual review; design token consistency | Design review (owner) | ACCEPTED |
| AD‑2 Descriptor | Destination & Hospitality descriptor | Document descriptor in all public material | `BRAND_BUSINESS_ARCHITECTURE.md` | None | Visual consistency check | Design review | ACCEPTED |
| AD‑3 Working Tagline | Tagline “Discover Bali Beyond the Ordinary” | Tagline used in hero copy, meta tags | `HERO_COPY_PROPOSALS.md`, `PAGE_SPECS_HOMEPAGE.md` | None | Hero copy review | Design review | ACCEPTED |
| AD‑4 Domain baligo.tours | Domain ownership | DNS configuration (deferred) | `PRODUCT_UX_DECISIONS.md` | None | DNS check pending | Owner decision pending | PENDING |
| AD‑5 Primary Language | English as primary language | UI content in English | `PAGE_SPECS_*.md` content | None | Content review | Design review | ACCEPTED |
| AD‑6 Technology Stack | Astro 6.0.0, React 18, TypeScript 5.x, Tailwind CSS 3.x | Static‑first islands architecture | `package.json`, `astro.config.mjs`, `tailwind.config.js` | `astro.config.mjs`, `tailwind.config.js`, `postcss.config.mjs` | Build passes, lint passes, type‑check passes | QA verifies build/lint/type‑check | ACCEPTED |
| AD‑7 Hosting Cloudflare Pages | Hosting on Cloudflare Pages | Static site deployment | `PRODUCT_UX_DECISIONS.md` | No production code; `dist/` output | Build output present; deploy not yet performed | QA confirms build output | PENDING |
| AD‑8 Architecture Static‑first, islands | No SSR, client‑only hydration | Static‑first islands architecture | `astro.config.mjs` (output: static) | `astro.config.mjs`, `src/pages/*.astro` | Build succeeds with static output | QA confirms static output | ACCEPTED |
| AD‑9 MVP Exclusions | No Supabase, auth, booking engine, Midtrans | No backend services, no user authentication | `AGENTS.md` §9, `BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md` | No `auth/`, `supabase/`, `booking/` folders | CI runs without backend; no auth code present | QA checklist confirms no auth code | ACCEPTED |
| AD‑10 Strategic Business Categories | Nine BaliGO‑prefixed categories | List nine categories for product catalog | `COMPONENT_SPECS.md`, `BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md` | `content/categories.json` | QA verifies category count | Owner sign‑off recorded | ACCEPTED (but conflict C1 vs commit `6cd9fce`) |
| AD‑11 PWA | Web app manifest, icons, service worker, caching, offline fallback | Implement PWA manifest, service worker, offline fallback | `astro.config.mjs` (partial PWA config) | No service‑worker file present; only static assets | No PWA tests; CI does not verify PWA | QA checklist not updated for PWA | PENDING |
| AD‑12 Mobile‑first UX/Navigation | Global Search Pill, bottom nav, desktop top nav, safe areas, 44px touch targets | UI components meet touch‑target size, safe‑area CSS, responsive breakpoints | `MOBILE_FIRST_UX_REVIEW.md`, `DESIGN_TOKENS.md` | `src/components/astro/SearchPill.astro`, `BottomNav.astro`, `Header.astro` | Lint and visual QA pass; no automated size checks | QA checklist (AD‑12) confirms 44px; manual review passed | ACCEPTED |
| AD‑16 WCAG 2.2 AA | WCAG 2.2 AA accessibility | Ensure all UI components meet WCAG criteria | `SECURITY_STANDARDS.md`, `ACCESSIBILITY_ANNOTATIONS.md` | No automated a11y tests; manual review only | Manual accessibility review passed; no automated a11y test results | QA checklist (AD‑16) confirms compliance | ACCEPTED |
| AD‑17 BaliGO Curated Standard | Internal quality framework (six pillars) | Authenticity, quality, safety, local connection, transparency, guest satisfaction | `BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md` | None | Framework review pending | Owner decision pending | PENDING |
| AD‑18 Sprint Cadence | One week per sprint | Sprint cadence documented | `SPRINT_PLAN.md` | None | Sprint review completed | Owner sign‑off | ACCEPTED |
| AD‑19 Hosting Architecture Comparison | Cloudflare Pages vs Cloudflare Workers | Comparison report pending | `PRODUCT_UX_DECISIONS.md` | None | None | Owner decision pending | PENDING |
| D16 WCAG 2.2 AA target | Accessibility target | WCAG compliance | `SECURITY_STANDARDS.md` | None | Manual a11y review | QA checklist | ACCEPTED |
| D17 Curated Standard | Quality framework | Framework existence approved | `BASELINE_LOCK...` | None | Framework review pending | Owner decision pending | PENDING |
| D18 Sprint Cadence | One‑week sprints | Sprint cadence defined | `SPRINT_PLAN.md` | None | Sprint review passed | Owner sign‑off | ACCEPTED |
| D19 Hosting Architecture Comparison | Pending review | Hosting comparison | `PRODUCT_UX_DECISIONS.md` | None | None | Owner decision pending | PENDING |

---

## B. Traceability Gaps

| Gap ID | Description | Gap Type | Impact |
|--------|-------------|----------|--------|
| TG1 | PWA (AD‑11) has no implementation and no test evidence | Requirement with no specification / no test | Cannot verify PWA compliance; requires Owner approval |
| TG2 | Category count conflict (AD‑10): baseline states 9, commit `6cd9fce` references 8 | Requirement vs specification mismatch | Ambiguous business categorisation; Owner decision needed |
| TG3 | AI‑EOS blueprint not linked to any approved decision | Specification with no implementation / no owner decision | Risk of scope creep; Owner must approve Phase 1 |
| TG4 | No automated accessibility tests | Requirement with no test | WCAG compliance relies on manual review only |
| TG5 | No PWA service‑worker file | Requirement with no implementation | PWA not functional yet |
| TG6 | No CI check for touch‑target sizes | Requirement with no automated test | Touch‑target compliance manual only |

---

## C. Implementation‑to‑Requirement Mapping

| Source File | Requirements Mapped |
|-------------|---------------------|
| `astro.config.mjs` | AD‑6 (tech stack), AD‑8 (architecture), AD‑11 (partial PWA) |
| `tailwind.config.js` | AD‑12 (touch targets via design tokens) |
| `package.json` | AD‑6 (stack versions) |
| `src/components/astro/SearchPill.astro` | AD‑12 (search pill navigation) |
| `src/components/astro/BottomNav.astro` | AD‑12 (bottom navigation) |
| `src/components/astro/Header.astro` | AD‑12 (desktop top nav) |
| `content/categories.json` | AD‑10 (categories) |
| `_headers` | Security CSP (AD‑16, security standards) |
| `.github/workflows/ci.yml` | AD‑6 (build/lint pipeline) |

---

## D. Acceptance Claims Without Evidence

| Feature | Claimed Status | Evidence Available? | Gap |
|---------|----------------|---------------------|-----|
| PWA | Requirement approved (AD‑11) | No service‑worker, no manifest | TG5 |
| Accessibility | WCAG 2.2 AA (AD‑16) | Manual review only | TG4 |
| Category count | Nine categories (AD‑10) | Conflict with commit `6cd9fce` | TG2 |

---

*End of REQUIREMENTS TRACEABILITY MATRIX.*