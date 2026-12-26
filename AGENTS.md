# AGENTS.md — BaliGO Project Governance

> Root-level agent instruction file. Defines permanent project governance, roles, approval gates, and operational constraints.

## 1. Project Identity

- **Project Name**: BaliGO
- **Domain**: baligo.tours
- **Descriptor**: Destination & Hospitality
- **Tagline**: Discover Bali Beyond the Ordinary
- **Master Brand**: BaliGO (no MADE brand)
- **Approved Architecture**: Static-first public content + hybrid SSR transactional layer (Astro + React + TypeScript + Tailwind CSS); full platform architecture consolidated in `docs/TECHNICAL_ARCHITECTURE.md` / `docs/BOOKING_COMMERCE_ARCHITECTURE.md`
- **Hosting Baseline**: Cloudflare Pages (AD-7)
- **Primary Language**: English (AD-5)
- **Platform Status**: Full tourism booking/payment/admin/e-voucher platform (AD-13..AD-21); old AD-9 MVP exclusions superseded by AD-20

## 2. Approved Product Owner Decisions (AD-1 through AD-21)

| ID | Decision | Approved Value |
|----|----------|----------------|
| AD-1 | Master Brand | BaliGO |
| AD-2 | Descriptor | Destination & Hospitality |
| AD-3 | Working Tagline | Discover Bali Beyond the Ordinary |
| AD-4 | Domain | baligo.tours |
| AD-5 | Primary Language | English |
| AD-6 | Technology Stack | Astro + React + TypeScript + Tailwind CSS |
| AD-7 | Hosting | Cloudflare Pages |
| AD-8 | Architecture | Static-first, islands architecture (public content/rendering; transactional features server-side per AD-20) |
| AD-9 | MVP Exclusions | **SUPERSEDED by AD-20** (historical: no Supabase/Auth, no Midtrans, no booking engine, no user authentication) |
| AD-10 | Strategic Business Categories | Eight BaliGO-prefixed customer-facing categories: BaliGO Tours, BaliGO Experiences, BaliGO Activities, BaliGO Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality (Nature is a secondary discovery attribute, not a customer-facing primary category) |
| AD-11 | PWA | Approved product requirement (public content only; never cache private/transactional routes) |
| AD-12 | Mobile-first UX/Navigation | Global Search Pill, bottom nav, desktop top nav, safe areas, 44px touch targets |
| AD-13 | Commercial Model | Tourism DMC, travel agent, experience marketplace/reseller; BaliGO and/or verified suppliers/operators |
| AD-14 | Listing Integrity | Real products with verified operational info only; never fabricate product/supplier/operational info; Owner approves final catalog/commercial content |
| AD-15 | Booking & Inventory | Admin-managed availability/confirmation; guest request → admin verify → approve/reject → payment; no real-time supplier inventory initially |
| AD-16 | Payment & Commerce | Online payment gateway; verified server-side/webhook status; no client-trusted payment; duplicate prevention; reconciliation/cancel/expiry/refund/failure design |
| AD-17 | Confirmation & E-Voucher | Confirmation only after conditions; automatic tracked e-voucher with required content; resend/cancel/reissue/fraud rules |
| AD-18 | Customer Communication | WhatsApp Business primary inquiry; business email alternative; working inquiry CTAs; no deceptive frontend-only form; reliable notifications; investigate WhatsApp API before automation; email dependable transactional |
| AD-19 | SEO & Discovery | SEO from beginning; real catalog; taxonomy/canonical/metadata/structured data/internal linking/sitemap/indexability/content quality; index only approved content; noindex not robots substitute |
| AD-20 | Platform Scope & Single Launch | Full discovery/booking/payment/admin/e-voucher platform; single end-to-end journey; no interim preview, placeholder commercial products, or soft-launch rebuild; backend/DB/auth/booking/payments/notifications in scope (supersedes AD-9) |
| AD-21 | Documentation Consolidation | BGO-ARCH-01 PLAN MODE consolidation; no code/deps/infra/deploy/merge/preview; decisions documented with recommendations |

## 3. Additional Approved Decisions

| ID | Decision | Status |
|----|----------|--------|
| D16 | WCAG 2.2 AA accessibility target | APPROVED |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED |
| D18 | Sprint cadence: one week per sprint | APPROVED |
| D19 | Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers | RESOLVED (recommended): Cloudflare retained (Pages + Pages Functions/Workers Static Assets per adapter); Owner acknowledgment requested |
| D20, D21, D25, D30, D34 | Approved architecture baseline: Supabase PostgreSQL (Singapore; initial staging on Supabase Free under FREE-TIER-FIRST; Pro/PITR paid upgrade requires Owner approval), Astro Hybrid on Cloudflare Pages, Supabase Auth + TOTP MFA + RBAC + RLS, pg_cron/Edge Functions + PITR + weekly encrypted export + RPO/RTO objectives (unverified; no automatic backups/PITR on Free), Supabase Storage public/private separation | **OWNER APPROVED** (recorded BGO-S7-DOCSYNC-01; see `docs/DECISION_LOG.md` §4a) |
| M31 | Infrastructure cost strategy | **FREE-TIER-FIRST APPROVED** — Supabase Free (Singapore) + Cloudflare Pages Free + GitHub Free/included CI quota as initial staging baseline; limits/triggers/upgrade process in `docs/SPRINT7_FREE_TIER_BASELINE.md`; **final Free Tier staging service setup and any paid upgrade remain subject to explicit Owner approval; no paid plan approved** | **OWNER APPROVED — strategy** (BGO-S7-FREE-TIER-BASELINE-01) |
| D22, D23, D24, D26–D29, D31–D33, D35 | Remaining business/vendor/legal decisions (payment, email, WhatsApp, accounts, policies, analytics, contacts, retention, tax) | Pending — see `docs/DECISION_LOG.md` §4b; do not assume |

## 4. Roles and Responsibilities

### Product Owner
- Owns product vision, scope, and prioritization
- Approves all AD decisions and sprint deliverables
- Provides missing information (M1–M35), resolves remaining pending decisions (D22, D23, D24, D26–D29, D31–D33, D35), and approves gates (final Free Tier service setup/paid upgrades, M26 admin identity; M31 FREE-TIER-FIRST strategy approved). **The Product Owner/Owner role is the highest authority in project governance; Owner designates all admin account identities (M26 PENDING) and only Owner can authorize paid billing/upgrades or production.**
- Authorizes phase transitions (including Sprint 7 BUILD MODE and production launch)
- Reviews and approves strategic direction, quality frameworks, catalog publication, and legal/policy content

### Architect
- Maintains technical architecture documentation
- Ensures architecture decisions align with AD-1..AD-21
- Reviews technical implementation plans and each sprint deliverable
- Documents architecture trade-offs and rationale
- Escalates scope or architecture conflicts to Product Owner

### Coding Agents
- Implement only authorized scope per active phase
- Follow approved architecture, design system, and development standards
- Do not invent business, legal, supplier, operational, or contact information
- Distinguish approved decisions, pending decisions, assumptions, and proposals in all outputs
- Require evidence-based reporting; no unsupported claims
- Run tests and independent verification before declaring work complete

## 5. Approval Gates

| Gate | Authority | Criteria |
|------|-----------|----------|
| Documentation Complete | Product Owner | Architecture baseline docs consistent, AD-1..AD-21 preserved/supersession documented |
| Sprint 0–5 | Product Owner | Historical gates completed (see `docs/QA_CHECKLIST.md`) |
| Full Platform Baseline Approval | Product Owner | BGO-ARCH-01 docs accepted; D20/D21/D25/D30/D34 Owner Approved (BGO-S7-DOCSYNC-01); remaining D22/D23/D24/D26–D29/D31–D33/D35 pending |
| Sprint 7 Start (BUILD MODE) | Product Owner | Sprint 7 Pre-Build Package accepted; **separate BUILD MODE authorization (G4, OPEN)**; M31 FREE-TIER-FIRST strategy approved (target Rp0; final Free Tier staging service setup PENDING; paid upgrades require trigger process + explicit Owner approval, NOT approved); M26 admin identity/role designation (OPEN; actual identity PENDING; OWNER highest authority; TOTP MFA required); G3 staging access (OPEN; actual access verification PENDING); production excluded |
| Production Launch | Product Owner + Architect | Sprint 17 exit criteria + `docs/LAUNCH_READINESS.md` all blockers cleared; written authorization recorded |

## 6. Phase-Based Authorization

| Phase | Scope | Authorization |
|-------|-------|---------------|
| Sprints 0–5 | Documentation, design, static site foundation, static catalog/SEO/PWA | Historical (completed/closed) |
| Sprint 6 | Pre-launch static site readiness | Historical; launch track **superseded by AD-20** — no public pre-launch deployment |
| BGO-ARCH-01 | Architecture consolidation / roadmap | PLAN MODE — documentation only (complete) |
| BGO-S7-PREBUILD-01 / BGO-S7-DOCSYNC-01 | Sprint 7 pre-build package + governance/decision sync | PLAN MODE — documentation only (complete); local + staging only, production excluded |
| Sprints 7–10 | Platform foundation, product admin, pricing/availability, public DB catalog | BUILD MODE after separate Owner authorization and gates (final Free Tier service setup/M26/G3/G4) |
| Sprints 11–14 | Booking engine, payments, notifications/e-voucher, cancellations/refunds | BUILD MODE per approved sprint |
| Sprints 15–17 | Security/privacy, SEO/content launch readiness, E2E/UAT | BUILD MODE per approved sprint |
| Sprint 18 | Production cutover & launch | Owner + Architect launch authorization |

**Current Phase**: BGO-ARCH-01, BGO-S7-PREBUILD-01, BGO-S7-DOCSYNC-01, BGO-S7-OWNER-GATE-CHECKLIST-01, BGO-S7-README-CORRECTION-01, BGO-S7-FREE-TIER-BASELINE-01 and BGO-S7-GATE-RESOLUTION-01 complete (PLAN MODE, documentation only). D20/D21/D25/D30/D34 Owner Approved; **M31 FREE-TIER-FIRST strategy Owner Approved** (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free; **target Rp0**; no billing/paid add-ons/automatic upgrade; **final service setup approval PENDING**); pending decisions D22/D23/D24/D26–D29/D31–D33/D35; gates **M26 (OPEN — policy prepared; actual account identity PENDING; OWNER highest authority; mandatory TOTP MFA)**, **G3 staging access (OPEN — prerequisites defined; actual access verification PENDING)**, **G4 BUILD MODE (OPEN — NOT AUTHORIZED)**; production provisioning excluded from Sprint 7 and requires separate Owner authorization; Free Tier not production-approved. Repository baseline: branch `feature/sprint3-core-ui-navigation`.

## 7. Scope Control and Change Management

- No scope expansion without explicit Product Owner approval
- AD-1..AD-21 are immutable without Product Owner re-approval; AD-9 is superseded by AD-20
- New decisions (D20+) require Product Owner approval (or acknowledgment for technical defaults) and decision log entry
- Assumptions (A1..A20) remain assumptions until validated
- Missing information (M1..M35) must be resolved before blocking sprints
- Proposals (strategic direction, quality frameworks) must be clearly labelled as "PROPOSED — pending PO approval"

## 8. Documentation Standards

- H1 title + status blockquote (e.g., `> BGO-ARCH-01 deliverable...`)
- Tables for structured data (decisions, missing info, content matrix)
- Backtick cross-references: `(see \`DESIGN_SYSTEM.md\`)`
- "Decisions Requiring Confirmation" section in each doc
- No invented legal, business, licensing, insurance, trademark, supplier, or operational facts
- Preserve all approved decisions AD-1..AD-12 exactly as specified (with superseded markers where applicable per AD-20)
- Preserve all decisions (D20..D35) with correct status: D20/D21/D25/D30/D34 Owner Approved; M31 FREE-TIER-FIRST strategy approved (final service setup/paid upgrades require Owner approval); D22/D23/D24/D26–D29/D31–D33/D35 pending; M26/G3/G4 open gates; and missing info (M1..M35) with correct status
- One source of truth per domain: booking state = `docs/BOOKING_STATE_MACHINE.md`; payments/refunds = `docs/PAYMENT_AND_REFUND_FLOW.md`; architecture = `docs/BOOKING_COMMERCE_ARCHITECTURE.md` / `docs/TECHNICAL_ARCHITECTURE.md`; schema = `docs/DATABASE_SCHEMA.md`; product model = `docs/PRODUCT_DATA_MODEL.md`; notifications/voucher = `docs/NOTIFICATION_AND_E_VOUCHER.md`; admin ops = `docs/ADMIN_OPERATIONS_WORKFLOW.md`; threats = `docs/THREAT_MODEL.md`

## 9. Technical Corrections (Rule 13)

- Use **INP ≤ 200ms** instead of FID as Core Web Vitals target
- Do **not** require an install prompt to appear on every browser or device
- Keep unresolved CSP, caching and PWA implementation details **explicitly pending**
- **WCAG 2.2 AA is the approved accessibility target** (D16)
- Do not blindly lazy-load the hero/LCP image; prioritize LCP asset appropriately

## 10. PWA Classification

- PWA is an approved product requirement (AD-11)
- Required capabilities: web app manifest, app icons, installability, service worker, essential asset/page caching, offline fallback, update handling, mobile compatibility
- Implementation details pending: service worker strategy, caching strategy, offline content, CSP, update handling, installation UX, browser-specific behavior
- Do not claim that every browser/device will display an install prompt

## 11. BaliGO Curated Standard (D17 — Approved)

Internal quality and curation framework with six pillars:

1. **Authenticity** — Genuine Balinese experiences, not staged tourism
2. **Quality & Experience** — Consistently high-quality guest experiences
3. **Safety & Responsibility** — Guest safety, environmental and cultural responsibility
4. **Local Connection** — Meaningful connection with local people and culture
5. **Transparency** — Clear supplier identity, pricing, and operational responsibility
6. **Guest Satisfaction** — Measured guest satisfaction and feedback integration

**Status**: Framework existence approved; detailed criteria, scoring thresholds, evidence requirements, minimum thresholds, reassessment cadence, and exception procedures require framework design and Product Owner approval. Not an external certification.

## 12. Prohibited Actions

- No application source code, dependency installation, infrastructure changes, or deployment during PLAN MODE (BGO-ARCH-01 baseline awaiting Sprint 7 authorization)
- No public pre-launch/preview website, no placeholder commercial products, no temporary soft launch followed by rebuild (AD-20)
- No deployment, merge to main, or production infrastructure changes without explicit Owner authorization
- In BUILD MODE Sprints 7–18: backend, database, auth/RBAC, booking, payment, notifications, e-voucher ARE in scope per approved sprint (AD-20 supersedes AD-9); scope limited to approved sprint scope
- No change to approved Product Owner decisions without explicit authorization
- No invented business, legal, supplier, operational, or contact information
- No publishing unverified/unapproved products or placeholder commercial listings
- No silent conversion of proposals to approved decisions
- No representation of non-functional controls as completed features

## 13. PRD and PPS Consultation Requirement

- All agents must consult `docs/PRD.md` and `docs/PPS.md` AND the consolidated platform documents (`docs/BOOKING_COMMERCE_ARCHITECTURE.md`, `docs/TECHNICAL_ARCHITECTURE.md`, `docs/PRODUCT_DATA_MODEL.md`, `docs/BOOKING_STATE_MACHINE.md`, `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md`, `docs/DATABASE_SCHEMA.md`) before proposing or implementing any product feature
- Product requirements (`PRD-FR-xxx`, `PRD-NFR-xxx`) and platform specifications (`PPS-MOD-xxx`, `PPS-UI-xxx`, `PPS-PWA-xxx`) remain authoritative where not superseded by AD-13..AD-21 and the consolidated documents; where older PRD/PPS text conflicts with AD-13..AD-21 (e.g., AD-9 exclusions), the consolidated Owner-approved scope governs
- Any conflict with approved Product Owner decisions (AD-1..AD-21, D16..D35) must be escalated rather than resolved by agent assumption
- Traceability IDs (`PRD-FR-xxx`, `PPS-MOD-xxx`, etc.) must be used in all implementation proposals

## 14. Verification Requirements

Before declaring any work complete:
- Re-read every modified file
- Verify all AD decisions remain consistent
- Verify cross-references, IDs, and section links
- Run available Markdown/link/documentation checks
- Evidence-based reporting only; no unsupported claims
- Independent verification of test results

## 15. Reporting Format

All agent outputs must include:
- Execution summary
- Exact files modified
- Changes made per file
- Decisions applied
- Unresolved items
- Validation and verification results
- Scope violations (if any)
- Updated readiness assessment