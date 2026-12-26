# Sprint Plan — BaliGO Full Platform Roadmap

> BGO-ARCH-01 consolidated roadmap; Sprint 7 scope synchronized with `docs/SPRINT7_PREBUILD_PACKAGE.md` by
> BGO-S7-DOCSYNC-01. Replaces the Sprint 0–6 pre-launch website plan as the active delivery plan.
> **Status**: PLANNING ONLY — **D20/D21/D25/D30/D34 are Owner Approved** (`docs/DECISION_LOG.md` §4a); **M31
> infrastructure cost strategy is APPROVED — FREE-TIER-FIRST** (Supabase Free Singapore + Cloudflare Pages Free +
> GitHub Free/included CI as initial staging baseline; `docs/SPRINT7_FREE_TIER_BASELINE.md`); final Free Tier
> service setup and any paid upgrade remain subject to explicit Owner approval. Remaining business/vendor/legal
> decisions pending (D22, D23, D24, D26–D29, D31–D33, D35). **Sprint 7 BUILD MODE is NOT AUTHORIZED**; separate
> Owner authorization is required. Remaining gates: M26 admin identity/role designation, G3 staging access plan,
> final Free Tier service setup approval, and G4 BUILD MODE authorization. **Production provisioning is excluded
> from Sprint 7** and requires separate Owner authorization; Free Tier is not production-approved.
> **Single track**: existing repository → full production booking/payment/admin/e-voucher platform → one production
> launch (AD-20). No preview-site track, no placeholder commercial catalog, no temporary soft launch.
> Cadence: one week per sprint (D18). Timeline is an estimate, not a guaranteed launch date.

## 1. Historical Baseline (Completed/Closed)

| Sprint | Focus | Outcome | Status |
|--------|-------|---------|--------|
| Sprint 0 | Discovery & Planning | Documentation baseline, AD-1..AD-12, D16–D19 | Closed/Accepted |
| Sprint 1 | Product & Design Readiness | Brand, taxonomy, sitemap, wireframes, design system | Closed |
| Sprint 2 | Engineering Foundation | Git, Astro/React/Tailwind scaffold, CI/CD | Closed |
| Sprint 3 | Core UI & Navigation | Search Pill, bottom nav, top nav, safe areas, 44px targets | Closed at `b8270ca` |
| Sprint 4 | Product Catalogue, Search, PWA | Static catalog, filters, PWA service worker | Closed at `e1896e4` |
| Sprint 5 | Content, SEO, Security, QA | SEO meta/sitemap/robots, CSP, a11y/perf audits | Closed at `a82b8e6` |
| Sprint 6 | Pre-Launch Readiness | Launch readiness package (`59be957`), maintenance `311ce90` | **SUPERSEDED as launch track by AD-20** — the static site is retained as UI/SEO foundation; no public pre-launch deployment |

**Current repository baseline for this roadmap:** branch `feature/sprint3-core-ui-navigation`, architecture
baseline `f01b9b4`; Sprint 7 Pre-Build Package committed at `a6e49c2`. Existing static site remains buildable
throughout; it is not published as an interim preview.

## 2. Full Platform Roadmap (Sequential Sprints)

| Sprint | Theme | Primary outcome | Est. |
|--------|-------|-----------------|------|
| Sprint 7 | Platform Foundation | Local + protected staging foundation (gated): migrations/schema/RLS, admin auth/MFA/RBAC, hybrid Astro+Cloudflare spike, storage policy; production excluded | 1–2 wks |
| Sprint 8 | Product Data & Admin Catalog | Product versions, media, suppliers, verification/approval lifecycle, audit log | 1–2 wks |
| Sprint 9 | Pricing, Availability & Inventory | Pricing engine, options/add-ons/pickup zones, availability calendar, capacity slots/holds | 1–2 wks |
| Sprint 10 | Public Catalog & Content Platform | DB-driven product/category SSR, search/filter, dynamic sitemap, SEO/structured data, content pages workflow | 1–2 wks |
| Sprint 11 | Booking Engine & Admin Confirmation | Booking request flow, quote snapshot, admin approve/reject, state machine, guest status page, inquiry endpoint | 1–2 wks |
| Sprint 12 | Payment Integration | Midtrans Snap sandbox, payment attempts, webhook verification, idempotency, confirmation transaction | 1–2 wks |
| Sprint 13 | Notifications & E-Voucher | Outbox worker, Resend templates, e-voucher generation/delivery/verify/resend, reminders, WhatsApp CTAs | 1–2 wks |
| Sprint 14 | Cancellation, Refund & Exceptions | Cancellation policies, refund requests/approval/processing, expiry/reconciliation jobs, finance dashboard | 1–2 wks |
| Sprint 15 | Security, Privacy & Hardening | Threat model verification, rate limits/Turnstile/WAF, CSP SSR, backup/restore drill, retention, privacy policy | 1–2 wks |
| Sprint 16 | SEO, Content & Publication Readiness | Approved catalog/content, media, legal/FAQ publish, SEO audit, Search Console/analytics, redirects | 1–2 wks |
| Sprint 17 | E2E QA, UAT & Operational Readiness | Full test matrix, payment sandbox E2E, accessibility/perf/device QA, SOP training, go-live rehearsal | 1–2 wks |
| Sprint 18 | Production Cutover & Launch | Production config/live payment verification, launch gate, smoke tests, monitoring, hypercare | 1 wk |

**Indicative total: ~14–20 weeks.** Dependencies below are explicit; sprints may extend or be split if the
1-week cadence proves unrealistic, but scope stays within AD-13..AD-21.

## 3. Sprint Governance Details

Each sprint follows: **Goal · Scope · Dependencies · Deliverables · Acceptance criteria · Tests · Owner decisions ·
Residual risks · Definition of Done.**

### Sprint 7 — Platform Foundation & Data Layer

> **Authoritative execution package:** `docs/SPRINT7_PREBUILD_PACKAGE.md` (accepted pre-build baseline). This
> summary must stay consistent with that package. **BUILD MODE is NOT AUTHORIZED** until separate Owner approval.

- **Goal**: Secure, versioned backend foundation connected to the existing Astro app without breaking the current
  build or exposing any public preview/commercial content.
- **Scope** (local development + protected staging only, after required gates):
  - Repository/dependency/configuration review; local/staging environment strategy; `.env.example` placeholders;
    secret handling.
  - Versioned SQL migration foundation (`supabase/migrations/`) with reproducible fresh-database setup; **initial
    schema foundation only** (foundation enums, `admin_users`, `audit_logs`, `site_settings`, `categories` seed,
    minimal `suppliers`/`products`/`product_versions` shell).
  - Default-deny RLS with `has_permission()` baseline and automated tests for anonymous, authenticated-
    unprivileged, and authorized/inactive admin roles; append-only audit protection.
  - Supabase Auth admin sign-in foundation, **mandatory TOTP MFA**, server-side RBAC, no open registration,
    documented privileged bootstrap/recovery.
  - Minimal protected staging `/admin` shell (identity/role + logout only; no operational data/CRUD).
  - Astro `@astrojs/cloudflare` **Hybrid SSR technical spike**: preserve static-first public pages/SEO behavior,
    minimal staging-only noindex SSR test route, middleware security headers/nonce CSP compatibility, private
    route `no-store`/noindex.
  - Supabase Storage policy foundation (`product-media` public separated from private `vouchers`, anonymous
    voucher access denied; upload MIME/size/path/access restrictions documented; no full media workflow).
  - Background-job ownership/scheduling and backup/recovery procedure documentation (D30; RPO/RTO objectives not
    claimed achieved; Free Tier has no automatic backups/PITR — weekly encrypted logical export is mandatory
    baseline; PITR requires approved paid upgrade; `docs/SPRINT7_FREE_TIER_BASELINE.md`).
  - Establish `FREE-TIER-FIRST` baseline usage caveats/monitoring (Supabase Free, Cloudflare Pages Free, GitHub
    Free/CI quota limits; upgrade trigger/approval process; no automatic paid upgrade).
  - CI checks: lint, TypeScript, build/SEO audit, migration validation/dry-run, RLS/auth tests, secret scanning,
    client bundle inspection.
  - Setup guide (`SPRINT7_SETUP_GUIDE.md`) and implementation report with evidence mapped to acceptance criteria.
- **Explicit exclusions**: **production provisioning, production credentials/configuration, cutover, and
  deployment are excluded from Sprint 7**; no application features from Sprint 8+ (catalog CRUD, booking,
  payment, notifications, voucher generation, etc.); no public preview or placeholder products.
- **Dependencies**: Owner Approved D20/D21/D25/D30/D34 (recorded in `docs/DECISION_LOG.md` §4a); **M31
  FREE-TIER-FIRST strategy APPROVED** — final Free Tier staging service setup requires explicit Owner approval;
  any paid upgrade requires trigger evidence + upgrade proposal + explicit Owner approval (no paid plan approved);
  **M26** admin identity/role designation gate (OPEN); **G3** staging access & credential plan (OPEN); **separate
  Owner authorization for Sprint 7 BUILD MODE (G4, OPEN)**; existing repo. **Production provisioning requires
  separate Owner authorization** (Free Tier not production-approved).
- **Deliverables**: Migration foundation + baseline schema (shell only); RLS/RBAC tests; admin login with
  mandatory TOTP MFA + minimal protected staging admin shell; hybrid build/SSR spike (protected staging only if
  gated and authorized); storage bucket/policy foundation + access-denial tests; CI/security/secret/bundle
  checks; `SPRINT7_SETUP_GUIDE.md` and `SPRINT7_IMPLEMENTATION_REPORT.md`. No production projects or credentials.
- **Acceptance criteria**: S7-1..S7-8 in `docs/ACCEPTANCE_CRITERIA.md` and `docs/SPRINT7_PREBUILD_PACKAGE.md` §14
  (fresh migrations reproducible; RLS default deny for anon/unprivileged; RBAC least privilege; admin blocked
  without TOTP MFA; logout/expiry deny access; direct route/API bypass denied; no secrets in repo/client bundle;
  private voucher access denied anonymously; admin/private responses not publicly cacheable; staging SSR spike
  noindex/no protected data; headers/CSP per approved policy; existing public routes/build/SEO green; evidence
  mapped to ACs; production excluded).
- **Tests** (to be executed only in authorized BUILD MODE; not claimed executed here): lint/tsc/build; fresh
  migration + dry-run; RLS tests (anon/unprivileged/roles); MFA/session/RBAC negative tests; header/CSP browser
  harness; storage anon/unauthorized access tests; secret/client-bundle scan; public route regression; staging
  protection/noindex check; backup/recovery documentation check.
- **Owner decisions required**: D20/D21/D25/D30/D34 are **Owner Approved**; **M31 FREE-TIER-FIRST strategy is
  APPROVED** (no paid plan approved). Remaining open gates: **final Free Tier staging service setup approval**
  (required before creating Free accounts), **M26** admin identity/role designation, **G3** staging access plan,
  and **explicit Owner authorization to begin Sprint 7 BUILD MODE (G4)**. Any paid upgrade requires separate
  explicit Owner approval before billing.
- **Production provisioning**: **explicitly excluded from Sprint 7** — requires separate Owner authorization;
  Free Tier is not production-approved and provides no automatic backups/PITR/uptime SLA/guaranteed RPO-RTO.
- **Residual risks**: Cloudflare adapter/Pages Functions compatibility; **Free Tier limits** (100k Functions
  req/day, 10 ms CPU/invocation; Supabase 500 MB DB / 1 GB storage / 5 GB egress; 1-week inactivity pause; no
  automatic backups/PITR; 500 Pages builds/mo; GitHub CI quota); Supabase region latency; final service setup/
  M26/staging access delay; `_headers`/build scripts static assumptions requiring careful hybrid adaptation
  (DR-4 in Pre-Build Package).
- **Definition of Done**: All Sprint 7 ACs pass with evidence; migrations reproducible; no secrets committed;
  staging protected/noindex (if deployed); existing public build/SEO gate green; architecture/prebuild docs
  consistent; production untouched; Owner/Architect review of foundation.

### Sprint 8 — Product Data Model & Admin Catalog
- **Goal**: Admin team can create, verify, approve, and publish real products with versioning and audit.
- **Scope**: Full product schema migrations (versions, media, itinerary, inclusions, options, participant
  categories, add-ons, pickup zones, FAQs, themes, cancellation policy link); suppliers CRUD (internal);
  admin Product UI (list/filter by lifecycle, editor with validation, image upload to Storage with variants);
  operational verification checklist; Owner approval + publish gate; product version history; audit logging;
  staging seed data (clearly marked test data, never public).
- **Dependencies**: Sprint 7; D34 storage; M25 supplier data; M34 approver.
- **Deliverables**: Working admin catalog on staging; migrations; RLS/RPC for product lifecycle; publish checklist
  enforcement; audit log entries.
- **Acceptance criteria**: Content role can draft/submit but cannot verify/approve/publish; Operations can verify;
  Owner can approve/publish; publishing a non-verified product is rejected by server; editing published critical
  field creates new version without changing live version; every transition audited; media upload rejects invalid
  file types/sizes and requires alt text.
- **Tests**: RPC state-transition tests incl. forbidden transitions; RLS per-role matrix tests; file-upload
  validation tests; audit log assertions; validation of required fields.
- **Owner decisions required**: D34 Owner Approved; M24/M25 supplier/product sample data; M34.
- **Residual risks**: Product data entry effort by Owner/suppliers; image licensing/quality; schema change churn.
- **DoD**: ACs + tests pass; staging walkthrough with Owner; no placeholder products publishable to public.

### Sprint 9 — Pricing, Availability & Inventory
- **Goal**: Server-authoritative pricing and capacity management with concurrency-safe holds.
- **Scope**: Pricing engine (participant categories, options, add-ons, pickup zone surcharge, tax display, integer
  IDR, snapshot); `quote_booking` RPC; availability rules + exceptions + lazy capacity slot generation; admin
  availability calendar (capacity, holds, confirmed, blackouts, overrides); inventory hold/release/consume logic
  with row locking and invariant tests; setting for cut-off/advance window; product availability auto-hide rule.
- **Dependencies**: Sprint 8 (product options/pricing); D27/D35 policy inputs (defaults acceptable for staging).
- **Deliverables**: Pricing + availability RPCs/migrations; admin availability UI; unit/integration tests for
  quote and capacity concurrency.
- **Acceptance criteria**: Quote computed only server-side and matches DB; tampered client price ignored; no
  oversell under concurrent hold creation (concurrency test); blackout blocks slot; cut-off enforced; hold expiry
  releases capacity; admin override audited; published product with no future availability can be flagged
  temporarily unavailable.
- **Tests**: Property/unit tests for money math (rounding, min/max participants); concurrency test (parallel holds
  against capacity 1); calendar edge cases (timezone Asia/Makassar, DST-free); RLS/RPC permission tests.
- **Owner decisions required**: D27 (deadline), D35 (tax/rounding), M35; pricing/pm rules M24.
- **Residual risks**: Availability rules complexity vs admin usability; timezone mistakes; capacity model needs
  changes for multi-operator later.
- **DoD**: ACs/tests pass; staging demo of quote + calendar + oversell prevention.

### Sprint 10 — Public Catalog Migration, Search & Content Platform
- **Goal**: Public website renders published products/categories from the database with full SEO compliance,
  replacing static placeholder catalog.
- **Scope**: SSR `/tours/`, `/tours/[slug]/`, `/categories/[slug]/` from published versions; 404/410 for
  non-published; redirects table support; server-backed search/filter (or hybrid) with URL params (M18); dynamic
  sitemap route; metadata/JSON-LD (`TouristTrip`/`Product`/`Offer`/`BreadcrumbList`); existing `audit-seo.mjs`
  extended to platform; content pages (FAQ/legal) DB workflow with approval + noindex-until-approved; remove
  sample Markdown dependency from public build path; media rendering with `srcset`/dimensions/alt; cache policy
  + purge endpoint on publish.
- **Dependencies**: Sprint 9 (pricing/availability for public price/CTA), Sprint 8 (published products), AD-19.
- **Deliverables**: SSR catalog/category/detail pages on staging; dynamic sitemap; content page workflow; SEO
  tests; redirect handling.
- **Acceptance criteria**: Only `PUBLISHED` products are accessible/indexed; draft/verified/approved/unpublished
  return 404/410 and absent from sitemap; category with zero published products not generated; metadata unique
  and canonical trailing-slash; JSON-LD validates and uses only real approved fields (no fake ratings); images
  have alt/dimensions; search filter works and canonicalizes filtered views; no placeholder prices/products in
  public output.
- **Tests**: SEO audit on built/SSR output; route status tests per lifecycle; structured-data validator; search
  URL param tests; visual/CWV regression on catalog; link/canonical tests.
- **Owner decisions required**: LR-15 category URL approval; M18 convention; M2/M24 real content (staging can use
  clearly isolated test data that is never publicly deployed); D26 hints for Saved/Trips/Profile links.
- **Residual risks**: SSR caching invalidation bugs; SEO regressions during migration; content not ready delays
  public readiness (not engineering).
- **DoD**: ACs/tests pass; SEO gate green; no sample/placeholder content in production-bound build.

### Sprint 11 — Booking Request & Admin Confirmation Engine
- **Goal**: End-to-end booking request → admin verification → approval/rejection with state machine and holds.
- **Scope**: Booking schema (bookings, participants, status history, holds, customers, access tokens); booking
  form/flow on product detail (date/time/participants/add-ons/pickup/contact); server validation + quote match;
  `create_booking_request` (T1), `admin_approve_booking` (T2), `admin_reject_booking` (T3), cancellation (T4);
  idempotency keys; request expiry job (T5); guest booking status page (`/trips/{reference}` with email/token
  verification); working inquiry endpoint `/api/inquiries` + WhatsApp/email CTAs; admin booking queue/detail;
  booking notifications queued to outbox table (worker in Sprint 13; temporary staging-only log transport allowed
  but not production launch).
- **Dependencies**: Sprint 9 (capacity), Sprint 10 (product pages), Sprint 7 (auth/RBAC).
- **Deliverables**: Booking flow, admin confirmation workflows, guest status page, inquiry API, tests.
- **Acceptance criteria**: Payment cannot be initiated from `PENDING_CONFIRMATION`; admin approval creates hold
  with deadline; reject/cancel release/no-hold correctly; race where slot fills before approval is rejected; guest
  cannot view another booking (IDOR tests); duplicate submit returns same booking; all transitions audited; inquiry
  is persisted and admin notified (real, no fake delivery); booking form accessible (WCAG 2.2 AA) and mobile 44px.
- **Tests**: State transition matrix tests; idempotency tests; IDOR/rate-limit tests; form validation/accessibility
  tests; inquiry delivery test; expiry job test.
- **Owner decisions required**: Target admin response SLA (default 48h), D27 deadline, support contact copy.
- **Residual risks**: Admin response discipline; spam booking volume; scope creep into payments (kept next sprint).
- **DoD**: ACs pass on staging; admin UAT of request handling; docs/state machine unchanged or updated.

### Sprint 12 — Payment Integration (Sandbox → Production-Ready)
- **Goal**: Verified online payment that confirms bookings safely and idempotently.
- **Scope**: `PaymentProvider` interface + Midtrans Snap implementation; payment_attempts/payment_events/
  reconciliation_exceptions; `begin_payment_attempt` (T6/T15); Snap checkout page/redirect server-created
  transaction; webhook endpoint with SHA-512 signature verification + raw body; `apply_payment_event` (T10–T13)
  transactional confirmation + voucher creation hook; status API reconciliation job; failure/expiry/retry limits;
  late-payment/excess exceptions; booking return page reading server status only; finance payments admin view.
- **Dependencies**: Sprint 11 booking states; D22/M19 Midtrans sandbox credentials; D27 policy; D35 tax.
- **Deliverables**: Sandbox payment flow with all normal/exception paths tested; webhook endpoint; reconciliation
  job; admin payment view; payment tests.
- **Acceptance criteria**: Server amount = booking total; tampered amount rejected; valid signed webhook confirms
  exactly once; duplicate/replayed webhook no-op; invalid signature rejected; failed/expired/retry paths follow
  state machine; late payment never revives booking; browser redirect alone never confirms; payment confirmation
  and voucher issuance atomic; public key not exposed (CSP allowlist minimal).
- **Tests**: Signature unit tests (valid/invalid/tampered); duplicate webhook idempotency; amount mismatch;
  sandbox E2E happy path + failure + expire (sandbox); concurrency duplicate confirm; reconciliation job drift test.
- **Owner decisions required**: D22/M19 merchant account & sandbox keys; D27 policy values; D35.
- **Residual risks**: Gateway onboarding/KYC delay; production credentials availability; webhook network retries;
  sandbox vs production behavior differences.
- **DoD**: ACs pass in sandbox; reconciliation tested; security controls reviewed; production go-live checklist
  documented (production keys only at Sprint 18).

### Sprint 13 — Notification Outbox & E-Voucher System
- **Goal**: Reliable transactional emails and automatic tracked e-vouchers.
- **Scope**: Outbox worker (claim/lock/retry/backoff), Resend adapter + templates, delivery webhook handling,
  notification admin view/resend; voucher schema + issuance inside confirmation transaction; voucher HTML/PDF +
  private bucket; QR + public verification page (minimal data, rate-limited, noindex); `/voucher/{token}`;
  booking status page download; resend/reissue/cancel/redemption (T22) admin actions; reminder scheduling
  (H-2/H-1); WhatsApp click-to-chat CTAs with prefilled product context; template copy staging review.
- **Dependencies**: Sprint 12 confirmation hook; D23/M22 sender domain/DNS; D29 voucher/reminder; D24 decision.
- **Deliverables**: Email templates + outbox worker; voucher issuance/delivery/verify/redeem; admin voucher tools;
  reminder job; notification monitoring.
- **Acceptance criteria**: Every enqueued notification delivers or retries/alerts; duplicate events never produce
  duplicate emails; confirmation email contains payment receipt + voucher link; voucher only exists for CONFIRMED
  bookings and is unique per booking; verification page exposes minimal info and rate-limits; old voucher invalid
  after reissue; redemption staff-only and idempotent; bounce updates status and alerts.
- **Tests**: Outbox retry/backoff/idempotency tests; provider sandbox send tests; voucher unique constraint race
  test; QR token verification tests; redeem duplicate tests; email link tests; reminder job tests.
- **Owner decisions required**: D23/M22 (sender/domain), D29, D24; approved template copy; D32 contact details.
- **Residual risks**: Deliverability (SPF/DKIM/DMARC setup), PDF generation runtime limits, email template approval
  delays, malformed guest emails.
- **DoD**: ACs pass staging with real provider sandbox; sample voucher/email reviewed by Owner; docs updated.

### Sprint 14 — Cancellation, Refund, Expiry & Exception Workflows
- **Goal**: Operationally complete exception handling and finance reconciliation.
- **Scope**: cancellation_policies schema + admin UI; `request_cancellation` (T18) with policy snapshot computation;
  voucher cancellation; refunds workflow (finance approve/reject/processing/complete T19/T20/T21) incl. gateway
  refund API and manual bank transfer proof; reschedule (T24) with atomic capacity transfer + voucher reissue;
  mark completed/no-show (T22/T23); expiry sweep hardening; daily reconciliation + exception queue UI; settings
  (thresholds/deadlines) admin; finance reports (bookings/payments/refunds/exceptions CSV); audit coverage.
- **Dependencies**: Sprints 12–13; D28/M21 cancellation/refund policy; M27 threshold.
- **Deliverables**: Refund & cancellation engine/UI; exception queue; reschedule; reports; tests.
- **Acceptance criteria**: Refund computed from stored policy snapshot; cannot refund > captured; successful
  refunds sum check enforced; unpaid cancellations need no refund; voucher cancelled immediately on cancellation;
  rejected refund restores CONFIRMED with reissued voucher only when valid; manual refund requires proof/reference
  and second-step confirmation; reschedule atomic (no partial capacity change); no-show/completed transitions
  audited; exception queue surfaces all drift.
- **Tests**: Policy calculation unit tests (boundaries), refund over-limit DB constraint test, refund idempotency,
  reschedule concurrency, manual transfer workflow, permission matrix tests.
- **Owner decisions required**: D28/M21 final policy + legal text; M27 threshold; refund receipt wording.
- **Residual risks**: Policy ambiguity/edge cases; gateway refund API limits; manual transfer reconciliation
  discipline.
- **DoD**: ACs pass staging; finance UAT script completed; runbooks updated.

### Sprint 15 — Security, Privacy & Hardening
- **Goal**: Close threat-model gaps and prove security, backup, and privacy readiness.
- **Scope**: Implement/verify all `THREAT_MODEL.md` controls: rate limits, Turnstile on booking/inquiry, WAF rules,
  login backoff, SSR nonce CSP + headers on all SSR routes, CSP allowlist review for Midtrans/Supabase, RLS/
  Storage policy test suite in CI, secret scan + rotation procedure, PII redaction/logging, audit log review UI,
  dependency audit, retention/anonymization jobs, privacy policy + terms published with Owner/legal content,
  cookie/consent stance (cookieless analytics), backup restore drill, incident response runbook, staging access
  hardening (Cloudflare Access/password, noindex, separate projects).
- **Dependencies**: Sprints 7–14; M5/M6 legal text; M28/D33 retention; D31 analytics choice.
- **Deliverables**: Security test suite + results; hardened headers/rate limits; privacy pages; restore-drill
  evidence; incident runbook; dependency review.
- **Acceptance criteria**: RLS test matrix 100% pass; no Critical/High threat items open; CSP has no unsafe-inline;
  security headers present on SSR and static routes; Turnstile + rate limits block scripted spam; secrets absent
  from client bundles/repo; restore from backup verified within RTO; privacy/terms approved and noindex removed
  only after approval; retention jobs run; staging protected.
- **Tests**: Automated security regression (authz, IDOR, injection, webhook replay, CSRF), ZAP/basic penetration
  checklist, CSP violation browser sweep, backup restore drill, npm audit review, secret scanning.
- **Owner decisions required**: D31, D33/M28, M5/M6/M13/M14; privacy/legal sign-off.
- **Residual risks**: Legal review timing; third-party advisories; no professional pen-test unless Owner
  commissions one (recommended before launch for payment platform).
- **DoD**: Security checklist signed; restore drill recorded; no open Critical/High; docs updated.

### Sprint 16 — SEO, Content & Publication Readiness
- **Goal**: Production-ready, Owner-approved catalog/content and complete SEO/discovery setup.
- **Scope**: Owner-approved real products published through lifecycle (all required fields/media/meeting points/
  itineraries/pricing/availability); final static content (home/about/FAQ/legal/contact, brand assets, PWA icons);
  metadata/structured-data validation on production-bound build; dynamic sitemap full audit; Google Search Console
  + Bing setup, analytics (Cloudflare Web Analytics), monitoring/alerts; redirects for any legacy URLs; OG images;
  publication workflow rehearsal; content quality/SEO QA; noindex removal only for approved content.
- **Dependencies**: Sprints 8–15; M1–M9, M11, M13–M16, M22, M24–M25; Owner content approval.
- **Deliverables**: Approved production catalog/content; SEO/GSC/analytics configured (pre-launch verification);
  final SEO audit evidence; publication checklist results.
- **Acceptance criteria**: Only Owner-approved verified products published; zero placeholder content in
  production-bound build; every indexable page has unique metadata/canonical; structured data valid; sitemap
  contains only indexable public URLs; noindex applied only where intended (private/transactional/legal-if-needed);
  robots.txt does not hide pages that need noindex; rich result/schema checks pass; image alt/optimization pass;
  Search Console verification ready.
- **Tests**: Production-mode SEO audit gate, structured-data test, sitemap diff, Lighthouse on key templates,
  content QA checklist with Owner, broken-link scan, redirect tests.
- **Owner decisions required**: Final catalog approval (M24/M34), legal/FAQ/contact (M4–M7, M22), brand assets
  (M8/M9/M11/M16), indexing policy confirmation.
- **Residual risks**: Content delays (main launch risk), SEO fluctuation post-launch, missing brand assets.
- **DoD**: Owner signed content/publication checklist; SEO gate green on production-bound build.

### Sprint 17 — End-to-End QA, UAT & Operational Readiness
- **Goal**: Prove the entire platform is launch-ready for customers, admins, and payments.
- **Scope**: Full E2E test matrix on staging with Midtrans sandbox (all state transitions incl. failures/refunds/
  late payments); cross-browser/device QA; WCAG 2.2 AA manual + automated audit across public + booking + admin;
  Core Web Vitals on public and booking pages; load/abuse sanity; backup restore re-check; admin/ops/finance UAT
  scripts with role accounts; SOP/training walkthroughs; launch runbook, rollback plan, incident contacts;
  production configuration checklist prepared (env vars, domain, DNS, keys custody); dry-run go-live meeting.
- **Dependencies**: Sprints 7–16; UAT participants (Owner/admin/finance/ops); sandbox credentials.
- **Deliverables**: E2E test evidence; UAT sign-offs; updated runbooks; go-live checklist with owners; defect log
  (no open blocker/critical); training completed.
- **Acceptance criteria**: All Sprint 7–16 acceptance criteria re-verified end-to-end; all Critical/High defects
  closed; payment sandbox E2E passes all states; notification delivery tracked; accessibility manual checks pass;
  admin staff complete UAT tasks without engineering help; rollback procedure documented and feasible.
- **Tests**: Playwright/browser E2E suite (public → booking → approve → pay → voucher → redeem → cancel/refund);
  cross-browser; accessibility (axe + manual keyboard/SR); performance; security regression rerun; restore test.
- **Owner decisions required**: UAT sign-off; launch go/no-go criteria confirmation; residual accepted risks.
- **Residual risks**: Late defects; real device differences; staff readiness; third-party sandbox quirks.
- **DoD**: Signed UAT; zero open blockers; launch checklist complete except deploy-day steps.

### Sprint 18 — Production Cutover & Launch
- **Goal**: Launch the full platform on `https://baligo.tours` with verified payments and monitoring.
- **Scope**: Provision production secrets/keys (Owner custody), production Midtrans activation + small live
  verification transaction + refund test per policy, DNS/Cloudflare production config, database migration to
  production, publish approved catalog/content, run production smoke tests (public pages, booking flow, payment
  webhook, emails, voucher verify/redeem, admin MFA, headers/CSP, sitemap/robots/Search Console, backups),
  monitoring alerts on, launch gate sign-off.
- **Dependencies**: Sprint 17; LR-22/LR-23 equivalents (Owner deployment authorization); production merchant
  account live; production content published; legal/contact live.
- **Deliverables**: Live platform; launch evidence report; post-launch monitoring plan; hypercare schedule.
- **Acceptance criteria**: Production booking with real payment confirms, emails deliver, voucher verifies and
  redeems; admin roles work; security headers/CSP active on production; sitemap/robots correct; Search Console
  verified; no placeholder content; rollback plan ready; Owner written launch approval recorded.
- **Tests**: Production smoke test list (all critical paths), live payment verification + refund, curl header
  checks, webhook delivery check, backup check, monitoring alert test.
- **Owner decisions required**: Final go-live authorization (Owner + Architect); production key custody; launch
  communication.
- **Residual risks**: Live payment edge cases; post-launch load; email deliverability warm-up; content fixes.
- **DoD**: Launch gate signed; smoke tests passed; hypercare owner assigned; post-launch backlog initialized.

## 4. Dependency Graph

```
Sprint 7 (Foundation)
  ├─▶ Sprint 8 (Products/Admin)
  │      └─▶ Sprint 9 (Pricing/Availability)
  │             └─▶ Sprint 10 (Public Catalog/SEO)
  │                    └─▶ Sprint 11 (Booking Request/Admin)
  │                           └─▶ Sprint 12 (Payments Sandbox)
  │                                  └─▶ Sprint 13 (Notifications/Voucher)
  │                                         └─▶ Sprint 14 (Cancel/Refund/Exceptions)
  │                                                └─▶ Sprint 15 (Security/Privacy)
  │                                                       └─▶ Sprint 16 (SEO/Content Launch)
  │                                                              └─▶ Sprint 17 (E2E/UAT)
  │                                                                     └─▶ Sprint 18 (Launch)
  └─▶ (parallel) environment/CI hardening, test infrastructure, docs maintenance
```

External dependencies: Owner content/product/supplier data (critical path from Sprint 8), payment gateway
onboarding after D22 approval (recommended to start in Sprint 7–8 to avoid Sprint 12 delay; D22 remains pending),
DNS access for email domain after D23 approval (Sprint 12–13), legal review (Sprint 15–16), **final Free Tier
staging service setup approval under M31 FREE-TIER-FIRST strategy before Sprint 7 provisioning** (no paid plan
approved; any paid upgrade requires trigger process + explicit Owner approval), and **M26/G3/G4 gates**. Production
provisioning is excluded from Sprint 7, requires separate Owner authorization, and requires a paid-upgrade
decision (Free Tier not production-approved).

## 5. Cross-Sprint Risks & Mitigations

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Real product content not ready (M2/M24/M25) | Blocks catalog/public/publish and launch | High | Start content collection in Sprint 7; staging uses isolated test data only; Owner content owner assigned; no exposure of test data |
| Payment gateway onboarding/KYC delay | Blocks Sprint 12 & launch | Medium | Initiate merchant account immediately after approval D22; abstract provider; build/test with sandbox |
| Pending Owner decisions delayed (D22, D23, D24, D26–D29, D31–D33, D35; M26/G3/G4 gates and final Free Tier setup approval) | Blocks specific later sprints or provisioning | Medium | Approved baseline D20/D21/D25/D30/D34 + M31 FREE-TIER-FIRST strategy locked; time-box remaining decisions; do not invent decisions; no paid upgrade without explicit Owner approval |
| Free Tier limit breach (Supabase DB/storage/egress/inactivity pause/no backups; Cloudflare Functions 100k req/day & 10 ms CPU; Pages build/file limits; GitHub CI quota) | Sprint 7 blocked/degraded; data-loss risk; no PITR/RPO/RTO guarantee | Medium | Monitor usage against `docs/SPRINT7_FREE_TIER_BASELINE.md`; remain within limits; weekly encrypted logical export; stop and escalate; propose upgrade per trigger process; **no auto-upgrade/billing** |
| Scope expansion beyond AD-13..AD-21 | Timeline/quality risk | Medium | Change control via DECISION_LOG; no new features without Owner approval |
| Security incident / data exposure | Severe | Low-Med | Threat model controls, RLS tests, MFA, audit, staging isolation, launch security gate |
| Payment edge cases (late/duplicate) | Financial loss/disputes | Medium | Idempotency, reconciliation job, exception queue, manual finance workflow |
| Small team operational capacity | Admin errors/SLA misses | Medium | SOPs, UAT, simple admin UX, automation for expiry/notifications |
| Vendor outage (gateway/Supabase/Resend) | Service interruption | Low-Med | Documented runbooks, retries/outbox, status-page communication, backups |
| SEO regression during migration | Traffic loss | Medium | SEO audit gate, staging comparison, redirects, Search Console monitoring |
| Cloudflare adapter/hybrid compatibility | Sprint 7 delay | Medium | Early technical spike, fallback adapter path documented |

## 6. Launch Policy

- **No public pre-launch deployment of the old static site or placeholder catalog** (AD-20). Staging is protected
  (Cloudflare Access/password + noindex + separate data/keys).
- Testing and residual QA proceed alongside development; production launch is a strict gate (Sprint 18) where all
  blocker criteria in `docs/LAUNCH_READINESS.md` and `docs/QA_CHECKLIST.md` must pass.
- Sprint 6 pre-launch launch-readiness items (LR-01..LR-24) are preserved as historical inputs; LR-01/LR-14
  "sample catalog/indexing" options are no longer applicable — real approved catalog only.

## 7. Decisions Requiring Confirmation

See `docs/DECISION_LOG.md` §4/§7: **D20/D21/D25/D30/D34 Owner Approved**; **M31 FREE-TIER-FIRST strategy
APPROVED** (Supabase Free + Cloudflare Pages Free + GitHub Free/CI baseline; final Free Tier staging service
setup and any paid upgrade remain subject to explicit Owner approval; no paid plan approved); pending decisions D22,
D23, D24, D26–D29, D31–D33, D35; open gates **M26** admin identity/role designation, **G3** staging access &
credential plan, **G4 separate Owner authorization to begin Sprint 7 in BUILD MODE (NOT AUTHORIZED)**; missing info
M5/M6/M13/M14/M21/M22/M24–M27/M31–M34. Production provisioning is excluded from Sprint 7 and requires separate
Owner authorization; Free Tier is not production-approved. Free Tier limits/triggers/process:
`docs/SPRINT7_FREE_TIER_BASELINE.md`; formal gates: `docs/SPRINT7_OWNER_GATE_CHECKLIST.md`.
