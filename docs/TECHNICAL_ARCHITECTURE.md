# Technical Architecture — BaliGO Full Platform

> BGO-ARCH-01 consolidated document; decision status synchronized by BGO-S7-DOCSYNC-01. Supersedes the Sprint 0
> "Pre-Launch Website" architecture while preserving approved decisions that remain applicable (AD-1..AD-8,
> AD-10..AD-12, D16–D19).
> **Status**: APPROVED ARCHITECTURE BASELINE — **D20 (Supabase PostgreSQL, Singapore; initial staging on Supabase
> Free under the Owner-approved FREE-TIER-FIRST strategy), D21 (Astro Hybrid on Cloudflare Pages), D25 (Supabase
> Auth + TOTP MFA + RBAC + RLS), D30 (pg_cron and/or Edge Functions, PITR, weekly encrypted export, RPO/RTO
> objectives), D34 (Supabase Storage public/private separation)** are **Owner Approved** (`docs/DECISION_LOG.md`
> §4a). **M31 infrastructure cost strategy is APPROVED — FREE-TIER-FIRST** (Supabase Free Singapore + Cloudflare
> Pages Free + GitHub Free/CI quota; `docs/SPRINT7_FREE_TIER_BASELINE.md`); **final Free Tier staging service
> setup and any paid upgrade remain subject to explicit Owner approval; no paid plan is approved. Not implemented /
> not provisioned.** Planning baseline only; no application code or infrastructure changed. Pending decisions,
> provisioning gates, and Sprint scope are classified in §4.1.
> Detailed booking/commerce design: `docs/BOOKING_COMMERCE_ARCHITECTURE.md` (single source of truth).

## 1. Scope & Supersession

| Previous baseline | Consolidated position |
|-------------------|-----------------------|
| Sprint 0 pre-launch static marketing website | **Superseded**: single end-to-end journey to a production booking/payment/admin/e-voucher platform (AD-20) |
| AD-9 "No Supabase/Auth, no Midtrans, no booking engine, no user auth in MVP" | **Superseded by AD-20**; backend, DB, admin auth/RBAC, booking, payment gateway, notifications, e-voucher are in scope for the production launch |
| AD-8 "Static-first, islands architecture" | **Retained for public content/rendering**: static-first public pages + islands; transactional features are server-side (DB + server routes), never static-only |
| AD-7 Cloudflare Pages | **Retained** as edge/hosting layer (Cloudflare Pages with SSR/Pages Functions; D19 resolved to Cloudflare) |
| "Future expansion path (Supabase/Midtrans)" | **Approved production architecture baseline** — Supabase PostgreSQL/Auth/Storage (D20/D25/D34, Owner Approved) + Astro Hybrid/Cloudflare (D21, Owner Approved); payment/email vendors remain pending (D22/D23) |
| Sprint 6 pre-launch deployment package (`LAUNCH_READINESS.md`) | **No public pre-launch / preview site launch**; staging internal only; production launch gate applies to the full platform |

Approved brand, stack, PWA, accessibility, navigation, and category taxonomy decisions are unchanged:
AD-1 BaliGO · AD-2 Destination & Hospitality · AD-3 Discover Bali Beyond the Ordinary · AD-4 baligo.tours ·
AD-5 English · AD-6 Astro + React + TypeScript + Tailwind CSS · AD-10 eight categories (Nature = discovery theme) ·
AD-11 PWA · AD-12 mobile-first UX/navigation (Search Pill WHERE/WHEN/WHAT/WHO, bottom nav Discover/Explore/
Saved/Trips/Profile, desktop top nav, safe areas, 44px touch targets) · D16 WCAG 2.2 AA · D17 Curated Standard ·
D18 one-week sprints.

## 2. Architecture Principles

1. **Static-first public content, transactional server layer.** Home/about/legal/FAQ are prerendered; catalog and
   transactional pages are SSR from the system of record.
2. **PostgreSQL is the single source of truth** for products, availability, bookings, payments, vouchers, customers.
3. **Server-authoritative money & capacity** — pricing, holds, deadlines, state transitions enforced in DB transactions.
4. **Never trust the browser** for payment success, price, availability, or role.
5. **No payment without verified availability** (AD-15; see `docs/BOOKING_STATE_MACHINE.md` §1).
6. **Idempotency everywhere** — booking submit, payment attempts, webhooks, voucher issuance, notifications, refunds.
7. **Security by default** — RLS, least privilege, MFA admin, secrets server-only, audit logs, CSP.
8. **SEO from day one built into lifecycle** — only approved, verified published products are indexable (AD-19).
9. **One journey to production launch** — no interim public preview or temporary commercial site (AD-20).
10. **Operable by a small team** — managed services, documented runbooks, admin UI for all operations.

## 3. High-Level Architecture

```
Guest / Admin ──▶ Cloudflare DNS · WAF · TLS · CDN · Turnstile
                        │
                        ▼
      Cloudflare Pages — Astro 5 hybrid app (AD-6/AD-7)
      ├─ Static prerender: /, /about/, /faq/, /legal, /404, /offline/
      ├─ SSR (Pages Functions): /tours, /tours/[slug], /categories/[slug],
      │   /contact, /booking/*, /voucher/*, /trips/*, /admin/*
      ├─ Server routes: /api/* (booking, payment webhook, voucher, inquiry,
      │   admin actions, health), /sitemap-index.xml (dynamic)
      ├─ Middleware: session auth, role checks, security headers, nonce CSP
      └─ Existing PWA: caches public assets/pages only (never admin/API/booking)
                        │ server-only keys over HTTPS
                        ▼
      Supabase (Singapore ap-southeast-1) — D20
      ├─ PostgreSQL: system of record, RLS, RPC functions, triggers, pg_cron
      ├─ Auth: admin email+password + TOTP MFA, sessions (cookie via @supabase/ssr)
      ├─ Storage: product-media (public published), vouchers (private)
      └─ Edge Functions (or Cloudflare Cron): expiry sweeps, outbox worker, reconciliation
                        │                       │
             ┌──────────▼────────────────────┐   ┌─────────▼─────────────────────┐
             │ Midtrans Snap (D22 — pending)  │   │ Resend email (D23 — pending)  │
             │ Snap, webhook API              │   │ delivery webhooks             │
             └────────────────────────────────┘   └───────────────────────────────┘
                        │
      Cloudflare Web Analytics · Google Search Console · Sentry (optional)
```

Full component responsibilities, options comparison, and rationale: `docs/BOOKING_COMMERCE_ARCHITECTURE.md`.

## 4. Technology Decisions Summary

| Layer | Choice | Status / Decision |
|-------|--------|-------------------|
| Frontend | Astro 5 + React 19 + TypeScript + Tailwind, existing dependencies | Retained (AD-6) |
| Rendering | Hybrid: prerender evergreen public pages, SSR only for justified dynamic/transactional/server-only routes; via Cloudflare adapter | **Owner Approved D21** (extends AD-8); adapter spike in Sprint 7 |
| Hosting/edge | Cloudflare Pages + Pages Functions (or Workers Static Assets per adapter), WAF, Turnstile, DNS/TLS | AD-7 retained; D19 resolved to Cloudflare |
| Database | Supabase PostgreSQL, Singapore region; initial staging baseline **Supabase Free** (FREE-TIER-FIRST); Pro/PITR are paid upgrade targets | **Owner Approved D20**; **M31 strategy APPROVED — FREE-TIER-FIRST**; final Free Tier service setup requires explicit Owner approval; paid upgrade requires triggers + explicit Owner approval (no paid plan approved) |
| Admin auth | Supabase Auth + mandatory TOTP MFA + server-side RBAC + PostgreSQL RLS; no open registration | **Owner Approved D25**; M26 admin identity/role designation gate |
| Media storage | Supabase Storage — public `product-media` separated from private `vouchers` (deny anonymous access) | **Owner Approved D34**; Sprint 7 policy foundation only; Free storage 1 GB / 50 MB upload limits apply initially |
| Background jobs/recovery | pg_cron and/or Edge Functions per justified workload; PITR; weekly encrypted logical export; RPO ≤15 min / RTO ≤4 h recovery objectives | **Owner Approved D30**; **Free Tier has no automatic backups/PITR**; objectives not achieved/guaranteed on Free; weekly encrypted export is mandatory baseline; PITR requires paid upgrade + Owner approval |
| Payment gateway | Midtrans Snap primary, `PaymentProvider` abstraction; Xendit alternative | **Pending D22** (not approved) |
| Transactional email | Resend primary (`EmailProvider` abstraction), Postmark alternative | **Pending D23** (not approved) |
| WhatsApp | Click-to-chat inquiry CTA now; automated WhatsApp Business API deferred | **Pending D24** (not approved) |
| Customer accounts | Guest booking + reference/email access at launch; optional accounts post-launch | **Pending D26** (not approved) |
| Analytics/SEO | Cloudflare Web Analytics (cookieless) + Google Search Console; Sentry optional | **Pending D31** (not approved) |

### 4.1 Decision, Gate & Scope Classification

- **Approved architecture baseline (decided):** AD-1..AD-21 (with AD-9 superseded by AD-20), D16–D19, and
  **D20, D21, D25, D30, D34 Owner Approved** (source: `docs/DECISION_LOG.md` §4a; explicit Owner directive).
- **Pending business/vendor/legal decisions (not approved):** D22 payment gateway/merchant onboarding, D23
  transactional email provider/sender, D24 WhatsApp automation, D26 customer accounts, D27 payment policy,
  D28 cancellation/refund/reschedule policy, D29 voucher/reminder timing, D31 analytics/privacy, D32 business
  contact/sender identity, D33 data retention/privacy/DSAR, D35 tax/currency display. Do not implement these
  providers/policies by assumption.
- **Infrastructure provisioning gates:** **M31 FREE-TIER-FIRST strategy is APPROVED** (`docs/SPRINT7_FREE_TIER_BASELINE.md`:
  Supabase Free Singapore + Cloudflare Pages Free + GitHub Free/included CI as initial staging baseline).
  **Final Free Tier staging service setup remains OPEN and requires explicit Owner approval; any paid upgrade
  (Supabase Pro/PITR, Cloudflare Workers Paid, GitHub paid plan/add-on) requires documented trigger evidence,
  upgrade proposal, and explicit Owner approval before any billing/payment method.** Free Tier provides no
  automatic backups/PITR, no uptime SLA, and no guaranteed RPO/RTO. **M26** initial admin identity/role designation
  remains **OPEN**. Staging access/credentials (G3) remain **OPEN**. **Production infrastructure, credentials,
  cutover, and deployment require separate Owner authorization and a paid-upgrade decision** (Free Tier is not
  production-approved).
- **Sprint implementation scope:** Sprint 7 is limited to **local development + protected staging only after
  required gates**, migration/schema/RLS foundation, Supabase Auth/MFA/RBAC foundation, minimal protected admin
  shell, Astro Hybrid/Cloudflare SSR spike, storage policy foundation, CI/security/secret/bundle checks, and
  setup/evidence documentation (`docs/SPRINT_PLAN.md`, `docs/SPRINT7_PREBUILD_PACKAGE.md`). **Production
  provisioning is explicitly excluded from Sprint 7.** **Sprint 7 BUILD MODE is NOT AUTHORIZED**; separate Owner
  authorization is required before implementation. No hosted resources exist or are claimed to exist.

## 5. Rendering & Routing Map

| Route | Rendering | Indexability | Notes |
|-------|-----------|--------------|-------|
| `/`, `/about/`, `/faq/`, `/privacy/`, `/terms/`, `/404` | Static prerender (existing) | Only when content approved; FAQ/legal currently noindex until approved | Existing structure retained |
| `/tours/` | SSR from published products + CDN cache; purge on publish | Indexable | Search/filter server-backed or hybrid |
| `/tours/[slug]/` | SSR; 404/410 for non-published; 301 from redirects table | Indexable only `PUBLISHED` | Versioned product data |
| `/categories/[slug]/` | SSR only for categories with ≥1 published product | Indexable when generated | URL pattern `/categories/{slug}/` (LR-15 recommend approve) |
| `/contact/` | Static shell + working `POST /api/inquiries` | Indexable | Real delivery via DB + outbox; WhatsApp/email CTAs |
| `/booking/*`, `/trips/*`, `/voucher/*` | SSR, per-session token/reference | `noindex`, not cached, not in sitemap, robots disallow | PII-minimized |
| `/admin/*` | SSR authenticated | `noindex` + robots disallow + WAF/Access | Never cached by SW/CDN |
| `/api/*` | Server routes | `noindex`, robots disallow | Webhooks, booking ops, admin APIs, health |
| `/sitemap-index.xml`, `/robots.txt` | Dynamic sitemap (published products/categories/pages) + static robots | — | Build/route audit in CI |
| `/sw.js`, `/manifest.json` | Static | — | No-cache headers retained |

## 6. Repository Structure (Evolved)

```
src/
  pages/                  # Astro pages incl. admin/, booking/, trips/, voucher/, api/
  pages/api/              # Server endpoints (webhooks, inquiries, booking, admin)
  components/             # Astro + React components (public + admin)
  layouts/                # BaseLayout, DefaultLayout, AdminLayout
  content/                # Existing static content (taxonomy, static pages)
  lib/
    server/               # db clients, auth/session, rbac, payments, email, voucher, seo
    shared/               # validation schemas (zod), money, time, constants
  middleware.ts           # Auth/session, security headers, CSP nonce, noindex for private routes
supabase/
  migrations/             # Versioned SQL schema + RPC + RLS + seed categories
  functions/              # Edge Functions (outbox worker, expiry, reconciliation)
scripts/                  # existing build/CSP/SEO audit scripts (extended for platform)
public/                   # _headers, robots.txt, sw.js, manifest.json, static assets
```

Existing Sprint 2–5 source remains the UI foundation; no secondary preview application is created.

## 7. Security & Compliance Architecture (summary)

Full standards: `docs/SECURITY_STANDARDS.md`; threats: `docs/THREAT_MODEL.md`.

- **Admin auth**: Supabase Auth, mandatory TOTP MFA, no self-signup, server-side session cookies, role checks on
  every request/RPC, RLS second layer, `is_active` enforcement, audit logs.
- **Secrets**: Cloudflare encrypted env vars (production/preview separate), Supabase service role only server-side,
  gateway/email keys never in browser bundles.
- **Transport/headers**: HTTPS + HSTS retained; CSP updated for SSR (nonce) and static (build hashes); security
  headers emitted by Astro middleware for SSR responses (Cloudflare `_headers` only applies to static assets).
  Minimal allowlist for Midtrans Snap/Supabase; no `unsafe-inline`.
- **Data protection**: RLS default-deny, PII minimization, masked support views, private voucher bucket, redacted
  logs, retention policy, privacy policy required before collecting data.
- **Payments**: signature-verified webhooks only, server-side amount validation, idempotency, reconciliation jobs,
  audited refunds.
- **Backups/DR**: D30 Owner Approved architecture baseline — pg_cron and/or Edge Functions per justified workload;
  PITR; weekly encrypted logical export; recovery objectives RPO ≤15 min, RTO ≤4 h. Under the **FREE-TIER-FIRST**
  initial staging baseline, **Supabase Free has no automatic backups or PITR**; weekly encrypted logical export is
  mandatory within Free limits; **targets are objectives, not achieved/guaranteed on Free**. PITR/daily backups
  require an approved paid upgrade and restore testing (Sprint 15/17).

## 8. Performance, Accessibility & Quality Targets

| Area | Target |
|------|--------|
| Core Web Vitals | LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms (Rule 13) |
| Accessibility | WCAG 2.2 AA (D16): keyboard, screen reader, focus, contrast, 200% zoom, reduced motion |
| Mobile | 44px touch targets (AD-12), safe areas, no horizontal scroll; booking flow unobstructed |
| PWA | AD-11 retained; public content offline; never caches private/transactional routes; install prompt not guaranteed on all devices |
| SEO | All indexable public pages pass metadata/canonical/structured-data/sitemap audit in CI (AD-19) |
| Reliability | Payment webhook idempotency, outbox delivery, expiry/reconciliation jobs, backup restore tested |

## 9. Hosting Decision D19 — Resolved Recommendation

Cloudflare remains the hosting/edge platform (AD-7). For hybrid SSR + static, the recommended deployment is
Cloudflare with Astro's Cloudflare adapter (`@astrojs/cloudflare`) using Pages Functions (or Workers Static Assets
if adapter version requires — still Cloudflare). Static assets and prerendered pages stay on Cloudflare CDN;
server routes execute at edge close to Supabase Singapore region. No migration away from Cloudflare is proposed.
Final adapter/deployment detail verified in Sprint 7 technical spike (risk tracked in `docs/SPRINT_PLAN.md`).

## 10. Existing Work Retained

- Existing Astro/React/Tailwind scaffold, design tokens (Raspberry Red, Sora + Plus Jakarta Sans), components,
  Search Pill, bottom nav, PWA service worker/manifest structure, design system.
- Existing CSP hash-injection build step and `scripts/audit-seo.mjs` (extended for dynamic routes/lifecycle rules).
- Existing SEO foundation (canonicals, sitemaps, noindex rules, JSON-LD) extended to platform routes.
- Existing tests/QA evidence retained as historical baseline; full-platform QA supersedes launch readiness.

## 11. Decisions Requiring Confirmation

- **Owner Approved architecture baseline** (`docs/DECISION_LOG.md` §4a): D20 Supabase PostgreSQL/Singapore
  (initial staging Supabase Free under FREE-TIER-FIRST), D21 Astro Hybrid/Cloudflare Pages, D25 Supabase Auth +
  TOTP MFA + RBAC + RLS, D30 background jobs/PITR/weekly encrypted export/RPO-RTO objectives, D34 Supabase Storage
  public/private separation.
- **Infrastructure cost strategy (Owner Approved):** M31 **FREE-TIER-FIRST** — Supabase Free Singapore, Cloudflare
  Pages Free, GitHub Free/included CI quota; limits/upgrade triggers/upgrade process in
  `docs/SPRINT7_FREE_TIER_BASELINE.md`. **Final Free Tier service setup requires explicit Owner approval; any paid
  upgrade requires explicit Owner approval before billing; no paid plan approved.**
- **Pending Owner decisions (not approved):** D22 (Midtrans), D23 (Resend), D24 (WhatsApp), D26 (customer
  accounts), D27 (payment policy), D28 (refund/cancellation policy), D29 (voucher/reminder), D31 (analytics),
  D32 (business contact/sender identity), D33 (retention/privacy), D35 (tax/currency).
- **Provisioning gates:** M31 strategy approved (final Free Tier service setup OPEN; paid upgrades NOT approved),
  M26 admin identity/role designation (OPEN), G3 staging access/credentials (OPEN), separate Owner authorization
  for production provisioning/cutover, and separate Owner authorization for **Sprint 7 BUILD MODE (not
  authorized)**.
- **Sprint 7 scope:** local + protected Free Tier staging only after final service setup approval and gates; no
  production provisioning, deployment, or production credentials (`docs/SPRINT_PLAN.md`,
  `docs/SPRINT7_PREBUILD_PACKAGE.md`, `docs/SPRINT7_OWNER_GATE_CHECKLIST.md`).

## 12. Cross-References

- `docs/BOOKING_COMMERCE_ARCHITECTURE.md` — full architecture & option comparison (source of truth)
- `docs/PRODUCT_DATA_MODEL.md`, `docs/DATABASE_SCHEMA.md` — data
- `docs/BOOKING_STATE_MACHINE.md`, `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md` — workflows
- `docs/ADMIN_OPERATIONS_WORKFLOW.md`, `docs/THREAT_MODEL.md`, `docs/SECURITY_STANDARDS.md`
- `docs/SEO_STANDARDS.md`, `docs/SPRINT_PLAN.md`, `docs/ACCEPTANCE_CRITERIA.md`, `docs/QA_CHECKLIST.md`
- `docs/LAUNCH_READINESS.md`, `docs/DECISION_LOG.md`, `docs/MISSING_INFO_ASSUMPTIONS.md`
- `docs/SPRINT7_PREBUILD_PACKAGE.md` — Sprint 7 controlled pre-build package (scope, gates, QA matrix)
- `docs/SPRINT7_FREE_TIER_BASELINE.md`, `docs/SPRINT7_OWNER_GATE_CHECKLIST.md` — Free Tier constraints/upgrade
  triggers/approval process and formal Owner gates
