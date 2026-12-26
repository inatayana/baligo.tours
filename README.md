# BaliGO — Destination & Hospitality Platform

> BaliGO (`baligo.tours`) is a Bali tourism DMC, travel agent, and experience marketplace/reseller.
> Target platform: public product discovery (SEO-first), booking requests, admin verification, online payment,
> customer notifications, and automatic e-vouchers — one end-to-end journey to production launch (AD-20).
>
> **Current status:** `BGO-ARCH-01`, `BGO-S7-PREBUILD-01`, `BGO-S7-DOCSYNC-01`, `BGO-S7-OWNER-GATE-CHECKLIST-01`,
> `BGO-S7-README-CORRECTION-01`, `BGO-S7-FREE-TIER-BASELINE-01`, and `BGO-S7-GATE-RESOLUTION-01` are complete in
> **PLAN MODE — documentation only**. Architecture baseline **D20/D21/D25/D30/D34 is Owner Approved**; **M31
> FREE-TIER-FIRST infrastructure cost strategy is Owner Approved** (**target Rp0**; Supabase Free Singapore +
> Cloudflare Pages Free + GitHub Free; **no billing/paid add-ons/automatic upgrade**; Free Tier limits/upgrade
> triggers/process in `docs/SPRINT7_FREE_TIER_BASELINE.md`). **Final Free Tier service setup approval is PENDING.**
> Implementation has **not started** and **Sprint 7 BUILD MODE remains NOT AUTHORIZED**. Remaining open gates:
> **M26 initial admin identity/role designation** (OPEN — policy prepared: `OWNER` highest authority, explicit
> account identity designation + mandatory TOTP MFA; **actual account identity PENDING**), **G3 staging access &
> credential plan** (OPEN — prerequisites/secure handoff defined; **actual access verification PENDING**), remaining
> business/vendor/legal decisions, and **separate explicit Owner authorization to enter BUILD MODE (G4, OPEN)**.
> **Production provisioning is excluded from Sprint 7** and requires separate Owner authorization; Free Tier is not
> production-approved. The existing Astro static site remains the UI/SEO foundation and is **not** a public
> pre-launch deployment.

## Quick Start (existing frontend)

| Command | What it does |
|---|---|
| `npm ci` | Install exact locked dependencies (Node 24 via `.nvmrc`) |
| `npm run dev` | Local dev server (Astro) |
| `npm run build` | `astro build` → CSP hash injection → SEO audit gate; output in `dist/` |
| `npm run clean` | Remove regenerable build artifacts only (`dist/`, `.astro/`, Vite dep cache) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | TypeScript check |
| `npx astro sync` | Regenerate Astro types |

- **Frontend stack**: Astro + React + TypeScript + Tailwind CSS (AD-6), Raspberry Red visual identity, Sora
  headings + Plus Jakarta Sans body, WCAG 2.2 AA target (D16), PWA (AD-11), mobile-first navigation with Global
  Search Pill and bottom nav (AD-12).
- **Target platform architecture**: Cloudflare Pages (static + SSR/Pages Functions) + Supabase PostgreSQL/Auth/
  Storage + Midtrans Snap + Resend transactional email + e-vouchers. See `docs/BOOKING_COMMERCE_ARCHITECTURE.md`
  and `docs/TECHNICAL_ARCHITECTURE.md`.
- **No interim preview website or placeholder commercial products** — staging is internal/protected; production
  launch is a single gated event.

## Platform Scope (AD-13..AD-21)

- **Commercial model**: BaliGO + verified suppliers/operators; only real products with verified operational
  information; final catalog/commercial content requires Owner approval.
- **Booking**: guest submits request → admin verifies availability/feasibility → approve/reject → approved booking
  proceeds to payment per policy; admin-managed availability (no real-time supplier API initially).
- **Payment**: online gateway (Midtrans recommended); booking status synchronized with verified payment status via
  authenticated webhook/server verification; never trust client success; reconciliation, expiry, cancellation,
  refund, failure, duplicate prevention.
- **Confirmation & e-voucher**: automatic voucher only after confirmation conditions; tracked delivery; resend,
  cancellation, reissue, redemption and fraud-prevention rules.
- **Communication**: WhatsApp Business primary inquiry channel (click-to-chat), business email alternative,
  working inquiry CTAs; email dependable transactional channel; WhatsApp Business API automation deferred pending
  cost/benefit.
- **SEO**: built-in from the start; index only approved/valid content; noindex (not robots disallow) for
  incomplete pages that must be crawlable; dynamic sitemap/metadata/structured data tied to product lifecycle.
- **Governance**: AD-9 (old MVP exclusions) is superseded by AD-20 — backend, database, admin auth/RBAC, booking,
  payment, notifications, and e-voucher are in scope for production launch.

## Documentation Map

### Core Architecture & Platform (BGO-ARCH-01)
| Document | Purpose |
|---|---|
| `docs/TECHNICAL_ARCHITECTURE.md` | Consolidated technical architecture, rendering/routing, stack decisions |
| `docs/BOOKING_COMMERCE_ARCHITECTURE.md` | Platform components, backend/payment options comparison, recommendation |
| `docs/PRODUCT_DATA_MODEL.md` | Product fields, lifecycle (draft→verified→approved→published), pricing/media/SEO |
| `docs/DATABASE_SCHEMA.md` | PostgreSQL tables, enums, RPCs, RLS, retention/backups |
| `docs/BOOKING_STATE_MACHINE.md` | Booking states, transitions T1–T24, permissions, holds, deadlines, idempotency |
| `docs/PAYMENT_AND_REFUND_FLOW.md` | Gateway integration, webhook verification, reconciliation, refunds |
| `docs/NOTIFICATION_AND_E_VOUCHER.md` | Outbox/email architecture, WhatsApp policy, voucher spec/redemption |
| `docs/ADMIN_OPERATIONS_WORKFLOW.md` | Roles/RBAC and daily operational runbooks |
| `docs/THREAT_MODEL.md` | Threats, trust boundaries, mitigations, verification |
| `docs/SECURITY_STANDARDS.md` | Platform security, privacy, CSP, backups, audit standards |
| `docs/SEO_STANDARDS.md` | Lifecycle-aware SEO, URL/canonical/structured-data/sitemap/indexing rules |
| `docs/SPRINT_PLAN.md` | Full platform roadmap Sprints 7–18 with governance per sprint |
| `docs/ACCEPTANCE_CRITERIA.md` | Acceptance criteria for Sprints 7–18 |
| `docs/QA_CHECKLIST.md` | Historical static QA + full platform QA checklist (Part 2) |
| `docs/LAUNCH_READINESS.md` | Full platform launch gate, prerequisites, go-live/smoke/rollback |
| `docs/MISSING_INFO_ASSUMPTIONS.md` | Missing info M1–M35, assumptions, pending decisions |
| `docs/DECISION_LOG.md` | AD-1..AD-21, D16–D35, supersessions, sign-off register |

### Historical Sprint 0–5 Baseline (retained)
Brand/design/product specs: `BRAND_BUSINESS_ARCHITECTURE.md`, `DESIGN_SYSTEM.md`, `DESIGN_TOKENS.md`,
`DESIGN_HANDOFF_PACKAGE.md`, `WIREFRAMES.md`, `COMPONENT_SPECS.md`, `PAGE_SPECS_*.md`, `RESPONSIVE_BEHAVIOR.md`,
`ACCESSIBILITY_ANNOTATIONS.md`, `CONTENT_MATRIX.md`, `SITEMAP.md`, `USER_JOURNEYS.md`, `VISUAL_*.md`,
`BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md`, `REPO_STRUCTURE.md`, `DEVELOPMENT_STANDARDS.md`,
`TITLE_ENGINEERING_STANDARD.md`, `HERO_COPY_PROPOSALS.md`, `PRD.md`, `PPS.md`. Older documents describe the
pre-platform MVP and are superseded where they conflict with AD-13..AD-21 / the consolidated documents above.

## Approval & Next Step

1. Owner-approved architecture baseline: D20/D21/D25/D30/D34 (recorded in `docs/DECISION_LOG.md` §4a) and
   **M31 FREE-TIER-FIRST strategy** (Supabase Free + Cloudflare Pages Free + GitHub Free/CI baseline; final Free
   Tier staging service setup and any paid upgrade require explicit Owner approval; no paid plan approved).
   Remaining decisions D22, D23, D24, D26–D29, D31–D33, D35 remain pending; M26 and G3/G4 remain open gates.
2. Owner resolves/schedules missing information (content, legal, gateway merchant account, contacts, admin users).
3. Owner reviews the Sprint 7 Pre-Build Package (`docs/SPRINT7_PREBUILD_PACKAGE.md`) and Owner Gate Checklist
   (`docs/SPRINT7_OWNER_GATE_CHECKLIST.md`); Sprint 7 remains local + protected Free Tier staging only after
   final service setup approval and gates, with production provisioning excluded.
4. Owner separately authorizes Sprint 7 (Platform Foundation) in BUILD MODE — **not currently authorized**.

**No deployment, merge, dependency installation, or application code change is authorized by this documentation
baseline.**
