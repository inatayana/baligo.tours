# Sprint 7 Pre-Build Package — Platform Foundation & Data Layer

> **Task ID**: `BGO-S7-PREBUILD-01`
> **Status**: PLANNING GUIDANCE ONLY — **not implementation authorization**. Sprint 7 BUILD MODE has not been
> authorized. No application code, dependency installation, Supabase/Cloudflare provisioning, secret creation,
> deployment, merge, or public preview has been performed by this package.
> **Repository**: `inatayana/baligo.tours` · **Branch**: `feature/sprint3-core-ui-navigation`
> **Planning baseline commit**: `f01b9b480aac9f04b7e3cddda8af1141ef746015`
> **Date**: 2026-12-26
> **Authority**: Prepared for the Principal Architect and Owner under AD-1..AD-21. Execution of Sprint 7 requires
> separate explicit Owner authorization for BUILD MODE and satisfaction of the gates in §5 and §19.

---

## 1. Document Status, Authority, and Purpose

### 1.1 Purpose
This package converts the approved full-platform architecture into a controlled, testable, and
security-conscious **Sprint 7 (Platform Foundation & Data Layer)** execution plan. It is intended to be detailed
enough that a future implementation agent can execute Sprint 7 **without inventing architecture, security policy,
business rules, or product scope**.

### 1.2 Authority and precedence
1. **Owner-approved decisions** in `docs/DECISION_LOG.md` (AD-1..AD-21) and the Owner-approved Sprint 7 technical
   baseline recorded in §2 of this package (D20, D21, D25, D30, D34 as approved by the Owner directive that
   commissioned BGO-S7-PREBUILD-01).
2. **Consolidated architecture and workflow documents** (`docs/BOOKING_COMMERCE_ARCHITECTURE.md`,
   `docs/TECHNICAL_ARCHITECTURE.md`, `docs/PRODUCT_DATA_MODEL.md`, `docs/DATABASE_SCHEMA.md`,
   `docs/BOOKING_STATE_MACHINE.md`, `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md`,
   `docs/ADMIN_OPERATIONS_WORKFLOW.md`, `docs/THREAT_MODEL.md`, `docs/SECURITY_STANDARDS.md`,
   `docs/SEO_STANDARDS.md`).
3. **Roadmap and acceptance governance** (`docs/SPRINT_PLAN.md`, `docs/ACCEPTANCE_CRITERIA.md`,
   `docs/QA_CHECKLIST.md`, `docs/LAUNCH_READINESS.md`, `docs/MISSING_INFO_ASSUMPTIONS.md`, `AGENTS.md`, `README.md`).
4. `docs/PRD.md` and `docs/PPS.md` where not superseded by AD-13..AD-21 / consolidated documents.

If any source contradicts this package, **stop and escalate** to the Principal Architect/Owner; do not silently
pick an interpretation.

### 1.3 Known documentation discrepancies to track (do not silently reconcile)
| # | Discrepancy | Handling |
|---|-------------|----------|
| DR-1 | `docs/DECISION_LOG.md` §4 originally listed **D20, D21, D25, D30, D34 as Open** while the Owner directive for BGO-S7-PREBUILD-01 recorded them **Owner Approved** (see §2); `docs/TECHNICAL_ARCHITECTURE.md` originally said "pending Owner approval of D20–D34". | **Resolved by BGO-S7-DOCSYNC-01**: `docs/DECISION_LOG.md` §4a and `docs/TECHNICAL_ARCHITECTURE.md` now record D20/D21/D25/D30/D34 Owner Approved; remaining decisions remain pending. Historical note preserved. |
| DR-2 | `docs/SPRINT_PLAN.md` Sprint 7 scope originally mentioned provisioning "Supabase staging + production projects". This package limits Sprint 7 to **local + staging only**; **production provisioning is excluded** and requires separate Owner authorization. | **Resolved by BGO-S7-DOCSYNC-01**: `docs/SPRINT_PLAN.md` Sprint 7 scope now matches this package (local + protected staging only after gates; production provisioning excluded). |
| DR-3 | `docs/DECISION_LOG.md` still lists AD-13..AD-21 sign-off checkboxes unchecked. | AD-13..AD-21 are approved Owner directive decisions (BGO-ARCH-01); sign-off checkboxes are administrative sync items, not scope ambiguity. |
| DR-4 | Existing static-only `.env.example`, `public/_headers`, `public/robots.txt`, and `scripts/update-csp-hashes.mjs` / `scripts/audit-seo.mjs` assume a purely static Cloudflare Pages build. | Sprint 7 implementation must adapt them for hybrid output **within approved scope**, preserving static public behavior and SEO audit coverage. Any change to approved security policy requires escalation (not a silent exception). |

### 1.4 What this package is not
This is not an authorization to write code, install dependencies, provision infrastructure, create accounts or
secrets, deploy, merge, launch, or start Sprint 7. It is planning guidance validated against the current repository
baseline.

---

## 2. Owner-Approved Technical Baseline

The following decisions are **Locked Architecture Baselines — Owner Approved** per the BGO-S7-PREBUILD-01 Owner
directive and synchronized in `docs/DECISION_LOG.md` §4a by BGO-S7-DOCSYNC-01.

| ID | Area | Owner-Approved Baseline | Sprint 7 constraints / notes |
|----|------|-------------------------|------------------------------|
| **D20** | Backend & Database | **Supabase PostgreSQL**, **Singapore region**. Initial Sprint 7 staging baseline is **Supabase Free** under the Owner-approved **FREE-TIER-FIRST** strategy (BGO-S7-FREE-TIER-BASELINE-01); **Supabase Pro** remains a paid upgrade target requiring triggers + explicit Owner approval. | Final Free Tier staging service setup requires explicit Owner approval; no paid plan approved; no production provisioning in Sprint 7. Free limits/constraints in `docs/SPRINT7_FREE_TIER_BASELINE.md`. Do not substitute another database/vendor. |
| **D21** | Rendering & Deployment | **Astro Hybrid** on **Cloudflare Pages**; prerender evergreen public pages; SSR where dynamic, transactional, or server-only behavior requires it. | Preserve existing static public pages/routes; SSR only for justified routes. Staging uses **Cloudflare Pages Free** (Pages Functions share Workers Free limits: 100,000 req/day, 10 ms CPU/invocation). Staging SSR spike must be minimal, non-indexable, and expose no operational data. |
| **D25** | Admin Identity & Security | **Supabase Auth**, **mandatory TOTP MFA**, **RBAC**, **PostgreSQL RLS**. | No open admin registration; server-side authorization on every protected access; UI hiding is never authorization. |
| **D30** | Background Jobs & Recovery | **pg_cron and/or Edge Functions** according to justified workload needs; **PITR**; **weekly encrypted logical export**; recovery targets **RPO ≤ 15 minutes** and **RTO ≤ 4 hours**. | Targets are **not achieved** and **cannot be guaranteed on Supabase Free** (no automatic backups/PITR). Weekly encrypted logical export is the mandatory Free Tier baseline safeguard; PITR/daily backups require a paid upgrade with explicit Owner approval. Sprint 7 documents job ownership/procedures only; no claim of achieved RPO/RTO. |
| **D34** | Media Storage | **Supabase Storage**; **public product media separated from private voucher storage**. | Sprint 7 creates bucket/policy foundation only (`product-media`, `vouchers`) within Free Tier 1 GB storage / 50 MB upload limit; no full media upload workflow. Private voucher storage must deny anonymous access. |

**FREE-TIER-FIRST infrastructure cost strategy (Owner Approved — BGO-S7-FREE-TIER-BASELINE-01)**: Sprint 7
initial staging baseline is **Supabase Free (Singapore) + Cloudflare Pages Free + GitHub Free/included CI quota**;
**target cost Rp0 (IDR 0 plan fees)**; **no billing, paid add-ons, payment method, or automatic upgrade**.
Detailed limits (database/egress/storage/inactivity pause/no automatic backups/no PITR/Cloudflare Functions/GitHub
CI), upgrade triggers, and the Owner-approval upgrade process are the single source of truth in
`docs/SPRINT7_FREE_TIER_BASELINE.md`. **No paid plan, payment method, billing commitment, or paid add-on is
approved; any paid upgrade requires explicit Owner approval. Final Free Tier staging service setup approval remains
PENDING unless explicitly confirmed by the Owner.** Free Tier is not approved for production and provides no
uptime SLA/PITR/guaranteed RPO-RTO. **M26 policy (BGO-S7-GATE-RESOLUTION-01): `OWNER` is the highest-authority
role; explicit account identity designation and mandatory TOTP MFA are required; actual account identity is
PENDING (never invent emails/create accounts).**

**Locked architecture context**: Astro + React + TypeScript + Tailwind (AD-6), Cloudflare (AD-7), static-first
public content + hybrid SSR transactional layer (AD-8/AD-20/D21), Supabase PostgreSQL/Auth/Storage (D20/D25/D34),
server-authoritative booking/payment/e-voucher platform (AD-13..AD-21). Midtrans (D22), Resend (D23), WhatsApp
automation (D24) are **not** approved baselines in this package and are out of Sprint 7 scope.

---

## 3. Sprint 7 Charter

### 3.1 Goal
Establish a secure, versioned, reproducible backend foundation and prove the approved hybrid Astro/Cloudflare
platform works with the existing static site **without breaking or publicly exposing anything**.

### 3.2 Objectives
1. Review repository/dependencies/configuration against approved stack (D6, D20, D21, D25, D30, D34).
2. Define local/staging environment strategy; keep production separate and excluded.
3. Create versioned SQL migration foundation with reproducible fresh-database setup.
4. Create initial schema foundation only (not full Sprint 8 catalog).
5. Establish default-deny RLS and automated RLS tests for anonymous, authenticated-unprivileged, and authorized roles.
6. Establish Supabase Auth admin sign-in foundation with mandatory TOTP MFA and RBAC server-side checks.
7. Deliver a minimal protected staging admin shell (no operational data/CRUD).
8. Execute an Astro Cloudflare Hybrid SSR technical spike with security headers/nonce CSP and private caching.
9. Establish Supabase Storage bucket/policy foundation with private voucher access tests.
10. Extend CI with lint, TypeScript, build, migration validation/dry-run, RLS/auth tests, secret scanning, and
    client bundle inspection.
11. Produce setup guide and implementation report with evidence mapped to acceptance criteria.

### 3.3 Boundaries
- **Timebox**: 1–2 weeks (D18 one-week cadence; may extend/split if Owner approves).
- **Environment**: local + protected staging only.
- **Outcome**: Sprint 7 acceptance criteria S7-1..S7-8 and §14 met, evidenced, and independently reviewed.

---

## 4. Scope and Explicit Exclusions

### 4.1 In Scope (Sprint 7 only)
| # | In-scope work | Later dependency |
|---|---------------|------------------|
| S7-WP1 | Repository/dependency/configuration review for approved stack | Enables all later sprints |
| S7-WP2 | Local/staging environment strategy + `.env.example` placeholders + secret handling | Sprint 18 production separately authorized |
| S7-WP3 | Versioned SQL migration foundation (`supabase/migrations/`) and reproducible fresh DB setup | Sprint 8+ additive migrations |
| S7-WP4 | Initial schema foundation only: enums, `admin_users`, `audit_logs`, `site_settings`, `categories` seed, minimal `suppliers`/`products`/`product_versions` shell per `docs/DATABASE_SCHEMA.md` | Full product catalog/version child tables → Sprint 8 |
| S7-WP5 | Default-deny RLS + `has_permission(action)` baseline + RLS tests for anon, authenticated-unprivileged, and authorized roles | Added per-sprint policies for new tables/functions |
| S7-WP6 | Supabase Auth admin sign-in foundation, mandatory TOTP MFA enforcement, server-side RBAC, no open registration, documented bootstrap | Full admin workflows → Sprint 8+ |
| S7-WP7 | Minimal protected staging `/admin` shell (identity/role display + logout only) | Product/booking admin UI → Sprint 8+ |
| S7-WP8 | Astro Cloudflare Hybrid SSR spike (static public pages preserved; minimal staging-only SSR/noindex test route + protected admin route) | DB-driven catalog → Sprint 10 |
| S7-WP9 | Security headers + nonce CSP compatibility validation for SSR; private response no-store/noindex; existing static CSP retained | Payment/email CSP allowlists → Sprints 12–15 |
| S7-WP10 | Supabase Storage bucket/policy foundation (`product-media` public-read separated from private `vouchers`), anonymous voucher access test | Product media workflow → Sprint 8; voucher generation → Sprint 13 |
| S7-WP11 | Background-job ownership/scheduling approach and backup/recovery runbook documentation (no reliance on achieved RPO/RTO) | Job implementation/restore drill → Sprint 15/17 |
| S7-WP12 | CI updates and local checks: lint, tsc, build/SEO audit, migration validation/dry-run, RLS/auth tests, secret scan, client bundle inspection | Full security test suite → Sprint 15 |
| S7-WP13 | Documentation (planned Sprint 7 outputs): `SPRINT7_SETUP_GUIDE.md` and `SPRINT7_IMPLEMENTATION_REPORT.md` under `docs/`, evidence mapped to ACs (only after actual execution) | QA evidence traceability |

### 4.2 Explicit Exclusions (must NOT be implemented in Sprint 7)
- Full product catalog, product CRUD, product versions/children, media upload workflow.
- Supplier onboarding, supplier portal, supplier CRUD workflows.
- Availability calendar, inventory management, capacity/hold engine, pricing administration.
- Public DB-driven catalog, dynamic SEO publishing workflows, sitemap/indexing from DB.
- Booking request engine, admin booking approval workflow, booking state machine.
- Payment gateway / Midtrans integration, payment processing, webhook handling, refunds.
- Customer booking account portal, Saved/Trips/Profile implementation.
- Email delivery infrastructure, notification outbox worker, WhatsApp API integration.
- Voucher generation, PDF/HTML, QR, delivery, redemption.
- Cancellation/refund automation, finance dashboard, reconciliation jobs.
- Production provisioning, production cutover, public launch, any deployment to production.
- Real customer data, live payment data, real supplier data, placeholder commercial product listings.
- Public preview or temporary soft-launch website.
- New vendors or architectural substitutions (no alternative DB/auth/storage/framework).
- Scope expansion into Sprint 8+.

*Note: Staging seed data for migration tests may contain synthetic test categories/settings; no synthetic commercial
products may be published or exposed publicly.*

---

## 5. Preconditions and Owner Decision Gates

### 5.1 Gates before Sprint 7 BUILD MODE
| Gate | Requirement | Authority | Status at package creation |
|------|-------------|-----------|----------------------------|
| G-1 | Repository path/branch verified (`D:\_Project\baligo.tours`, `feature/sprint3-core-ui-navigation`), baseline commit `f01b9b4` | Architect/agent | ✅ Verified for planning |
| G-2 | Authoritative docs present and reconciled (all 20 listed docs present; no missing source) | Architect | ✅ Verified for planning |
| G-3 | D20/D21/D25/D30/D34 recorded as Owner Approved (this package §2) | Owner | ✅ Synchronized in `docs/DECISION_LOG.md` §4a and other governing docs by BGO-S7-DOCSYNC-01 (DR-1/DR-2 resolved) |
| G-4 | **Owner authorization to begin Sprint 7 in BUILD MODE** | Owner | ⛔ NOT GRANTED |
| G-5 | **M31 FREE-TIER-FIRST strategy** (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free/CI quota; **target Rp0**; **no billing/paid add-ons/automatic upgrade**); **final Free Tier staging service setup PENDING** (requires explicit Owner approval); any paid upgrade requires triggers + explicit Owner approval | Owner | ✅ Strategy APPROVED (BGO-S7-FREE-TIER-BASELINE-01); ⏳ final service setup **PENDING**; paid upgrades NOT approved |
| G-6 | **M26 initial admin identity/role plan** — `OWNER` highest-authority role; explicit account identity designation required; mandatory TOTP MFA; least-privilege roles; named staging test admin + production bootstrap owner designation (never invent emails/create accounts) | Owner | ⏳ **PENDING** — actual account identity not designated; required before creating real admin accounts |
| G-7 | Staging access prerequisites/secure credential handoff agreed; actual access verification **PENDING** (never request secrets in chat, commit secrets, or provision infrastructure) | Owner/Architect | Prerequisites documented in §7; no accounts/credentials created; verification PENDING |
| G-8 | Existing baseline checks green (can be re-verified at BUILD start: `npm run lint`, `npx tsc --noEmit`, `npm run build`) | Implementation agent | Not run in planning; status unknown until BUILD start |
| G-9 | Confirmation no production provisioning/credentials allowed in Sprint 7 | Architect/Owner | ✅ Locked in this package |

### 5.2 Pause conditions
If any gate G-4..G-6 is missing at Sprint 7 start, the agent must **pause and request escalation**; it may not
provision resources, add billing/payment methods, purchase paid upgrades, create admin accounts, or substitute decisions. Local non-provisioning preparation
(e.g., reading docs, drafting files) still requires BUILD MODE authorization for code/file changes.

---

## 6. Technical Implementation Blueprint

### 6.1 Current repository baseline (reviewed)
| Area | Current state | Sprint 7 implication |
|------|---------------|----------------------|
| Framework | Astro `^5.0.0`, `@astrojs/react ^7.1.10`, `@astrojs/tailwind ^6.0.2`, `@astrojs/sitemap ^3.7.8`, React 19, Tailwind 3 | Retain; add approved Cloudflare adapter + Supabase clients; verify compatibility; do not upgrade unrelated major tools |
| Output | `astro.config.mjs` `output: 'static'`, `build.inlineStylesheets: 'never'`, `site: 'https://baligo.tours'`; sitemap filter excludes `/404,/faq,/privacy,/terms` | Convert to hybrid per D21; preserve prerender defaults for public pages and existing sitemap/SEO filters |
| Build pipeline | `astro build && node scripts/update-csp-hashes.mjs && node scripts/audit-seo.mjs` | Must remain green; both scripts assume static output and must be reviewed/adapted for hybrid build (DR-4) |
| CI | `.github/workflows/ci.yml`: push/PR to `main` only; Node 24; `npm ci`, lint, `tsc --noEmit`, `npm run build` | Extend commands; do not merge to main; consider branch/PR verification without weakening existing gate |
| Headers | `public/_headers` static CSP hashes injected at build; `_headers` applies to static assets only | Keep static policy; SSR responses must emit headers/CSP in Astro middleware (nonce or equivalent) |
| Robots/PWA | `public/robots.txt` allows all except `/offline/`; `public/sw.js` caches public pages | Add private paths (`/admin/`, SSR staging test) to robots disallow; ensure SW never caches `/admin/*`, `/api/*`, staging test, or private responses |
| Env | `.env.example` only has `PUBLIC_SITE_URL`, `CONTACT_FORM_ENDPOINT` | Replace/extend with documented placeholders; resolve stale `CONTACT_FORM_ENDPOINT` (superseded by AD-18) without implementing inquiry endpoint in Sprint 7 |
| DB/Auth/Storage | None | All new per D20/D25/D34; use local/staging only |

### 6.2 Planned target structure (illustrative, implementation must report final paths)
```
supabase/
  migrations/
    0001_foundation_enums.sql
    0002_identity_rbac_settings.sql
    0003_catalog_shell_categories.sql
    0004_storage_buckets_policies.sql
  tests/
    rls_foundation.sql            # or equivalent test runner invoked by CI/scripts
src/
  middleware.ts                   # SSR/security headers, nonce CSP, private route guards, no-store
  lib/server/
    supabase/                     # server/browser clients per @supabase/ssr conventions
    auth/                         # admin session/MFA verification helpers
    rbac/                         # permission checks (server-side)
  pages/
    admin/
      login.astro                 # sign-in + MFA challenge/enrollment flow
      index.astro                 # minimal protected shell (SSR)
    staging/
      ssr-check.astro             # staging-only minimal SSR test route (no data; or build-gated)
  pages/api/
    health.ts                     # minimal non-sensitive health/SSR check if needed
scripts/
  check-secrets.mjs               # secret scan of repo/client output (or equivalent existing tool)
  check-client-bundle.mjs         # verify no server key names/values in dist/client
docs/
  SPRINT7_SETUP_GUIDE.md          # created during Sprint 7 implementation
  SPRINT7_IMPLEMENTATION_REPORT.md# created during Sprint 7 implementation
```
The implementation agent may adjust file names but must keep the approved architecture and **report every path
added/changed** in the implementation report.

### 6.3 Work packages and dependency order
Execute in this order (also required by §17):
1. **WP7.1 Baseline & configuration review** — inspect `package.json`, lockfile, Astro config, build scripts, CI,
   headers, SW, env example; record dependency changes needed; pin compatible adapter/Supabase packages; do not
   upgrade unrelated dependencies or introduce new vendors.
2. **WP7.2 Migration foundation** — create `supabase/migrations/` and initial migrations; verify fresh DB apply and
   re-run determinism locally (no production link).
3. **WP7.3 RLS/tests** — enable RLS on all created tables, default deny, `has_permission()`, append-only audit
   protection; automated tests for anon/unprivileged/authorized roles; run against local DB.
4. **WP7.4 Auth/MFA/RBAC** — Supabase Auth admin sign-in foundation, TOTP enrollment/challenge, AAL2 enforcement,
   server session helpers, inactive-admin denial, logout/session expiry behavior, bootstrap documentation.
5. **WP7.5 Admin shell** — minimal protected `/admin` SSR route; redirect/deny without authenticated MFA admin;
   no operational data; `noindex`, `no-store`; authorized admin sees only identity/role/environment + logout.
6. **WP7.6 Hybrid SSR spike** — Cloudflare adapter configuration; preserve static public routes; minimal staging
   SSR test route; middleware headers/nonce CSP; private cache control; static build and SEO audit gates green.
7. **WP7.7 Storage policy** — buckets `product-media` and `vouchers` via migration; separation; anonymous voucher
   access denied; upload/access restrictions documented and tested; no full media workflow.
8. **WP7.8 CI/docs** — add CI checks (lint, tsc, build, migration validation/dry-run, RLS/auth tests, secret scan,
   client bundle inspection); write setup guide + implementation report with evidence mapping; update QA evidence
   only with actual results.

### 6.4 Initial schema foundation (Sprint 7 only)
Create only foundation objects consistent with `docs/DATABASE_SCHEMA.md`:
- Enums required by foundation (at minimum `admin_role`; other enums may be created now only if copied exactly from
  `docs/DATABASE_SCHEMA.md` §2 and not altered — report which were created; otherwise defer to Sprint 8).
- `admin_users` (id uuid PK referencing `auth.users(id)` on delete restrict, email citext unique, full_name, role
  `admin_role`, is_active default true, mfa_required default true, last_login_at, timestamps).
- `audit_logs` (append-only per schema §3: id, actor_type, actor_id, action, entity_type, entity_id, before, after,
  ip, user_agent, request_id, created_at; indexes as specified).
- `site_settings` (key/value settings per schema §9; values validated; audited changes; initial keys may be seeded
  with documented safe defaults only where defined in `docs/DATABASE_SCHEMA.md`; anything requiring Owner policy
  remains unset/pending — do not invent business values).
- `categories` seeded with the **8 approved AD-10 categories** (`tours`, `experiences`, `activities`, `culinary`,
  `crafted`, `retreats`, `mobility`, `hospitality`) with labels matching `src/content/categories.json`; Nature
  remains a discovery theme (`discovery_themes` may be deferred to Sprint 8 unless needed).
- Minimal **shell** for `suppliers`, `products`, `products_versions`/`product_versions` per
  `docs/DATABASE_SCHEMA.md` §4 sufficient only for RLS/role testing and identity/lifecycle placeholders. Do **not**
  create the full product child tables (media, itinerary, inclusions, options, participant categories, add-ons,
  pickup zones, FAQs, themes) — those are Sprint 8.
- Storage buckets/policies per §11 (`product-media`, `vouchers`).
- Do **not** create booking/payment/voucher/customer/notification tables in Sprint 7 (later sprints).

### 6.5 Function/helper requirements
- `public.has_permission(action text) returns boolean`: security-reviewed, `stable`/`security definer` as
  appropriate with fixed `search_path`, maps `auth.uid()` to an **active** `admin_users` row and its `role`; never
  trusts client-supplied role/claims alone; returns false for unknown/inactive/non-admin users. `anon` must not
  bypass via RPC; grant execute only as required.
- Append-only audit protection: revoke `UPDATE`/`DELETE` on `audit_logs` from `anon`/`authenticated`; no RLS
  update/delete policy; only service-role/server-internal inserts; owner-scoped read via `has_permission('audit.read')`
  (or equivalent minimal policy documented in setup guide).
- Any `SECURITY DEFINER` function must set `search_path` safely, validate callers, and be listed for security review
  in the implementation report.

---

## 7. Environment and Secret Management

### 7.1 Environment boundaries
| Environment | Sprint 7 use | Data | Access |
|-------------|--------------|------|--------|
| Local | Development, local Supabase/Postgres (Docker/CLI) or developer sandbox | Synthetic test data only | Developer machine; `.env.local` untracked |
| Staging | Protected Cloudflare Pages Free preview + separate Supabase Free staging project, Singapore (only after explicit Owner approval of final Free Tier service setup and gates) | Synthetic test data only; no real customer/payment/supplier data | Cloudflare Access/password; `noindex`; separate keys |
| Production | **EXCLUDED from Sprint 7** — provisioning/content/secrets/deployment require separate Owner authorization; **Free Tier is not production-approved** (paid upgrade decision required) | — | No access or credentials in Sprint 7 |

Rules:
- Staging and production resources are **separate projects/keys**; production credentials must never be used for
  development/staging.
- No secrets committed to Git; no privileged keys in browser bundles; `.env.example` contains **placeholders only**.
- **FREE-TIER-FIRST baseline**: establish initial staging on Free Tiers within limits (`docs/SPRINT7_FREE_TIER_BASELINE.md`);
  monitor DB/storage/egress/Functions/CI/Pages limits; **no automatic paid upgrade** — follow the trigger + Owner
  approval process before any billing/payment method/plan change.
- Production provisioning requires separate Owner authorization and a paid-upgrade decision (Free Tier cannot
  satisfy production backup/PITR/availability/SLA requirements).
- Staging must remain non-indexed and access-protected; no public preview/soft launch.

### 7.2 Variable naming and handling
| Variable type | Examples (placeholders only) | Exposure |
|---------------|------------------------------|----------|
| Public client config | `PUBLIC_SITE_URL`, `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY` | Browser-safe only (RLS enforced); never service keys |
| Server-only secrets | `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL` / DB password, migration credentials, CI tokens, Cloudflare API tokens | Server runtime / CI secrets only; never `PUBLIC_` prefix; never client bundle |
| Staging protection | Cloudflare Access credentials/password | Owner/Architect secure channel only |
| Future providers (not Sprint 7) | Payment/email keys placeholders only if referenced | Do not add usable secrets or integrations in Sprint 7 |

- `.env.example` must document required variables with empty/placeholder values and comments; no real project refs
  or keys unless explicitly non-secret public values (prefer placeholders during Sprint 7 docs).
- Store runtime secrets in Cloudflare encrypted env vars per environment; store migration/CI credentials in GitHub
  Actions secrets or local untracked env; never print secrets in logs or test evidence.
- Secret scan/check must cover working tree, staged/committed files, and built client output (`dist/` or adapter
  output) for known key names/patterns; failing scan blocks completion.
- Rotation procedure documented in setup guide (rotate on exposure/staff departure; keep staging keys separate).

---

## 8. Database and Migration Standards

1. **All schema changes through versioned SQL migrations** in `supabase/migrations/NNNN_description.sql`; no manual
   ad-hoc schema edits outside migrations; applied migrations are immutable (new migrations for corrections).
2. **Fresh database setup reproducible**: applying all migrations to an empty local database must succeed with zero
   errors and repeat cleanly from scratch; seeds/reference data idempotent (e.g., `ON CONFLICT` keyed upserts).
3. **Least-privilege roles**: use Supabase roles (`anon`, `authenticated`, `service_role`); no new superuser-like
   application role; revoke default public privileges on application tables/functions not intended for direct use.
4. **Default-deny RLS**: enable RLS on every created application table in the same migration as creation (`ALTER
   TABLE ... ENABLE ROW LEVEL SECURITY;`); no table ships without a policy decision documented.
5. **RLS test coverage**: automated tests must cover (a) anonymous, (b) authenticated unprivileged user (valid
   auth user with no active admin row), (c) each authorized admin role (where relevant), (d) inactive admin, and
   (e) direct writes denied. Test evidence recorded with command + result.
6. **Permission helpers security-reviewed**: `has_permission()` (and any RPC) fixed `search_path`, minimal grants,
   no dynamic SQL from untrusted input, no client-trusted role/status values.
7. **Sensitive audit records protected**: `audit_logs` append-only; update/delete denied/revoked; access restricted;
   no client ability to forge actor/action records (inserts via server/service role or tightly authorized RPC).
8. **No client-trusted booking/payment status**: Sprint 7 does not create booking/payment tables; future state
   fields are server-enforced via RPC/constraints (do not pre-build booking workflows).
9. **Validation**: migration dry-run/validation runs in CI or local harness against a disposable database; record
   command used. `supabase db reset` or equivalent is acceptable if Supabase CLI is available; otherwise document
   the PostgreSQL-only fallback applied consistently.
10. **Types**: generated TypeScript database types may be produced locally if tooling is available; do not commit
    secrets; keep hand-written types minimal/consistent.

---

## 9. RLS, RBAC, Authentication, and Mandatory MFA

### 9.1 Supabase Auth admin foundation (D25)
- **`OWNER` is the highest-authority role** in BaliGO (final authority for gates, product approval/publish, user/role
  management, settings, audit access, sensitive refunds/production/upgrade authorization).
- **Explicit account identity designation by Owner is required** for every admin account (including staging test
  admin); **actual account identity is PENDING (M26)** — never invent emails/identities or create accounts in PLAN
  MODE. Owner delivers designated identity via approved secure channel only; no secrets in chat/repo.
- Identity via **Supabase Auth** email + password; **no open admin registration** (disable public sign-up in Auth
  settings; verify no self-service account creation path exists; document the configuration step in setup guide).
- Admin accounts are provisioned by Owner/admin process; `admin_users` row links `auth.users.id` to a role and
  `is_active=true`; **mandatory TOTP MFA** before any admin access (see below). No shared accounts.
- **Mandatory TOTP MFA** for all admin access:
  - Enroll TOTP factor and verify before any `/admin` access is granted;
  - Server-side session validation must require verified MFA assurance level (AAL2) in addition to a valid session;
  - AAL1 / MFA-unenrolled users are routed to MFA enrollment/challenge and **cannot access protected routes**;
  - Recovery/disable procedure (Owner-initiated factor reset/re-enrollment, account deactivation) documented in
    setup guide; no open email-only bypass that defeats MFA for protected routes.
- Session cookies via `@supabase/ssr` conventions: `HttpOnly`, `Secure` (production/staging HTTPS), `SameSite=Lax`;
  never store tokens in localStorage; logout clears session cookies server-side; idle/absolute timeout policy
  documented (recommended defaults in `docs/SECURITY_STANDARDS.md` §2.1, configurable — do not invent business rule;
  document implemented value and test).
- Failed-login/session events logged to `audit_logs` where possible without leaking passwords/tokens.

### 9.2 Server-side RBAC (role → permission map)
Authoritative role semantics: `docs/ADMIN_OPERATIONS_WORKFLOW.md` §1. The helper `has_permission(action)` must
implement this matrix for baseline actions. Representative action keys (final names documented in setup guide;
must not weaken role boundaries below):

| Action key (representative) | OWNER | ADMIN | OPERATIONS | FINANCE | CONTENT | SUPPORT |
|-----------------------------|:-----:|:-----:|:----------:|:-------:|:-------:|:-------:|
| `admin.access` | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| `audit.read` | ✓ | — | — | — | — | — |
| `settings.manage` | ✓ | — | — | — | — | — |
| `users.manage` | ✓ | — | — | — | — | — |
| `product.edit` | ✓ | ✓ | ✓ | — | ✓ | — |
| `product.verify` | ✓ | ✓ | ✓ | — | — | — |
| `product.approve` / `product.publish` | ✓ | — | — | — | — | — |
| `booking.view` | ✓ | ✓ | ✓ | ✓ | — | ✓ (masked) |
| `booking.approve` / `booking.reject` | ✓ | ✓ | ✓ | — | — | — |
| `booking.cancel_unpaid` | ✓ | ✓ | ✓ | — | — | — |
| `refund.approve` | ✓ | — | — | ✓ (within threshold) | — | — |
| `refund.complete` | ✓ | — | — | ✓ | — | — |
| `voucher.resend` / `voucher.redeem` | ✓ | ✓ | ✓ | — | — | ✓ (resend only) |
| `availability.manage` | ✓ | ✓ | ✓ | — | — | — |

Notes: Finance scoped audit view and support masked PII are documented future behaviors; Sprint 7 baseline for
`audit_logs` restricts read to OWNER. Exact action list may be implemented as a static mapping in `has_permission`
for available domain actions; **no action may be granted more broadly** than `ADMIN_OPERATIONS_WORKFLOW.md` §1.
Booking/payment/refund/voucher actions exist only as permission keys for matrix testing; their tables/workflows are
not created until Sprints 11–14.

- **Server-side enforcement**: every protected route/API/RPC checks session + active admin row + role/permission on
  the server. Hiding buttons or client-side guards is never authorization. Direct URL/API access bypassing UI must
  fail.
- Inactive admin (`is_active=false`) and deactivated users are denied immediately on next request.
- No self-promotion/role edits by non-OWNER; role changes not exposed in Sprint 7 UI.

### 9.3 Initial privileged account bootstrap (explicit)
- No public sign-up and no hard-coded credentials in repo/seed migrations.
- **Initial privileged account bootstrap / M26 (PENDING identity):** no public sign-up; no hard-coded credentials;
  **Owner role is highest authority**. Actual staging test admin identity is **PENDING** — Owner must explicitly
  designate a named identity/email via an approved secure channel; agent must never invent an email or create an
  account in PLAN MODE. Once designated and approved in BUILD MODE, the staging test account requires **mandatory
  TOTP MFA** before `/admin` access and least-privilege role assignment.
- **Staging test admin**: only after explicit identity designation and approval — Owner designates a staging-only
  test identity/email address (M26) delivered via secure channel; agent creates/invites account via documented
  Owner-controlled step (Supabase dashboard/Auth admin or local CLI in staging only), enrolls TOTP, inserts
  `admin_users` row with least-privilege role via documented SQL/admin step. No email/invite is created now.
- **Production bootstrap**: **not performed in Sprint 7**; Owner designates production initial OWNER (M26,
  designation **PENDING**) and follows the documented bootstrap procedure under separate production authorization.
- **Local development**: may use a local-only test user created by a local seed/script that is explicitly marked
  local-only and never migrates to staging/production.
- Bootstrap and recovery steps must be documented in `SPRINT7_SETUP_GUIDE.md` (planned Sprint 7 deliverable under `docs/`, not yet created); any deviation must be escalated.

---

## 10. Astro Hybrid and Cloudflare Technical Spike

### 10.1 Required outcomes
1. Configure Astro hybrid per D21 and the Cloudflare adapter supported by the current Astro version (verify
   compatibility; pin compatible versions; no unrelated major upgrades).
2. **Preserve static-first public pages** (`/`, `/about/`, `/tours/`, `/tours/[slug]/`, `/categories/[slug]/`,
   `/contact/`, `/faq/`, `/privacy/`, `/terms/`, `/404`, `/offline`) as prerendered; existing routes/navigation/
   PWA/service worker behavior must not regress.
3. SSR is used only where justified: protected `/admin/*` and a **minimal staging-only SSR test route**
   (e.g., `/staging/ssr-check/`), build-gated so it is not present in production builds or at minimum explicitly
   disabled in production configuration. Test route returns a static minimal response (no DB data, no customer/
   operational data), is `noindex`, `no-store`, and excluded from sitemap; `robots.txt` disallows `/admin/` and the
   staging route (or staging is additionally protected by Cloudflare Access).
4. **Security headers and CSP**:
   - Retain existing static CSP/header policy for static assets via `public/_headers` and hash injection;
   - SSR responses set headers in Astro middleware/Pages Functions (Cloudflare `_headers` does not apply to SSR):
     CSP (per-request nonce or equivalent approved strict mechanism; **no `unsafe-inline`/`unsafe-eval`**), HSTS,
     `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` (retain
     camera/mic disabled; payment directive review deferred to Sprint 12);
   - Minimal allowlist only: Supabase project URL in `connect-src` on pages needing auth; no broad wildcard
     exceptions; any additional host requires Architect/Owner approval via security review;
   - Verify zero CSP violations in browser harness for static + SSR routes.
5. **Private caching controls**: `/admin/*`, `/api/*` (if any), and staging SSR test route send
   `Cache-Control: no-store` (or equivalent private/no-store + `Pragma`/`Vary` as needed), plus `X-Robots-Tag:
   noindex`/meta noindex; service worker must never cache these routes.
6. **Build pipeline compatibility**: verify `npm run build` chain (`scripts/update-csp-hashes.mjs`,
   `scripts/audit-seo.mjs`) works with hybrid output; adapt scripts only as necessary and keep
   SEO/canonical/sitemap/noindex audit passing. Document changed behavior in setup guide/implementation report.
7. **Staging deployment** (only if final Free Tier service setup is explicitly Owner-approved, G3 staging credentials/access plan and Owner authorization are in place; Free Tier baseline only): protected non-public staging
   Cloudflare Pages project; verify headers/SSR/cache behavior on staging URL; production unchanged/un-deployed.

---

## 11. Supabase Storage Policies

### 11.1 Buckets (D34)
| Bucket | Purpose | Access model |
|--------|---------|--------------|
| `product-media` | Public product media (future published images) | Public read for intended media path; **no anonymous upload/list/overwrite/delete**; writes only via server/service role or future authorized admin server route after MIME/size/path validation |
| `vouchers` | Private e-voucher PDFs/artifacts | **Private**: no anonymous read/list/upload; access only via server route or short-lived signed URL after authorization; service role for issuance |

### 11.2 Policy foundation requirements
- Create buckets via migration (`storage.buckets`) with explicit `public` flags; do not rely on dashboard-only
  settings not captured in repo.
- RLS/policies on `storage.objects`:
  - `product-media`: anonymous `SELECT` limited to intended public media prefix/objects (empty or test object only);
    `INSERT`/`UPDATE`/`DELETE` denied for `anon` and ordinary `authenticated` (no open upload).
  - `vouchers`: all `anon` operations denied; ordinary `authenticated` denied; no public URL access; only
    service role / server-side authorized flow.
- **Documented upload restrictions (policy foundation, not workflow)**:
  - Allowed MIME types: `image/jpeg`, `image/png`, `image/webp`, `image/avif` for product media; vouchers PDF
    (private);
  - Max source size (recommend 10 MB product image, 5 MB voucher document — record exact enforced value in setup
    guide; validation to be enforced in Sprint 8 upload workflow/server route; bucket policy alone cannot enforce
    MIME magic bytes);
  - Random/unpredictable storage paths; no user-controlled paths; no EXIF/GPS retention (strip on processing in
    Sprint 8);
  - No public bucket listing; no client-side service-role key usage.
- Sprint 7 tests (manual/scripted with local/staging test client, no real data):
  - Anonymous download/list of a `vouchers` object denied;
  - Anonymous upload to `product-media` or `vouchers` denied;
  - Unauthenticated/unauthorized authenticated write denied;
  - Authorized server/service role access path documented (not exposed to browser);
  - Public media read path exists only when intentionally public.
- No product media upload UI/workflow and no voucher generation in Sprint 7.

---

## 12. Background Jobs, Backup, and Recovery

### 12.1 Background jobs (D30 — documentation/foundation only in Sprint 7)
- **Ownership**: Owner/Architect define which jobs run in `pg_cron` (database-scheduled SQL) vs Supabase Edge
  Functions vs Cloudflare Cron Trigger; document decision rationale in setup guide/ops section. Sprint 7 creates
  **no business jobs** (expiry sweeps/outbox/reconciliation are Sprints 13–14).
- Requirements to document now:
  - Job naming, purpose, schedule, owner, alert recipient, max runtime, retry/backoff policy, failure logging
    destination, idempotency/keying strategy, manual re-run procedure, kill switch/pause;
  - Idempotency: job executions must be safe to retry (unique event keys/row locks in future implementations);
  - Failure logging: structured log/record with job name, run id, timestamp, outcome, error; alert on repeated
    failure;
  - No job may send real email/charge payments/write production data in Sprint 7.

### 12.2 Backup and recovery (D30 — Free Tier limitations, targets not achieved claims)
- **Free Tier initial staging baseline**: **Supabase Free has no automatic backups and no PITR.** Weekly encrypted
  logical export is the mandatory Free Tier baseline safeguard (per D30 weekly export); export/restore must operate
  within Free Tier DB/egress limits. **Do not claim automatic backups or PITR are active.**
- **Paid upgrade path**: Supabase Pro adds automatic daily backups; PITR is a paid add-on requiring explicit Owner
  approval through `docs/SPRINT7_FREE_TIER_BASELINE.md` §6 upgrade process. PITR/capability verification happens
  only after an approved paid upgrade and staging/production project availability.
- **Weekly encrypted logical export**: procedure documented (e.g., scheduled `pg_dump`/Supabase export to encrypted
  storage with access restricted to Owner/Architect; retention/rotation/checksum documented; no real credentials
  stored in repo). Encryption/key custody/access procedure documented in setup guide. Database dumps do not include
  Storage objects — storage backup must be handled separately when storage data exists.
- **Recovery targets**: RPO ≤ 15 minutes, RTO ≤ 4 hours are objectives **not achievable on Supabase Free** (no
  PITR; weekly export implies a much larger potential loss window). **Must not be represented as achieved** until
  a paid upgrade and restore drill are executed and evidenced (planned Sprint 15/17 and pre-launch). Sprint 7
  documents the procedure and verification checklist only; restore test optional locally if non-production,
  evidence recorded.
- Document incident escalation/contacts placeholder without inventing names; Owner to supply.

---

## 13. Deliverables

All implementation deliverables are **planned outputs of authorized Sprint 7 BUILD MODE** — none exist yet from
this planning task except this package.

| ID | Deliverable | Minimum content / path (report exact paths) |
|----|-------------|----------------------------------------------|
| DEL-7-1 | Dependency/config review record | Section in implementation report: versions chosen, compatibility, dependency changes, no unrelated upgrades |
| DEL-7-2 | Hybrid Astro/Cloudflare configuration | `astro.config.mjs`, adapter config, middleware security/headers/CSP, SSR test route + protected admin route; static public routes preserved |
| DEL-7-3 | Versioned migration foundation | `supabase/migrations/*.sql` (enums/foundation schema/seed/storage) reproducible on fresh DB |
| DEL-7-4 | RLS/RBAC helpers + tests | Default-deny policies, `has_permission()`, append-only audit protection, automated RLS/auth tests + results |
| DEL-7-5 | Admin auth/MFA/RBAC + shell | `/admin/login`, `/admin` minimal protected shell; TOTP MFA enforcement; bootstrap/recovery documentation; logout/session test evidence |
| DEL-7-6 | Storage policy foundation | `product-media`/`vouchers` buckets + policies + anonymous voucher/upload denial tests |
| DEL-7-7 | CI/check updates | `.github/workflows/ci.yml` + scripts for lint, tsc, build/SEO audit, migration validation/dry-run, RLS/auth tests, secret scan, client bundle inspection |
| DEL-7-8 | Environment/setup guide | `docs/` + `SPRINT7_SETUP_GUIDE.md` (planned): local/staging setup, env vars, bootstrap/recovery, job/backup procedures, run commands |
| DEL-7-9 | Implementation report | `docs/` + `SPRINT7_IMPLEMENTATION_REPORT.md` (planned): exact changed files, commands/tests + actual outcomes, AC evidence matrix, gaps, residual risks, contradictions/escalations |
| DEL-7-10 | QA/AC evidence | Evidence mapped to S7-1..S7-8 and §14; `docs/QA_CHECKLIST.md` Sprint 7 items updated **only** with actual executed evidence (no fabricated marks) |

---

## 14. Acceptance Criteria / Definition of Done

Sprint 7 is complete only when all criteria below are met, independently verified, and evidenced. Existing
roadmap criteria S7-1..S7-8 from `docs/ACCEPTANCE_CRITERIA.md` are incorporated.

| AC ID | Criterion | Verification / evidence required |
|-------|-----------|----------------------------------|
| S7-AC-01 | Existing lint, TypeScript, and build pass | Commands + outputs for `npm run lint`, `npx tsc --noEmit`, `npm run build` (including CSP/SEO audit gates) |
| S7-AC-02 | Hybrid Cloudflare build works in documented environment | Build output/log showing static prerender + SSR function/route; staging deployment evidence only if authorized/provisioned; local fallback documented otherwise |
| S7-AC-03 | Existing public routes and navigation do not regress | Route/build/browser check of home, tours listing, tour detail, category, contact, about, FAQ/legal/404/offline + nav/search/filter/PWA smoke; evidence |
| S7-AC-04 | Fresh database can be migrated reproducibly | Fresh DB apply all migrations zero errors; re-run from scratch repeatable; evidence |
| S7-AC-05 | Migration dry-run/equivalent validation passes | CI/local command output; migration files list; no production link |
| S7-AC-06 | Anonymous access to protected tables is denied | Automated RLS test results for all foundation tables (SELECT/INSERT/UPDATE/DELETE) as anonymous |
| S7-AC-07 | Authenticated unprivileged users cannot access protected records | Automated test with valid non-admin auth user; all protected tables denied |
| S7-AC-08 | Role/action matrix tests enforce least privilege | Table-driven tests for each role vs representative actions; forbidden actions fail; inactive admin denied |
| S7-AC-09 | RLS enabled on protected tables | Schema/migration inspection or test query confirming `relrowsecurity=true` for every application table |
| S7-AC-10 | Admin access blocked without completed TOTP MFA | Auth flow test: AAL1/no MFA cannot access `/admin`; MFA challenge/enrollment required; evidence |
| S7-AC-11 | Server-side authorization works even when UI is bypassed | Direct URL/API request tests without UI and with forged/hidden controls; denied unless authorized |
| S7-AC-12 | Logout/session expiration deny protected access | Test session cleared/expired → `/admin` denied/redirected; evidence |
| S7-AC-13 | No production or privileged secrets in repository/client bundle | Secret scan clean; bundle inspection shows no service-role/DB/admin secret names/values; `.env.example` placeholders only |
| S7-AC-14 | Private voucher access denied anonymously | Storage policy/access test confirms anon cannot read/list/upload `vouchers`; evidence |
| S7-AC-15 | Admin/private responses not publicly cacheable | Response headers show `Cache-Control: no-store` (or equivalent) + noindex on `/admin*` and staging SSR route |
| S7-AC-16 | Staging SSR spike is noindex and cannot expose protected data | Response headers/meta robots + body inspection (no DB/PII/operational data) + sitemap exclusion |
| S7-AC-17 | Security headers/CSP follow approved policy | Header inspection static + SSR; nonce/CSP browser harness zero violations; no unsafe-inline/unsafe-eval; no broad allowlist |
| S7-AC-18 | Backup and recovery procedure documented | Setup guide covers jobs/PITR/weekly encrypted export/RPO-RTO verification plan; no claimed achieved targets without restore evidence |
| S7-AC-19 | Tests and evidence mapped to acceptance criteria | Implementation report maps every AC/QA row to command/result/artifact; gaps explicit |
| S7-AC-20 | Unresolved risks documented with severity and impact | Residual risk register in implementation report with severity/likelihood/impact/owner/mitigation |
| S7-AC-21 | No merge, production provisioning, deployment, or launch without Owner approval | Git log/status + report confirms; production excluded; no merge to main; no production deploy |

**Definition of Done**: all ACs pass with evidence; no Critical/High unresolved security findings; migrations
reproducible; static site preserved; staging protected/noindex (if deployed); docs updated only with actual results;
Owner/Architect review completed. Any failed criterion → stop, report, do not mark complete.

---

## 15. QA Test Matrix

> **Planning status:** ALL tests below are **NOT EXECUTED / PENDING**. This planning document makes no claim that
> any test has been run or passed. Sprint 7 implementation must execute appropriate rows and record actual evidence.

| # | Test | Purpose | Method / Scenario | Expected Result | Evidence Required | Pass/Fail Criteria |
|---|------|---------|-------------------|-----------------|-------------------|-------------------|
| QA-7-01 | Build regression | Existing static site still builds and audits | Run `npm run lint`, `npx tsc --noEmit`, `npm run build` | All pass; lint/tsc clean; CSP hash injection + SEO audit gate pass | Command output + build log summary | Exit code 0 for all; no new audit failures |
| QA-7-02 | Fresh database migration | Migrations reproduce schema from zero | Create empty local DB; apply all migrations in order; destroy and repeat | Zero errors; schema/seed consistent; repeatable | Migration command output; object/table listing | All migrations apply cleanly on fresh DB twice |
| QA-7-03 | Migration dry-run / idempotent seeds | Validate migration diff/syntax before apply | Run migration dry-run/validation tool or disposable apply; re-run seed against existing DB | No pending unexpected changes; seed idempotent; no duplicate categories/settings | Dry-run/validation output | Validation passes; no duplicates/errors |
| QA-7-04 | Anonymous RLS access | Default-deny for unauthenticated clients | As `anon` key, attempt SELECT/INSERT/UPDATE/DELETE on each foundation table | All denied (empty/error/0 rows; writes rejected) | Test script output per table/operation | 100% protected operations denied |
| QA-7-05 | Authenticated unprivileged access | Non-admin authenticated user cannot access data | Sign in as test auth user with no active admin row; attempt reads/writes | All denied; `has_permission` false | Test output | No protected data accessible |
| QA-7-06 | RBAC role matrix | Least privilege per role | Table-driven test for each role vs representative actions in §9.2; include inactive admin | Allowed only matching actions; inactive admin denied everywhere | Matrix test output/results table | 100% matrix expectations met |
| QA-7-07 | MFA bypass attempt | Mandatory TOTP enforced server-side | Sign in with password only (AAL1), call `/admin` directly, manipulate redirect/API | Access denied; must complete TOTP enrollment/challenge; no protected page/API content | Browser/curl test log + response/redirect evidence | No access before AAL2 verified |
| QA-7-08 | Session expiration / logout | Sessions revoked/expire deny access | Logout then request `/admin`; test expired/invalid session cookie / idle timeout | Redirect to login/denied; protected content not served | Test log + headers/status | Protected route inaccessible after logout/expiry |
| QA-7-09 | Direct route/API bypass | UI hiding is not authorization | Request `/admin` and any admin API/route directly without UI (incognito/curl/test client) as anon/unprivileged/role-limited | Denied unless session+MFA+permission valid; no data leak | Requests/responses log | Unauthorized direct access denied |
| QA-7-10 | Secret scanning | No secrets committed | Run secret scan across repo/staged files and grep for known key patterns/names | No secrets found; `.env.example` placeholder only; no production refs | Scan output | Zero secret findings; no high-entropy key material |
| QA-7-11 | Client bundle inspection | No privileged keys reach browser | Search built client assets for `SERVICE_ROLE`, DB passwords, server env names/values; inspect env references | Only `PUBLIC_*` safe values present; no server secrets in client output | Bundle scan output + file list | Zero privileged secret leakage |
| QA-7-12 | CSP & security headers | Approved security policy applies | Fetch static + SSR + admin responses; inspect headers; run browser CSP harness | Static CSP hashes intact; SSR CSP nonce/strict without unsafe-inline/eval; security headers present; 0 CSP violations | Header dumps + browser console/harness evidence | All headers per standards; 0 violations |
| QA-7-13 | Private response cache control | Private pages not publicly cached | Inspect response headers for `/admin*`, staging SSR route, `/api/*` if any | `Cache-Control: no-store` (or approved equivalent) + `X-Robots-Tag: noindex`; no public CDN caching | Header dumps | All private routes no-store/noindex |
| QA-7-14 | Storage anonymous voucher access | Voucher storage is private | As anonymous client, attempt download/list/upload on `vouchers` object/path | Denied; no public URL access; object not enumerable | Storage API test output/status codes | All anonymous operations denied |
| QA-7-15 | Unauthorized upload/access | Media bucket write restricted | Attempt anonymous and ordinary authenticated upload/overwrite/delete to `product-media` and `vouchers`; test public read scope | Writes denied; only intended public media read allowed if configured; no listing | Storage test output | Unauthorized writes denied; separation verified |
| QA-7-16 | Staging SSR indexability | Spike cannot be indexed/expose data | Fetch staging SSR test route and `/admin`; inspect meta/header robots, sitemap, body; test environment gating | `noindex` + robots disallow/private; excluded from sitemap; no operational/PII data; production build omits/disables test route | Header/HTML inspection + sitemap check | Non-indexable; no protected data |
| QA-7-17 | Public route regression | No regression to existing site | Browser/build smoke: home, tours, tour detail, category, contact, about, FAQ, privacy, terms, 404, offline; nav/search/filter/PWA register | Pages render; existing functionality intact; SEO audit green; no layout/console regressions beyond known pre-existing M16 icon issue | Browser test output/screenshots/test log | All public routes pass baseline behavior |
| QA-7-18 | Backup/recovery validation (documentation level) | Recovery plan exists; claims honest | Inspect setup guide for job ownership, weekly encrypted export/restore procedure, encryption/access, Free Tier no-backups/no-PITR caveat, RPO/RTO caveat; if restore test run locally, record result | Documented procedure complete; no claim of achieved RPO/RTO/automatic backups/PITR without paid upgrade + restore evidence | Setup guide section + report note | Documentation complete; claims appropriately caveated |
| QA-7-19 | Staging protection/isolation (if staging deployed) | Staging is not public/production | Attempt anonymous access to staging URL; confirm Cloudflare Access/password; separate project/keys | Access blocked as configured; staging noindexed; no production data/keys | Access test log + config evidence | Staging protected and isolated |
| QA-7-20 | CI integration | Automated checks run reproducibly | Run CI workflow/commands locally or on branch PR; verify all gates invoked and pass | Lint, tsc, build, migration validation, RLS/auth tests, secret/bundle checks all run and pass | CI/local command output | All required checks present and green |

---

## 16. Open Decisions and Non-Blocking Dependencies

### 16.1 Resolved/locked for Sprint 7
- D20, D21, D25, D30, D34 — Owner Approved architecture baseline (§2).
- **M31 — FREE-TIER-FIRST infrastructure cost strategy Owner Approved** (Supabase Free Singapore + Cloudflare
  Pages Free + GitHub Free/CI quota; see `docs/SPRINT7_FREE_TIER_BASELINE.md`). **Final Free Tier staging service
  setup still requires explicit Owner approval; any paid upgrade requires trigger evidence + explicit Owner
  approval; no paid plan approved.**
- D19 — Cloudflare retained (recommended); Sprint 7 spike verifies adapter path; no alternative hosting.

### 16.2 Open decisions that do **not** block Sprint 7 technical foundation
These are business/legal/vendor decisions for later sprints. They must remain open in `DECISION_LOG.md`; do not
invent answers. Sprint 7 must not create provider integrations or policy values depending on them.

| Decision | Topic | Why non-blocking for Sprint 7 | Later dependency |
|----------|-------|-------------------------------|------------------|
| D22 | Payment gateway & merchant onboarding (Midtrans/Xendit/other not approved) | No payment integration in Sprint 7 | Sprint 12; M19 |
| D23 | Transactional email provider & sender verification | No email delivery in Sprint 7 | Sprint 13 |
| D24 | WhatsApp automation budget decision | No WhatsApp implementation in Sprint 7 | Post-launch |
| D26 | Customer accounts vs guest checkout | No customer portal/auth in Sprint 7 | Sprint 10/16 scope |
| D27 | Payment policy & deadlines | No booking/payment config in Sprint 7 | Sprints 11–12 |
| D28 | Cancellation/refund/reschedule policy | No cancellation/refund engine in Sprint 7 | Sprint 14/16 |
| D29 | Final voucher/reminder timing | No voucher/notification templates in Sprint 7 | Sprint 13 |
| D31 | Analytics & privacy review | No analytics scripts in Sprint 7 | Sprint 16 |
| D32 | Verified business contact/sender identity | Not needed for foundation; do not invent contact details | Sprint 13/16 |
| D33 | Data retention, privacy, DSAR | No real customer data in Sprint 7; retention schema jobs later | Sprint 15 |
| D35 | Tax treatment and product-level pricing display | No pricing/product UI in Sprint 7 | Sprint 9 |
| M26 | Initial admin user and role assignment | Plan is explicit (§9.3); actual identity must be supplied before creating real accounts; local-only test user may be used for tests | Sprint 7 bootstrap gate and Sprint 8 roles |

### 16.3 Sprint 7 hard dependencies / gates (must resolve or escalate)
| Item | Why hard dependency | Action |
|------|---------------------|--------|
| Owner BUILD MODE authorization | Required before any code/dependency/infra change | Pause until granted |
| M31 final Free Tier service setup / paid upgrade approval | Final Free Tier staging service setup requires explicit Owner approval; Free Tier limits may block work; any paid upgrade requires trigger evidence + proposal + explicit Owner approval | Pause provisioning/upgrade; no billing/payment method without approval; report blocked limits as residual risk |
| M26 designated staging test admin identity/role (and production bootstrap owner later) | Required to create real admin account for MFA/RBAC validation; must not be invented by agent | Request Owner designation; use documented local-only test user only for local tests |
| Staging account/credential access | Required for staging project/deployment if performed | Request secure delivery; otherwise deliver local-verified spike and mark staging-dependent AC as blocked/residual risk |
| Any proposed vendor/architecture substitution | Not authorized | Stop and escalate |
| Any security-policy conflict (e.g., CSP violation needing unsafe-inline or broadening allowlist) | Requires security review | Stop and escalate |

If an open decision unexpectedly becomes a hard dependency during execution, **pause and escalate** rather than
inventing a value.

---

## 17. OpenCode Execution Protocol

### 17.1 Required sequence for future implementation agents (Sprint 7 BUILD MODE only after authorization)
1. **Confirm state before editing**: repository path, branch (`feature/sprint3-core-ui-navigation`), current HEAD,
   working-tree status (preserve unrelated files), confirm this package and authoritative docs exist/unmodified
   unless separately authorized.
2. **Report plan before implementation**: list planned files to add/modify, dependency changes (package.json /
   lockfile), migrations to create, commands/tests to run, and any assumptions/gaps. Do not begin provisioning or
   coding before reporting and confirming authorization scope.
3. **Implement only approved Sprint 7 scope** (§4); no Sprint 8+ work, no placeholders/products/customer data.
4. **Work in small, reviewable increments** with clear commit(s) or change groups; stop at logical checkpoints.
5. **Follow dependency order**: migration foundation → RLS/tests → Auth/MFA/RBAC → admin shell → Hybrid SSR spike
   → storage policy → CI/docs.
6. **Run tests after meaningful layers**: after migrations/RLS, after auth/MFA, after hybrid/CSP, after storage,
   then full check chain; record actual commands/outputs.
7. **Self-review before completion**: security, secrets, tenant/data isolation, scope, regressions, assumptions,
   documentation accuracy; verify no fabricated evidence.
8. **Report**: exact commit SHA(s), changed files, commands/tests executed with actual outcomes, known gaps,
   residual risks (severity/impact), blockers, and AC evidence mapping.
9. **Stop immediately** on failed acceptance criteria, scope conflict, security finding, production dependency,
   or cost-bearing provisioning need; do not work around by weakening controls or expanding scope.
10. **Request Owner approval** for any architecture, business, legal, vendor, security policy, or scope change;
    never approve decisions on Owner's behalf.

### 17.2 Prohibited actions (planning task and resulting Sprint 7 guidance)
- Application coding during BGO-S7-PREBUILD-01 documentation task.
- Installing or modifying dependencies during planning (and during Sprint 7 only approved changes per §6.1).
- Creating or modifying infrastructure during planning; Supabase/Cloudflare provisioning during planning.
- Production credential creation or use in any Sprint 7 activity.
- Merge to `main` or any protected branch.
- Deployment of any kind during planning; production deployment at any time without explicit Owner authorization.
- Public preview or soft-launch deployment.
- Live payment processing; real customer data/supplier data.
- Scope expansion into Sprint 8+.
- Architecture/vendor substitution without Owner approval.
- Skipping security checks or weakening RLS/MFA/CSP.
- Fabricating test evidence or marking tests/ACs passed without execution.
- Committing secrets, real project credentials, or personal data.
- Marking Owner decisions approved without actual Owner approval.

---

## 18. Pause and Escalation Rules

### 18.1 Mandatory pause conditions
Stop and escalate if any of the following occurs:
1. Required Owner gate missing (G-4 BUILD MODE authorization, G-5 final Free Tier service setup approval / paid
   upgrade approval, G-6/M26 admin identity,
   staging credential access when needed).
2. Acceptance criterion cannot be met without scope expansion, architecture/vendor change, or weakening a security
   control (e.g., CSP `unsafe-inline`, disabling MFA, exposing service role key, disabling RLS).
3. Any secret is found committed/exposed or client bundle leaks privileged keys.
4. Payment/email/WhatsApp/analytics/provider integration appears necessary for Sprint 7 (out of scope).
5. Production resource/credential/database/deployment is requested or required.
6. Contradiction between authoritative documents that cannot be resolved without Owner/Architect decision
   (including DR-1/DR-2 updates if they block verifying status).
7. Repository working tree contains unrelated changes that would be overwritten/committed accidentally.
8. Migration/RLS tests fail, MFA cannot be enforced server-side, or storage remains anonymously accessible.
9. Any cost-bearing provisioning/plan commitment, payment method, or paid upgrade required before explicit Owner
   approval (including any Free Tier limit breach requiring upgrade).
10. A new decision is needed that would affect business/legal/vendor/security policy (do not invent).

### 18.2 Escalation format
Report to Owner/Architect with: task ID, current branch/HEAD, blocked item, evidence/error, options/recommendation
(explicitly marked PROPOSED), impact, minimum decision needed, and confirmation that no unauthorized action was
taken. Do not proceed on the blocked path until written direction is received.

---

## 19. Pre-Build Readiness Checklist

| # | Checklist item | Status in this package |
|---|----------------|------------------------|
| 1 | Approved technical baseline recorded (D20/D21/D25/D30/D34 as Owner Approved in §2) | ✅ Recorded in package |
| 2 | D20/D21/D25/D30/D34 consistent across docs | ✅ Consistent — synchronized by BGO-S7-DOCSYNC-01 (`DECISION_LOG.md` §4a, `TECHNICAL_ARCHITECTURE.md`, `SPRINT_PLAN.md`, governing docs); remaining decisions pending |
| 3 | M31 cost/plan review addressed for requested provisioning | ✅ **FREE-TIER-FIRST strategy APPROVED** (target Rp0; no billing/paid add-ons/automatic upgrade; BGO-S7-FREE-TIER-BASELINE-01); ⏳ **final Free Tier service setup approval PENDING**; any paid upgrade requires Owner approval (§5 G-5, §16.3; `docs/SPRINT7_FREE_TIER_BASELINE.md`) |
| 4 | M26 admin bootstrap plan explicit | ✅ Bootstrap/recovery plan documented (§9.3); ⛔ actual Owner-designated identities pending |
| 5 | Sprint 7 scope/exclusions reviewed | ✅ §4 (in-scope vs explicit exclusions vs later dependencies) |
| 6 | Architecture/schema/state-machine/security references coherent | ✅ Cross-referenced and checked; contradictions listed in §1.3 and §16 |
| 7 | Acceptance criteria and QA matrix present | ✅ §14 and §15 (plans only; tests not executed) |
| 8 | Agent protocol and pause rules present | ✅ §17 and §18 |
| 9 | Staging resource/credential delivery plan documented | ✅ §5, §7 (staging only; secure delivery; no production) |
| 10 | Production provisioning and deployment explicitly excluded | ✅ §4.2, §7.1, §17.2, §18 |
| 11 | Owner authorization for BUILD MODE still required | ✅ Declaration §20; **not granted** |

**Pre-build verdict**: Sprint 7 is **planning-ready but not authorized to build**. Remaining Owner actions before
BUILD MODE: accept this package, explicitly approve final Free Tier staging service setup (Supabase Free + Cloudflare
Pages Free; no paid plan—any paid upgrade follows the upgrade triggers/process and requires separate explicit Owner
approval), designate M26 staging admin identity and production bootstrap owner, ensure staging account access (or
explicitly accept local-only fallback with staging criteria recorded as blocked), and grant separate BUILD MODE
authorization. DR-1/DR-2 documentation sync was completed by BGO-S7-DOCSYNC-01; M31 FREE-TIER-FIRST strategy is
approved (service setup/paid upgrades remain Owner gates); M26, G3, G4 remain open gates.

---

## 20. Current Authorization Status

- **Current mode**: PLAN MODE ONLY — documentation task `BGO-S7-PREBUILD-01`.
- **Sprint 7 BUILD MODE**: **NOT AUTHORIZED**. This package does not authorize application coding, dependency
  installation, infrastructure provisioning, Supabase/Cloudflare resource creation, secret creation, migration
  execution against hosted environments, deployment, merge, public preview, or launch.
- **Decision Log**: Updated by BGO-S7-FREE-TIER-BASELINE-01 and BGO-S7-GATE-RESOLUTION-01 — `docs/DECISION_LOG.md`
  records D20/D21/D25/D30/D34 Owner Approved and **M31 FREE-TIER-FIRST strategy approved** (target Rp0; no billing/
  paid add-ons/automatic upgrade; **final Free service setup approval PENDING**; any paid upgrade requires explicit
  Owner approval; no paid plan approved). M26 (actual account identity **PENDING**; `OWNER` highest authority;
  mandatory TOTP MFA), G3 (actual access verification **PENDING**), G4 remain OPEN; BUILD MODE NOT AUTHORIZED. See
  `docs/SPRINT7_FREE_TIER_BASELINE.md` and `docs/SPRINT7_OWNER_GATE_CHECKLIST.md`. No application implementation,
  provisioning, or tests were performed.
- **Production**: Not provisioned, configured, or deployed; excluded from Sprint 7.
- **Next required Owner actions**:
  1. Review and accept `docs/SPRINT7_PREBUILD_PACKAGE.md` and `docs/SPRINT7_OWNER_GATE_CHECKLIST.md`.
  2. Explicitly approve final Free Tier staging service setup (PENDING; Supabase Free Singapore + Cloudflare Pages
     Free + GitHub Free; target Rp0), provide M26 admin identity/role designation (PENDING; `OWNER` highest
     authority; TOTP MFA), and confirm G3 access plan/verification (PENDING).
  3. Any paid upgrade requires separate trigger-based proposal + explicit Owner approval (no paid plan approved).
  4. Explicitly authorize Sprint 7 BUILD MODE (G4 OPEN); only then may an implementation agent begin §6 in the
     order in §17.

**Stopping point**: Pre-build package delivered. Do not begin Sprint 7 implementation until explicit Owner
authorization is recorded.

---

## Cross-References

- Decisions: `docs/DECISION_LOG.md`, `docs/MISSING_INFO_ASSUMPTIONS.md`, `AGENTS.md`, `README.md`
- Architecture: `docs/BOOKING_COMMERCE_ARCHITECTURE.md`, `docs/TECHNICAL_ARCHITECTURE.md`
- Data/product/state/payment/notification/admin: `docs/PRODUCT_DATA_MODEL.md`, `docs/DATABASE_SCHEMA.md`,
  `docs/BOOKING_STATE_MACHINE.md`, `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md`,
  `docs/ADMIN_OPERATIONS_WORKFLOW.md`
- Security/threat: `docs/THREAT_MODEL.md`, `docs/SECURITY_STANDARDS.md`
- Roadmap/acceptance/QA/launch: `docs/SPRINT_PLAN.md`, `docs/ACCEPTANCE_CRITERIA.md`, `docs/QA_CHECKLIST.md`,
  `docs/LAUNCH_READINESS.md`
- Free Tier baseline & gates: `docs/SPRINT7_FREE_TIER_BASELINE.md`, `docs/SPRINT7_OWNER_GATE_CHECKLIST.md`
- Historical context: `docs/PRD.md`, `docs/PPS.md` (superseded in part by AD-13..AD-21)
