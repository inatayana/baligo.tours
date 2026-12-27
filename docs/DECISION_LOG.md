# Decision Log — BaliGO Platform

> Sprint 0 planning record reconciled under **EXEC-09 — Owner Decision Recording & Locked-Baseline Reconciliation** (2026-12-27). Historical Sprint 0 entries are preserved, with superseded entries marked rather than deleted.
>
> **Governing scope:** **AD-20 is the governing platform scope and supersedes AD-9.** AD-9 is retained as a historical MVP scope record only. The **platform target** (AD-13..AD-21, D20/D21/D25/D30/D34) is distinct from the **historical MVP delivery scope** and from **authorized sprint implementation** (currently the minimal `main` scaffold; `feature/sprint3-core-ui-navigation` is unmerged/unaccepted; Sprint 3 is **IN PROGRESS — NOT ACCEPTED**; Sprint 4–7 BUILD is **NOT AUTHORIZED**).
>
> **Owner-approved reconciliation decisions R-01..R-09:** see Section 11.

## 1. Approved Product Owner Decisions (AD-1 through AD-12)

| ID | Decision | Approved Value | Status |
|----|----------|----------------|--------|
| AD-1 | Master Brand | BaliGO | Approved |
| AD-2 | Descriptor | Destination & Hospitality | Approved |
| AD-3 | Working Tagline | Discover Bali Beyond the Ordinary | Approved |
| AD-4 | Domain | baligo.tours | Approved |
| AD-5 | Primary Language | English | Approved |
| AD-6 | Technology Stack | Astro + React + TypeScript + Tailwind CSS | Approved |
| AD-7 | Hosting | Cloudflare Pages | Approved; D19 resolved Cloudflare retained |
| AD-8 | Architecture | Static-first, islands architecture | Approved for public content/rendering; platform target adds Astro Hybrid/transactional server-side direction (D21/AD-20) |
| AD-9 | MVP Exclusions | Historical locked-main value: no Supabase/Auth, no Midtrans, no booking engine, no user authentication | **SUPERSEDED by AD-20** (historical MVP scope preserved) |
| AD-10 | Strategic Business Categories | Eight BaliGO-prefixed customer-facing categories: BaliGO Tours, BaliGO Experiences, BaliGO Activities, BaliGO Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality (Nature is a secondary discovery attribute, not a customer-facing primary category) | Approved (canonical; EXEC-09 R-02) |
| AD-11 | PWA | Approved product requirement (install prompt not required on every browser/device; service worker / offline implementation details pending) | Approved |
| AD-12 | Mobile-first UX / Navigation | Global Search Pill (WHERE, WHEN, WHAT, WHO); bottom nav (Discover, Explore, Saved, Trips, Profile); desktop top nav; iOS/Android safe areas; min 44px touch targets; unobstructed search and booking flows; non-functional controls not represented as completed features | Approved |

## 1a. Platform Owner Decisions (AD-13 through AD-21) — Reconciled

Recorded from the BGO-ARCH-01 Owner directive (2026-12-26) and recognized in the reconciled baseline under EXEC-09 R-01. These decisions set the platform target; they do not authorize full-platform implementation, Sprint 4–7 BUILD, provisioning, or deployment.

| ID | Decision | Approved Value | Status |
|----|----------|----------------|--------|
| AD-13 | Commercial Model | BaliGO is a tourism DMC, travel agent, and experience marketplace/reseller; products provided by BaliGO and/or verified suppliers/operators | Owner Approved |
| AD-14 | Listing Integrity | Only real products with verified operational information may be commercial listings; never fabricate product/supplier/operational facts; final catalog content requires Owner approval | Owner Approved |
| AD-15 | Booking & Inventory Model | BaliGO admin team manages availability and booking confirmation; guest booking request → admin approval → payment per policy; no initial real-time supplier inventory integration required | Owner Approved |
| AD-16 | Payment & Commerce | Online payment and gateway integration required; server-side/webhook verified status; duplicate prevention; reconciliation/cancellation/expiry/refund/failure handling | Owner Approved |
| AD-17 | Confirmation & E-Voucher | Booking confirmation after configured confirmation + payment conditions; automatic e-voucher; tracked issuance/delivery; resend/reissue/cancellation/fraud-prevention design | Owner Approved |
| AD-18 | Customer Communication | WhatsApp Business primary inquiry channel with business email alternative; working inquiry CTAs (no false frontend-only form); reliable notification architecture; investigate WhatsApp API requirements/cost first | Owner Approved |
| AD-19 | SEO & Discovery | SEO from the beginning; real catalog/accurate info basis; taxonomy, canonical URLs, metadata, structured data, sitemap, indexability; index only approved content; noindex incomplete content | Owner Approved |
| AD-20 | Platform Scope & Single Launch | Complete tourism discovery, booking, payment, administration, and e-voucher platform; single end-to-end journey to one production launch; no interim preview website or placeholder commercial products; backend/DB/admin auth-RBAC/booking/payments/notifications/e-voucher in production scope | **Governing platform scope — supersedes AD-9** |
| AD-21 | Documentation Consolidation | Consolidated architecture/product roadmap; PLAN MODE only (no app code, deps, infra, deploy, merge, preview, or placeholder products); missing decisions documented with ID/rationale/options/recommendation/consequences/Owner flag | Owner Approved |

## 2. Additional Approved Decisions (D16–D19)

| ID | Decision | Status |
|----|----------|--------|
| D16 | WCAG 2.2 AA accessibility target | APPROVED |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED |
| D18 | Sprint cadence: one week per sprint | APPROVED |
| D19 | Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers | **RESOLVED (EXEC-09 R-03): Cloudflare Pages retained as hosting target; Astro Hybrid direction recorded by D21; adapter/Workers/spike/provisioning outside this directive and NOT implemented** |

### 2a. Owner-Approved Architecture and Operations Decisions (D20, D21, D25, D30, D34; M31 Strategy)

Recognized in the reconciled baseline under EXEC-09 R-01/R-03. Approval of an architecture decision does not provision resources, approve paid billing, or authorize Sprint 7 BUILD MODE or deployment.

| ID | Decision | Approved Value / Constraint | Status |
|----|----------|-----------------------------|--------|
| D20 | Backend/database platform | Supabase PostgreSQL, Singapore region; initial staging under Supabase Free / FREE-TIER-FIRST; Supabase Pro is a paid upgrade requiring documented triggers + explicit Owner approval; not provisioned | Owner Approved (not implemented) |
| D21 | Public rendering model | Astro Hybrid on Cloudflare Pages; prerender evergreen public pages; SSR only for justified dynamic/transactional/server-only routes; preserve static public pages/SEO; adapter compatibility spike not performed | Owner Approved direction (not implemented; EXEC-09 R-03) |
| D25 | Admin auth model | Supabase Auth, mandatory TOTP MFA, server-side RBAC, PostgreSQL RLS, no open admin registration; M26 admin identity/role still open | Owner Approved (not implemented) |
| D30 | Background jobs & recovery | pg_cron and/or Edge Functions; PITR; weekly encrypted logical export; RPO ≤ 15 minutes, RTO ≤ 4 hours objectives; **not verified achievements and not achievable on Supabase Free** | Owner Approved (not implemented) |
| D34 | Media storage | Supabase Storage; public product media separated from private voucher storage; private voucher storage denies anonymous access | Owner Approved (not implemented) |
| M31 | Infrastructure cost strategy | FREE-TIER-FIRST approved: Supabase Free (Singapore) + Cloudflare Pages Free + GitHub Free/CI quota; target Rp0; no billing, paid add-ons, or automatic upgrade; final staging service setup and any paid upgrade remain pending explicit Owner approval | Strategy Approved; final setup PENDING |

## 3. Repository Decisions and Assumptions Not Confirmed as AD Approvals

These are repository decisions/assumptions recorded in MISSING_INFO_ASSUMPTIONS.md and SPRINT_PLAN.md but not evidenced as AD approvals. Disposition: **Not an AD approval; pending Product Owner input**, except where an explicit Owner reconciliation decision (Section 11) is recorded.

- [x] System fonts (Sprint 0) (D5) — **SUPERSEDED** by Owner-approved design tokens: Sora headings + Plus Jakarta Sans body (see DESIGN_TOKENS/DESIGN_SYSTEM; EXEC-09 R-05).
- [ ] Contact form endpoint: Real serverless function vs placeholder (D8) — see MISSING_INFO_ASSUMPTIONS.md (D8 pending; AD-18 records platform direction for working inquiry CTAs).
- [x] Price display on tours: Show price vs "Contact for pricing" (D9) — **SUPERSEDED** by AD-14/AD-16 under AD-20: bookable published products show approved real prices; inquiry-only listings may use contact-for-pricing if flagged (EXEC-09 R-05; not implemented).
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
| D1 | Package manager | npm / pnpm / yarn | npm | npm | — | **Approved (EXEC-09 R-05)** |
| D2 | Sprint duration | 1 week / 2 weeks | 1 week | — | — | **Approved (D18)** |
| D3 | Linter setup | ESLint + Prettier / none | ESLint + Prettier | ESLint + Prettier | — | **Approved (EXEC-09 R-05)** |
| D4 | Pre-commit hooks | Husky + lint-staged / none | Husky + lint-staged | Husky + lint-staged | — | **Approved (EXEC-09 R-05); pre-commit hook activation requires separate implementation verification (no tracked `.husky/pre-commit` file found on `main`, R3, or feature branch)** |
| D5 | Font source | System fonts / Google Fonts | System fonts (Sprint 0) | Superseded | — | **SUPERSEDED by Sora + Plus Jakarta Sans (EXEC-09 R-05)** |
| D6 | Dark mode | Included / deferred | Deferred | — | — | Open |
| D7 | Blog section | Included / deferred | Deferred | — | — | Open |
| D8 | Contact form endpoint | Real serverless / placeholder | Placeholder (Sprint 0) | — | — | Open (AD-18 platform direction recorded; implementation not authorized) |
| D9 | Price display on tours | Show price / "Contact for pricing" | "Contact for pricing" | Superseded | — | **SUPERSEDED by AD-14/AD-16 (EXEC-09 R-05)** |
| D10 | PWA implementation | Full PWA / none | PWA approved product requirement, details pending | — | — | Open |
| D11 | CSP implementation | Configured via Cloudflare _headers / none | Via Cloudflare Pages _headers (pending detail) | — | — | Open |
| D12 | Caching strategy | Implemented / none | Pending (caching details pending) | — | — | Open |
| D13 | SEO meta tags | All pages | Per-page `<title>`, description, OG (pending) | — | — | Open |
| D14 | Sitemap/robots.txt generation | Generated / none | Generate via astro build (pending) | — | — | Open |
| D15 | Accessibility audit tooling | Automated axe / manual | Manual + planned automation (pending) | — | — | Open |
| D19 | Hosting architecture comparison | Cloudflare Pages vs Cloudflare Workers | Pages baseline (AD-7) | Cloudflare Pages retained; Astro Hybrid direction per D21 | — | **RESOLVED (EXEC-09 R-03)** |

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
| M12 | Repository name / GitHub org | Repo setup | Resolved — existing repository `inatayana/baligo.tours` | Product Owner / Tech Lead | — | **Resolved (EXEC-09 R-05)** |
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
- **Preserved**: All AD-1..AD-12, D16..D19, D17 intact; no reopening of completed audits/resolved decisions; **documentation baseline lock authorized by Owner directive (recorded in Section 10)**. Historical Sprint 0 state: no Git init, Sprint 2 execution, production code, dependency install, or deployment performed at that time; the repository is now Git/GitHub-initialized with a minimal scaffold (see Section 11).

### Baseline Lock Record

**Status**: **LOCKED** by Owner directive (2026-12-20), preserved as the historical Sprint 0 documentation lock; reconciled documentation changes were authorized under EXEC-09 (2026-12-27, R-01..R-09). Scope: documentation baseline lock only. Governing documents (authoritative baseline references): `docs/PRD.md`, `docs/PPS.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/DESIGN_TOKENS.md`, `docs/DESIGN_HANDOFF_PACKAGE.md`, `docs/WIREFRAMES.md`, `docs/COMPONENT_SPECS.md`, `docs/CONTENT_MATRIX.md`, `docs/REPO_STRUCTURE.md`, `docs/DEVELOPMENT_STANDARDS.md`, `docs/SECURITY_STANDARDS.md`, `docs/SEO_STANDARDS.md`, `docs/ACCESSIBILITY_ANNOTATIONS.md`, `docs/ACCEPTANCE_CRITERIA.md`, `docs/QA_CHECKLIST.md`, `docs/SPRINT_PLAN.md`, `AGENTS.md`, `docs/MISSING_INFO_ASSUMPTIONS.md`. Change-control procedure for future baseline modifications is preserved in Section 10 of `docs/BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md`. (Corrected dead `docs/AGENTS.md` reference per EXEC-09 R-05.)

## 7. Sign-Off Required (Historical Sprint 0 Checklist)

- [ ] This Sprint 0 documentation package
- [ ] Approved technology stack (AD-1..AD-7, A8)
- [x] Historical scope exclusions (AD-9) — superseded by AD-20 (EXEC-09 R-01)
- [ ] Sprint plan and timeline (SPRINT_PLAN.md)
- [ ] Repository structure and standards (REPO_STRUCTURE.md)
- [ ] All unresolved decisions listed above (Section 1, 2, 3, 4)
- [ ] PWA implementation details pending (AD-11)
- [ ] WCAG 2.2 AA approved as accessibility target (D16)
- [ ] BaliGO Curated Standard framework approved (D17)
- [ ] Sprint cadence: one week per sprint approved (D18)
- [ ] Hosting architecture comparison documented (D19)

**Next-Stage Approval Summary (prepared for Owner)** — see Section 8 below.

## 8. Next-Stage Approval Summary (Historical Sprint 0 Record)

> **Historical record (reconciled under EXEC-09):** This section records the pre-Sprint 2 plan and is retained for history, not as current authorization or current state. M12 is resolved (existing repository `inatayana/baligo.tours`), Git/GitHub and a minimal scaffold exist, AD-9 is superseded by AD-20, D19 is resolved (Cloudflare Pages retained; Astro Hybrid direction per D21), and the R3 toolchain baseline (Astro 5.18.2, Node 24) is adopted by R-04. PR #1 remains unmerged pending separate merge authorization; Sprint 3 remains IN PROGRESS — NOT ACCEPTED.

### Baseline Lock Scope & Consequences
Historical wording: baseline lock meant committing the static frontmatter/sitemap/TECHNICAL_ARCHITECTURE.md content to Git and deploying to Cloudflare Pages (AD-7). Under EXEC-09 reconciliation, baseline lock is a documentation record only; deployment to Cloudflare Pages requires separate explicit deployment authorization and has not been verified. M12 (repository name/GitHub org) is **resolved** as existing repository `inatayana/baligo.tours`; Git initialization has already occurred. AD-9 is historical/superseded by AD-20; locking structure does not implement or authorize booking/payments/auth or Sprint 4–7 BUILD. Consequence: prevents scope creep; requires explicit Owner approval per STRICT AUTHORIZATION BOUNDARY.

### Sprint 2 Objectives & Deliverables
- **Engineering Foundation**: Initialize Git (M12 once resolved), Astro project scaffold, React/Tailwind/TypeScript, ESLint/Prettier/Husky/lint-staged, CI/CD pipeline for Cloudflare Pages, branch strategy/commit conventions, `BaseLayout.astro`, `DefaultLayout.astro`, content collections (`src/content/tours/`), Astro integrations, CSP headers via `_headers`.
- Deliverables: `astro build` succeeds w/o errors; `tsc --noEmit` passes; CI/CD runs on push; preview deployment to Cloudflare Pages works; repo matches REPO_STRUCTURE.md.

### Sprint 2 Boundaries & Exclusions
- **In scope**: Git init (post-M12), Astro/React/Tailwind setup, technical foundation, CI/CD, branch strategy, layouts, content collections, Astro integrations, CSP headers.
- **Historical out of scope (AD-9 — superseded by AD-20)**: Supabase/Auth, Midtrans, booking engine, user authentication, payments, admin CMS, analytics, SSR, contact form endpoint (placeholder only) described the historical Sprint 0 MVP plan; under AD-20 these are platform-target scope (not implemented; Sprint 4–7 BUILD not authorized).
- **Excluded services**: No backend DB, no auth flows, no payment processing, no supplier portals.

### Required Repository / GitHub Decisions Still Pending (Historical Snapshot; Current Status in Sections 4, 11, 12)
- **M12**: Resolved — existing repository `inatayana/baligo.tours` (EXEC-09 R-05).
- **D1/D3/D4**: npm, ESLint + Prettier, Husky + lint-staged approved (EXEC-09 R-05); pre-commit hook activation requires separate implementation verification.
- **D8**: Contact form real serverless endpoint vs placeholder (open; AD-18 records platform direction).
- **D11**: CSP config details (Cloudflare `_headers`) (open; implementation/deployed headers not verified).
- **D12**: Caching strategy details (max-age / stale-while-revalidate) (open/pending).
- **D13**: SEO meta tags per page (title/description/OG) (open/pending implementation).
- **D14**: Sitemap/robots.txt generation (open/pending implementation).
- **D15**: Automated accessibility audit tooling (axe integration) (open/pending).
- **D19**: Resolved — Cloudflare Pages retained; Astro Hybrid direction recorded by D21; adapter/provisioning not performed (EXEC-09 R-03).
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

## 9. Outstanding Owner Decisions (Historical Section Reconciled)

The historical Sprint 0 statement "None required" is superseded. Current pending decisions are recorded in Section 4 (legacy D/M items), Section 2a/12 (platform architecture, strategy, gates), and Section 12.2 (later pending decisions D22, D23, D24, D26–D29, D31–D33, D35; M26/G3/G4). No pending decision is approved by inference.

## 10. Final Readiness Matrix (Historical Sprint 0 Snapshot — Reconciled Where Marked)

| Area | Status |
|------|--------|
| Documentation baseline | Historical lock recorded 2026-12-20; reconciled under EXEC-09 (R-01..R-09) on dedicated branch (not merged to `main`) |
| Visual/content baseline | ⚠️ GB-01/GB-02 hero images/copy placeholders — visual lock pending Owner input |
| Engineering readiness (M12, CSP/D11, D19) | M12 **resolved** (existing repo); D19 **resolved** Cloudflare retained; CSP/caching details pending; `main` CI failing; R3 baseline selected but PR #1 unmerged |
| Launch compliance (M13/M14 legal/trademark) | 🔴 Open — pre-launch risk |
| Accessibility (D16 WCAG AA) | Target approved; implementation/verification pending (unverified items preserved) |
| Hosting baseline (AD-7 Cloudflare Pages) | Cloudflare Pages retained; D19 resolved; Astro Hybrid direction D21 recognized (not implemented); no verified deployment |
| CSP & caching | 🟡 Details pending (D11/D12); no deployed CSP verification claim |
| Remaining genuine Owner decisions | Platform pending decisions/gates remain open (Sections 3/4/2a/12); legacy D1/D3/D4/M12/D5/D9/D19 resolved per EXEC-09 |

**Historical Sprint 0 note:** "No Git init, Sprint 2 start, production coding, dependency installation, or deployment has been initiated" described the state at 2026-12-20. The repository is now Git/GitHub-initialized with a minimal Astro scaffold; no independently verified deployment exists. This record is not evidence of sprint acceptance or production readiness.

---

## 11. EXEC-09 Owner Decision Reconciliation Record (2026-12-27)

The Product Owner explicitly approved the Architect's recommended reconciliation decisions **R-01 through R-09**. They are recorded below as Owner-approved and applied to the documentation baseline on the dedicated EXEC-09 branch; they are not merged to `main` by EXEC-09.

| ID | Topic | Owner-Approved Resolution Applied |
|----|-------|-----------------------------------|
| R-01 | Platform scope | **AD-20 is the governing platform scope and supersedes AD-9.** AD-9 is retained as a historical MVP scope record. Platform target, historical MVP delivery scope, and authorized sprint implementation are distinguished. Full-platform implementation and Sprint 4–7 BUILD remain **NOT AUTHORIZED**. |
| R-02 | Product taxonomy | **AD-10 remains canonical: eight official BaliGO categories** (Tours, Experiences, Activities, Culinary, Workshops & Classes, Retreats, Mobility, Hospitality). Nature remains a discovery/filter attribute only, not a ninth category. Conflicting locked-document taxonomy references corrected. |
| R-03 | Architecture and hosting | **Cloudflare Pages remains the hosting target.** Astro Hybrid direction recorded by **D21** is recognized as approved architectural direction. Adapter implementation, Workers changes, architecture spikes, and provisioning remain outside this directive and are not implemented/authorized. |
| R-04 | Toolchain | **R3 recovery baseline adopted:** Astro **5.18.2**, Node **24**, aligned lockfile (`package-lock.json`). Recorded consistently as the canonical runtime/version baseline. Tailwind v4 evaluation deferred. Application dependencies and CI were not modified by EXEC-09. |
| R-05 | Decision register | Resolved/recorded: **D1 npm**; **D3 ESLint + Prettier**; **D4 Husky + lint-staged** (pre-commit hook activation requires separate implementation verification; no tracked `.husky/pre-commit` on `main`, R3, or feature branch); **M12 resolved** (existing repo `inatayana/baligo.tours`); **D5 superseded** by Sora + Plus Jakarta Sans; **D9 superseded** by AD-14/AD-16. Dead `docs/AGENTS.md` reference and stale baseline-lock wording corrected. Supersessions recognized only as Owner-approved records, not inferred from branch content alone. |
| R-06 | Phase and status | Obsolete Sprint 0 / no-code / no-Git statements reconciled as historical. Documentation aligned with verified repository/project state. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** Unverified QA items preserved. Sprint acceptance is never inferred from branch labels, agent reports, or commit existence. |
| R-07 | Acceptance, QA, and standards | Taxonomy and acceptance-criteria drift corrected. Code review, CI, merge, deployment, manual QA, accessibility, and Owner acceptance are separated. All NOT VERIFIED/PENDING items preserved. Security/development standards contradictions reconciled (historical MVP vs AD-20 platform target; Rule 13 LCP prioritization). No external configuration, deployed CSP, PWA installability, service-worker runtime, or manual accessibility validation is claimed without evidence. |
| R-08 | CI, PR, and branch model | Toolchain/CI recovery disposition recorded: R3 baseline selected (R-04). **PR #1 remains unmerged pending separate merge authorization.** No agent may merge, delete branches, rewrite shared history, or change repository settings. Branch inventory/disposition recorded in Section 11.3; no branch deletion or merge performed. |
| R-09 | Governance | **EXEC-05/07 governance framework approved in principle by Owner**, subject to reconciliation and independent verification conditions in EXEC-08-R1. Documented governance is distinct from implemented enforcement. GitHub branch protection, rulesets, security features, environments, deployment controls, and external Cloudflare/DNS verification require separate authorization and are not claimed active. |

### 11.1 Scope Layers (Do Not Conflate)

| Layer | Position |
|-------|----------|
| **Platform target** | AD-20 / AD-13..AD-21 / D20, D21, D25, D30, D34 / M31 strategy: complete discovery, booking, payment, administration, and e-voucher platform. Architecture/strategy approved; **not implemented, not provisioned, not authorized for BUILD**. |
| **Historical MVP delivery scope** | AD-9 static pre-launch marketing website, retained as superseded historical record; its UI/CTA/content documents remain historical MVP specifications unless and until superseded by an authorized platform update. |
| **Authorized sprint implementation** | `main` minimal Astro scaffold only (no platform backend/booking/payment/admin/PWA). `feature/sprint3-core-ui-navigation` is unmerged/unaccepted. Sprint 3 **IN PROGRESS — NOT ACCEPTED**; Sprint 4–6 not accepted; Sprint 7 BUILD **NOT AUTHORIZED** (G4; M26/G3 open; final Free Tier staging service setup pending; production excluded). |

### 11.2 Architecture, CI, and Governance Records

- **Hosting/rendering:** Cloudflare Pages retained (AD-7/D19); D21 Astro Hybrid on Cloudflare Pages approved direction, no adapter/SSR implementation performed.
- **Toolchain:** canonical baseline Astro `5.18.2`, Node 24, aligned `package-lock.json` per R3 recovery branch `8a5046b`; main scaffold currently still records Astro `^6.0.0`/Node 20 and `main` CI fails at `npm ci`; no dependency/CI change in EXEC-09. PR #1 remains OPEN draft, unmerged, pending separate merge authorization; any merge must be performed by Owner/designated maintainer, and post-merge CI must be verified on the exact new `main` SHA.
- **Branch model / stale branches:** `main` is the production baseline target (protection not configured; requires separate authorization); short-lived task branches are created from an exact authorized SHA. Current `develop` (`f86530c`, 1 behind `main`), `feature/sprint3-core-ui-navigation` (`8a87e83`), old `exec/exec-03-ci-sprint3-remediation` (`48a4934`), audit branch (`6537073`), R3 (`8a5046b`), EXEC-04 (`f69f209`), EXEC-05 (`b44bb86`), EXEC-07 (`991b699`), and EXEC-09 task branch remain retained/inactive as applicable. **No branch deletion, merge, or history rewrite is performed or authorized by EXEC-09**; stale-branch cleanup/disposition requires separate Owner authorization.
- **Governance status:** EXEC-05/07 framework **approved in principle** subject to independent verification; framework documented, not enforced. GitHub protections/rulesets/security features/environments/deployment gates absent/disabled; external Cloudflare/DNS not audited. Separate GitHub enforcement task required.

### 11.3 Pending Decisions and Gates (Not Resolved by EXEC-09)

- **Later pending business/platform decisions:** D22 payment gateway, D23 transactional email, D24 WhatsApp automation, D26 customer accounts, D27 payment policy, D28 cancellation/refund/reschedule, D29 voucher/reminder, D31 analytics/monitoring, D32 business contact/sender identity, D33 data retention/privacy, D35 currency/tax. All Open/pending; do not implement by assumption.
- **Legacy pending:** D6 dark mode, D7 blog, D8 contact form endpoint, D10 PWA implementation details, D11 CSP details, D12 caching, D13 SEO meta tags implementation, D14 sitemap/robots generation, D15 accessibility audit tooling, M13/M14 legal/trademark, M16/M17/M18, M26 admin identity/role designation.
- **Gates:** G3 staging access OPEN; G4 Sprint 7 BUILD MODE **NOT AUTHORIZED**; M31 final Free Tier service setup PENDING; paid upgrades/billing not approved; production excluded until separate launch authorization.

### 11.4 Ecosystem Vision (Owner Strategic Mandate — EXEC-10)

The Owner Strategic Mandate (2026-12-27) records BaliGO as a comprehensive, Bali-rooted **Destination, Tourism, Local Experiences, Hospitality & Community Ecosystem**, not merely a tour booking website or conventional marketplace. This mandate is documented as an authoritative strategic reference in `docs/ECOSYSTEM_VISION_AND_MANDATE.md`.

**Register status:** The ecosystem vision is recorded as a strategic reference only. It does not create a new AD decision, does not supersede any existing AD, does not authorize any platform implementation, and does not authorize Sprint 4–7 BUILD. AD-20 remains the governing platform scope and supersedes AD-9; the ecosystem domains and capabilities are long-term targets requiring separate Owner decisions, gates (M26/G3/G4), and BUILD authorization before any implementation.

Related EXEC-10 documents: `docs/ECOSYSTEM_PRODUCT_ARCHITECTURE.md`, `docs/ECOSYSTEM_DIFFERENTIATION.md`, `docs/ECOSYSTEM_CONTENT_AND_DISCOVERY.md`, `docs/ECOSYSTEM_ROADMAP.md`, `docs/ECOSYSTEM_GAP_ANALYSIS.md`, `docs/ECOSYSTEM_TRACEABILITY_MATRIX.md`.

---

*End of decision log (reconciled under EXEC-09; historical Sprint 0 sections retained; ecosystem vision recorded under EXEC-10).*