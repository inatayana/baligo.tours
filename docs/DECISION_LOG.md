# Decision Log — BaliGO Full Platform

> BGO-ARCH-01 consolidated decision register; synchronized with the Owner-approved architecture baseline by
> BGO-S7-DOCSYNC-01. Single source of truth for Owner decisions, approved architecture baselines, pending decisions,
> missing information, and supersessions.
> Historical Sprint 0 decisions are preserved; superseded entries are marked, not deleted.

## 1. Approved Product Owner Decisions (AD-1 through AD-12)

| ID | Decision | Approved Value | Status |
|----|----------|----------------|--------|
| AD-1 | Master Brand | BaliGO | Approved (retained) |
| AD-2 | Descriptor | Destination & Hospitality | Approved (retained) |
| AD-3 | Working Tagline | Discover Bali Beyond the Ordinary | Approved (retained) |
| AD-4 | Domain | baligo.tours | Approved (retained) |
| AD-5 | Primary Language | English | Approved (retained) |
| AD-6 | Technology Stack | Astro + React + TypeScript + Tailwind CSS | Approved (retained) |
| AD-7 | Hosting | Cloudflare Pages | Approved (retained; D19 resolved to Cloudflare) |
| AD-8 | Architecture | Static-first, islands architecture | Approved (retained for public content/rendering; transactional features are server-side per AD-20) |
| AD-9 | MVP Exclusions | No Supabase/Auth, no Midtrans, no booking engine, no user authentication | **SUPERSEDED by AD-20** (historical record retained) |
| AD-10 | Strategic Business Categories | Eight BaliGO-prefixed categories: BaliGO Tours, Experiences, Activities, Culinary, Workshops & Classes, Retreats, Mobility, Hospitality (Nature = secondary discovery attribute) | Approved (retained) |
| AD-11 | PWA | Approved product requirement (install prompt not guaranteed; implementation details in platform) | Approved (retained) |
| AD-12 | Mobile-first UX / Navigation | Global Search Pill (WHERE, WHEN, WHAT, WHO); bottom nav Discover/Explore/Saved/Trips/Profile; desktop top nav; safe areas; 44px touch targets; unobstructed search/booking flows; non-functional controls not represented as complete | Approved (retained) |

## 2. New Owner Decisions — Full Platform (AD-13 through AD-21)

Recorded from the BGO-ARCH-01 Owner directive (2026-12-26). These decisions revise the commercial and platform
scope and are the governing baseline for all subsequent work.

| ID | Decision | Approved Value | Status |
|----|----------|----------------|--------|
| AD-13 | Commercial Model | BaliGO is a tourism DMC, travel agent, and experience marketplace/reseller. Products are provided by BaliGO and/or verified suppliers/operators. | Approved (Owner directive) |
| AD-14 | Listing Integrity | Only real products with verified operational information may be commercial listings. Required fields: valid descriptions, images, itinerary, duration, price, inclusions, exclusions, meeting/pickup info, operational status where applicable. Never fabricate product info, supplier availability, operational credentials, or customer promises. Final catalog/commercial content requires Owner approval. | Approved (Owner directive) |
| AD-15 | Booking & Inventory Model | BaliGO admin team manages availability and booking confirmation. No real-time supplier inventory integration required initially. Guest submits booking request → admin verifies availability/feasibility → approves or rejects → approved booking proceeds to payment per policy. | Approved (Owner directive) |
| AD-16 | Payment & Commerce | Online payment required. Payment gateway integration required. Booking status synchronized with verified payment status. Never trust browser/client success. Verify via authenticated gateway callbacks/webhooks or secure server-side verification. Prevent duplicate payment/confirmation/voucher issuance. Design reconciliation, cancellation, expiry, refund, failed-payment handling. | Approved (Owner directive) |
| AD-17 | Confirmation & E-Voucher | Booking confirmation only after configured confirmation + payment conditions. E-voucher generated automatically. Customer receives confirmation + voucher via configured channels. Voucher contains unique booking reference, product, date, guest details, participants, meeting/pickup info, redemption instructions. Issuance/delivery tracked. Design resend, cancellation, reissue, fraud-prevention rules. | Approved (Owner directive) |
| AD-18 | Customer Communication | WhatsApp Business is primary inquiry channel; business email alternative. Product pages have working inquiry CTAs. No frontend-only contact form falsely implying delivery. Reliable notification architecture for confirmation, payment instructions, receipt, voucher, reminders, operational updates. Investigate WhatsApp Business API requirements/cost before proposing automated transactional messaging. Email is dependable transactional delivery channel where appropriate. | Approved (Owner directive) |
| AD-19 | SEO & Discovery | SEO implemented from beginning (not deferred). Real catalog + accurate info basis for SEO. Design category taxonomy, canonical URLs, metadata, structured data, internal linking, sitemap, indexability, content quality, search intent into architecture. Index only approved valid content. Noindex incomplete legal/FAQ/temporary content. Never use robots.txt disallow as substitute for noindex where page must be crawled. | Approved (Owner directive) |
| AD-20 | Platform Scope & Single Launch | Build from existing repo into complete tourism product discovery, booking, payment, administration, and e-voucher platform. Single end-to-end development journey toward one production launch. No interim preview website, no placeholder commercial products, no temporary soft launch followed by rebuild. Backend, DB, admin auth/RBAC, booking, payments, notifications, e-voucher are in scope for production launch (supersedes AD-9). | Approved (Owner directive) |
| AD-21 | Documentation Consolidation | BGO-ARCH-01 consolidates architecture/product roadmap; PLAN MODE only (no app code, deps, infra, deploy, merge, preview, or placeholder products). Consequential missing decisions documented with ID, rationale, options, recommendation, consequences, and Owner-approval flag. | Approved (Owner directive) |

## 3. Additional Approved Decisions (D16–D19)

| ID | Decision | Status |
|----|----------|--------|
| D16 | WCAG 2.2 AA accessibility target | APPROVED (retained) |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED (retained) |
| D18 | Sprint cadence: one week per sprint | APPROVED (retained) |
| D19 | Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers | **RESOLVED (recommended): Cloudflare retained — Cloudflare Pages + Pages Functions (or Workers Static Assets if adapter requires), per `TECHNICAL_ARCHITECTURE.md` §9; Owner acknowledgment requested** |

## 4. Architecture & Operations Decisions

> Approval basis for D20, D21, D25, D30, D34: **explicit Owner directive confirmed in the project conversation**
> for the full-platform architecture baseline (BGO-S7-PREBUILD-01) and recorded/synchronized in this decision
> register by BGO-S7-DOCSYNC-01. No approval dates, costs, vendor contracts, or infrastructure account details are
> invented. Approval of an architecture decision does **not** provision resources, approve paid billing, or
> authorize Sprint 7 BUILD MODE or production deployment.
>
> **Infrastructure cost strategy update (Owner Approved — BGO-S7-FREE-TIER-BASELINE-01):** **FREE-TIER-FIRST** is
> the approved Sprint 7 infrastructure cost strategy: **Supabase Free (Singapore) + Cloudflare Pages Free + GitHub
> Free/included CI** as the initial staging baseline; **target Rp0 (IDR 0 plan fees)**; **no billing, paid
> add-ons, payment method, or automatic upgrade**. Detailed limits/upgrade triggers/process in
> `docs/SPRINT7_FREE_TIER_BASELINE.md`. **Final service setup approval remains PENDING unless explicitly confirmed
> by the Owner; any paid upgrade requires documented triggers + explicit Owner approval before any billing.** Free
> Tier does not provide automatic backups, PITR, uptime SLA, or guaranteed RPO/RTO.

### 4a. Owner-Approved Architecture Decisions (D20, D21, D25, D30, D34)

| ID | Decision | Approved Value | Implementation Constraints / Dependencies | Approval Basis | Status |
|----|----------|----------------|--------------------------------------------|----------------|--------|
| D20 | Backend/database platform | **Supabase PostgreSQL**, **Singapore region**. Initial Sprint 7 staging baseline is **Supabase Free** under the Owner-approved **FREE-TIER-FIRST** strategy; **Supabase Pro** remains a paid upgrade target requiring documented triggers + explicit Owner approval (no paid plan approved). | Schema/RPC design assumes PostgreSQL. **M31 FREE-TIER-FIRST strategy is APPROVED; final Free staging service setup and any paid upgrade remain subject to explicit Owner approval.** No production provisioning in Sprint 7; production requires separate Owner authorization. | Explicit Owner directive confirmed in project conversation (BGO-S7-PREBUILD-01; recorded BGO-S7-DOCSYNC-01); plan baseline updated by FREE-TIER-FIRST Owner decision (BGO-S7-FREE-TIER-BASELINE-01) | **OWNER APPROVED** |
| D21 | Public rendering model | **Astro Hybrid** on **Cloudflare Pages**; prerender evergreen public pages; SSR only for justified dynamic, transactional, or server-only routes; preserve existing static public pages and SEO behavior. | Verified by Sprint 7 Astro/Cloudflare hybrid spike; Cloudflare Pages Free staging baseline (Workers Free limits apply to Pages Functions: 100k req/day, 10 ms CPU/invocation); private/SSR routes require middleware security headers/nonce CSP and no-store; no broad CSP exceptions; static `_headers` policy retained for static assets. | Explicit Owner directive confirmed in project conversation (BGO-S7-PREBUILD-01; recorded BGO-S7-DOCSYNC-01) | **OWNER APPROVED** |
| D25 | Admin auth model | **Supabase Auth**, **mandatory TOTP MFA**, **server-side RBAC**, **PostgreSQL RLS**, **no open admin registration**. | Initial admin identity/role designation remains gated by **M26**; UI hiding is never authorization; inactive admins denied immediately; bootstrap/recovery procedure required. | Explicit Owner directive confirmed in project conversation (BGO-S7-PREBUILD-01; recorded BGO-S7-DOCSYNC-01) | **OWNER APPROVED** |
| D30 | Background jobs & recovery | **pg_cron and/or Edge Functions** according to justified workload needs; **PITR**; **weekly encrypted logical export**; recovery objectives **RPO ≤ 15 minutes**, **RTO ≤ 4 hours**. | **Recovery objectives are not verified achievements** (and **not achievable on Supabase Free**). Free Tier initial staging baseline has **no automatic backups/PITR** — weekly encrypted logical export is mandatory baseline within Free limits; PITR/automatic backups require a paid upgrade via triggers + explicit Owner approval. Restore drill planned Sprint 15/17; job ownership/retry/failure-logging/idempotency documented in Sprint 7. | Explicit Owner directive confirmed in project conversation (BGO-S7-PREBUILD-01; recorded BGO-S7-DOCSYNC-01) | **OWNER APPROVED** |
| D34 | Media storage | **Supabase Storage**; **public product media separated from private voucher storage**; **private voucher storage must deny anonymous access**. | Sprint 7 creates bucket/policy foundation only (`product-media`, `vouchers`) and access-denial tests; full media upload workflow is Sprint 8; voucher generation/delivery is Sprint 13. | Explicit Owner directive confirmed in project conversation (BGO-S7-PREBUILD-01; recorded BGO-S7-DOCSYNC-01) | **OWNER APPROVED** |

### 4b. Pending Decisions Requiring Owner Input

Selections marked **Recommended** are technical defaults proposed by the Architect; Owner approval is required
for consequential business/vendor/legal/cost decisions. These remain **Open** and are not approved by this sync.

| ID | Decision | Options | Recommended | Consequence if deferred | Owner approval? | Status |
|----|----------|---------|-------------|--------------------------|-----------------|--------|
| D22 | Payment gateway | Midtrans Snap / Xendit / Stripe | **Midtrans Snap** behind `PaymentProvider` abstraction | Blocks Sprint 12 payment integration; merchant onboarding takes time | Yes (merchant+KYC+fees) | Open |
| D23 | Transactional email provider | Resend / Postmark / other | **Resend** behind `EmailProvider`; sender `bookings@baligo.tours` (confirm) | Blocks Sprint 13 notification delivery | Yes (DNS/sender/cost) | Open |
| D24 | WhatsApp Business API automation | Defer / implement now | **Defer**; click-to-chat inquiry now, email transactional; obtain current API quotes before deciding | No launch blocker; manual WhatsApp inquiry remains primary | Yes (budget) | Open |
| D26 | Customer accounts | Guest-only at launch / full accounts at launch | **Guest checkout + reference/email booking access; optional accounts post-launch** (Saved/Profile honestly labeled until then) | Affects Saved/Trips/Profile implementation timing | Yes (product scope) | Open |
| D27 | Payment policy | Full vs deposit; deadline; retries; refund approval threshold | **Full payment; 24h payment deadline; max 3 attempts; finance threshold TBD** | Blocks booking/payment config in Sprint 11–12 | Yes (business policy) | Open |
| D28 | Cancellation/refund/reschedule policy | Various tiered policies | Draft framework in `PAYMENT_AND_REFUND_FLOW.md` §6 pending legal/business review | Blocks final policy text on voucher/site | Yes (business + legal) | Open |
| D29 | Voucher design, reminder timing | Standard template; H-2/H-1 reminders | **Standard BaliGO template; reminders H-2 and H-1** | Cosmetic/scheduling; defaults can proceed | Acknowledge | Open |
| D31 | Analytics & monitoring | Cloudflare Web Analytics + GSC; Sentry optional | **Cookieless Cloudflare Web Analytics + Google Search Console; Sentry optional pending privacy** | Analytics setup in Sprint 16 | Yes (privacy/tooling) | Open |
| D32 | Business contact details & sender identity | Owner-supplied | Verified WhatsApp number, business email, address, support hours | Blocks contact/footer/email sender/legal pages (M22) | Yes (business facts) | Open |
| D33 | Data retention & privacy specifics | Retention schedule, DSAR process | Defaults in `DATABASE_SCHEMA.md` §12; privacy policy legal review | Blocks privacy compliance sign-off | Yes (legal) | Open |
| D35 | Currency/tax display | IDR only; tax included vs excluded | **IDR only; tax treatment confirmed by Owner/accountant (`tax_included` per product)** | Blocks final pricing display and receipts | Yes (finance/legal) | Open |

### 4c. Prior Open Decisions — Disposition

| Prior ID | Item | Disposition under full platform |
|----------|------|----------------------------------|
| D1 | Package manager | Existing repo uses npm; retained |
| D3/D4 | Linter/pre-commit | Existing ESLint/Prettier/Husky/lint-staged in repo; retained |
| D5 | Font source (system fonts) | Superseded by approved design tokens: Sora headings + Plus Jakarta Sans body (see `DESIGN_TOKENS.md`) |
| D6 | Dark mode | Deferred (retained) |
| D7 | Blog | Deferred (retained) |
| D8 | Contact form endpoint | **Superseded by AD-18**: real inquiry endpoint (`POST /api/inquiries`) + WhatsApp/email CTAs |
| D9 | Price display "Contact for pricing" | **Superseded by AD-14/AD-16**: bookable published products show approved real prices; inquiry-only listings may use contact-for-pricing if flagged |
| D10 | PWA implementation | AD-11 retained; platform routing rules in `TECHNICAL_ARCHITECTURE.md` §5 |
| D11 | CSP implementation | Retained + extended for SSR nonce CSP and payment/Supabase allowlist (`SECURITY_STANDARDS.md` §3) |
| D12 | Caching strategy | Platform plan: `/_astro/*` immutable; public SSR CDN cache + purge on publish; private routes no-store (`SECURITY_STANDARDS.md`) |
| D13/D14 | SEO meta/sitemap | Implemented; extended to dynamic DB-driven sitemap/metadata (AD-19) |
| D15 | Accessibility audit tooling | Existing automated axe/Lighthouse + manual QA retained, extended to booking/admin |

## 5. Missing Information (M1–M18 updated + M19–M35)

| # | Item | Why Needed | Blocker For | Requested From | Status |
|---|------|-----------|-------------|----------------|--------|
| M1 | Hero value proposition copy | Homepage copy | Content launch | Product Owner | Open |
| M2 | Final tour catalog | Product listings | Published catalog, bookings | Product Owner / suppliers | Open (see M24) |
| M3 | Contact details | Contact/footer/inquiries | Launch | Product Owner | Open (see M22) |
| M4 | FAQ Q&A | FAQ page | Launch content | Product Owner | Open (AD-19 noindex until approved) |
| M5 | Privacy Policy text | Legal compliance | Launch (required now that data is collected) | Product Owner / legal | Open — **now launch-blocking** |
| M6 | Terms of Service text | Legal compliance, booking terms | Launch (required for payments/bookings) | Product Owner / legal | Open — **now launch-blocking** |
| M7 | Copyright/legal entity line | Footer/legal | Launch | Product Owner | Open |
| M8 | Logo, brand assets, og:image | Design/PWA/SEO | Content launch | Product Owner | Open |
| M9 | Final brand palette | Design tokens | Visual sign-off | Product Owner | Open |
| M10 | Font selection | — | — | — | Resolved (Sora + Plus Jakarta Sans per design package) |
| M11 | Social media handles | Footer/contact | Launch | Product Owner | Open |
| M12 | Repository org/name | Repo | — | — | Resolved (existing repo `inatayana/baligo.tours`) |
| M13 | Legal registration/tourism licenses | Compliance/terms | Production launch | Product Owner / legal | Open |
| M14 | Trademark status | Brand protection | Launch | Product Owner / legal | Open |
| M15 | Original definition requires source verification | — | — | — | Unresolved (historical) |
| M16 | PWA icons/manifest metadata | PWA installability | Launch polish | Product Owner / Designer | Open |
| M17 | Offline fallback content | PWA | Launch polish | Product Owner | Open |
| M18 | Search URL parameter convention | Search state sync | Sprint 10 | Architect | Open (technical default proposed in Sprint 10) |
| M19 | Payment gateway merchant account, sandbox/prod credentials, fees, settlement account | Payment integration | Sprint 12 | Product Owner | Open (blocks D22 execution) |
| M20 | Payment policy: full/deposit, deadline, retries, methods | Booking/payment config | Sprint 11–12 | Product Owner | Open (D27) |
| M21 | Cancellation/refund/reschedule policy (legal + product-level) | Checkout/voucher/legal/refund engine | Sprint 14 | Product Owner / legal | Open (D28) |
| M22 | Business WhatsApp number, business email, support hours, sending domain/DNS access | Inquiry CTAs, email sender, contact page | Sprint 13/16 | Product Owner | Open (D32) |
| M23 | Tax treatment / invoice/receipt requirements | Pricing, receipts | Sprint 12/16 | Product Owner / accountant | Open (D35) |
| M24 | Real product operational data per product (itinerary, duration, inclusions/exclusions, meeting/pickup, pricing, availability rules, images with rights) | Commercial listings | Sprint 8–10, 16 | Product Owner / suppliers | Open |
| M25 | Supplier/operator verification data (identity, contacts, agreements, operational credentials) | Supplier records, verification checklist | Sprint 8 | Product Owner | Open |
| M26 | Admin user list and role assignments | Admin accounts/RBAC | Sprint 7/8 | Product Owner | Open — **admin identity/role designation gate (G2)**. Policy prepared (BGO-S7-GATE-RESOLUTION-01): **`OWNER` is highest-authority role**; explicit account identity designation required; **mandatory TOTP MFA**; least-privilege roles; **actual account identity PENDING**; never invent emails or create accounts. |
| M27 | Refund approval threshold / goodwill authority | Finance workflow | Sprint 14 | Product Owner | Open |
| M28 | Data retention periods & privacy/DSAR process | Privacy compliance | Sprint 15 | Product Owner / legal | Open (D33) |
| M29 | Voucher branding/design, reminder timing, redemption instructions copy | Voucher/notification templates | Sprint 13 | Product Owner | Open (D29) |
| M30 | WhatsApp Business API budget decision | Automated messaging | Post-launch decision | Product Owner | Open (D24) |
| M31 | Supabase/Cloudflare plan & billing approval | Infrastructure provisioning | Sprint 7 | Product Owner | **FREE-TIER-FIRST strategy APPROVED** (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free/CI quota; **target Rp0**; **no billing/paid add-ons/automatic upgrade**); **final service setup approval PENDING unless explicitly confirmed by Owner**; any paid upgrade requires triggers + explicit Owner approval (`docs/SPRINT7_FREE_TIER_BASELINE.md`). No paid plan approved. |
| M32 | Analytics tool & privacy consent decision | Analytics/Search Console | Sprint 16 | Product Owner | Open (D31) |
| M33 | Customer account scope at launch | Saved/Trips/Profile scope | Sprint 10/16 | Product Owner | Open (D26) |
| M34 | Product publication approval signatory (Owner or delegate) | Publish gate | Sprint 8 | Product Owner | Open |
| M35 | Currency/price display rules incl. children/infants, rounding | Pricing | Sprint 9 | Product Owner | Open |

## 6. Approved Documentation History

- **Sprint 0 documentation closure — ACCEPTED** by Owner directive (2026-12-20); baseline lock recorded in prior
  `DECISION_LOG.md` revision. All AD-1..AD-12, D16–D19 preserved.
- **BGO-ARCH-01 Architecture Consolidation — 2026-12-26**: AD-13..AD-21 recorded; AD-9 superseded by AD-20;
  technical architecture consolidated; new docs created (`BOOKING_COMMERCE_ARCHITECTURE`, `BOOKING_STATE_MACHINE`,
  `PAYMENT_AND_REFUND_FLOW`, `PRODUCT_DATA_MODEL`, `ADMIN_OPERATIONS_WORKFLOW`, `NOTIFICATION_AND_E_VOUCHER`,
  `DATABASE_SCHEMA`, `THREAT_MODEL`); governing docs updated. **No code, dependencies, infrastructure, deployment,
  or merge performed.**
- **BGO-S7-DOCSYNC-01 Governance & Decision Documentation Sync**: recorded explicit Owner-approved architecture
  baseline **D20 (Supabase PostgreSQL, Singapore, Pro proposed; M31 cost/plan gate pending — historical record;
  plan baseline subsequently updated by FREE-TIER-FIRST Owner decision, see entry below)**, **D21 (Astro Hybrid
  on Cloudflare Pages, static public pages preserved)**, **D25 (Supabase Auth + mandatory TOTP MFA + server-side
  RBAC + PostgreSQL RLS, no open admin registration)**, **D30 (pg_cron and/or Edge Functions, PITR, weekly
  encrypted logical export, RPO ≤15 min / RTO ≤4 h recovery objectives not yet verified)**, and **D34 (Supabase
  Storage, public product media separated from private voucher storage denying anonymous access)** as Owner
  Approved. Reconciled `docs/TECHNICAL_ARCHITECTURE.md` and `docs/SPRINT_PLAN.md` (Sprint 7 local + protected
  staging only; production provisioning excluded; BUILD MODE NOT AUTHORIZED). Documentation-only sync; no code,
  dependencies, provisioning, tests, or deployment performed.
- **BGO-S7-OWNER-GATE-CHECKLIST-01**: created formal Sprint 7 Owner approval gate checklist (M31, M26, staging
  access, BUILD MODE); all gates OPEN/NO-GO at creation. Documentation-only; no code/infrastructure/tests.
- **BGO-S7-README-CORRECTION-01**: corrected README current-status wording to match approved baseline and gates.
  Documentation-only.
- **BGO-S7-FREE-TIER-BASELINE-01**: Owner approved **FREE-TIER-FIRST** as Sprint 7 infrastructure cost strategy:
  Supabase Free (Singapore), Cloudflare Pages Free, GitHub Free/included CI quota as initial staging baseline;
  Free Tier limits/backup-inactivity-pause-storage/egress constraints, upgrade triggers, and Owner-approval
  upgrade process documented in `docs/SPRINT7_FREE_TIER_BASELINE.md`. **M31 strategy APPROVED; final Free service
  setup and any paid upgrade remain subject to explicit Owner approval; no paid plan approved; Free Tier not
  production-approved; no automatic backups/PITR/RPO/RTO claims.** M26, G3, G4 remain OPEN; BUILD MODE NOT
  AUTHORIZED; production provisioning excluded. Documentation-only; no code/infrastructure/tests.
- **BGO-S7-GATE-RESOLUTION-01 Sprint 7 Owner Gate Resolution Prep**: prepared gate-resolution detail without
  entering BUILD MODE. **M26**: defined `OWNER` as highest-authority role; explicit account identity designation
  required; mandatory TOTP MFA; least-privilege roles; actual account identity **PENDING**; no email invented and
  no accounts created. **G3**: defined access prerequisites/secure credential handoff (never request secrets in
  chat, commit secrets, or provision infrastructure) and staging/production separation; actual access verification
  **PENDING**. **Final service setup**: documented FREE-TIER-FIRST baseline (Supabase Free Singapore + Cloudflare
  Pages Free + GitHub Free), **target Rp0**, no billing/paid add-ons/automatic upgrade; **final setup approval
  PENDING** (not approved). **G4 BUILD MODE remains OPEN / NOT AUTHORIZED**; production excluded. Documentation-only;
  no code, dependencies, accounts, provisioning, migrations, merge, deployment, or production changes.

## 7. Sign-Off Required (Full Platform Baseline)

> Note: the AD-13..AD-21 checkboxes below are retained as original administrative sign-off records and are **not**
> marked complete by BGO-S7-DOCSYNC-01. Their governing status is the Owner directive record in §2.

- [ ] AD-13..AD-21 acknowledged as governing commercial/platform scope
- [ ] AD-9 supersession acknowledged (backend/booking/payment/auth/admin now in scope)
- [x] D20 Supabase + Singapore region — **Owner Approved**; plan baseline **FREE-TIER-FIRST strategy approved** (Free initial staging; Pro paid upgrade requires triggers + Owner approval)
- [x] D21 Hybrid rendering — **Owner Approved**
- [ ] D22 Midtrans merchant account + fees/settlement
- [ ] D23 Email provider + sender domain
- [ ] D24 WhatsApp automation deferral/budget
- [x] D25 Admin auth model — **Owner Approved**
- [ ] D26 Customer accounts scope
- [ ] D27 Payment policy (full/deposit, deadline, retries, refund threshold)
- [ ] D28 Cancellation/refund/reschedule policy (with legal)
- [x] D30 Background jobs & recovery — **Owner Approved** (recovery objectives not verified achievements; Free Tier has no automatic backups/PITR; paid upgrade requires Owner approval)
- [ ] D31 Analytics/privacy
- [ ] D33 Data retention/privacy process
- [x] D34 Media storage — **Owner Approved**
- [ ] D35 Tax/currency display
- [ ] M5/M6/M13/M14/M21/M22/M24–M27/M31–M34 Owner inputs per roadmap (M26 and M31 gates: M31 strategy approved, final service setup/paid upgrade still require Owner approval; M26 remains open)

**Next gate:** D20/D21/D25/D30/D34 are Owner Approved; **M31 strategy is APPROVED — FREE-TIER-FIRST** (Supabase
Free Singapore + Cloudflare Pages Free + GitHub Free; target Rp0; no billing/paid add-ons/automatic upgrade).
**Final Free Tier service setup approval is PENDING** unless explicitly confirmed by Owner; any paid upgrade
requires triggers + explicit Owner approval; no paid plan approved. Remaining pending decisions: D22, D23, D24,
D26–D29, D31–D33, D35. Open gates: **M26** admin identity/role designation (policy prepared; actual account identity
PENDING), **G3** staging access & credential plan (access verification PENDING), **G4 Owner authorization to begin
Sprint 7 in BUILD MODE** — Sprint 7 BUILD MODE is **NOT AUTHORIZED**. Production provisioning requires separate
Owner authorization and a paid-upgrade decision (Free Tier not approved for production).
