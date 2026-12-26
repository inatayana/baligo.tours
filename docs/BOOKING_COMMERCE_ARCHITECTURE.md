# Booking & Commerce Architecture — BaliGO Full Platform

> BGO-ARCH-01 deliverable; decision status synchronized by BGO-S7-DOCSYNC-01; **M31 FREE-TIER-FIRST strategy
> recorded by BGO-S7-FREE-TIER-BASELINE-01**. Consolidated production architecture for product discovery, booking,
> payment, administration, notifications, and e-vouchers.
> **Status**: APPROVED ARCHITECTURE BASELINE — **D20, D21, D25, D30, D34 Owner Approved** (`docs/DECISION_LOG.md`
> §4a); **M31 FREE-TIER-FIRST strategy APPROVED** (Supabase Free Singapore + Cloudflare Pages Free + GitHub
> Free/CI as initial staging baseline; final Free service setup and any paid upgrade require explicit Owner
> approval; no paid plan approved; `docs/SPRINT7_FREE_TIER_BASELINE.md`); remaining vendor/business decisions
> pending (D22, D23, D24, D26–D29, D31–D33, D35). M26 admin identity designation (G2), G3 staging access, G4
> BUILD MODE remain OPEN; production provisioning and Sprint 7 BUILD MODE are not authorized. Planning only; no
> application code, dependencies, or infrastructure changed.

## 1. Purpose & Scope

BaliGO is a Bali tourism DMC, travel agent, and experience marketplace/reseller (AD-13). The target platform is
one production system covering:

1. Public website and SEO content (AD-8, AD-19)
2. Product catalog and content management (lifecycle: draft → operationally verified → Owner approved → published)
3. Admin authentication, role-based access control (RBAC), and operations dashboard
4. Supplier/operator records (internal only)
5. Availability, capacity, and inventory holds
6. Booking request → admin verification → approval/rejection → payment → confirmation
7. Online payment gateway integration with server-verified status
8. Payment reconciliation, expiry, cancellation, and refunds
9. Transactional email, notification outbox, and delivery tracking
10. Automatic e-voucher generation, delivery, redemption, resend, and cancellation
11. Customer and booking records (guest-first; accounts optional later)
12. Security, privacy, audit logs, and backup/restore
13. Analytics and SEO monitoring

This document is the **single source of truth for the platform architecture and technology selection**. Booking
state semantics live in `docs/BOOKING_STATE_MACHINE.md`; payment/refund flows in
`docs/PAYMENT_AND_REFUND_FLOW.md`; notifications/vouchers in `docs/NOTIFICATION_AND_E_VOUCHER.md`; data model in
`docs/PRODUCT_DATA_MODEL.md` and `docs/DATABASE_SCHEMA.md`.

## 2. Architectural Principles

| # | Principle | Implication |
|---|-----------|-------------|
| P1 | **Static-first public content, transactional server layer** | AD-8 applies to public content/rendering; booking, payment, admin, and customer records are server-side, never static-only. |
| P2 | **Single source of truth: PostgreSQL** | All commercial state (products, availability, bookings, payments, vouchers) lives in one ACID database. No browser/client state is authoritative. |
| P3 | **Server-authoritative money & capacity** | All prices, totals, deadlines, capacity checks, and state transitions are computed and enforced server-side inside database transactions. |
| P4 | **Never trust the browser** | Payment success is confirmed only by verified gateway webhook or server-side status query. Client redirects only affect UI messaging. |
| P5 | **Unverifiable inventory is never sold** | Payment can only be requested after an admin has verified availability and operational feasibility (AD-15). |
| P6 | **Idempotency everywhere** | Booking submission, payment creation, webhook processing, voucher issuance, email dispatch, and refunds are idempotent by unique keys. |
| P7 | **Least privilege & deny by default** | RLS on all tables; admin server checks + RLS; service-role keys server-only; PII minimized in public endpoints. |
| P8 | **One journey to production launch** | No public preview website, no placeholder commercial catalog, no soft-launch rebuild (AD-20). Staging is internal only. |
| P9 | **Avoid premature lock-in** | Thin provider interfaces for payment (`PaymentProvider`), email (`EmailProvider`), and storage; Postgres schema portable. |
| P10 | **Operable by a small team** | Managed services, low operational surface, documented runbooks, admin UI for every operational task. |

## 3. Platform Components (Recommended)

```
                         ┌──────────────────────────────────────────────────────┐
  Guest / Customer ──────▶  Cloudflare (DNS, WAF, CDN, TLS, Turnstile)        │
  Admin team ────────────▶  │                                                  │
                         │  Cloudflare Pages — Astro hybrid app                │
                         │  ├─ Static prerendered: /, /about, /legal, /faq     │
                         │  ├─ SSR: /tours, /tours/[slug], /categories/[slug], │
                         │  │       /booking/..., /voucher/..., /admin/...     │
                         │  ├─ Server API routes (/api/*) — Pages Functions     │
                         │  └─ Middleware: auth/session, security headers, CSP │
                         └───────────────┬──────────────────────────────────────┘
                                         │ HTTPS (server-only keys)
                         ┌───────────────▼──────────────────────────────────────┐
                         │  Supabase (region: Singapore ap-southeast-1)         │
                         │  ├─ PostgreSQL (system of record, RLS, RPC/triggers)│
                         │  ├─ Auth (admin users, TOTP MFA, sessions)          │
                         │  ├─ Storage (product media, private vouchers)        │
                         │  └─ pg_cron (expiry sweeps, reconciliation, outbox)  │
                         └───┬───────────────────────┬──────────────────────────┘
                             │                       │
              ┌──────────────▼─────────┐  ┌──────────▼──────────────────┐
              │ Midtrans Snap (payment)│  │ Resend (transactional email)│
              │ webhook + status API   │  │ delivery webhooks           │
              └────────────────────────┘  └─────────────────────────────┘
                             │
              ┌──────────────▼──────────────────────────────────────────┐
              │ Cloudflare Web Analytics · Search Console · Sentry(opt) │
              └─────────────────────────────────────────────────────────┘
```

### 3.1 Recommended stack summary

| Layer | Recommendation | Decision ref |
|-------|---------------|--------------|
| Public frontend / rendering | Astro 5 + React + TypeScript + Tailwind, hybrid rendering (`@astrojs/cloudflare`) on Cloudflare Pages | D21 |
| Edge/hosting | Cloudflare Pages (static + Pages Functions), WAF, Turnstile, TLS, DNS | AD-7, D19 resolved |
| Database | Supabase PostgreSQL, Singapore — initial staging on Supabase Free (FREE-TIER-FIRST); Pro/PITR are paid upgrade targets | D20 (Owner Approved); M31 strategy APPROVED — FREE-TIER-FIRST (final service setup/paid upgrades require Owner approval) |
| Admin auth | Supabase Auth (email + password, mandatory TOTP MFA) + RBAC table + RLS | D25 |
| File storage | Supabase Storage — public media bucket (published images), private voucher bucket | D34 |
| Payment gateway | Midtrans Snap (primary; Xendit as evaluated alternative) | D22 |
| Transactional email | Resend (primary; Postmark as alternative) | D23 |
| WhatsApp | Click-to-chat inquiry CTA; automated WhatsApp Business API deferred pending cost/benefit | D24 |
| Background jobs | Supabase pg_cron + Edge Functions (or Cloudflare Cron Trigger) for expiry, reconciliation, outbox | D30 |
| Analytics / SEO monitoring | Cloudflare Web Analytics + Google Search Console (no ad/behavioral tracking) | D31 |
| Error monitoring | Sentry (optional, pending privacy approval) | D31 |

## 4. Options Considered (Backend / Database / Hosting)

Scoring: ● strong, ◐ acceptable, ○ weak. Weights reflect a small Bali tourism operator with payment-grade needs.

| Criterion | Supabase + Cloudflare Pages (RECOMMENDED) | Cloudflare Workers + D1 + R2 | VPS/Node + managed Postgres (e.g., Hetzner/Railway) | Firebase |
|-----------|-------------------------------------------|------------------------------|----------------------------------------------------|----------|
| Integration with Astro/React frontend | ● Official Supabase JS/SSR; typed clients | ● Native Cloudflare | ◐ Custom API server | ◐ SDK |
| Transaction integrity for booking/payment | ● PostgreSQL ACID, row locks, constraints, RPC | ◐ D1 SQLite; weaker concurrency/transaction story for payment workflows | ● PostgreSQL ACID | ◐ Firestore transactions, weaker relational reporting |
| Security & RLS | ● RLS + Auth + MFA + Storage policies | ◐ Manual auth/RLS build; Access only for admin | ◐ Everything custom (auth, sessions, backups) | ● Managed but proprietary rules |
| Operational complexity (small team) | ● Low: managed DB/Auth/Storage, one dashboard + SQL migrations | ◐ Multiple Cloudflare primitives to wire; backups manual | ○ High: server patching, TLS, backups, monitoring | ◐ Vendor-specific; limited SQL |
| Cost & maintenance | ● Free tier for dev; Pro ~$25/mo/project; predictable | ● Very cheap at low traffic; Workers paid tier | ◐ VPS cheap but ops time expensive | ◐ Blaze billing unpredictable |
| Cloudflare deployment compatibility | ● Frontend on Pages; DB over HTTPS | ● Same platform | ◐ External server | ◐ External |
| Admin usability | ● Build custom admin in same Astro app; Studio as emergency back-office | ◐ Must build everything | ◐ Must build everything | ◐ Must build everything |
| Scalability & future OTA/channel integrations | ● SQL, PostgREST API, exportable data | ◐ D1 limits; migration later | ● Scalable with effort | ◐ Lock-in risk |
| Vendor lock-in risk | ◐ Supabase is open-source/self-hostable PostgreSQL; standard SQL | ◐ SQLite-specific SQL; Cloudflare primitives | ● Low | ○ High |
| Production booking/payment suitability | ● Strongest | ◐ Viable for small scale but riskier for money flows | ● Strong but ops burden | ◐ Weak for relational reconciliation |

**Recommendation: Supabase (PostgreSQL + Auth + Storage) as system of record, Astro hybrid app hosted on
Cloudflare Pages with server routes, Midtrans for payments.** This keeps the approved Astro/React/Tailwind +
Cloudflare frontend, gives ACID transactions for booking/payment integrity, minimizes operational burden, and
keeps data portable via standard PostgreSQL.

### Why not Cloudflare D1?
D1 is attractive on cost and platform cohesion, but payment/booking workflows need strict multi-row transactions,
capacity locking, and relational reconciliation queries. Supabase PostgreSQL provides these natively with mature
RLS and Auth. D1 can be revisited only if Supabase becomes commercially unsuitable.

### Why not a custom VPS backend?
It requires owning patching, auth, backups, TLS, and incident response — disproportionate operational risk for a
small tourism business. Rejected.

## 5. Public Rendering Architecture (Hybrid Astro)

| Route group | Rendering | Rationale |
|-------------|-----------|-----------|
| `/`, `/about/`, `/faq/`, `/privacy/`, `/terms/`, `/404` | Static prerender at build (existing) | Evergreen, fast, crawlable |
| `/tours/`, `/tours/[slug]/`, `/categories/[slug]/` | SSR from published product data + CDN cache, purge on publish/unpublish | Catalog is admin-managed and lifecycle-gated; rebuild-per-publish is fragile |
| `/contact/` | Static page + working inquiry form posting to `/api/inquiries` | Real delivery required (AD-18) |
| `/booking/*`, `/voucher/*`, `/trips/` | SSR, `noindex`, never cached by service worker | Transactional / PII |
| `/admin/*` | SSR, authenticated, `noindex`, no SW cache | Internal only |
| `/api/*`, `/sitemap*.xml`, `/robots.txt` | Server-generated (sitemap dynamic from published products; robots static) | SEO + integrations |

**Service worker rule**: the PWA must precache public static assets/pages only and must **never** cache `/admin/*`,
`/api/*`, `/booking/*`, `/voucher/*`, `/trips/*`, or authenticated responses. Bump `CACHE_NAME` on release per the
existing SW maintenance rule.

**CSP rule**: Cloudflare Pages `_headers` applies to static assets but not to Pages Functions/SSR responses.
Security headers for SSR routes must be emitted by Astro middleware (nonce-based CSP for SSR; build-time hash
injection remains for prerendered pages). Payment/Stripe-style iframe domains are allowlisted only as required
(see `docs/SECURITY_STANDARDS.md` §3).

## 6. Server & Data Access Architecture

1. **Astro server routes / pages** (Pages Functions runtime) are the only HTTP surface.
   - Validate session/JWT, role, CSRF (same-origin, `SameSite=Lax/Strict` cookies), rate limits.
   - Call Postgres RPC functions for transactional operations; return sanitized DTOs.
2. **PostgreSQL RPC functions** enforce invariants atomically:
   - `create_booking_request`, `admin_approve_booking`, `admin_reject_booking`, `begin_payment_attempt`,
     `apply_payment_event`, `confirm_booking_and_issue_voucher`, `request_cancellation`, `complete_refund`,
     `expire_stale_bookings`, `enqueue_notification`, etc.
   - Row locks on capacity slots; unique constraints for idempotency; triggers write audit/history.
3. **RLS** protects every table:
   - Public/anon: `SELECT` only on published product views, active categories, approved legal/FAQ pages.
   - Authenticated admin: policies + `has_permission()` checks; writes to booking/payment tables only via RPC
     (revoke direct table writes from `authenticated`).
   - Service role key exists only in server environment variables (never bundled to browser).
4. **Server-only secrets**: Cloudflare Pages encrypted env vars (production/preview separated); Supabase service
   role key; Midtrans server key; Resend API key; webhook secrets. No secret ever in `NEXT_PUBLIC`/`PUBLIC_` or
   client bundles.

## 7. Environment & Deployment Topology

| Environment | Purpose | Data | Access |
|-------------|---------|------|--------|
| Local | Developer machine | Local/seed test data | Developer only |
| Staging (preview) | Internal QA, UAT, payment sandbox | Separate Supabase project + Midtrans sandbox | Password/Cloudflare Access protected; **never indexed, never public commercial** |
| Production | Live platform at `baligo.tours` | Production Supabase + Midtrans production | Launch gate approved by Owner |

- Database migrations are versioned in `supabase/migrations/`, reviewed, applied via CI/CD (staging first, production on approval).
- Cloudflare Pages preview deployments from feature branches must remain non-indexed and must not use production keys/data.
- Production launch is a single gated event after all platform sprints; no public pre-launch deployment of placeholder products.

## 8. Integration Contracts

### 8.1 Payment provider (`PaymentProvider` interface)
`createTransaction(booking, idempotencyKey) → { providerOrderId, redirectUrl/token, expiresAt }`
`getTransactionStatus(providerOrderId) → normalized status`
`refund(payment, amount, reason, idempotencyKey) → { providerRefundId, status }`
`verifyWebhook(headers, rawBody) → { valid, eventId, providerOrderId, status, amount, paidAt, method }`

### 8.2 Email provider (`EmailProvider` interface)
`send(templateKey, to, data, idempotencyKey) → { providerMessageId }`
Delivery/bounce/complaint webhooks update `notifications`/`message_deliveries`.

### 8.3 Storage
- `product-media` bucket: public read for published media; writes only via authenticated admin server route
  (validated MIME/size, generated responsive variants, stripped EXIF).
- `vouchers` bucket: private; access via server route or short-lived signed URL after authorization.

## 9. Transaction Integrity & Concurrency

- **Capacity check + hold creation** in one transaction with `SELECT ... FOR UPDATE` on the slot row; no oversell.
- **Payment creation** uses `idempotency_key` unique per booking attempt; repeated clicks return the same attempt.
- **Webhook processing**: raw body captured, signature verified before parsing; store event id with unique
  constraint (`provider_event_id`); process inside a transaction; replayed/duplicate events return 200 without
  side effects.
- **Confirmation + voucher**: single transaction sets `CONFIRMED`, converts hold to confirmed consumption, creates
  exactly one voucher (`unique(booking_id)`), and enqueues notifications via outbox.
- **Late/overpaid payment** (after expiry/cancellation): never auto-revive a booking; flag reconciliation exception
  and refund through finance workflow.
- **Money**: integer IDR (`bigint` rupiah); no floating point. All amounts snapshotted on booking at approval.

## 10. Observability & Operations

| Concern | Mechanism |
|---------|-----------|
| Uptime / edge | Cloudflare analytics + uptime monitor on `/api/health` |
| Errors | Structured server logs with request ID; Sentry optional |
| Audit | Append-only `audit_logs` (admin actor, action, entity, before/after diff hash, IP, UA, timestamp) |
| Payment reconciliation | Daily job compares gateway settlement report/status API against `payments`; exceptions surfaced in admin dashboard |
| Expiry jobs | pg_cron every 5 min: expire bookings/holds, retry outbox, notify admins |
| Backups | **Free Tier baseline: no automatic backups/PITR**; weekly encrypted logical export mandatory; **Pro daily backups + PITR only after approved paid upgrade**; restore drill Sprint 15/17; RPO/RTO not guaranteed on Free |
| Runbooks | Documented in `docs/ADMIN_OPERATIONS_WORKFLOW.md` and `docs/LAUNCH_READINESS.md` |

## 11. Decisions Requiring Confirmation

See `docs/DECISION_LOG.md` §4. **Owner Approved architecture baseline:** D20 (Supabase PostgreSQL, Singapore;
initial staging Supabase Free under FREE-TIER-FIRST; Pro/PITR paid upgrade requires triggers + Owner approval), D21
(Astro Hybrid on Cloudflare Pages), D25 (Supabase Auth + TOTP MFA + RBAC + RLS), D30 (pg_cron/Edge Functions, PITR,
weekly encrypted export, RPO/RTO objectives not yet verified and not achievable on Free), D34 (Supabase Storage
public/private separation). **M31 infrastructure cost strategy APPROVED — FREE-TIER-FIRST** (Supabase Free +
Cloudflare Pages Free + GitHub Free/CI; final Free Tier service setup and any paid upgrade subject to explicit
Owner approval; no paid plan approved; `docs/SPRINT7_FREE_TIER_BASELINE.md`). **Pending Owner decisions (not
approved):** D22 payment gateway merchant account & fees, D23 email provider/sender, D24 WhatsApp API budget, D26
customer accounts, D27 payment policy (deposit/full, deadline), D28 cancellation/refund policy, D29 voucher/reminder
timing, D31 analytics, D32 contact/sender identity, D33 data retention/privacy, D35 tax/display. M26, G3, G4
remain OPEN; Sprint 7 BUILD MODE is not authorized; production excluded.

## 12. Cross-References

- `docs/TECHNICAL_ARCHITECTURE.md` — consolidated platform technical architecture
- `docs/BOOKING_STATE_MACHINE.md` — booking lifecycle and transitions
- `docs/PAYMENT_AND_REFUND_FLOW.md` — payment, webhook, reconciliation, refunds
- `docs/NOTIFICATION_AND_E_VOUCHER.md` — notifications and e-voucher
- `docs/PRODUCT_DATA_MODEL.md`, `docs/DATABASE_SCHEMA.md` — data model
- `docs/ADMIN_OPERATIONS_WORKFLOW.md`, `docs/THREAT_MODEL.md`
- `docs/DECISION_LOG.md` — AD-13..AD-20, D20–D34
