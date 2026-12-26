# Threat Model — BaliGO Platform

> BGO-ARCH-01 deliverable. Security threat model for the full booking, payment, admin, notification, and
> e-voucher platform.
> **Status**: BASELINE MODEL — controls to be implemented and verified in Sprints 7–17; see `docs/SECURITY_STANDARDS.md`.

## 1. Assets to Protect

| Asset | Sensitivity | Impact if compromised |
|-------|-------------|-----------------------|
| Customer PII (name, email, phone, pickup address) | High | Privacy breach, phishing, reputational/legal harm |
| Booking records & status history | High | Fraud, disputes, operational confusion |
| Payment data / gateway credentials | Critical | Financial loss, unauthorized refunds/charges |
| Admin accounts/sessions | Critical | Full platform compromise |
| Voucher tokens/QR | Medium-High | Free service redemption, fraud |
| Product commercial data & supplier terms | Medium | Price manipulation, supplier relationship damage |
| Availability/capacity data | Medium | Overselling, operational failure |
| Audit logs | High | Covering tracks; integrity required |
| Site availability & SEO reputation | Medium | Revenue loss, phishing/SEO spam abuse |

## 2. Actors & Trust Boundaries

| Actor | Trust | Notes |
|-------|-------|-------|
| Anonymous guest/browser | Untrusted | All input validated server-side; rate-limited |
| Booking guest (reference + email/token) | Low trust | Can only access own booking via possession+verification |
| Admin staff (authenticated + MFA) | Trusted per role | Least privilege, audited, session protected |
| Payment gateway (Midtrans) | External trusted via signature | Webhook verified cryptographically; status API double-check |
| Email provider (Resend) | External processor | Receives recipient + notification content only; webhook signed/verified |
| Cloudflare / Supabase platforms | Infrastructure processors | Least-privilege keys, isolated environments |
| Search engines/crawlers | Public | Only published content exposed |
| Malicious actor/bot | Untrusted | Spam, enumeration, credential stuffing, payment fraud |

**Trust boundaries**: browser ↔ Cloudflare edge/Pages Functions; Pages Functions ↔ Supabase; Supabase ↔
gateway/email; public ↔ admin `/admin`; guest booking page ↔ other guests' data.

## 3. Threat Catalog (STRIDE-oriented)

### 3.1 Spoofing & Authentication
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-AUTH-01 | Admin credential stuffing/brute force | Medium | Critical | MFA mandatory, strong password policy, rate limiting + lockout/backoff, Cloudflare WAF, CAPTCHA after failures, login audit alerts |
| T-AUTH-02 | Session hijack/fixation | Low-Med | Critical | HttpOnly/Secure/SameSite cookies, server-side session validation, idle timeout, rotate on login, no tokens in URLs/localStorage |
| T-AUTH-03 | Phishing of admin/guest | Medium | High | Staff training, verified business channels, DMARC/SPF/DKIM, no credentials via email/WhatsApp, unambiguous sender identity |
| T-AUTH-04 | Forged payment webhook | Medium | Critical | Signature verification (SHA-512, constant-time compare) before processing; unknown orders rejected; IP/log alerts; status API confirmation for paid |
| T-AUTH-05 | Spoofed email/WhatsApp inquiry | Medium | Low-Med | Provider domain auth, reply-to monitoring, never act on payment changes from unverified channel |

### 3.2 Tampering
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-TAMP-01 | Client tampers price/participants/total | High | Critical | Server recomputes quote from DB; booking stores server snapshot; gateway amount from server only |
| T-TAMP-02 | Booking status changed via direct client API | Medium | High | No client status writes; RPC-only transitions with guard checks; RLS deny direct table writes; role checks |
| T-TAMP-03 | Capacity/oversell manipulation | Medium | High | Row-locked capacity transactions, invariants in DB, admin overrides audited |
| T-TAMP-04 | Refund amount/duplicate refund tampering | Medium | Critical | Server computes refund from policy snapshot; sum check ≤ captured; idempotency keys; finance role + audit |
| T-TAMP-05 | XSS via product/user content | Medium | High | Sanitize rich text server-side (allowlist), React escaping, strict CSP, no `dangerouslySetInnerHTML` unescaped |
| T-TAMP-06 | SQL injection | Low | Critical | Parameterized queries via Supabase/PostgREST; RPC args typed; no dynamic SQL concatenation |
| T-TAMP-07 | Voucher content/QR tampering | Low | Medium | Signed/unguessable token; payload stored server-side; verification reads DB, not QR data |

### 3.3 Repudiation
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-REP-01 | Admin denies approving/cancelling/refunding | Low | High | Append-only audit logs + status history with actor/IP/time; no delete policies |
| T-REP-02 | Guest denies cancellation request | Medium | Low | Written record of requests (inquiries/notes) + status history |
| T-REP-03 | Log tampering | Low | High | Append-only tables, restricted delete/update, backups, central logs |

### 3.4 Information Disclosure
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-INFO-01 | IDOR on booking/voucher/status pages | Medium | High | Unguessable tokens for vouchers; booking access requires reference+email or signed token; authorization checks; rate limiting; no sequential IDs |
| T-INFO-02 | Booking reference enumeration on lookup/verify | Medium | Medium | High entropy references + rate limiting/CAPTCHA + generic error messages |
| T-INFO-03 | Service-role/API keys leaked to browser | Low | Critical | Server-only env vars; secret scanning; no `PUBLIC_` secrets; CSP; code review; rotate on suspicion |
| T-INFO-04 | PII in logs/analytics/emails | Medium | Medium | Redact/mask PII in logs; cookieless analytics; minimal email content; no PII on public verify page |
| T-INFO-05 | Supplier internal data exposed publicly | Low | Medium | Separate internal tables/views; public DTO allowlist; RLS; review public API responses |
| T-INFO-06 | Exposed admin routes/source maps | Low | Medium | Auth on all `/admin/*`, noindex/robots + Access/WAF, no sensitive source maps, least-privilege builds |
| T-INFO-07 | Backup/snapshot leak | Low | High | Encrypted backups, restricted access, separate staging/prod credentials |

### 3.5 Denial of Service & Abuse
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-DOS-01 | Booking spam / fake requests | High | Medium | Cloudflare Turnstile, rate limits per IP/session, booking creation throttles, email verification for repeat abuse, admin queue |
| T-DOS-02 | Inquiry/contact spam | High | Low-Med | Turnstile + rate limit + honeypot; admin inbox filtering |
| T-DOS-03 | Payment attempt spamming | Medium | Medium | Max 3 attempts/booking + rate limits; deadline; gateway-side limits |
| T-DOS-04 | Traffic flood / cost abuse | Medium | Medium | Cloudflare WAF/rate limiting, caching, Supabase/db connection limits, budget alerts |
| T-DOS-05 | Email sending abuse (bombing) | Medium | Medium | Per-recipient/rate limits on resend; CSV/export restrictions; staff-only resend |

### 3.6 Elevation of Privilege
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-EOP-01 | Content/support user performs admin/finance actions | Low | High | Server-side permission checks on every RPC/route; RLS role mapping; UAT negative tests |
| T-EOP-02 | Privilege escalation via profile/role field update | Low | Critical | Role changes only via Owner-only RPC; JWT claims not trusted alone; DB lookup of active admin |
| T-EOP-03 | Deactivated admin retains access | Low | High | `is_active` checked on every request + session revocation; audit |
| T-EOP-04 | SSRF via image import/webhooks | Low | Medium | No arbitrary URL fetching; uploads only via validated direct upload; allowlist provider hosts |

### 3.7 Business Logic / Domain-Specific
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-BIZ-01 | Payment accepted without verified availability | Medium | High | State machine guard: payment only from `APPROVED_AWAITING_PAYMENT`; admin approval required (T2) |
| T-BIZ-02 | Late payment after expiry auto-confirms | Medium | High | Expiry state terminal; late pay recorded and refunded; reconciliation job alerts |
| T-BIZ-03 | Double confirmation / double voucher / double email | Medium | Medium | Row locks + unique constraints (`booking_id`, event_key) + idempotency keys |
| T-BIZ-04 | Voucher reused or redeemed twice | Medium | Medium | Single ACTIVE voucher, redeem idempotent with state guard, staff auth, audit |
| T-BIZ-05 | Refund fraud / refund without cancellation | Low | High | Refund requires cancellation/exception workflow, permission, gateway verification, ledger checks |
| T-BIZ-06 | Product published without verification/approval | Medium | High | Lifecycle state machine + role gates; publish checklist; audit; no direct DB status edits |
| T-BIZ-07 | Fake/non-functional inquiry CTA | Low | Medium | Inquiries persisted + outbox verified; E2E test ensures delivery |
| T-BIZ-08 | Duplicate booking by double-click | High | Low | Idempotency key on submission; UI disabled state; same key returns same booking |

### 3.8 Supply Chain & Platform
| ID | Threat | Likelihood | Impact | Mitigations |
|----|--------|-----------|--------|-------------|
| T-SC-01 | Vulnerable dependency | Medium | High | `npm audit` review, Dependabot/renovate, no secrets in client, lockfile, minimize deps, planned upgrades |
| T-SC-02 | Compromised third-party script | Low | High | Minimal third-party scripts; CSP allowlist; no analytics scripts from unknown vendors; SRI where applicable |
| T-SC-03 | Misconfigured RLS/Storage bucket | Medium | Critical | RLS tests in CI against staging; bucket policies reviewed; private-by-default; security checklist before launch |
| T-SC-04 | Preview/staging indexed or public with prod data | Medium | Medium | noindex headers, Cloudflare Access/password on staging, separate Supabase projects/keys, no production data in staging |

## 4. Security Requirements Traceability (to standards/sprints)

| Area | Required control | Verification sprint |
|------|------------------|---------------------|
| Auth/MFA/RBAC | Supabase Auth + TOTP + role checks + RLS test matrix | Sprint 7, 15 |
| Input validation | Server schemas, sanitization, parameterized DB calls | Sprints 7–14 |
| Rate limiting/anti-abuse | Turnstile, Cloudflare rate rules, app limits | Sprint 15 |
| Payment security | Webhook signature, amount validation, idempotency, reconciliation | Sprint 12, 15 |
| Secrets | Server-only env vars, rotation, no secrets in repo/client | Sprints 7, 15 |
| CSP/headers | Hash (static) + nonce (SSR) CSP; security headers on SSR routes | Sprints 7, 15 |
| Audit | Append-only audit/status/history; admin action logging | Sprint 8 onward |
| Backup/restore | PITR + logical export + restore drill | Sprint 15 |
| Privacy/retention | Privacy policy, consent, retention jobs, DSAR process | Sprint 15 |
| Monitoring/incident | Alerts, logs, incident runbook, contact owner | Sprint 17 |

## 5. Residual Risks & Accepted Constraints

- Small admin team means phishing/credential compromise remains a top human risk — mitigated by mandatory MFA,
  DMARC, training, and audit reviews.
- Payment gateway and Supabase/Cloudflare are third-party processors; their outages are handled via documented
  runbooks, not eliminated.
- Manual refund execution may be required if gateway refund API unavailable; mitigated by finance verification
  and proof storage.
- No real-time supplier API means availability depends on admin accuracy; mitigated by SLAs, calendar discipline,
  and booking verification before payment.
- Automated WhatsApp is deferred; phishing risk via WhatsApp channel is managed by staff training and verified
  business number.

## 6. Review Cadence

- Threat model reviewed at each major sprint that changes trust boundaries (Sprints 7, 11, 12, 13, 15) and before
  production launch.
- Security findings tracked with owner, severity, due date; launch blocked on open Critical/High findings.

## 7. Cross-References

- `docs/SECURITY_STANDARDS.md` — concrete standards/controls
- `docs/BOOKING_COMMERCE_ARCHITECTURE.md` — architecture & trust boundaries
- `docs/PAYMENT_AND_REFUND_FLOW.md` — payment controls
- `docs/QA_CHECKLIST.md` — security test checklist
- `docs/DECISION_LOG.md` — security-related decisions
