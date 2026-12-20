# Decision Log — BaliGO Pre-Launch Website

> Sprint 0 planning document. Records three categories: (1) approved Product Owner decisions AD-1..AD-12, (2) repository decisions/assumptions not confirmed as AD approvals, (3) pending decisions requiring Product Owner input.

## 1. Approved Product Owner Decisions (AD-1 through AD-12)

| ID | Decision | Approved Value | Status |
|----|----------|----------------|--------|
| AD-1 | Master Brand | BaliGO | Approved |
| AD-2 | Descriptor | Destination & Hospitality | Approved |
| AD-3 | Working Tagline | Discover Bali Beyond the Ordinary | Approved |
| AD-4 | Domain | baligo.tours | Approved |
| AD-5 | Primary Language | English | Approved |
| AD-6 | Technology Stack | Astro + React + TypeScript + Tailwind CSS | Approved |
| AD-7 | Hosting | Cloudflare Pages | Approved |
| AD-8 | Architecture | Static-first, islands architecture | Approved |
| AD-9 | MVP Exclusions | No Supabase/Auth, no Midtrans, no booking engine, no user authentication | Approved |
| AD-10 | Strategic Business Categories | Eight BaliGO-prefixed customer-facing categories: BaliGO Tours, BaliGO Experiences, BaliGO Activities, BaliGO Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality (Nature is a secondary discovery attribute, not a customer-facing primary category) | Approved |
| AD-11 | PWA | Approved product requirement (install prompt not required on every browser/device; service worker / offline implementation details pending) | Approved |
| AD-12 | Mobile-first UX / Navigation | Global Search Pill (WHERE, WHEN, WHAT, WHO); bottom nav (Discover, Explore, Saved, Trips, Profile); desktop top nav; iOS/Android safe areas; min 44px touch targets; unobstructed search and booking flows; non-functional controls not represented as completed features | Approved |

## 2. Additional Approved Decisions (D16–D19)

| ID | Decision | Status |
|----|----------|--------|
| D16 | WCAG 2.2 AA accessibility target | APPROVED |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED |
| D18 | Sprint cadence: one week per sprint | APPROVED |
| D19 | Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers | PENDING REVIEW |

## 3. Repository Decisions and Assumptions Not Confirmed as AD Approvals

These are repository decisions/assumptions recorded in MISSING_INFO_ASSUMPTIONS.md and SPRINT_PLAN.md but not evidenced as AD approvals. Disposition: **Not an AD approval; pending Product Owner input.**

- [ ] System fonts: System fonts (Sprint 0) (D5) — **Approved (PO confirmed)**.
- [ ] Contact form endpoint: Real serverless function vs placeholder (D8) — see MISSING_INFO_ASSUMPTIONS.md (D8 pending).
- [ ] Price display on tours: Show price vs "Contact for pricing" (D9) — **Approved (PO confirmed: "Contact for pricing")**.
- [ ] Dark mode: Included vs deferred (D6) — repository decision.
- [ ] Blog section: Included vs deferred (D7) — see SITEMAP.md §7.
- [ ] Single-language (English) site (A6) — see MISSING_INFO_ASSUMPTIONS.md A6.
- [ ] Cloudflare Pages hosting (A8) — see README.md §2.
- [ ] No analytics in MVP (A9) — see MISSING_INFO_ASSUMPTIONS.md A9.
- [ ] No PWA/offline in MVP (A10) — corrected: PWA is an approved product requirement (AD-11); implementation details pending.
- [ ] Markdown content collection (A5) — see CONTENT_MATRIX.md.
- [ ] Path aliases (@/components, @/lib) vs relative imports (DEVELOPMENT_STANDARDS.md §9) — repository decision.
- [ ] Conventional commits format (REPO_STRUCTURE.md §6) — workflow standard.

## 4. Pending Decisions Requiring Product Owner Input

### 4a. Decisions (D1–D15, D19)

| # | Decision | Options | Recommended | PO Decision | Due Date | Status |
|---|----------|---------|-------------|-------------|----------|--------|
| D1 | Package manager | npm / pnpm / yarn | npm | — | — | Open |
| D2 | Sprint duration | 1 week / 2 weeks | 1 week | — | — | **Approved (D18)** |
| D3 | Linter setup | ESLint + Prettier / none | ESLint + Prettier | — | — | Open |
| D4 | Pre-commit hooks | Husky + lint-staged / none | Husky + lint-staged | — | — | Open |
| D5 | Font source | System fonts / Google Fonts | System fonts (Sprint 0) | **Approved (PO confirmed)** | — | **Approved** |
| D6 | Dark mode | Included / deferred | Deferred | — | — | Open |
| D7 | Blog section | Included / deferred | Deferred | — | — | Open |
| D8 | Contact form endpoint | Real serverless / placeholder | Placeholder (Sprint 0) | — | — | Open |
| D9 | Price display on tours | Show price / "Contact for pricing" | "Contact for pricing" | **Approved (PO confirmed)** | — | **Approved** |
| D10 | PWA implementation | Full PWA / none | PWA approved product requirement, details pending | — | — | Open |
| D11 | CSP implementation | Configured via Cloudflare _headers / none | Via Cloudflare Pages _headers (pending detail) | — | — | Open |
| D12 | Caching strategy | Implemented / none | Pending (caching details pending) | — | — | Open |
| D13 | SEO meta tags | All pages | Per-page `<title>`, description, OG (pending) | — | — | Open |
| D14 | Sitemap/robots.txt generation | Generated / none | Generate via astro build (pending) | — | — | Open |
| D15 | Accessibility audit tooling | Automated axe / manual | Manual + planned automation (pending) | — | — | Open |
| D19 | Hosting architecture comparison | Cloudflare Pages vs Cloudflare Workers | Pages baseline (AD-7) | — | Sprint 2 | **Pending Review** |

### 4b. Missing Information (M1–M18)

| # | Item | Why Needed | Blocker For | Requested From | Due Date | Status |
|---|------|-----------|-------------|----------------|----------|--------|
| M1 | Brand value proposition / tagline | Homepage hero copy | Sprint 1 (Home) | Product Owner | — | Open |
| M2 | Tour catalog (titles, descriptions, durations, locations, prices) | Tour listing + detail pages | Sprint 4 | Product Owner | — | Open |
| M3 | Contact details (address, email, phone/WhatsApp) | Contact page | Sprint 5 | Product Owner | — | Open |
| M4 | FAQ questions and answers | FAQ page | Sprint 5 | Product Owner | — | Open |
| M5 | Privacy Policy text | `/privacy` page | Sprint 5 | Product Owner (legal) | — | Open |
| M6 | Terms of Service text | `/terms` page | Sprint 5 | Product Owner (legal) | — | Open |
| M7 | Copyright text | Footer | Sprint 1 | Product Owner | — | Open |
| M8 | Logo and brand assets | Design system, header/footer | Sprint 1 | Product Owner | — | Open |
| M9 | Brand colors (final palette) | Design system CSS variables | Sprint 1 | Product Owner | — | Open |
| M10 | Font selection | Typography system | Sprint 1 | Product Owner | — | Open |
| M11 | Social media handles/links | Footer social icons | Sprint 1 | Product Owner | — | Open |
| M12 | Repository name / GitHub org | Repo setup | **Git initialization only** | Product Owner / Tech Lead | — | Open |
| M13 | Legal registration per business model | Compliance/launch | Launch | Product Owner (legal) | — | Open |
| M14 | Trademark status | Brand protection | Launch | Product Owner (legal) | — | Open |
| M15 | **Original definition requires source verification** | — | — | — | — | **Unresolved** |
| M16 | PWA icons and manifest metadata | PWA installability | Sprint 4 | Product Owner / Designer | — | Open |
| M17 | Offline fallback content | PWA offline capability | Sprint 4 | Product Owner | — | Open |
| M18 | Search URL parameter convention | Search URL/state sync | Sprint 4 | Architect | — | Open |

### 4c. Unresolved Questions (Open Questions for Product Owner)
1. Existing brand guideline/logo?
2. Tour prices displayed or "Contact for pricing"?
3. English-only or Bahasa Indonesia?
4. Target launch date?
5. Primary content author/approver?
6. Preferred GitHub organization?
7. Proposed strategic direction: "BaliGO Curated Standard" internal quality framework?

## 5. Risks from Missing Information

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Content delays block Sprint 4–5 | High | High | UI built with placeholders; content integrated in Sprint 5 |
| Brand changes require rework | Medium | Medium | Design system uses CSS variables for easy updates |
| Legal review delays launch | Medium | Low | Legal pages scheduled late (Sprint 5) to allow review time |

## 6. Sprint 0 Documentation Closure — Accepted

**Status**: **ACCEPTED** by Owner directive (2026-12-20, Sprint 0 finalization).

- **What was closed**: Sprint 0 documentation package finalized; Tripbylocals target-source audit preserved as *targeted* source-level reference (not full repository audit); material ambiguities resolved with concrete source evidence; remaining items kept as deferred non-blocking risks.
- **Files updated**:
  - `docs/PPS.md` — new **Section 18** (lines 604–654): Product → Offer/Variant → Booking Configuration → Booking → Confirmation → E-Voucher Architecture baseline.
  - `docs/DECISION_LOG.md` — new **Section 6** (this entry).
  - `docs/SPRINT_PLAN.md` — Sprint 0 exit criteria now include closure acceptance.
- **Completion reference**: `/d/_Project/baligo.tours/docs/PPS.md#§18` and `/d/_Project/baligo.tours/docs/DECISION_LOG.md#Section 6`.
- **Preserved**: All AD-1..AD-12, D16..D19, D17 intact; no reopening of completed audits/resolved decisions; **documentation baseline lock authorized by Owner directive (recorded in Section 10)**; no Git init, Sprint 2 execution, production code, dependency install, or deployment performed.

### Baseline Lock Record

**Status**: **LOCKED** by Owner directive (2026-12-20). Scope: documentation baseline lock only. Governing documents (authoritative baseline references): `docs/PRD.md`, `docs/PPS.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/DESIGN_TOKENS.md`, `docs/DESIGN_HANDOFF_PACKAGE.md`, `docs/WIREFRAMES.md`, `docs/COMPONENT_SPECS.md`, `docs/CONTENT_MATRIX.md`, `docs/REPO_STRUCTURE.md`, `docs/DEVELOPMENT_STANDARDS.md`, `docs/SECURITY_STANDARDS.md`, `docs/SEO_STANDARDS.md`, `docs/ACCESSIBILITY_ANNOTATIONS.md`, `docs/ACCEPTANCE_CRITERIA.md`, `docs/QA_CHECKLIST.md`, `docs/SPRINT_PLAN.md`, `docs/AGENTS.md`, `docs/MISSING_INFO_ASSUMPTIONS.md`. Change-control procedure for future baseline modifications is preserved in Section 10 of `docs/BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md`.

## 7. Sign-Off Required

- [ ] This Sprint 0 documentation package
- [ ] Approved technology stack (AD-1..AD-7, A8)
- [ ] Scope exclusions (AD-9)
- [ ] Sprint plan and timeline (SPRINT_PLAN.md)
- [ ] Repository structure and standards (REPO_STRUCTURE.md)
- [ ] All unresolved decisions listed above (Section 1, 2, 3, 4)
- [ ] PWA implementation details pending (AD-11)
- [ ] WCAG 2.2 AA approved as accessibility target (D16)
- [ ] BaliGO Curated Standard framework approved (D17)
- [ ] Sprint cadence: one week per sprint approved (D18)
- [ ] Hosting architecture comparison documented (D19)

**Next-Stage Approval Summary (prepared for Owner)** — see Section 8 below.

## 8. Next-Stage Approval Summary (Prepared for Owner)

### Baseline Lock Scope & Consequences
Baseline lock = committing the static frontmatter/sitemap/TECHNICAL_ARCHITECTURE.md content to Git and deploying to Cloudflare Pages (AD-7). Only **M12** (repository name/GitHub org) blocks Git init until resolved. Locking now freezes structure without implementing booking engine/payments/auth (AD-9 excluded from MVP). Consequence: prevents scope creep; requires explicit Owner approval per STRICT AUTHORIZATION BOUNDARY.

### Sprint 2 Objectives & Deliverables
- **Engineering Foundation**: Initialize Git (M12 once resolved), Astro project scaffold, React/Tailwind/TypeScript, ESLint/Prettier/Husky/lint-staged, CI/CD pipeline for Cloudflare Pages, branch strategy/commit conventions, `BaseLayout.astro`, `DefaultLayout.astro`, content collections (`src/content/tours/`), Astro integrations, CSP headers via `_headers`.
- Deliverables: `astro build` succeeds w/o errors; `tsc --noEmit` passes; CI/CD runs on push; preview deployment to Cloudflare Pages works; repo matches REPO_STRUCTURE.md.

### Sprint 2 Boundaries & Exclusions
- **In scope**: Git init (post-M12), Astro/React/Tailwind setup, technical foundation, CI/CD, branch strategy, layouts, content collections, Astro integrations, CSP headers.
- **Out of scope (AD-9)**: Supabase/Auth, Midtrans, booking engine, user authentication, payments, admin CMS, analytics, SSR, contact form endpoint (placeholder only).
- **Excluded services**: No backend DB, no auth flows, no payment processing, no supplier portals.

### Required Repository / GitHub Decisions Still Pending
- **M12**: Repo name / GitHub org (open, due TBD) — blocks Git init.
- **D8**: Contact form real serverless endpoint vs placeholder (open).
- **D11**: CSP config details (Cloudflare `_headers`) (open).
- **D12**: Caching strategy details (max-age / stale-while-revalidate) (open).
- **D13**: SEO meta tags per page (title/description/OG) (open).
- **D14**: Sitemap/robots.txt generation (open).
- **D15**: Automated accessibility audit tooling (axe integration) (open).
- **D19**: Hosting comparison (Pages vs Workers) — PENDING REVIEW, defer to Sprint 2.
- Path aliases `@/components`, `@/lib` vs relative imports (DEVELOPMENT_STANDARDS §9).
- Conventional commits format (REPO_STRUCTURE §6).
- Brand assets (logo, colors) missing (M8/M9) → affects design system.

### Engineering Agent Roles & Execution Controls
- **Product Owner**: owns product vision/scope/prioritization; approves AD decisions; resolves M1–M18; authorizes phase transitions; reviews strategic direction.
- **Architect**: maintains tech-architecture docs; ensures AD alignment; reviews implementation plans pre-Sprint 2+; documents trade-offs; escalates conflicts.
- **Coding Agents**: implement only authorized scope per active phase; follow approved architecture/design system/standards; run tests/independent verification before declaring complete; require evidence-based reporting.
- Roles defined in `docs/TITLE_ENGINEERING_STANDARD.md` (8-stage workflow, 9-dimension scoring, agent separation, product-intelligence briefs).

### Sprint 2 Acceptance Criteria & Approval Gates
- **Gate: Sprint 2 Start** — Product Owner + Architect approve engineering foundation specs (Git initialized, Astro scaffold, CI/CD, technical setup).
- **Gate: Application Development Start** — PO approves Sprint 0 + Sprint 1 + Sprint 2 exit criteria met.
- **Gate: Deployment** — PO + Architect authorize production deployment after Sprint 6 exit criteria (cross-browser/device testing, DNS config, post-launch monitoring).
- **Sprint 2 gates**: `astro build` succeeds, `tsc --noEmit` passes, CI/CD runs on push, preview deployment to Cloudflare Pages works, repo matches REPO_STRUCTURE.md.

---

## 9. Outstanding Owner Decisions (if any)
None required. All previously made decisions (AD-1..AD-12, D16..D19, D17) preserved. No new genuine blocker decisions outstanding beyond deferred risks listed above.

## 10. Final Readiness Matrix
| Area | Status |
|------|--------|
| Documentation baseline | ✅ Locked (Owner authorized 2026-12-20) |
| Visual/content baseline | ⚠️ GB-01/GB-02 hero images/copy placeholders — visual lock pending Owner input |
| Engineering readiness (M12, CSP/D11, D19) | 🔴 Blocked until M12 resolved; D19 deferred to Sprint 2 |
| Launch compliance (M13/M14 legal/trademark) | 🔴 Open — pre-launch risk |
| Accessibility (D16 WCAG AA) | ✅ Target approved; token fix needed before visual baseline |
| Hosting baseline (AD-7 Cloudflare Pages) | ✅ Approved; D19 comparison deferred |
| CSP & caching | 🟡 Details pending (D11/D12) |
| Remaining genuine Owner decisions | NONE |

**No Git init, Sprint 2 start, production coding, dependency installation, or deployment has been initiated; the documentation baseline lock is recorded only.**

---

*Stopping point. Awaiting explicit Owner authorization for Sprint 2.*