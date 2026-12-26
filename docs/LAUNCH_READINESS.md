# Launch Readiness — BaliGO Full Platform Production Launch

> BGO-ARCH-01 consolidated launch gate. Supersedes the Sprint 6 pre-launch static-site launch package as the
> active launch track (AD-20). The previous LR-01..LR-24 package is retained as historical input in git history;
> its sample-catalog/pre-launch-preview options are withdrawn.
> **Status**: PLANNING — no deployment, merge, preview publication, or production configuration performed.

## 1. Launch Policy (AD-20)

- **One production launch** of the complete platform (discovery + booking + payment + admin + notifications +
  e-voucher) at `https://baligo.tours`.
- **No public pre-launch / preview / soft-launch website** with placeholder commercial products. The existing
  static site is the UI/SEO foundation only and is not publicly deployed as an interim commercial site.
- Internal environments: local + protected staging (Cloudflare Access/password, `noindex`, separate Supabase
  project, Midtrans sandbox, test data) — never indexed, never public commercial.
- Testing/residual QA proceeds alongside development; the launch gate is strict at Sprint 18 (Owner + Architect).
- Only approved, operationally verified, real products from the catalog may be published (AD-14/AD-19).

## 2. Launch Gate Prerequisites

### A. Business & Content (Owner)
| # | Requirement | Status | Owner action |
|---|-------------|--------|--------------|
| LR-A1 | Final product catalog: operationally verified + Owner approved; complete descriptions, images with rights, itineraries, durations, prices, inclusions/exclusions, meeting/pickup, availability rules, cancellation policy (M24/M25/M34) | Pending | Owner/suppliers |
| LR-A2 | Supplier/operator records verified (internal) | Pending | Owner |
| LR-A3 | Working contact channels live: business WhatsApp number, business email, support hours, address (M22/M3/D32) | Pending | Owner |
| LR-A4 | Privacy Policy approved/published (M5) — **mandatory** before collecting PII | Pending | Owner/legal |
| LR-A5 | Terms of Service incl. booking/payment/cancellation/refund terms approved/published (M6/M21) | Pending | Owner/legal |
| LR-A6 | Cancellation/refund/reschedule policy finalized (D28/M21) and reflected in checkout/voucher/legal | Pending | Owner/legal |
| LR-A7 | Legal registration/tourism licences & trademark status documented as required (M13/M14) | Pending | Owner/legal |
| LR-A8 | Brand assets: logo, og:image, PWA icons, final palette approval (M8/M9/M16) | Pending | Owner |
| LR-A9 | FAQ/final static copy approved (M1/M4/M7/M11) | Pending | Owner |
| LR-A10 | Tax/receipt rules confirmed (M23/D35) | Pending | Owner/accountant |
| LR-A11 | Voucher/notification template copy approved (M29/D29) | Pending | Owner |
| LR-A12 | Product publication approval recorded for every published item | Pending | Owner |

### B. Commerce & Payments
| # | Requirement | Status | Owner action |
|---|-------------|--------|--------------|
| LR-B1 | Midtrans merchant account live, KYC approved, production keys in Owner custody (M19/D22) | Pending | Owner |
| LR-B2 | Payment policy configured: full/deposit, deadline, retry limit, accepted methods (D27/M20) | Pending | Owner |
| LR-B3 | Refund approval threshold & goodwill policy configured (M27) | Pending | Owner |
| LR-B4 | Production live verification: small real payment confirmed, receipt/voucher delivered, live refund tested and reconciled | Pending | Sprint 18 |
| LR-B5 | Reconciliation/exception workflow operational; daily finance checklist assigned | Pending | Owner/Finance |

### C. Infrastructure & Security
| # | Requirement | Status | Owner action |
|---|-------------|--------|--------------|
| LR-C1 | Production Supabase project (region Singapore, Pro plan, backups/PITR) with migrations applied; staging separate | Pending — production requires paid-upgrade decision + separate Owner authorization (Sprint 7 staging baseline is Supabase Free under FREE-TIER-FIRST; Free not production-approved) | Owner approval + Architect/eng |
| LR-C2 | Cloudflare Pages production project, custom domain `baligo.tours`, DNS/HTTPS/HSTS, WAF/Turnstile | Pending | Owner dashboard + eng |
| LR-C3 | Production secrets configured (Supabase service role, Midtrans server key/webhook secret, Resend key, DNS records) — server-only, owner custody | Pending | Owner + eng |
| LR-C4 | Admin accounts provisioned with MFA (M26); least-privilege roles; test accounts disabled | Pending | Owner |
| LR-C5 | CSP/security headers verified on production (static + SSR); no CSP violations | Pending | Sprint 18 |
| LR-C6 | Backup restore drill passed; RPO/RTO recorded (D30) | Pending — requires paid upgrade (PITR/daily backups not on Free) + restore evidence; RPO/RTO not achieved/guaranteed on Free Tier | Sprint 15/17 |
| LR-C7 | No open Critical/High security findings; threat-model controls verified (`THREAT_MODEL.md`) | Pending | Sprint 15/17 |
| LR-C8 | Privacy/retention/DSAR process documented and live (D33/M28) | Pending | Owner/legal |
| LR-C9 | Incident response runbook, contacts, rollback procedure confirmed | Pending | Sprint 15/17 |
| LR-C10 | Independent penetration test (recommended, pending Owner approval) | Optional | Owner |

### D. SEO, Analytics & Discovery
| # | Requirement | Status | Owner action |
|---|-------------|--------|--------------|
| LR-D1 | Production-bound build passes SEO audit (metadata/canonical/structured data/sitemap/links) | Pending | Sprint 16 |
| LR-D2 | Only indexable approved content in sitemap; private/transactional routes noindex + robots rules correct | Pending | Sprint 16 |
| LR-D3 | Google Search Console + Bing verified; sitemap submitted | Pending | Sprint 16/18 |
| LR-D4 | Analytics configured per approved privacy stance (D31) | Pending | Owner + eng |
| LR-D5 | Redirects/404/410 policy verified; no placeholder content | Pending | Sprint 16/17 |
| LR-D6 | Core Web Vitals lab targets met on key templates; field monitoring post-launch | Pending | Sprint 17 |

### E. Operations & QA
| # | Requirement | Status | Owner action |
|---|-------------|--------|--------------|
| LR-E1 | All Sprint 7–17 acceptance criteria met with evidence in `QA_CHECKLIST.md` | Pending | Sprint 17 |
| LR-E2 | E2E sandbox suite passes all states incl. failure/refund/late payment | Pending | Sprint 17 |
| LR-E3 | Cross-browser/device + WCAG 2.2 AA manual QA passed | Pending | Sprint 17 |
| LR-E4 | Admin/Ops/Finance/Support UAT completed and signed off | Pending | Owner/staff |
| LR-E5 | SOP training delivered; escalation matrix confirmed; support hours defined | Pending | Owner |
| LR-E6 | Go-live rehearsal completed; rollback plan validated | Pending | Sprint 17 |

### F. Authorization & Governance
| # | Requirement | Status | Owner action |
|---|-------------|--------|--------------|
| LR-F1 | Architecture baseline D20/D21/D25/D30/D34 Owner Approved (recorded BGO-S7-DOCSYNC-01); **M31 FREE-TIER-FIRST strategy Owner Approved** (final Free service setup/paid upgrades require explicit Owner approval; no paid plan approved); remaining decisions D22/D23/D24/D26–D29/D31–D33/D35 pending; M26/G3/G4 open | D20/D21/D25/D30/D34 Approved; M31 strategy approved; remaining pending | Owner |
| LR-F2 | Owner authorization to begin Sprint 7 (BUILD MODE) — **NOT AUTHORIZED**; local + protected Free Tier staging only after final service setup approval, production excluded | Pending | Owner |
| LR-F3 | Production launch authorization (Owner + Architect per AGENTS.md gate) written in DECISION_LOG | Pending | Owner + Architect |
| LR-F4 | No unresolved scope conflicts with AD-1..AD-21 | Pending | Architect review |

## 3. Go-Live Sequence (Sprint 18)

1. Freeze code/content; final CI green; production-bound SEO audit green.
2. Provision/verify production env vars & secrets; production Supabase migrations applied; backup confirmed.
3. Deploy production build to Cloudflare Pages (merge approved changes to `main` — Owner authorization).
4. Configure/verify custom domain, HTTPS/HSTS, WAF/Turnstile, headers/CSP.
5. Publish approved catalog/content through the admin workflow (only verified + Owner-approved products).
6. Run production smoke tests (below), including one real small-value payment + refund.
7. Verify emails deliver (inbox not spam; SPF/DKIM/DMARC), voucher verifies/redeems.
8. Verify Search Console/analytics/monitoring/alerts; confirm on-call/rollback owner.
9. Record launch evidence and written Owner + Architect sign-off in `DECISION_LOG.md`.
10. Announce launch; begin hypercare window (daily review for first 2 weeks).

## 4. Production Smoke Test Checklist (execute and record evidence)

- [ ] `curl -sI https://baligo.tours/` → 200; CSP/security headers present (static AND SSR route)
- [ ] Home, tours listing, one product, one category, contact, about render on mobile + desktop
- [ ] Booking request submitted → reference returned → admin sees it in queue
- [ ] Admin approves → guest receives payment email with correct amount/deadline/link
- [ ] Live small-value payment via Midtrans succeeds → webhook verified → booking CONFIRMED
- [ ] Confirmation + receipt + e-voucher email received; voucher verifies and redeems; second redeem rejected
- [ ] Live refund processed and reconciled; booking REFUNDED; voucher cancelled; email received
- [ ] Invalid webhook/replay rejected or no-op (test safely in staging; production log check)
- [ ] Admin MFA login; role permission spot checks; audit log entries created
- [ ] Unpublished/unknown product URL → 404/410; never indexed
- [ ] `/sitemap-index.xml`, `/robots.txt`, GSC verification; noindex on private routes
- [ ] Monitoring/alert test; backup/PITR active
- [ ] Rollback procedure confirmed (Cloudflare deployment rollback + DB migration rollback plan)

## 5. Rollback & Incident Readiness

- **Code rollback**: Cloudflare Pages deployment rollback to previous verified deployment; database migrations
  are forward-compatible (expand/contract) so app rollback remains safe.
- **Data recovery**: Supabase PITR/daily backup restore per RTO/RTO; restore drill evidence required pre-launch.
- **Payment incident**: pause booking/payment via feature flag/setting if gateway compromised/failing; keep
  existing confirmed bookings supported manually; communicate via email/WhatsApp; reconcile after recovery.
- **Email incident**: outbox persists; admin can resend; use WhatsApp/phone fallback for urgent confirmed bookings.
- **Security incident**: follow `THREAT_MODEL.md`/`SECURITY_STANDARDS.md` incident response; preserve logs;
  Owner/legal notification obligations.

## 6. Post-Launch Hypercare (first 2 weeks)

- Daily review: new bookings/approvals SLA, payment exceptions, notification failures, refunds, uptime/errors.
- Search Console coverage/errors; analytics sanity; Core Web Vitals field data accumulation.
- Owner/content fixes through normal publish workflow; no direct production DB edits.
- Weekly go/no-go review to exit hypercare; incident log reviewed; backlog prioritized.

## 7. Decisions Requiring Confirmation

All items in Section 2 pending; specifically launch-blocking Owner actions: LR-A1..A9, LR-B1..B5, LR-C1..C4/C7..C9,
LR-E4/E5, LR-F1..F3. Owner decisions: D20/D21/D25/D30/D34 Owner Approved; **M31 FREE-TIER-FIRST strategy approved**
(Sprint 7 staging baseline Supabase Free + Cloudflare Pages Free + GitHub Free/CI; Free Tier limitations in
`docs/SPRINT7_FREE_TIER_BASELINE.md`; final Free service setup and any paid upgrade require explicit Owner approval;
no paid plan approved; production requires paid-upgrade decision); pending D22/D23/D24/D26–D29/D31–D33/D35; gates
M26/G3/G4 remain OPEN; BUILD MODE NOT AUTHORIZED.

## 8. Cross-References

- `docs/SPRINT_PLAN.md` (Sprints 17–18), `docs/ACCEPTANCE_CRITERIA.md`, `docs/QA_CHECKLIST.md`
- `docs/SECURITY_STANDARDS.md`, `docs/THREAT_MODEL.md`
- `docs/SEO_STANDARDS.md`, `docs/PRODUCT_DATA_MODEL.md`, `docs/BOOKING_STATE_MACHINE.md`
- `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md`, `docs/ADMIN_OPERATIONS_WORKFLOW.md`
- `docs/DECISION_LOG.md`, `docs/MISSING_INFO_ASSUMPTIONS.md`
