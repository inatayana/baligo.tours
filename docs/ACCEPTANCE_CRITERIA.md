# Acceptance Criteria — BaliGO Full Platform

> BGO-ARCH-01 consolidated acceptance criteria. Historical Sprint 0–6 criteria are retained in summary; active
> criteria cover the full platform roadmap (Sprints 7–18).
> Format: **Given [context], When [action], Then [expected outcome].** All criteria in a sprint must pass for
> the sprint to be complete.

## 1. Historical Sprints 0–6 (Completed / Superseded Launch Track)

Sprint 0–5 criteria were completed per `docs/QA_CHECKLIST.md` and commit history. Sprint 6 launch-readiness criteria
S6-1..S6-6 are **superseded as a standalone launch track by AD-20**; their quality checks (cross-browser, mobile,
deployment smoke tests) are carried into Sprints 17–18 for the full platform. The previous "sample catalogue"
acceptance path is withdrawn — only approved, operationally verified real products may be published (AD-14).

## 2. Sprint 7 — Platform Foundation

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S7-1 | Staging isolated | Separate Supabase/Cloudflare staging environment | Developer deploys | Staging is protected, noindexed, and never uses production data/keys |
| S7-2 | Migrations reproducible | Empty database | Migrations applied fresh | Schema + seeds apply with zero errors; re-run is idempotent |
| S7-3 | RLS default deny | Anonymous client | Queries internal tables directly | All reads/writes denied |
| S7-4 | Admin MFA | Admin account provisioned | Login attempted without MFA | Access denied until TOTP MFA enrolled/verified |
| S7-5 | RBAC foundation | Active admin with role | Calls `has_permission` / protected route | Allowed only for role permissions; inactive user denied immediately |
| S7-6 | Hybrid SSR spike | Astro app with Cloudflare adapter | Build + deploy staging | Prerendered pages stay static; SSR route works; middleware security headers present |
| S7-7 | Secrets safe | Production build output | Inspect client bundles/repo | No service-role/payment/email secrets present |
| S7-8 | Baseline preserved | Existing public site | Run lint/tsc/build | All pass; existing SEO audit gate green |

## 3. Sprint 8 — Product Data & Admin Catalog

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S8-1 | Draft creation | Content role | Creates product with required fields | Saved as DRAFT with validation status; audit logged |
| S8-2 | Role gates | Content role | Attempts verify/approve/publish | Server rejects each action |
| S8-3 | Operational verification | Operations role | Marks verified with checklist | Status becomes OPERATIONALLY_VERIFIED only when all required fields complete |
| S8-4 | Owner approval | Owner role | Approves verified product | Status becomes OWNER_APPROVED with approver/timestamp/note |
| S8-5 | Publish gate | Owner role | Publishes approved product | Status PUBLISHED; unverified/unapproved product cannot be published by any role |
| S8-6 | Version safety | Published product | Critical field edited | New draft version created; live version unchanged until re-verified, re-approved, republished |
| S8-7 | Media validation | Admin uploads image | File invalid/too large/missing alt text | Upload rejected with clear error; valid upload generates variants |
| S8-8 | Supplier records | Admin creates supplier | Saved | Internal-only; never exposed via public API/view |
| S8-9 | Audit trail | Any lifecycle transition | Check audit log | Actor, action, before/after, timestamp recorded; append-only |

## 4. Sprint 9 — Pricing, Availability & Inventory

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S9-1 | Server quote | Valid product/date/participants | `quote_booking` called | Returns itemized integer-IDR total matching configured rules |
| S9-2 | Tamper resistance | Client modifies price/quantity | Booking/quote request submitted | Server ignores client price and recomputes from DB |
| S9-3 | Capacity lock | Slot capacity 1, no bookings | Two concurrent hold requests | Exactly one succeeds; second rejected; no oversell |
| S9-4 | Hold expiry | Active hold | Deadline passes / expiry job runs | Hold released; capacity available again |
| S9-5 | Blackout | Slot blacked out via exception | Quote/booking attempted | Slot unavailable; admin override audited |
| S9-6 | Cut-off & advance window | Booking inside cut-off or beyond max advance days | Quote requested | Rejected with clear reason |
| S9-7 | Calendar accuracy | Admin opens availability calendar | Date range viewed | Shows capacity, active holds, confirmed counts, blackouts correctly |
| S9-8 | Timezone correctness | Activity date/time near midnight UTC | Stored/displayed | Stored UTC; business display Asia/Makassar; no date shift |

## 5. Sprint 10 — Public Catalog, Search & Content Platform

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S10-1 | Lifecycle gating | Product in DRAFT/VERIFIED/APPROVED/UNAVAILABLE/ARCHIVED | Public URL requested | Not accessible as bookable page (404/410 per policy); absent from sitemap |
| S10-2 | Published page | Product PUBLISHED | `/tours/{slug}/` visited | Renders real data (title, price, itinerary, inclusions/exclusions, meeting info, images, booking CTA) |
| S10-3 | Category pages | Category has ≥1 published product | `/categories/{slug}/` visited | Renders; category with zero published products is not generated/indexed |
| S10-4 | SEO metadata | Any indexable page | Inspect HTML | Unique title, description, canonical (trailing slash), OG tags present |
| S10-5 | Structured data | Published product | Validate JSON-LD | TouristTrip/Product + Offer (real price/currency), BreadcrumbList valid; no fabricated ratings |
| S10-6 | Dynamic sitemap | Published products change | Sitemap generated | Contains only indexable public URLs; updates on publish/unpublish |
| S10-7 | Search/filter | Guest filters/searches | Results shown | Server/hybrid results correct; filtered URLs canonicalized or noindexed per standard; URL params follow M18 |
| S10-8 | Content pages workflow | Legal/FAQ draft | Not approved | noindexed, excluded from sitemap; after Owner approval/publish → indexable |
| S10-9 | Image delivery | Published page with images | Inspect `<img>` | Alt text, dimensions, responsive srcset, LCP image prioritized appropriately |
| S10-10 | Publish cache purge | Product published/unpublished | Public page fetched after purge | Fresh state served; no stale unpublished content |
| S10-11 | No placeholders | Production-bound build | Review content | No sample/demo products or placeholder commercial claims |

## 6. Sprint 11 — Booking Request & Admin Confirmation Engine

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S11-1 | Request submission | Published product, valid inputs | Guest submits | Booking created `PENDING_CONFIRMATION` with immutable price snapshot; reference generated; admin + guest notifications queued |
| S11-2 | No payment before approval | `PENDING_CONFIRMATION` booking | Payment endpoint called | Rejected by server |
| S11-3 | Idempotent submit | Same idempotency key | Submitted twice | Same booking returned; no duplicate |
| S11-4 | Admin approval | Slot available | Admin approves | `APPROVED_AWAITING_PAYMENT`; ACTIVE hold until deadline; deadline recorded |
| S11-5 | Admin rejection | Admin rejects with reason | Action saved | `REJECTED`; no hold; guest notified with reason |
| S11-6 | Capacity conflict | Slot filled after request | Admin tries to approve | Approval rejected with capacity error; no oversell |
| S11-7 | Guest isolation | Booking A exists | Guest B tries to access A's status page | Access denied; no data leaked (IDOR test) |
| S11-8 | Request expiry | `request_expires_at` passes | Expiry job runs | Transitions to `EXPIRED`; audited |
| S11-9 | Inquiry real delivery | Guest submits inquiry | Server responds | Inquiry persisted, admin notification queued; no fake-only form |
| S11-10 | Accessibility | Booking form on mobile | Keyboard/screen reader/touch test | WCAG 2.2 AA compliant; 44px targets; forms labeled with error identification |
| S11-11 | Status history | Any transition | History queried | Append-only record with actor/reason/timestamp |

## 7. Sprint 12 — Payment Integration

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S12-1 | Server transaction | `APPROVED_AWAITING_PAYMENT` booking | Guest clicks Pay | Payment attempt created with server amount; gateway transaction created; booking `PAYMENT_PROCESSING` |
| S12-2 | Amount integrity | Tampered client amount | Payment initiated | Gateway amount equals DB booking total; tamper ignored |
| S12-3 | Webhook signature | Valid signed webhook | Received | Processed once; state updated per transition table |
| S12-4 | Invalid signature | Bad/missing signature | Webhook received | Rejected 401; security logged; no state change |
| S12-5 | Duplicate webhook | Same event replayed | Webhook received | HTTP 200 no-op; no duplicate confirmation/email/voucher |
| S12-6 | Browser distrust | Guest returns with success param | Page loaded | Status read from DB only; not confirmed by URL parameter |
| S12-7 | Paid confirmation | Verified PAID event, booking eligible | Transaction commits | `CONFIRMED`, hold consumed, voucher created exactly once, notifications queued |
| S12-8 | Failed/expired/retry | Gateway failure/expiry before deadline | Events processed | State follows T11/T12/T15; retry allowed up to limit; hold retained until deadline |
| S12-9 | Expiry | Deadline passes unpaid | Expiry job + gateway status | `EXPIRED`; hold released; attempts cancelled/expired |
| S12-10 | Late payment | Payment verified after EXPIRED/CANCELLED | Event processed | Booking NOT revived; exception `LATE_PAID` recorded; finance alerted; refund path available |
| S12-11 | Amount mismatch | Webhook amount ≠ attempt amount | Processed | Not confirmed; `AMOUNT_MISMATCH` exception; alert |
| S12-12 | Reconciliation | Simulated missed webhook | Reconciliation job runs | Status queried from gateway and applied idempotently |
| S12-13 | Secrets | Client bundle/CSP | Inspect | Server key never present client-side; CSP allowlist minimal |

## 8. Sprint 13 — Notifications & E-Voucher

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S13-1 | Outbox reliability | Business event occurs | Transaction commits | Notification row enqueued atomically; worker sends or retries with backoff |
| S13-2 | Duplicate prevention | Same event key enqueued twice | Worker runs | Only one email sent |
| S13-3 | Email delivery tracking | Provider accepts and delivers | Webhook events processed | Status updated (SENT → DELIVERED/BOUNCED); bounce alerts admin |
| S13-4 | Confirmation content | Booking CONFIRMED | Email received | Includes booking ref, amount/paid receipt, product/date, voucher link/summary |
| S13-5 | Voucher uniqueness | Confirmation transaction | Executed twice/racing | Exactly one ACTIVE voucher for booking |
| S13-6 | Voucher only when confirmed | Non-confirmed booking | Voucher lookup attempted | No voucher exists |
| S13-7 | Voucher content | Voucher generated | Viewed | Contains reference, product, date/time, participants, meeting/pickup, redemption instructions, QR/verify URL, support contact |
| S13-8 | Verification privacy | Public verify page accessed | Token valid/invalid | Minimal info shown; invalid/revoked shows invalid; rate-limited; noindex |
| S13-9 | Resend/reissue | Admin resends/reissues | Action executed | Resend keeps voucher; reissue invalidates old token, issues new, emails guest, audited |
| S13-10 | Redemption | Staff scans/enters ACTIVE voucher | Redeem action | Voucher REDEEMED, booking COMPLETED, logged; second attempt rejected |
| S13-11 | Cancellation invalidates | Booking cancelled/refund pending | Voucher verify/redeem attempted | Shows CANCELLED; redemption blocked |
| S13-12 | Reminders | H-2/H-1 schedule reached | Reminder job runs | Email queued once per booking/reminder event key |
| S13-13 | WhatsApp CTA | Product/contact page | CTA clicked | Opens WhatsApp chat with correct business number + prefilled context; email alternative visible |

## 9. Sprint 14 — Cancellation, Refund & Exceptions

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S14-1 | Policy calculation | Confirmed booking with policy snapshot | Cancellation requested | Refund %/amount computed from snapshot; preview shown before confirmation |
| S14-2 | Cancellation effects | Guest/admin cancels paid booking | Confirmed | Booking `REFUND_PENDING`; voucher cancelled immediately; refund row created |
| S14-3 | Unpaid cancel | Booking not yet paid | Cancelled | `CANCELLED`; hold released; no refund row |
| S14-4 | Refund authority | Finance role within threshold | Approves refund | Allowed; above threshold requires Owner approval |
| S14-5 | Refund cap | Payment 1,000,000 IDR | Refund attempts > captured/previous refunds | Rejected by server/DB constraint |
| S14-6 | Refund completion | Gateway/bank confirms funds returned | Complete action | Only then `REFUNDED`; guest notified; audited |
| S14-7 | Refund failure | Provider refund failed | Processed | Stays `REFUND_PENDING`; finance alerted; retry supported |
| S14-8 | Refund rejection | Refund rejected with reason | Transition T20 | Booking returns `CONFIRMED`; voucher reissued; guest notified |
| S14-9 | Manual refund proof | Gateway refund unavailable | Finance records bank transfer | Requires reference + proof; no state change until verified complete |
| S14-10 | Reschedule | New slot available | Reschedule executed | Atomic slot release/acquire; voucher reissued; emails sent |
| S14-11 | No-show/completed | Activity date reached | Admin marks outcome | Booking terminal state; audited; voucher consistent |
| S14-12 | Exceptions queue | Any drift/late payment/refund failure | Admin views finance | Exception visible with details and resolve action |
| S14-13 | Expiry automation | Deadlines pass | Scheduled job | All eligible bookings expire/holds release; failure alerts logged |

## 10. Sprint 15 — Security, Privacy & Hardening

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S15-1 | RLS matrix | All tables | Automated role-by-role access tests | No unauthorized read/write; default deny passes |
| S15-2 | CSP/headers | Static and SSR routes | Inspect responses | CSP without unsafe-inline; required security headers on all routes; 0 violations in browser sweep |
| S15-3 | Rate limits/anti-abuse | Scripted spam on booking/inquiry/login | Attempted | Turnstile/rate limits throttle/block; legitimate flow unaffected |
| S15-4 | Secret hygiene | Repo + built client assets | Secret scan | No secrets committed or shipped to client |
| S15-5 | Privacy pages | Data collected by platform | Privacy/terms viewed | Approved legal text published (no longer placeholder); consent handled per policy |
| S15-6 | Backup restore | Backups exist | Restore drill executed | Restore succeeds within RTO; evidence recorded |
| S15-7 | Retention | Data older than retention period | Retention job runs | Anonymized/deleted per policy while preserving required financial records |
| S15-8 | Audit | Admin actions performed | Audit log viewed | Complete immutable trail; role-restricted access |
| S15-9 | Incident runbook | Documented scenarios | Tabletop/drill | Roles, contacts, steps, notification obligations clear |
| S15-10 | Staging isolation | Staging URL | Anonymous access attempt | Protected (Access/password), noindex, no production keys/data |

## 11. Sprint 16 — SEO, Content & Publication Readiness

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S16-1 | Approved catalog only | Production-bound content | Published | Every published product is operationally verified + Owner approved |
| S16-2 | Zero placeholders | Production-bound build | Content review | No placeholders/sample data/coming-soon commercial listings |
| S16-3 | SEO audit | Production-bound build | SEO gate runs | All indexable pages pass unique metadata/canonical/sitemap/structured-data/internal-link checks |
| S16-4 | Indexability | Private/transactional/legal-pending pages | Crawler inspection | Correct noindex/meta/robots behavior; no critical page blocked from crawling |
| S16-5 | Search Console/analytics | Production domain setup prepared | Verification performed | GSC verified, sitemap submitted, analytics tracking per approved privacy stance |
| S16-6 | Redirects | Legacy/changed URLs | Requested | 301 to approved targets; no redirect chains; 404/410 correct |
| S16-7 | Publication workflow | Owner/Publisher publishes approved product | Action executed | Public page + sitemap + metadata update automatically; cache purged |
| S16-8 | Accessibility content | Images/forms/CTAs | Audit | Alt text, labels, contrast, touch targets, booking CTAs meet D16/AD-12 |

## 12. Sprint 17 — E2E QA, UAT & Operational Readiness

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S17-1 | Full E2E | Staging with sandbox payments | End-to-end suite runs | Public → request → approve → pay → confirm → email → voucher → redeem → cancel/refund all pass |
| S17-2 | State machine exhaustive | Every transition T1–T24 | Automated/scripted tests | Allowed transitions work; forbidden transitions rejected |
| S17-3 | Cross-browser/device | Chrome/Safari/Firefox/Edge + iOS/Android | Manual/automated QA | No layout/function breakage; 44px targets; no horizontal scroll |
| S17-4 | Accessibility manual | Public + booking + admin | Keyboard/SR/zoom/reduced motion | WCAG 2.2 AA verified |
| S17-5 | Performance | Key public/booking pages | Lighthouse/field-proxy | CLS ≤0.1, LCP ≤2.5s target, INP design/TBT proxy reviewed |
| S17-6 | Role UAT | Owner/Admin/Ops/Finance/Support test accounts | Complete role scenarios | Each role completes tasks without engineering help; sign-off recorded |
| S17-7 | Runbooks/training | SOP + incident/rollback docs | Walkthrough | Staff confirm understanding; contacts/owners assigned |
| S17-8 | Defect gate | Defect log | Launch review | Zero open blocker/critical/high security defects |
| S17-9 | Five-day rehearsal | Staging production-like config | Go-live dry run | Checklist executed; issues resolved; go/no-go recommendation prepared |

## 13. Sprint 18 — Production Cutover & Launch

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S18-1 | Production config | Owner-approved production secrets/DNS | Deployed | Site live at `https://baligo.tours`; HTTPS/HSTS; SSR + static routes work |
| S18-2 | Production payment | Live gateway keys | Real small-value booking completed | Verified payment confirms; receipt/voucher delivered; live refund test completed |
| S18-3 | Production smoke tests | Live platform | Smoke checklist run | All critical paths pass (public, booking, payment, emails, voucher, admin, redirects, sitemap/robots, headers) |
| S18-4 | Security headers live | Production responses | Inspected | CSP/security headers active on static + SSR; no CSP violations |
| S18-5 | Monitoring/alerts | Production | Simulated failure | Alerts reach owners; dashboard/uptime active |
| S18-6 | Backups live | Production DB | Backup status checked | Automated backup/PITR active; restore procedure available |
| S18-7 | Launch authorization | Launch gate review | Owner + Architect sign | Written approval recorded in DECISION_LOG; launch declared |

## 14. Definition of Done (Every Sprint)

- All sprint acceptance criteria met and independently verified (not only self-reported).
- Tests added/updated and passing; CI green (lint, tsc, build, SEO audit, migration check, security tests where applicable).
- Staging deployed/protected and verified; no production deployment without Owner authorization.
- Security/privacy/RBAC implications reviewed against `THREAT_MODEL.md` and `SECURITY_STANDARDS.md`.
- Documentation updated (state machine, schema, SEO, ops runbook, decision log) where behavior changed.
- Owner decisions recorded; any new consequential decision logged with recommendation.
- No placeholder/demo commercial content in production-bound paths.
- Evidence recorded in `QA_CHECKLIST.md` (what was verified and at what level).

## 15. Decisions Requiring Confirmation

- [ ] Owner acceptance of this acceptance-criteria baseline and authorization to begin Sprint 7
- [ ] Policy-dependent criteria (payment deadline, cancellation tiers, refund threshold) pending D27/D28
- [ ] Whether an independent penetration test is commissioned before launch (recommended)
- [ ] Final launch gate signatories (Owner + Architect per governance)
