# Notification Architecture & E-Voucher — BaliGO Platform

> BGO-ARCH-01 deliverable. Single source of truth for customer communication, transactional notifications,
> delivery tracking, WhatsApp policy, and e-voucher issuance/delivery/redemption.
> **Status**: RECOMMENDED DESIGN — provider selections (D23, D24) and sender identity (M22) require Owner input.

## 1. Communication Principles (AD-18)

1. **WhatsApp Business is the primary customer inquiry channel.** Product pages and contact page provide a
   working click-to-chat CTA (`https://wa.me/{number}?text=...`) and a business email alternative.
2. **No deceptive frontend-only contact form.** The existing demo contact form is replaced by either a real
   inquiry API (stored + delivered + acknowledgement) or direct WhatsApp/email CTAs. Recommended: real inquiry
   form + WhatsApp CTA + email link.
3. **Email is the dependable transactional channel** for booking confirmation, payment instructions, payment
   receipt, e-voucher, reminders, cancellation/refund updates, and operational changes.
4. **Reliable by design**: transactional outbox pattern, idempotent sends, retries with backoff, delivery/bounce
   tracking, admin visibility and manual resend.
5. **Automated WhatsApp transactional messaging is NOT in the initial launch** until requirements and recurring
   costs are investigated and approved (D24). No dependency on WhatsApp for critical delivery.
6. **No marketing communication** without explicit opt-in and approved privacy policy.

## 2. Notification Channels

| Channel | Use | Provider / Mechanism |
|---------|-----|----------------------|
| Transactional email | All booking/payment/voucher/refund/reminder events | **Resend** recommended (Postmark alternative), from verified domain with SPF/DKIM/DMARC |
| WhatsApp click-to-chat | Inquiries, pre-sales questions, support link | `wa.me` deep link with prefilled context; click tracked only if analytics approved |
| Business email | Inquiries/alternative support | Monitored mailbox (Owner-supplied), shown on contact/footer/product page |
| Admin alerts | New booking requests, payment exceptions, refund failures, low delivery health, product approval requests | Internal email to admin distribution list + admin dashboard queue |
| On-site status | Booking status pages, voucher lookup | Server-rendered pages reflecting DB status |

### 2.1 WhatsApp Business API investigation (for D24)

Required before automated transactional WhatsApp can be proposed:
- Meta Business verification, WhatsApp Business Account (WABA), dedicated phone number (not already on personal
  WhatsApp), display name approval.
- Message templates pre-approved by Meta for each transactional event (confirmation, payment reminder, voucher,
  cancellation) — template category affects pricing; only approved templates can initiate conversations.
- Provider choice: Meta WhatsApp Cloud API directly or a BSP (e.g., Twilio, 360dialog); per-conversation/per-message
  pricing varies by country and category — **obtain current written quotes** (do not estimate as fact).
- Opt-in capture and preference storage, STOP handling, template management, webhook delivery status handling.
- Recommendation: defer to post-launch; use click-to-chat + email at launch. Re-evaluate after 1–2 months of
  real inquiry volume with actual quotes.

## 3. Event → Notification Matrix

| Event | Recipient | Channel | Template key | When enqueued |
|-------|-----------|---------|--------------|---------------|
| Booking request received (T1) | Guest | Email | `booking_request_received` | Same transaction as booking creation |
| New booking request | Admin | Email + dashboard | `admin_new_booking_request` | T1 |
| Payment instructions after approval (T2) | Guest | Email | `booking_approved_payment_required` (reference, amount, deadline, pay link) | T2 |
| Booking rejected (T3) | Guest | Email | `booking_rejected` (reason, alternative contact) | T3 |
| Request/payment expired (T5/T7/T13/T16) | Guest | Email | `booking_expired` | Expiry job |
| Cancelled unpaid (T4/T8/T9/T14/T17) | Guest | Email | `booking_cancelled_unpaid` | Transition |
| Payment failed / retry (T11) | Guest | Email | `payment_failed_retry` | T11 |
| Payment receipt (T10) | Guest | Email | `payment_receipt` | T10 (after confirmation) |
| Booking confirmed + e-voucher (T10) | Guest | Email (voucher attached/link + inline summary) | `booking_confirmed_voucher` | T10, once |
| Booking confirmation alert | Admin | Email + dashboard | `admin_booking_confirmed` | T10 |
| Reminder before activity | Guest | Email | `booking_reminder` (e.g., H-2 and H-1, configurable) | Scheduled job |
| Pickup/meeting update | Guest | Email | `booking_operational_update` | Admin action |
| Reschedule / reissue voucher (T24) | Guest | Email | `booking_rescheduled_voucher` | T24 |
| Cancellation received / refund pending (T18) | Guest | Email | `cancellation_refund_pending` | T18 |
| Refund completed (T19) | Guest | Email | `refund_completed` | T19 |
| Refund rejected (T20) | Guest | Email | `refund_rejected_booking_restored` | T20 |
| Voucher resend | Guest | Email | `voucher_resent` | Admin action |
| Inquiry received | Admin | Email + dashboard | `admin_inquiry` | Inquiry submission |
| Inquiry acknowledgement | Guest | Email (optional) | `inquiry_acknowledgement` | Inquiry submission |
| Payment/late payment exception | Finance/Admin | Email + dashboard | `admin_payment_exception` | Exception detected |
| Product submitted for approval | Owner | Email + dashboard | `admin_product_approval_request` | Workflow event |

All templates are versioned in the repository/DB; testable in staging; use plain, factual content; never invent
meeting details or promises. Exact copy requires Owner approval (content owner).

## 4. Delivery Architecture (Outbox Pattern)

```
DB transaction (state change)
   └─ INSERT INTO notifications (event_key UNIQUE, template_key, recipient, payload, status='QUEUED')
        └─ pg_cron / worker (every minute or triggered)
             ├─ claim batch FOR UPDATE SKIP LOCKED → status='SENDING', attempts+1
             ├─ render template → EmailProvider.send(idempotency_key=notification.id)
             ├─ success → status='SENT', provider_message_id
             └─ failure → backoff (1m, 5m, 30m, 2h, 6h; max 5) → 'FAILED' + admin alert
Provider webhook (Resend) → delivered / bounced / complained → update delivery status + alert on bounce
```

Rules:
- Notification is enqueued in the **same DB transaction** as the business event → no lost or phantom emails.
- Unique `event_key` (e.g., `booking:{id}:confirmed:v1`) prevents duplicate sends on retries/duplicate triggers.
- Sending happens outside the HTTP request (worker) so slow email providers never break booking/payment.
- Admin UI: list of recent notifications with status, error, resend action (creates a new outbox row with new
  event key, audited).
- Voucher email includes inline summary + secure download link (signed/authenticated route), not only attachment;
  attachment PDF also available from booking status page.
- Bounce handling: invalid recipient → alert admin + show on booking; guest can request correction/resend.
- Deliverability: custom subdomain or root domain for sending, SPF, DKIM, DMARC (`p=none`→`quarantine` progression),
  return-path configured, monitored reply-to, warm-up if volume grows.

## 5. E-Voucher Specification

### 5.1 Issuance conditions
- Issued **only** when booking transitions to `CONFIRMED` (verified payment + approved availability), in the
  same transaction (T10).
- Exactly one `ACTIVE` voucher per booking (`UNIQUE(booking_id) WHERE status='ACTIVE'`).
- No voucher for `PENDING_CONFIRMATION`, `APPROVED_AWAITING_PAYMENT`, `REJECTED`, `CANCELLED`, `EXPIRED`.

### 5.2 Voucher content (required)
- BaliGO brand + "E-Voucher" label; voucher/booking reference (`BGO-YYYYMMDD-XXXXXX`, unique, human-readable).
- Product title + option/variant; activity date and time slot (timezone WITA explicitly shown); duration.
- Lead guest name; participant breakdown (e.g., 2 Adults, 1 Child) — avoid unnecessary PII.
- Meeting point / pickup information (approved guest-facing details; pickup zone + time window where applicable).
- Redemption/use instructions: what to show, when to arrive, what to bring, check-in contact channel.
- Inclusions summary (brief), exclusions pointer, cancellation policy reference.
- QR code + public verification URL encoding an unguessable token (not internal DB IDs).
- Issued timestamp, status (ACTIVE / CANCELLED / REDEEMED / REISSUED), support contact (WhatsApp/email).
- No fabricated operator credentials or internal supplier contact details.

### 5.3 Technical generation & delivery
- `vouchers` row created with `token` (≥128-bit random, URL-safe), `verification_url`, `status='ACTIVE'`,
  `issued_at`, `pdf_storage_path` (private bucket, generated lazily or at issuance).
- Rendering: server-side HTML template → PDF (e.g., PDF library in server runtime) stored in private
  `vouchers` bucket; deliver via secure route `GET /voucher/{token}/` (rate-limited, noindex) and/or short-lived
  signed URL in email.
- QR encodes `https://baligo.tours/voucher/{token}/` — public verification page shows minimal: valid/invalid,
  product title, date, participant count, status; no addresses/PII unless token holder (possession = bearer
  secret; treat link as sensitive, noindex, no cache, rate-limited).
- Delivery tracked in `notifications`/`voucher_deliveries`: queued, sent, delivered, bounced, resend count.

### 5.4 Resend / reissue / cancel / redemption
| Action | Rule |
|--------|------|
| Resend | Admin or guest request (guest via booking status page with reference+email verification); creates new notification event key; voucher unchanged; logged |
| Reissue | Required after reschedule or material change; old voucher → `REISSUED`, new voucher `ACTIVE` with new token; old QR invalid; email sent |
| Cancel | Booking enters `REFUND_PENDING`, `CANCELLED`, or `NO_SHOW` → voucher `CANCELLED` immediately; verification page shows invalid |
| Redeem / check-in | Admin/ops only (authenticated role), on or after activity date; voucher `ACTIVE` → `REDEEMED`; booking → `COMPLETED`; logged; idempotent (second redeem rejected with reason) |
| Fraud prevention | Unguessable tokens; verification page rate-limited; no sequential IDs; old tokens invalidated on reissue; redemption requires authenticated staff; duplicate redeem blocked; suspicious verification bursts alerted; optional staff PIN step at redeem |

## 6. Customer Portal / Booking Access (no account required initially)

- Booking status page `GET /trips/{reference}` requires reference + email verification (or signed access token
  emailed after submission). Rate-limited to prevent enumeration.
- Actions available: view status, complete payment when approved, download voucher when confirmed, request
  cancellation, request resend, contact support.
- Customer accounts (Saved/Trips/Profile) remain optional post-launch scope (D26). Until accounts exist, Saved
  and Profile remain honestly labeled as requiring an account (AD-12), while Trips provides booking lookup.

## 7. Inquiry Handling

- Product page CTA row: **WhatsApp inquiry** (primary, prefilled product/date message), **Email inquiry**
  (mailto or real form), **Book now** (adds to booking flow).
- Real inquiry form `POST /api/inquiries`: validation, honeypot/Turnstile, rate limit; stores `inquiries`
  (name, email/WhatsApp, product, message, consent, status); notifies admin via outbox; optional guest
  acknowledgement; admin dashboard inbox with status (`NEW`, `RESPONDED`, `CLOSED`).
- No claim of delivery unless the request was actually persisted and notification enqueued.

## 8. Owner Decisions Required

| ID | Decision | Recommended |
|----|----------|-------------|
| D23 / M22 | Transactional email provider + sender domain/address + business reply-to | Resend; `bookings@baligo.tours` from, monitored reply-to |
| D24 / M30 | WhatsApp Business number (click-to-chat) and whether/when to budget API automation | Number now; API deferred |
| D29 | Voucher design/branding and reminder timing (e.g., H-2/H-1) | Standard BaliGO template; H-2 and H-1 reminders |
| D28 | Cancellation/refund text shown on voucher/emails | Align with approved policy |

## 9. Cross-References

- `docs/BOOKING_STATE_MACHINE.md` — event transitions
- `docs/PAYMENT_AND_REFUND_FLOW.md` — payment email context
- `docs/DATABASE_SCHEMA.md` — notifications, vouchers, inquiries tables
- `docs/ADMIN_OPERATIONS_WORKFLOW.md` — admin resend/redemption procedures
- `docs/DECISION_LOG.md` — AD-17, AD-18
