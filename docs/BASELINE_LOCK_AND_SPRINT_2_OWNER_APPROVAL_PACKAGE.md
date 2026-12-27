# BALIGO.tours — Baseline Lock & Sprint 2 Owner Approval Package

*(Plan Mode / Documentation & Engineering Readiness — documentation baseline **LOCKED** by Owner directive (2026-12-20); no Git init, no production coding, no deployment)*

> **EXEC-09 reconciliation note (2026-12-27):** This package is preserved as the historical Sprint 0/2 baseline-lock record. Its Sprint 0-era statements (`no Git init`, `M12 pending`, `D19 pending review`, `AD-9 exclusions preserved`, `no code`, `main protected`) are **historical**, not current state. Under EXEC-09 Owner-approved resolutions R-01..R-09 (recorded in `docs/DECISION_LOG.md` §11): **AD-20 supersedes AD-9** (platform scope; AD-9 historical MVP record retained); **Cloudflare Pages retained with D21 Astro Hybrid direction recorded** (not implemented/provisioned); **M12 resolved** (existing repository `inatayana/baligo.tours`); **D1 npm, D3 ESLint + Prettier, D4 Husky + lint-staged** approved (hook activation requires separate implementation verification); **D5 superseded** (Sora + Plus Jakarta Sans); **D9 superseded** (AD-14/AD-16 real pricing); **canonical toolchain baseline Astro 5.18.2, Node 24, aligned lockfile** (R3 recovery baseline); **PR #1 unmerged pending separate merge authorization**; **Sprint 3 IN PROGRESS — NOT ACCEPTED; Sprint 7 BUILD MODE NOT AUTHORIZED**; no verified deployment. Current status: `docs/DECISION_LOG.md` §§11–12, `docs/SPRINT_PLAN.md`, `README.md`. This package does not authorize baseline lock deployment, Sprint 2 execution, merge, or Sprint 4–7 BUILD.

---

## 1. Accepted Baseline

Sprint 0 Documentation Closure is **ACCEPTED** by Owner directive (recorded in `docs/DECISION_LOG.md` Section 6; closure package reference `docs/SPRINT_0_CLOSURE_REPORT.md`). Established direction preserved:

- Brand: BaliGO — Destination & Hospitality (AD-1, AD-2); tagline "Discover Bali Beyond the Ordinary" (AD-3); domain baligo.tours (AD-4); English (AD-5).
- Stack: Astro + React + TypeScript + Tailwind CSS (AD-6); Cloudflare Pages hosting baseline (AD-7; D19 resolved, Cloudflare Pages retained; D21 Astro Hybrid direction recorded, not implemented); static-first islands architecture (AD-8; public static-first with D21 Hybrid direction).
- MVP exclusions (historical; **AD-9 superseded by AD-20**): no Supabase/Auth, no Midtrans, no booking engine, no user authentication — retained as historical MVP scope record; platform target includes discovery/booking/payment/admin/e-voucher (not implemented; Sprint 4–7 BUILD not authorized).
- Eight BaliGO-prefixed customer-facing categories (AD-10; canonical); mobile-first UX/navigation, Global Search Pill, bottom nav, desktop top nav, safe areas, 44px touch targets (AD-12).
- WCAG 2.2 AA target (D16); BaliGO Curated Standard internal framework (D17); one-week sprint cadence (D18); D19 **resolved** (Cloudflare Pages retained; D21 direction recorded).
- Product → Offer/Variant → Booking Configuration → Booking → Confirmation → E-Voucher architecture baseline integrated in `docs/PPS.md` Section 18 (not an implemented booking engine; historical MVP AD-9 exclusions superseded by AD-20 platform target; no implementation authorized).

## 2. Baseline Documents & Governing Authorities

Authoritative baseline documents (`docs/`):

| Document | Role | Status |
|----------|------|--------|
| `PRD.md` | Product requirements (what/why) | Accepted |
| `PPS.md` | Product/Platform spec & behavior (how); **Section 18** booking architecture baseline added | Accepted (Section 18 integrated) |
| `TECHNICAL_ARCHITECTURE.md` | Technical architecture; static-first, islands | Accepted |
| `DESIGN_SYSTEM.md` | Design tokens, CSS variables, components | **Updated** (colors/fonts aligned to DESIGN_TOKENS.md) |
| `DESIGN_TOKENS.md` | Detailed token system, search pill, theme | Accepted (category mapping corrected to 8) |
| `DESIGN_HANDOFF_PACKAGE.md` | Visual handoff package | Accepted |
| `WIREFRAMES.md` | Page layouts, components | Accepted |
| `VISUAL_DIRECTION.md`, `VISUAL_REVIEW_PACKAGE.md`, `VISUAL_APPROVAL_PACKAGE.md` | Visual approval | Accepted |
| `COMPONENT_SPECS.md` | Component specifications | Accepted |
| `CONTENT_MATRIX.md` | Content inventory | Accepted |
| `REPO_STRUCTURE.md` | Repository layout, branch strategy | Accepted |
| `DEVELOPMENT_STANDARDS.md` | Coding standards | Accepted |
| `SECURITY_STANDARDS.md` | Security standards | Accepted |
| `SEO_STANDARDS.md` | SEO & performance standards | Accepted |
| `ACCESSIBILITY_ANNOTATIONS.md` | Accessibility annotations | Accepted |
| `ACCEPTANCE_CRITERIA.md` | Verifiable completion criteria | Accepted |
| `QA_CHECKLIST.md` | QA procedures | Accepted |
| `SPRINT_PLAN.md` | Delivery sequence; Sprint 0 exit criteria updated | Accepted |
| `DECISION_LOG.md` | Decision register; Sprint 0 closure accepted (Section 6) | **Updated** |
| `AGENTS.md` | Agent instructions & governance | Accepted |
| `MISSING_INFO_ASSUMPTIONS.md` | Missing info / assumptions register | Accepted |

## 3. Material Conflicts Found & Resolved

Three material inconsistencies identified between baseline documents; resolved by adopting the Owner-approved token definitions (`DESIGN_TOKENS.md`) as authoritative and correcting category count errors:

| # | Conflict | Location | Resolution | Changed |
|---|----------|----------|------------|---------|
| 1 | Color palette conflict | `DESIGN_SYSTEM.md` declared teal primary `#0f766e` vs `DESIGN_TOKENS.md` Owner-approved Raspberry Red `#FA055F` | Adopt `DESIGN_TOKENS.md` as authoritative token system | `DESIGN_SYSTEM.md` updated `--color-primary: #FA055F`, `--color-primary-hover: #C8044C`, font stack `--font-heading: 'Sora'`, `--font-body: 'Plus Jakarta Sans'` |
| 2 | Typography conflict | `DESIGN_SYSTEM.md` declared `DM Sans` + system-ui vs `DESIGN_TOKENS.md` `Sora` + `Plus Jakarta Sans` | Adopt `DESIGN_TOKENS.md` as authoritative | Same edit as #1 |
| 3 | Category count "9" vs "8" (AD-10 = eight categories) | `DESIGN_TOKENS.md` L158; `PRD.md` PRD-BR-06; `COMPONENT_SPECS.md` L546; `MOBILE_FIRST_UX_REVIEW.md` L74/L150; `PAGE_SPECS_EXPLORE.md` L273; `PAGE_SPECS_HOMEPAGE.md` L248; `SPRINT_1_READINESS.md` L16/L77; `SPRINT_0_CLOSURE_REPORT.md` L128; `SPRINT_0_SIGN_OFF_PACKAGE.md` AD-10 row | Corrected to **8 BaliGO categories (AD-10)** | `DESIGN_TOKENS.md` L158; `PRD.md` PRD-BR-06 row; `SPRINT_0_SIGN_OFF_PACKAGE.md` AD-10 row; `SPRINT_0_CLOSURE_REPORT.md` L128; `SPRINT_1_READINESS.md` L16/L77; `MOBILE_FIRST_UX_REVIEW.md` L74/L150; `PAGE_SPECS_EXPLORE.md` L273; `PAGE_SPECS_HOMEPAGE.md` L248; `COMPONENT_SPECS.md` L546 |

Remaining "Nine"/"9" category-count occurrences in non-baseline sprint artifacts are routine typographical inconsistencies; corrected in core baseline docs above, remainder is a low-risk cleanup item for Sprint 1/Sprint 2. Does not block baseline lock or Sprint 2.

## 4. Pending Decisions — Classification & Impact Analysis

> **Historical Sprint 2 snapshot (reconciled under EXEC-09):** Since this snapshot, M12 is resolved (existing repo `inatayana/baligo.tours`), D19 is resolved (Cloudflare Pages retained; D21 direction recorded), D1/D3/D4 are approved (npm; ESLint + Prettier; Husky + lint-staged with hook activation verification pending), D5/D9 are superseded, and later platform decisions/gates/D22–D35/M26/G3/G4/M31 remain as recorded in `docs/DECISION_LOG.md` §11.3. The table below is preserved as history and does not claim current pending status.

Review of pending items (M12, D8–D15, D19):

| ID | Item | Sprint 2 Impact | Classification | Recommended Resolution | Affected Docs |
|----|------|-----------------|----------------|------------------------|---------------|
| M12 | Repository name / GitHub org | **Blocks Git initialization only** (Sprint 2 task); Sprint 1 product/design work proceeds in parallel | Genuine Sprint 2 blocker for Git init; not a documentation/planning blocker | Owner to provide GitHub org/repo name; then Git init in Sprint 2 | `DECISION_LOG.md` §4b M12; `SPRINT_PLAN.md` §2/§4; `REPO_STRUCTURE.md` §5 §8 |
| D8 | Contact form endpoint: real serverless vs placeholder | None for Sprint 2; placeholder per AD-9 | Agent-owned routine technical decision; future sprint | Retain placeholder (non-functional controls not represented as completed, AD-12); endpoint deferred to post-MVP | `PRD.md` PRD-BR-11; `PPS.md` §14; `WIREFRAMES.md` |
| D11 | CSP via Cloudflare `_headers` | Sprint 2 implementation detail | Agent-owned routine technical decision | Configure `_headers` CSP in Sprint 2; static assets only | `TECHNICAL_ARCHITECTURE.md` §7 §11; `PPS.md` §12 pending |
| D12 | Caching strategy details (max-age, stale-while-revalidate) | Sprint 2 implementation detail | Agent-owned routine technical decision | Static assets Cache First; HTML Network First with offline fallback | `PPS.md` §12; `TECHNICAL_ARCHITECTURE.md` |
| D13 | SEO meta tags per page (title/description/OG) | Sprint 5 content work; not Sprint 2 blocker | Future-sprint decision | Sprint 5; sitemap generation Sprint 4/5 | `PPS.md` §13 §63-65; `SEO_STANDARDS.md` |
| D14 | Sitemap/robots.txt generation | Sprint 4/5 build-time step; not Sprint 2 blocker | Future-sprint decision | Generate via `astro build` | `PPS.md` §13 §63-65; `SEO_STANDARDS.md` |
| D15 | Accessibility audit tooling: automated axe vs manual | Not a Sprint 2 blocker; WCAG 2.2 AA target already approved (D16) | Agent-owned routine decision | Manual WCAG 2.2 AA testing for Sprint 2; axe integration planned post-MVP | `PPS.md` §12; `ACCESSIBILITY_ANNOTATIONS.md`; `DEVELOPMENT_STANDARDS.md` |
| D19 | Hosting: Cloudflare Pages vs Workers | Already resolved baseline = Cloudflare Pages (AD-7); Sprint 2 comparison is documentation-only | Future-sprint documentation review | Keep Pages baseline for MVP; document comparison findings in Sprint 2 (no migration unless Owner approves) | `TECHNICAL_ARCHITECTURE.md` §9-10; `DECISION_LOG.md` §4a D19 |

**No escalation required.** None of the pending items materially affect business direction, brand, scope, architecture commitments, or legal exposure. Only M12 is a genuine Sprint 2 execution blocker (Git init); all others are agent-owned routine technical choices or deferred to appropriate sprints.

## 5. Baseline Lock — Operational Definition

Baseline lock is NOT performed by this package. Operational meaning once Owner authorizes:

- **Controlled baseline references:** `PRD.md`, `PPS.md`, `TECHNICAL_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `DESIGN_TOKENS.md`, `WIREFRAMES.md`, `COMPONENT_SPECS.md`, `REPO_STRUCTURE.md`, `DEVELOPMENT_STANDARDS.md`, `SPRINT_PLAN.md`, `DECISION_LOG.md`, `AGENTS.md`, `CONTENT_MATRIX.md`, `MISSING_INFO_ASSUMPTIONS.md`.
- **Change control:** After lock, agents identify approved requirements versus future proposals via AD/§ traceability in each document. Scope changes (material) require Owner approval; routine implementation details remain agent-owned.
- **Lock recording:** Git initialization, repo creation, and Cloudflare Pages baseline deployment require explicit Owner authorization (separate decision gate after this package).
- **Pre-requisite:** M12 (GitHub org/repo name) must be resolved before Git init; Sprint 1 product/design work may proceed independently.

## 6. Sprint 2 — Engineering Foundation Readiness Plan

### Objective
Establish Git baseline, Astro project scaffold, and technical foundation ready for Sprint 3 Core UI/Navigation. Measurable outcome: `astro build` succeeds with zero errors; TypeScript typecheck passes (`tsc --noEmit`); CI/CD pipeline runs on push; preview deployment to Cloudflare Pages works; repository structure matches `REPO_STRUCTURE.md`.

### In-Scope (Sprint 2)
- Initialize Git repository (once M12 resolved): `main` protected branch, `develop`, `feature/*`, `release/*`; conventional commits (`<type>(<scope>): <description>`).
- Initialize Astro project with React and Tailwind integrations; `adapter-static`.
- Configure TypeScript (`strict: true` in `tsconfig.json`), Tailwind v4 configuration review, CSS variables (design system tokens).
- Set up ESLint, Prettier, Husky, lint-staged pre-commit hooks.
- Configure CI/CD pipeline for Cloudflare Pages (`git push main` → `npm run build` → static output to edge; PR previews).
- Create `BaseLayout.astro` and `DefaultLayout.astro`.
- Set up content collections structure (`src/content/tours/` per AD-10 eight categories).
- Configure Astro integrations (React, Tailwind, Image, Sitemap).
- Configure CSP headers via Cloudflare Pages `_headers` (D11).
- Path alias `@/components`, `@/lib` vs relative imports (per `DEVELOPMENT_STANDARDS.md` §9).
- Baseline readiness verification: build, typecheck, lint pass; preview deploy works.

### Explicit Exclusions (AD-9 & scope discipline)
- No booking engine, no payments (Midtrans), no user authentication, no Supabase/Auth, no admin/CMS, no analytics scripts.
- No contact form submission endpoint (placeholder per D8; non-functional controls not represented as completed per AD-12).
- No SSR in MVP (static-first, AD-8).
- No Git init / deployment / production code — requires separate Owner authorization.
- D19 hosting comparison is documentation-only; no migration unless Owner approves.

### Dependencies & Prerequisite Decisions
- **Hard prerequisite:** M12 repository name / GitHub org (Owner-provided) blocks Git init only.
- No other pending decision blocks Sprint 2 planning; D8/D11/D12/D13/D14/D15/D19 deferred as above.

### Engineering Architecture & Repository Foundation
- Astro file-based routing at `src/pages/`: `/`, `/tours`, `/tours/[slug]`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms`, `/404`.
- `src/layouts/`: `BaseLayout.astro`, `DefaultLayout.astro`.
- `src/components/astro/`: Header, Footer, TourCard, CTAButton, Section, SearchPill, BottomNav (mobile disabled tabs).
- `src/components/react/`: MobileMenu, ContactForm, FAQAccordion, FilterBar, SearchPill (islands only).
- `src/content/tours/`: Markdown collections with category slugs (8 AD-10 categories).
- `src/styles/global.css`: CSS custom properties per `DESIGN_SYSTEM.md` / `DESIGN_TOKENS.md` (Raspberry Red primary `#FA055F`, teal/amber accents).
- `astro.config.mjs`, `package.json`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.mjs`, `.gitignore`, `.env.example`.
- `package.json` scripts: `dev`, `build` (`astro build`), `preview`, `astro`.

### Agent Roles & Execution Controls (Sprint 2)
- **Product Owner:** owns product vision/scope/prioritization; resolves M12; authorizes phase transitions; approves baselines and gates.
- **Architect:** maintains technical architecture docs; ensures AD alignment; reviews Sprint 2 implementation plan pre-execution; documents trade-offs; escalates conflicts.
- **Coding Agents:** implement only authorized scope per active phase; inspect existing code before changing; follow approved architecture/standards; no unsupported assumptions about product behavior; no unrelated refactoring; no duplicate implementation; no unrequested dependencies; no bypassing acceptance criteria/QA; report blockers only when they materially prevent progress; concise evidence-based completion reports.
- **Orchestrator:** validates integration and consistency across Sprint 2 deliverables before reporting complete.

### Task Sequence & Dependencies
1. Resolve M12 (Owner-provided GitHub org/repo name) → blocks task 2.
2. Initialize Git repo with branch strategy & conventional commits.
3. Scaffold Astro + React + Tailwind project; TypeScript strict config.
4. Add ESLint/Prettier/Husky/lint-staged.
5. Create base layouts + content collections (`src/content/tours/`).
6. Configure CI/CD for Cloudflare Pages; preview deployment.
7. Configure CSP headers via `_headers`; path aliases.
8. Verification: `astro build`, `tsc --noEmit`, lint; preview works; repo matches `REPO_STRUCTURE.md`.

### Acceptance Criteria (per deliverable)
| Deliverable | Acceptance Criterion |
|-------------|----------------------|
| Git repository | `main` protected; `develop` integrated; conventional commits used; repo matches `REPO_STRUCTURE.md` |
| Astro project scaffold | `astro build` succeeds with zero errors; pages compile |
| TypeScript | `tsc --noEmit` passes; `strict: true` enforced |
| Lint/format | ESLint + Prettier clean; Husky hooks installed |
| CI/CD | Pipeline runs on push to `main`; PR preview deployments work |
| Cloudflare Pages preview | Static output deployed; preview URL loads |
| Content collections | `src/content/tours/` schema per AD-10 eight categories; build includes collection |
| CSP headers | `_headers` configured for static assets |

### Verification & QA
- Build time target < 2 minutes; initial page weight < 500KB gzipped (`TECHNICAL_ARCHITECTURE.md` §6).
- Core Web Vitals targets: LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms (Rule 13).
- WCAG 2.2 AA target (D16): manual accessibility review of Sprint 2 layouts; focus-visible styles per `DESIGN_SYSTEM.md` §7.
- No secrets in frontend code; no API keys committed; no user data collected (static only).
- Rollback/recovery: Git branch `main` protected; revert via PR; Cloudflare Pages rollback to previous deployment if needed.

## 7. Engineering Orchestration Rules

- One authoritative task specification per assigned task; explicit file ownership/change boundaries where practical.
- Agents must inspect existing code before changing it; follow approved architecture and standards.
- No unsupported assumptions about product behavior or business rules; no unrelated refactoring or scope expansion.
- No duplicate implementation of existing functionality; no unrequested dependencies.
- No bypassing acceptance criteria or QA; blockers reported only when they materially prevent progress.
- Concise, evidence-based completion reports; orchestrator validates integration/consistency before reporting complete.
- Controlled workflow with minimal bureaucracy.

## 8. Final Readiness Assessment

| Area | Status | Evidence |
|------|--------|----------|
| Documentation baseline | ✅ Complete | `DECISION_LOG.md` Section 6 accepted; `PPS.md` Section 18 added |
| Conflicts resolved | ✅ Resolved | Color/font/category-count fixes applied |
| Pending decisions | 🟡 Deferred / agent-owned | M12 blocks Git init only; D8–D15/D19 deferred per §4 |
| Baseline lock | ⏳ Not performed (requires Owner authorization) | Operational definition in §5 |
| Sprint 2 readiness | ✅ Plan ready (historical snapshot) | Objective, scope, tasks, acceptance criteria defined |
| Genuine Owner decisions required | **Historical: NONE at Sprint 0/2 snapshot** | Reconciled current state: pending platform decisions D22–D35, M26, G3/G4, M31 final staging setup remain open (`docs/DECISION_LOG.md` §11.3); legacy M12/D8–D15/D19 status reconciled (M12/D19 resolved; D1/D3/D4 approved; D5/D9 superseded) |

**Recommendation (historical):** Owner to approve Sprint 2 package → resolve M12 → authorize Baseline Lock → authorize Sprint 2 execution. Approval of this package does NOT authorize baseline lock or Sprint 2 execution; each gate requires separate explicit Owner authorization. **Reconciled current state (EXEC-09):** Sprint 3 IN PROGRESS — NOT ACCEPTED; Sprint 4–7 BUILD NOT AUTHORIZED; PR #1 unmerged; no verified deployment; platform target (AD-20) not implemented.

---

## 9. Exact File Paths & Sections Updated

- `docs/PPS.md` — new Section 18 (booking architecture baseline).
- `docs/DECISION_LOG.md` — new Section 6 (Sprint 0 closure acceptance); renumbered Sections 6–10.
- `docs/SPRINT_PLAN.md` — Sprint 0 exit criteria lines 46–48 updated to reference accepted closure package.
- `docs/DESIGN_SYSTEM.md` — primary color `#FA055F`, hover `#C8044C`, font stack Sora/Plus Jakarta Sans.
- `docs/DESIGN_TOKENS.md` — L158 category mapping corrected to 8 BaliGO categories (AD-10).
- `docs/PRD.md` — PRD-BR-06 corrected to Eight strategic BaliGO categories.
- `SPRINT_0_SIGN_OFF_PACKAGE.md` — AD-10 categories row corrected to 8.
- `SPRINT_0_CLOSURE_REPORT.md` — line 128 corrected to Eight Categories / 8 categories.
- `SPRINT_1_READINESS.md` — L16/L77 corrected to Eight categories.
- `MOBILE_FIRST_UX_REVIEW.md` — L74/L150 corrected to 8 categories.
- `PAGE_SPECS_EXPLORE.md` — L273 corrected to 8 categories.
- `PAGE_SPECS_HOMEPAGE.md` — L248 corrected to 8 categories.
- `COMPONENT_SPECS.md` — L546 corrected to 8 categories (AD-10).
- `SPRINT_PLAN.md` — L56 category count wording corrected to "eight strategic categories (AD-10)" from "nine".

**Stop condition reached.** Package submitted for Owner approval. The documentation baseline lock is recorded in `docs/DECISION_LOG.md` Section 6 (Owner authorized 2026-12-20). Sprint 2 execution pending M12 resolution and Owner authorization. Git init, production coding, dependency installation, or deployment pending explicit Owner authorization.