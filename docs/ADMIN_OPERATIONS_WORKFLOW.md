# Admin Operations Workflow — BaliGO Platform

> BGO-ARCH-01 deliverable. Defines admin roles, daily operating procedures, approval gates, and operational
> runbooks for the BaliGO team.
> **Status**: RECOMMENDED OPERATING MODEL — admin staffing, names, and authority thresholds require Owner input
> (M26, M27).

## 1. Admin Roles (RBAC)

| Role | Primary responsibility | Key permissions |
|------|------------------------|-----------------|
| `OWNER` | Business owner / final authority | All permissions; product Owner-approval & publish; refunds above threshold; settings; user management; audit log access; publication of legal content |
| `ADMIN` | Operations manager | Verify/approve/reject bookings; create/edit products and submit for verification; manage availability; cancel bookings; resend/reissue vouchers; redeem vouchers; mark completed/no-show; view all bookings (full PII) |
| `OPERATIONS` | Day-to-day booking & inventory ops | Approve/reject bookings; manage availability/blackouts; redeem vouchers; mark completed/no-show; resend vouchers; edit product draft content and submit verification; limited PII |
| `FINANCE` | Payments & refunds | View payments/reconciliation/exceptions; approve/process/complete refunds within threshold; record manual bank transfers; reports; view booking financial details; no product publish |
| `CONTENT` | Product content preparation | Create/edit product drafts, media, SEO fields; submit for verification; edit FAQ/legal drafts; **cannot** verify operationally, approve, publish, or view customer PII/payments |
| `SUPPORT` | Guest communication | View booking status and masked guest contact; reply to inquiries; resend voucher (rate-limited); contact guests; **cannot** approve payments/refunds or publish |

- Least privilege; one role per user; `is_active=false` immediately blocks access.
- All admins require MFA (TOTP) and use named accounts (no shared logins).
- Every privileged action is logged in `audit_logs` with actor, timestamp, entity, and reason where applicable.

## 2. Admin Surface & Navigation

Same Astro application at `/admin` (SSR, authenticated, `noindex`, `robots.txt` disallow, not cached by SW or CDN):

1. **Dashboard** — queues needing action: new booking requests, payment exceptions, refunds pending, notifications
   failed, products awaiting verification/approval, inquiries.
2. **Bookings** — filter by status/date/reference; detail view with guest, product snapshot, price breakdown,
   status timeline, payments, voucher, actions per role.
3. **Availability** — calendar by product/option: capacity, active holds, confirmed counts, blackouts, exceptions.
4. **Products** — list by lifecycle; editor with validation; verification checklist; approval request; publish
   controls; version history.
5. **Suppliers** — internal supplier records and verification status (restricted).
6. **Customers** — search by email/name/booking reference; masked PII for support; full for admin/ops.
7. **Payments & Reconciliation** — attempts, events log, exceptions queue, refunds, daily reconciliation status.
8. **Vouchers** — search/redeem by token or booking reference; resend; reissue; status history.
9. **Notifications** — outbox/delivery list, failures, resend.
10. **Inquiries** — inbox with status and response notes.
11. **Content** — FAQ/legal/static page drafts and publication status (Owner publishes).
12. **Settings** — deadlines, policies, contact info, sender config (Owner only; audited).
13. **Audit Log** — searchable immutable log (Owner; finance view for payment actions).

## 3. Daily Operational Runbooks

### 3.1 Booking request handling (target SLA: within business hours, ≤ 24h; auto-expire 48h)
1. Open **Dashboard → New booking requests**. Review product, date/time, participant breakdown, pickup/meeting
   details, guest note.
2. Verify feasibility:
   - Check **Availability** calendar for remaining capacity on that slot (includes confirmed + active holds).
   - Confirm supplier/operator availability via documented channel if the product requires manual supplier check.
   - Check special requirements/eligibility (age, weight, mobility, pickup zone/address).
3. Decide:
   - **Approve** → system sets `APPROVED_AWAITING_PAYMENT`, creates hold until `payment_deadline`, sends payment
     instruction email with deadline. Verify payment deadline/policy is appropriate.
   - **Reject** → select reason (fully booked / not feasible / out of area / other), optional message; guest is
     notified; no payment link.
4. If unsure, contact guest via WhatsApp/email; note in booking internal notes; do not leave past SLA.
5. Never promise availability or price in direct chat without creating/updating the formal booking; the system
   is the source of truth.

### 3.2 Payment follow-up
- Monitor `PAYMENT_PROCESSING` bookings; no manual confirmation of payment — wait for verified webhook/status.
- If a guest says they paid but booking is not confirmed: check **Payments → attempts/events**. If gateway shows
  paid but no webhook, use **Reconcile** (server status query). Never manually set CONFIRMED.
- Expired/cancelled bookings: if a late payment arrives, it appears in **Reconciliation exceptions**; finance
  processes refund. Do not re-activate the old booking; create a new booking if guest still wants service.

### 3.3 Confirmation & voucher
- System automatically confirms after verified payment and issues voucher; no manual step required.
- Verify email delivery status. If bounced/failed: correct guest email, **Resend voucher**.
- Voucher resend/reissue actions logged; reissue invalidates old QR.

### 3.4 Activity day / check-in / redemption
1. Guest presents voucher (printed/phone) or verification page.
2. Admin/Operations verifies: scan/enter token → verification page/screen shows ACTIVE + product/date/participants.
3. Confirm guest identity/participant count matches; mark **Redeem** (requires staff login, optional PIN).
4. System sets voucher `REDEEMED`, booking `COMPLETED`; logged.
5. If guest does not arrive: mark **No show** with reason after activity start; refund only per policy/exception.
6. If voucher is CANCELLED/REISSUED: refuse entry, check booking record/contact support.

### 3.5 Cancellations & refunds
- Guest cancellation request (via booking page/email/WhatsApp): admin locates booking, computes policy-based
  refund preview, confirms with guest in writing; executes **Request cancellation** (T18). System cancels voucher,
  computes refund amount from stored policy snapshot, creates refund request.
- Finance reviews refund → **Approve** → process via gateway refund API; if gateway refund not possible, record
  manual bank transfer reference/proof → **Complete refund** only after funds confirmed sent/settled.
- Refund rejections require reason; booking returns to `CONFIRMED` with reissued voucher (if still valid).
- BaliGO-initiated cancellation (operator unavailable/weather): full refund per policy; offer rebooking first;
  record reason; notify guest promptly.
- Reschedule: check new slot availability; use reschedule action (atomic capacity transfer, voucher reissue);
  never edit booking date directly in DB.

### 3.6 Product onboarding & publication
1. **Content** creates product draft (all required fields per `docs/PRODUCT_DATA_MODEL.md` §4), uploads licensed
   authentic images with alt text, enters itinerary/inclusions/exclusions/pricing/options/availability/policies.
2. Content submits for verification.
3. **Operations** verifies checklist: supplier active, feasibility, duration, meeting point accuracy, capacity,
   pricing, images, emergency contact, cancellation policy. Marks `OPERATIONALLY_VERIFIED` with evidence notes;
   or returns to draft with required fixes.
4. Request **Owner approval**; Owner reviews snapshot, approves (`OWNER_APPROVED`) or returns with notes.
5. Owner/Publisher **publishes** (`PUBLISHED`); SEO metadata validated; dynamic sitemap updates and CDN cache
   purged. Only published products appear publicly and can be booked.
6. Changes after publish: edit creates new version; current version stays live until re-verification/re-approval/
   republish. Temporary unavailability hides booking while retaining page policy; archive only when appropriate.
7. Never publish placeholder/demo products or unverified prices.

### 3.7 Availability maintenance
- Update recurring schedule, capacity, blackout dates, and price/season rules in admin calendar.
- Set `TEMPORARILY_UNAVAILABLE` for products with no near-term availability if appropriate.
- Check upcoming 30/60 days weekly; confirm supplier capacity for peak dates; avoid oversell.
- Capacity overrides are exceptional and require reason (audited).

### 3.8 Inquiries & customer communication
- Respond to WhatsApp/email within business hours target (define with Owner). Use business WhatsApp (not personal).
- Log key offline inquiries in admin inquiries if they convert to bookings; never quote prices not in system
  without approval.
- Product page WhatsApp CTA is primary; email alternative. No unmonitored channel.

### 3.9 Daily / weekly finance reconciliation
- Daily: check `reconciliation_exceptions` (late paid, excess, mismatch), failed notifications, refunds stuck.
- Daily: confirm gateway settlement report matches paid bookings; resolve open exceptions.
- Weekly: review refund ledger, open payments, bookings cancelled without refund; report to Owner.
- Monthly: backup restore spot check (engineering), access review (Owner deactivates leavers), audit log spot check.

### 3.10 Incident handling (outline; full runbook in LAUNCH_READINESS)
- Payment gateway outage: booking payments fail; keep bookings in `APPROVED_AWAITING_PAYMENT` until deadline
  (extend deadline via settings/individual if outage confirmed? extension audited), communicate via email/WhatsApp.
- Email outage: outbox queues/retries; monitor; use WhatsApp/manual email fallback for urgent confirmed bookings.
- Data incident: follow `docs/THREAT_MODEL.md`/`SECURITY_STANDARDS.md` incident response; preserve logs; notify
  Owner; assess breach notification obligations.
- Admin account compromise: deactivate user, rotate secrets, review audit logs, notify Owner.

## 4. Internal Communication & Escalation

| Situation | Escalate to | Timing |
|-----------|-------------|--------|
| Booking cannot be verified before SLA | Admin/Owner | Before expiry |
| Guest paid but not confirmed | Finance/Admin | Same business day |
| Refund above threshold / goodwill | Owner | Before processing |
| Supplier fails / safety incident | Owner | Immediate |
| Suspected fraud/security issue | Owner + Architect | Immediate |
| Legal complaint/chargeback | Owner/Finance | Same business day |

## 5. Training & Handover Requirements (Sprint 17)

- Written SOP (this document) + short screen-recorded walkthroughs (booking handling, product publish, refund,
  voucher redemption).
- Role-based test accounts for UAT; each staff member completes a UAT script before production launch.
- Emergency contact list and escalation matrix confirmed by Owner.
- Support hours and response-time expectations approved by Owner and published on contact page.

## 6. Cross-References

- `docs/BOOKING_STATE_MACHINE.md`, `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md`
- `docs/PRODUCT_DATA_MODEL.md`, `docs/DATABASE_SCHEMA.md`
- `docs/SECURITY_STANDARDS.md`, `docs/THREAT_MODEL.md`, `docs/LAUNCH_READINESS.md`
