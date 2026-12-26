# Security Standards — BaliGO Full Platform

> BGO-ARCH-01 consolidated security standards. Supersedes the "static-only MVP" security document; retains
> existing CSP/header work and extends it to registration, payments, admin, customer data, and vouchers.
> **Status**: TARGET STANDARDS for Sprints 7–18; current static-site controls remain active until replaced.
> Companion documents: `docs/THREAT_MODEL.md`, `docs/BOOKING_STATE_MACHINE.md`, `docs/PAYMENT_AND_REFUND_FLOW.md`.

## 1. Security Principles

- Default deny; least privilege; defense in depth (server checks + RLS + DB constraints).
- Never trust client input for price, availability, role, or payment status.
- Secrets server-only; no secret ever in browser bundles, repository, logs, or emails.
- All privileged actions authenticated, authorized, and audited.
- Collect minimum PII required to deliver the booking; protect it as sensitive data.
- Security tests are part of CI and launch gates, not optional.

## 2. Authentication & Session Management

### 2.1 Admin authentication (D25)
- Supabase Auth email + password with strong password policy (min 12 chars, breach-list check where available);
  no self-signup — accounts provisioned by Owner.
- **Mandatory TOTP MFA** for all admin roles before access; enforce at session validation (AAL2).
- Sessions stored in `HttpOnly`, `Secure`, `SameSite=Lax` cookies via `@supabase/ssr`; never in localStorage.
- Idle timeout (e.g., 60 minutes, configurable) and absolute session lifetime (e.g., 12 hours); re-auth required
  for sensitive finance actions (refund approval) — recommend step-up confirmation.
- Login rate limiting/backoff, failed-attempt logging, alert on repeated failures; no user enumeration in errors.
- Deactivating an admin (`is_active=false`) blocks access immediately on next request (DB check, not only JWT).
- Role changes via Owner-only audited RPC; single role per user; test accounts disabled before production.

### 2.2 Customer/guest access
- Launch model: **no customer passwords/accounts** (D26). Guest booking access via:
  booking reference + matching email (rate-limited, generic errors), or a high-entropy access token emailed to the
  booking email (hashed at rest).
- Public voucher verification uses unguessable token; treats URL as bearer secret (noindex, no-store, rate-limited).
- Future customer accounts (if approved) must use email OTP/magic link or OAuth with MFA optional; never reuse
  admin auth domain/permissions.

### 2.3 Service & machine identities
- Supabase service-role key used only in server runtime (Cloudflare encrypted env vars), never exposed to client.
- Separate keys per environment (local/staging/production); rotation procedure documented; rotate on staff
  departure or suspected exposure.
- Webhook endpoints authenticated by cryptographic signature, not by shared URL secrecy.

## 3. Transport, Headers & Content Security Policy

### 3.1 Baseline (retained)
- HTTPS everywhere; HSTS `max-age=31536000; includeSubDomains` (prerequisites: all subdomains HTTPS before
  production; `preload` deliberately not sent).
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`,
  `Permissions-Policy` updated for payment needs (review `payment` directive for Midtrans Snap; keep camera/mic
  disabled unless a feature requires it).
- `/sw.js` and `/manifest.json`: `Cache-Control: public, max-age=0, must-revalidate`.
- Static pages: build-time CSP hash injection (`scripts/update-csp-hashes.mjs`) retained.

### 3.2 Platform/SSR CSP rules
- Cloudflare Pages `_headers` applies only to static assets; **SSR responses must set security headers in Astro
  middleware / Pages Functions**.
- SSR CSP uses per-request nonces (or strict dynamic + hashes) for inline scripts; **no `unsafe-inline`**,
  no `unsafe-eval`.
- Minimal allowlist: `connect-src` includes `'self'` + Supabase project URL + Midtrans required endpoints;
  `frame-src`/`img-src`/`script-src` allow only required Midtrans Snap/Supabase Storage hosts. Re-audit with the
  browser CSP harness after each provider change; CSP violations fail QA.
- Private routes (`/admin/*`, `/booking/*`, `/trips/*`, `/voucher/*`, `/api/*`) send `Cache-Control: no-store`
  and appropriate `X-Robots-Tag: noindex` in addition to meta noindex.
- HSTS/CSP/headers verified on production responses in Sprint 18 smoke tests.

## 4. Authorization & Row-Level Security

- RBAC roles: `OWNER`, `ADMIN`, `OPERATIONS`, `FINANCE`, `CONTENT`, `SUPPORT` (see `ADMIN_OPERATIONS_WORKFLOW.md`).
- Every server route and RPC performs an explicit permission check (`has_permission`) — UI hiding is never the
  control.
- PostgreSQL RLS enabled on all tables, default deny; direct table writes revoked from `anon`/`authenticated`;
  state changes only through `SECURITY DEFINER` RPCs with `auth.uid()`/role validation.
- `auth.role()='service_role'` usage restricted to server routes that have already validated business context
  (webhook signature, guest token, etc.); never pass service client to client-side code.
- Automated RLS test matrix runs in CI/staging before release; adding a table requires a policy review.

## 5. Input Validation & Application Security (OWASP-aligned)

| Control | Standard |
|---------|----------|
| Validation | Server-side schema validation (zod or SQL constraints) on every request; allowlist types; reject unknown fields |
| Output encoding | React/Astro escaping; rich text sanitized server-side with allowlist; no unescaped `dangerouslySetInnerHTML` |
| SQL injection | Parameterized Supabase/PostgREST queries and typed RPC args; no string-built SQL |
| CSRF | Same-origin server actions; `SameSite=Lax/Strict` cookies; origin/referer check on state-changing requests; webhook signature verification |
| XSS | Strict CSP; sanitized content; no user-controlled HTML in emails/vouchers except escaped templates |
| SSRF | No server-side fetch of arbitrary user URLs; image uploads only via direct validated upload (not URL import) |
| File upload | MIME magic-byte + extension + size checks; re-encode/strip EXIF; private bucket for vouchers; random storage paths |
| Open redirect | Only internal redirect allowlist; validate return paths |
| Race conditions | Row locks + unique constraints on capacity, payment, voucher, refund operations |
| Error handling | Generic user-facing errors; detailed server logs with request ID; no stack traces/secrets in responses |
| Rate limiting | Cloudflare WAF/rate rules + app-level limits on booking, inquiry, login, voucher verify, payment attempts; Cloudflare Turnstile on public forms |
| Dependencies | Lockfile, `npm audit` review each sprint, minimize third-party scripts, no unknown analytics |

## 6. Payment Security

- Gateway server key and webhook secret in server-only environment variables.
- Webhook: capture raw body; verify signature (SHA-512 constant-time compare) before parsing/acting; reject unknown
  order IDs; validate amount/currency; idempotent event storage; transaction-wrapped state updates.
- Never trust browser redirect/status parameters; confirmation only after verified webhook or server-side status API.
- Server creates gateway transactions with amount from DB snapshot; client cannot set amount.
- Refunds: finance/owner permission, policy-derived amount, DB constraint `refunded ≤ captured`, idempotency key,
  provider verification or recorded manual transfer proof, audit log.
- Daily reconciliation + exception queue alerts; late/duplicate/mismatched payments handled per state machine §5.4.
- CSP allowlist minimal; `Permissions-Policy` reviewed; no card data touches BaliGO servers (hosted checkout keeps
  PCI scope reduced).

## 7. Secrets Management

- Cloudflare Pages encrypted environment variables (separate production/preview) for server runtime;
  Supabase project keys; Midtrans server key; Resend API key; webhook secrets; access tokens.
- Local development uses `.env.local` untracked + `.env.example` with placeholders only.
- Never commit secrets; enable secret scanning/pre-commit checks; rotate immediately on exposure; document
  rotation steps in ops runbook.
- No secrets in build output/client bundles — CI check scans `dist/` for known secret patterns/variable names.

## 8. Data Protection & Privacy

- Collect only necessary guest data: name, email, WhatsApp/phone (if supplied), pickup address (if transfer),
  participant details required by supplier, country/notes optional.
- PII access restricted by role; support views masked; exports restricted/audited; no PII in analytics URLs/logs.
- Encryption in transit (TLS) and at rest (Supabase managed); private voucher bucket; signed/authorized access.
- Privacy Policy (`M5`) and Terms (`M6`) must be approved and published **before** collecting real customer data
  on production (launch blocker); handle consent for optional marketing only.
- Legal basis/retention per Owner/legal (D33/M28): financial records retained per tax law; inquiries 12 months
  default; anonymization/deletion jobs; documented DSAR/correction/deletion process.
- Data processors documented (Supabase, Cloudflare, Midtrans, Resend); cross-border transfer disclosure in policy;
  Indonesian UU PDP and applicable GDPR-like obligations assessed by legal counsel.
- Breach/incident response: detect → contain → assess → notify Owner/legal → regulatory/customer notification if
  required → post-incident review. Preserve logs/evidence; no public disclosure without Owner/legal approval.
- Backups: **D30 Owner Approved baseline** (PITR, weekly encrypted logical export, RPO ≤15 min / RTO ≤4 h
  objectives). Under the **FREE-TIER-FIRST** initial staging baseline, **Supabase Free has no automatic backups or
  PITR**; weekly encrypted logical export is mandatory within Free limits; database dumps do not include Storage
  objects. RPO/RTO are **not achieved or guaranteed on Free** — they require an approved paid upgrade and restore
  testing. Restore drill planned Sprint 15/17 and before production launch. Access restricted (`docs/SPRINT7_FREE_TIER_BASELINE.md` §3).

## 9. Audit Logging & Monitoring

- Append-only logs: `audit_logs`, `booking_status_history`, `payment_events`, `voucher_events`, `product_version_events`.
- Log admin logins/failures, role changes, product verification/approval/publish, booking approve/reject/cancel,
  refund approve/reject/complete, settings changes, voucher resend/reissue/redeem, data exports.
- Include actor, action, entity, before/after (where safe), IP, user-agent, request ID, timestamp (UTC).
- Logs exclude secrets, full card data, and unnecessary PII; PII masked where logged.
- Monitoring/alerts: payment exceptions, webhook signature failures, notification failures, failed jobs, auth
  anomalies, error-rate spikes, uptime; alert routing to Owner/admin on-call (D31).
- Retention: audit logs ≥2 years, financial records ≥7 years (Owner/legal confirm D33).

## 10. PWA, Caching & Edge

- Service worker caches public static assets/pages only; never `/admin/*`, `/api/*`, `/booking/*`, `/trips/*`,
  `/voucher/*`, authenticated HTML; bump `CACHE_NAME` on releases with precache changes.
- Public SSR CDN caching: explicit cache keys/timeouts; purge on publish/unpublish; never cache personalized/PII
  responses; `Vary`/cookies handled correctly.
- Staging/preview deployments: Cloudflare Access/password + noindex + separate data/keys; never public.
- WAF/rate limiting rules on `/api/*` (especially webhooks, booking, inquiry, login); Turnstile on public forms.

## 11. Secure Development & Change Management

- Branch/PR review required; no direct production DB edits; all schema changes via migrations reviewed and
  tested on staging first.
- CI gates: lint, tsc, build, SEO audit, migration apply, RLS/security tests (as added), secret scan.
- Dependency updates reviewed each sprint; major upgrades planned outside launch freeze; `npm audit` disposition
  recorded.
- Production access limited to Owner/Architect; least-privilege dashboards; break-glass procedure documented.
- Threat model reviewed when trust boundaries change (Sprints 7, 11, 12, 13, 15) and before launch.

## 12. Accessibility & Performance (security-adjacent quality standards retained)

- WCAG 2.2 AA (D16): keyboard operation, focus visibility, labels, error identification, contrast, 200% zoom,
  reduced motion; tested on public, booking, and admin flows.
- Core Web Vitals: LCP ≤2.5s, CLS ≤0.1, INP ≤200ms (Rule 13); prioritize LCP image (do not blindly lazy-load hero).
- 44px touch targets (AD-12); accessible errors on booking/payment forms.

## 13. Verification & Sign-Off (per sprint + launch)

- [ ] Auth/MFA/RBAC negative tests pass (Sprint 7, 15)
- [ ] RLS matrix passes; no anon access to internal tables (Sprint 7, 15)
- [ ] No secrets in repository/client build (every sprint/CI)
- [ ] Webhook signature/idempotency/amount tests pass (Sprint 12, 15)
- [ ] CSP + security headers verified on static and SSR routes (Sprint 15, 18)
- [ ] Rate limiting/Turnstile active on public forms and login (Sprint 15)
- [ ] Backup restore drill recorded (Sprint 15, 17)
- [ ] Privacy Policy/Terms approved and published before production data collection (Sprint 15–16)
- [ ] Incident response runbook and contacts confirmed (Sprint 15, 17)
- [ ] No open Critical/High threat items at launch gate (Sprint 17–18)

## 14. Decisions Requiring Confirmation

- [x] D25 admin auth/MFA model — **Owner Approved** (Supabase Auth + TOTP MFA + RBAC + RLS)
- [ ] D27 refund threshold / step-up approval
- [x] D30 backup plan/PITR/RPO-RTO — **Owner Approved** architecture baseline; **Free Tier has no automatic backups/PITR**; weekly encrypted logical export mandatory; PITR/daily backups require paid upgrade + explicit Owner approval; RPO/RTO not achieved/guaranteed on Free
- [ ] D31 monitoring/analytics tools
- [ ] D33/M28 retention and privacy process; legal review of Privacy Policy/Terms (M5/M6)
- [x] **M31 FREE-TIER-FIRST** cost strategy — **Owner Approved** (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free/CI baseline; final Free Tier service setup and any paid upgrade require explicit Owner approval); limits/triggers/process in `docs/SPRINT7_FREE_TIER_BASELINE.md`
- [ ] Whether to commission an independent penetration test before production launch (recommended)

## 15. Cross-References

- `docs/THREAT_MODEL.md` — threats and mitigations
- `docs/PAYMENT_AND_REFUND_FLOW.md` — payment controls detail
- `docs/ADMIN_OPERATIONS_WORKFLOW.md` — RBAC and operational procedures
- `docs/DATABASE_SCHEMA.md` — RLS/logging schema
- `docs/QA_CHECKLIST.md` — security verification checklist
- `docs/LAUNCH_READINESS.md` — launch gate security requirements
- `docs/SPRINT7_FREE_TIER_BASELINE.md` — Free Tier limits, backup limitations, upgrade triggers/approval process
