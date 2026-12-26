# Booking State Machine — BaliGO Platform

> BGO-ARCH-01 deliverable. Single source of truth for booking states, transitions, actors, guards, side effects,
> inventory reservation/release rules, deadlines, idempotency, and exception handling.
> **Status**: APPROVED WORKFLOW BASELINE per Owner decisions AD-15/AD-16/AD-17; business policy values
> (deadlines, deposit/full, cancellation windows) remain Owner decisions D27/D28.

## 1. Core Safety Invariant

> **A payment can never be requested or accepted for a booking whose availability and operational feasibility
> have not been verified and approved by an admin.**

Enforcement:
- The booking form creates `PENDING_CONFIRMATION` only.
- Payment attempt creation (`begin_payment_attempt`) requires current state `APPROVED_AWAITING_PAYMENT`.
- If availability is no longer feasible, admin rejects (or cancels) the booking instead of approving.
- Payment webhooks for bookings not in `APPROVED_AWAITING_PAYMENT`/`PAYMENT_PROCESSING` are never auto-confirmed
  (late-payment exception flow applies, §5.4).

## 2. States

### 2.1 Primary booking states

| # | State | Customer-visible label | Meaning |
|---|-------|------------------------|---------|
| 1 | `PENDING_CONFIRMATION` | "Request received — awaiting confirmation" | Guest submitted a booking request; BaliGO admin must verify availability and operational feasibility. No payment can be made. No capacity hold is created. |
| 2 | `APPROVED_AWAITING_PAYMENT` | "Confirmed availability — payment required by {deadline}" | Admin verified availability/feasibility and approved; capacity is held; payment must be completed before `payment_deadline`. |
| 3 | `PAYMENT_PROCESSING` | "Payment processing" | At least one gateway payment attempt has been created and is awaiting a verified gateway result. Hold remains active. |
| 4 | `CONFIRMED` | "Confirmed" | Payment verified (settled) + booking confirmed; capacity committed; e-voucher issued and queued for delivery. |
| 5 | `PAYMENT_FAILED` | "Payment failed — retry available" | Latest payment attempt failed/denied/cancelled at gateway while the payment deadline has not passed. Retry allowed. |
| 6 | `REJECTED` | "Request declined" | Admin declined the booking request (unavailable/infeasible). Terminal. No payment allowed. |
| 7 | `EXPIRED` | "Expired" | Admin-response deadline or payment deadline passed (or gateway expiry) without verified payment. Hold released. Terminal for this booking; guest must submit a new request. |
| 8 | `CANCELLED` | "Cancelled" | Unpaid booking cancelled by guest or BaliGO before payment; no refund due. Terminal. |
| 9 | `REFUND_PENDING` | "Cancellation received — refund processing" | A paid/confirmed booking was cancelled (by guest within policy or by BaliGO) and a refund is required; voucher cancelled; refund not yet completed. |
| 10 | `REFUNDED` | "Refunded" | Refund settled/verified. Terminal. |
| 11 | `COMPLETED` | "Completed" | Service delivered; voucher redeemed/check-in recorded. Terminal. |
| 12 | `NO_SHOW` | "No show" | Guest did not attend per operational record. Terminal (refund per policy only via exception). |

`COMPLETED` and `NO_SHOW` are operational outcomes after `CONFIRMED`; all ten mandated states are covered.

### 2.2 Separate non-booking states

- **Voucher**: `ACTIVE` → `REDEEMED` | `CANCELLED` (cancelled automatically when booking enters
  `REFUND_PENDING`, `CANCELLED`, or is reissued). One active voucher per booking; reissue supersedes previous
  voucher with `REISSUED` status and audit.
- **Payment attempt**: `CREATED` → `PENDING` → `PAID` | `FAILED` | `EXPIRED` | `CANCELLED`; refunds tracked in
  `refunds` (`REQUESTED` → `APPROVED` → `PROCESSING` → `SUCCEEDED` | `FAILED` | `REJECTED`).
- **Hold**: `ACTIVE` → `CONSUMED` (paid) | `RELEASED` (expiry/cancel) | `REJECTED`.
- **Admin-response deadline** (`request_expires_at`): default 48h (recommended; configurable) before
  `PENDING_CONFIRMATION` auto-expires to `EXPIRED`.

## 3. Transition Table

Actor codes: `G` guest, `A` admin/operations, `F` finance, `S` system (cron/webhook). All transitions are
server-enforced and written to `booking_status_history` + `audit_logs`.

| # | From | Event / Trigger | To | Actor | Guard / Preconditions | Side Effects |
|---|------|-----------------|----|-------|-----------------------|--------------|
| T1 | (none) | Submit booking request | `PENDING_CONFIRMATION` | G | Product `PUBLISHED`; server-computed quote matches request; required guest fields valid; rate limit OK; idempotency key | Create booking + participants + immutable price snapshot; `request_expires_at`; enqueue guest acknowledgement + admin new-request alert |
| T2 | `PENDING_CONFIRMATION` | Approve availability | `APPROVED_AWAITING_PAYMENT` | A | Admin verified availability & feasibility; capacity available for slot; product still published; payment policy configured | Lock slot, create `ACTIVE` hold expiring at `payment_deadline`; set `approved_by/at`; enqueue payment-instruction email with deadline |
| T3 | `PENDING_CONFIRMATION` | Reject request | `REJECTED` | A | Reason required | Audit; enqueue rejection notice with reason (no payment link) |
| T4 | `PENDING_CONFIRMATION` | Guest/BaliGO cancel before approval | `CANCELLED` | G/A | Reason | Audit; enqueue cancellation notice; no refund |
| T5 | `PENDING_CONFIRMATION` | Request deadline passes | `EXPIRED` | S | `now() > request_expires_at` | Audit; enqueue expiry notice (optional) |
| T6 | `APPROVED_AWAITING_PAYMENT` | Start payment | `PAYMENT_PROCESSING` | G (server action) | Before `payment_deadline`; hold active; product/price snapshot unchanged; idempotency key per attempt | Create payment attempt + gateway transaction (server-side); store `provider_order_id`; enqueue no email (Snap page handles instructions) |
| T7 | `APPROVED_AWAITING_PAYMENT` | Payment deadline passes | `EXPIRED` | S | `now() >= payment_deadline` and no verified paid event | Release hold; cancel open gateway transactions if possible; audit; enqueue expiry notice |
| T8 | `APPROVED_AWAITING_PAYMENT` | Cancel before payment | `CANCELLED` | G/A | Reason | Release hold; cancel open payment attempts; audit; notify |
| T9 | `APPROVED_AWAITING_PAYMENT` | Admin discovers infeasibility / BaliGO cancels | `CANCELLED` | A | Reason required; no paid attempt exists | Release hold; cancel open attempts; audit; notify with apology/reason |
| T10 | `PAYMENT_PROCESSING` | Verified gateway success (settlement/capture) | `CONFIRMED` | S (webhook/status job) | Signature valid + event idempotent + amount matches + currency IDR + booking approved; if after deadline, see §5.4 | Mark payment `PAID`; consume hold; commit capacity; set `confirmed_at`; **issue exactly one voucher atomically**; enqueue confirmation + voucher emails; audit |
| T11 | `PAYMENT_PROCESSING` | Verified gateway failure/deny/cancel | `PAYMENT_FAILED` | S | Verified event; deadline not passed | Mark attempt `FAILED`; keep hold active until deadline; enqueue payment-failed retry email |
| T12 | `PAYMENT_PROCESSING` | Payment attempt expires while deadline not passed | `APPROVED_AWAITING_PAYMENT` | S | Gateway expiry event/status; `now() < payment_deadline` | Mark attempt `EXPIRED`; hold remains; guest may retry |
| T13 | `PAYMENT_PROCESSING` | Deadline passes with no paid event | `EXPIRED` | S | `now() >= payment_deadline` | Mark open attempts `EXPIRED`; release hold; enqueue expiry notice |
| T14 | `PAYMENT_PROCESSING` | Guest/BaliGO cancels before result (rare) | `CANCELLED` | G/A | No verified paid event yet | Release hold; cancel attempt; if late payment arrives → §5.4 exception |
| T15 | `PAYMENT_FAILED` | Retry payment before deadline | `PAYMENT_PROCESSING` | G (server action) | Deadline not passed; hold active | Create **new** payment attempt (new idempotency key); reuse hold |
| T16 | `PAYMENT_FAILED` | Deadline passes | `EXPIRED` | S | `now() >= payment_deadline` | Release hold; audit; notify |
| T17 | `PAYMENT_FAILED` | Cancel before retry | `CANCELLED` | G/A | Reason | Release hold; audit; notify |
| T18 | `CONFIRMED` | Cancellation (guest within policy or BaliGO) | `REFUND_PENDING` | G/A/F | Cancellation policy allows; reason; refund amount computed per policy (full/partial) | **Cancel voucher**; create refund record `REQUESTED` (or `APPROVED` if admin-initiated + finance authority); release/commit capacity per policy (freed for resale only when refund approved? See §4.4); enqueue cancellation acknowledgement |
| T19 | `REFUND_PENDING` | Refund completed/verified | `REFUNDED` | F/S | Refund provider status SUCCEEDED or manual bank transfer verified with reference; sum of succeeded refunds = approved refund amount | Mark booking `REFUNDED`; audit; enqueue refund confirmation |
| T20 | `REFUND_PENDING` | Refund request rejected (not a valid cancellation) | `CONFIRMED` | F/Owner | Only if service not cancelled, voucher not yet invalidated, event date not passed; voucher reactivated or reissued | Audit; notify guest; no money moved |
| T21 | `REFUND_PENDING` | Refund attempt fails | `REFUND_PENDING` | S/F | Reason recorded | Keep state; alert finance; retry with new refund attempt; never mark REFUNDED until verified |
| T22 | `CONFIRMED` | Service delivered / check-in / voucher redeemed | `COMPLETED` | A/S | Event date reached or check-in recorded; voucher `REDEEMED` | Audit; reporting; no further refund except exception |
| T23 | `CONFIRMED` | Guest did not attend | `NO_SHOW` | A | Event date passed; reason | Audit; voucher cancelled; refund only per policy/exception |
| T24 | `CONFIRMED` | Reschedule approved | `CONFIRMED` | A | New slot available; policy allows; capacity transferred in one transaction (release old + hold new) | Update booking date/slot; **reissue voucher** (old `REISSUED`, new `ACTIVE`); enqueue updated confirmation; audit |

### Terminal states
`REJECTED`, `EXPIRED`, `CANCELLED`, `REFUNDED`, `COMPLETED`, `NO_SHOW`. No transitions out; corrections require
an explicit audited exception or a new booking.

## 4. Permissions Matrix

| Action | Owner | Admin/Ops | Finance | Content | Support |
|--------|-------|-----------|---------|---------|---------|
| Create/edit products, submit verification | ✓ | ✓ | — | ✓ | — |
| Mark operationally verified | ✓ | ✓ (ops role) | — | — | — |
| Owner approve / publish product | ✓ | — | — | — | — |
| View booking queue & details | ✓ | ✓ | ✓ (payment view) | — | ✓ (masked PII, assigned tickets) |
| Approve / reject booking request (T2/T3) | ✓ | ✓ | — | — | — |
| Cancel unpaid booking (T4/T8/T9) | ✓ | ✓ | — | — | — |
| Cancel confirmed booking / initiate refund (T18) | ✓ | ✓ (request) | ✓ (approve) | — | — |
| Approve refund amount / override threshold | ✓ | — | ✓ up to threshold (D27) | — | — |
| Complete refund / verify bank transfer (T19) | ✓ | — | ✓ | — | — |
| Resend/reissue voucher | ✓ | ✓ | — | — | — |
| Redeem/check-in voucher | ✓ | ✓ | — | — | — |
| Mark no-show/completed (T22/T23) | ✓ | ✓ | — | — | — |
| Manage availability/blackouts | ✓ | ✓ | — | — | — |
| View audit logs | ✓ | — | ✓ (finance scope) | — | — |

Every admin action is checked server-side (`has_permission(user, action)`); RLS is a second layer.

## 5. Deadlines, Retries, Idempotency, Webhooks

### 5.1 Deadlines (policy values pending Owner approval D27)
- `request_expires_at`: default 48 hours after submission (admin response SLA).
- `payment_deadline`: default **24 hours** after approval, configurable per booking/product (recommended).
  Gateway transaction expiry aligned to the same instant.
- `payment_retry_limit`: retries allowed while before `payment_deadline` and while hold active; recommended
  max 3 attempts per booking (enforced server-side), each with its own payment attempt.
- Cancellation windows and refund percentages: see `docs/PAYMENT_AND_REFUND_FLOW.md` §6 (Owner decision D28).

### 5.2 Idempotency
- `booking_submission`: `idempotency_key` unique per guest session + product + slot; duplicate submit returns
  existing booking.
- `payment_attempt`: unique `idempotency_key` = `booking_id + attempt_no`; repeated "Pay now" click with same key
  returns the same gateway transaction/redirect.
- `webhook`: `provider_event_id` unique in `payment_events`; processing is transactional; duplicate events return
  HTTP 200 `{received: true}` with no state mutation.
- `refund`: `idempotency_key` unique per refund request; provider called once; retries reuse provider refund id.
- `voucher`: `UNIQUE(booking_id)` where status = `ACTIVE` (partial unique index); confirmation transaction
  serializes on booking row, so duplicate confirmations cannot create two active vouchers.
- `notification`: outbox row unique `(event_key, channel, recipient)`; provider send keyed by outbox id.

### 5.3 Webhook verification
- Raw request body captured; signature/checksum verified with server-side secret before any processing.
- Amount, currency, `provider_order_id`, and transaction status validated against DB payment attempt.
- Status mapping only from verified payload + optional server-side status API confirmation for `PAID`.
- Unknown order IDs are logged as security events and rejected (no state change).
- Webhook endpoint is rate-limited and does not leak booking details in responses.

### 5.4 Late / duplicate / overpaid payments (exception flow)
- Payment verified after booking reached `EXPIRED`/`CANCELLED` (or after deadline): **do not confirm or revive**.
  Record payment as `LATE_PAID`, flag `reconciliation_exception`, alert finance, and refund automatically via
  finance workflow (full amount). Service is not promised unless admin manually creates a new booking.
- Duplicate settlement for one attempt: record second event as duplicate, refund excess if a second payment attempt
  was also paid. One booking = one accepted payment covering the booking total.
- Client-side "payment success" redirect changes nothing until webhook/status verification confirms.

## 6. Inventory Reservation & Release Rules

| Phase | Capacity effect |
|-------|-----------------|
| `PENDING_CONFIRMATION` | No hold; admin checks availability at approval time against live capacity |
| `APPROVED_AWAITING_PAYMENT` | `ACTIVE` hold consumes `participant_count` capacity on the slot until `payment_deadline` |
| `PAYMENT_PROCESSING` / `PAYMENT_FAILED` | Hold remains active until deadline |
| `CONFIRMED` | Hold `CONSUMED`; booking consumes capacity permanently for the slot |
| `EXPIRED` / `CANCELLED` / `REJECTED` | Hold `RELEASED`; capacity freed |
| `REFUND_PENDING` / `REFUNDED` | Capacity freed when cancellation is approved (subject to cancellation policy; admin decides resale block if needed) |
| `COMPLETED` / `NO_SHOW` | Capacity remains consumed (historical) |

**Oversell prevention**: capacity check + hold/consume happens inside a single Postgres transaction locking the
slot row (`SELECT ... FOR UPDATE`) and computing `confirmed + active_holds + requested <= capacity`. A database
constraint/trigger guards non-negative remaining capacity. Admin can override capacity only via an audited
availability exception, never by editing a booking total.

**Reschedule (T24)**: single transaction releases the old slot allocation and acquires the new one atomically;
if the new slot cannot be acquired, nothing changes.

## 7. Customer-Visible Status Mapping

| Internal state | Customer label | Allowed customer actions |
|----------------|----------------|--------------------------|
| `PENDING_CONFIRMATION` | Request received — awaiting confirmation | Cancel request; contact via WhatsApp/email |
| `APPROVED_AWAITING_PAYMENT` | Approved — complete payment by {date/time} | Pay now (snap), cancel |
| `PAYMENT_PROCESSING` | Payment processing | Retry/refresh status; cancel |
| `PAYMENT_FAILED` | Payment failed | Retry payment, cancel |
| `CONFIRMED` | Confirmed | View/download voucher; request cancellation per policy; reschedule request |
| `REJECTED` | Declined | Contact support; submit new request |
| `EXPIRED` | Expired | Submit new request |
| `CANCELLED` | Cancelled | Submit new request |
| `REFUND_PENDING` | Cancellation received — refund processing | Contact support |
| `REFUNDED` | Refunded | — |
| `COMPLETED` | Completed | — |
| `NO_SHOW` | No show | Contact support |

## 8. Audit & History

- `booking_status_history`: booking id, from_state, to_state, event, actor_type, actor_id, reason, metadata,
  created_at (append-only).
- `audit_logs`: all admin actions including view of sensitive PII (optional), product lifecycle changes, refunds,
  settings changes, login events.
- Status history is the reconciliation source of truth for customer disputes.

## 9. Exception Handling & Reconciliation

| Exception | Handling |
|-----------|----------|
| Late payment after expiry | §5.4 refund flow; never auto-confirm |
| Duplicate webhook | Idempotent no-op; logged |
| Gateway amount mismatch | Reject event, flag security/reconciliation alert, do not confirm; manual review |
| Paid booking but voucher creation failed | Transaction rolls back (no CONFIRMED without voucher); alert; retry idempotently |
| Email send failure | Outbox retries with backoff; after max attempts alert admin; admin can resend from UI |
| Refund failure | Stays `REFUND_PENDING`; finance alerted; retries; manual bank transfer fallback recorded with proof |
| Admin unavailable past request SLA | Booking auto-expires; guest notified with apology/contact link |
| Capacity conflict discovered after approval | Admin cancels booking (T9) before payment; if paid, cancellation + full refund per policy |
| Product unpublished while booking pending | Pending booking can still be approved if operationally feasible; otherwise cancelled/rejected with notice |
| Clock/timezone | All stored UTC (`timestamptz`); business display in `Asia/Makassar` (WITA, UTC+8) shown explicitly; deadlines computed server-side |

## 10. Cross-References

- `docs/PAYMENT_AND_REFUND_FLOW.md` — payment/refund mechanics and policy configuration
- `docs/NOTIFICATION_AND_E_VOUCHER.md` — event → notification/voucher mapping
- `docs/DATABASE_SCHEMA.md` — enums, tables, constraints, RPC functions
- `docs/BOOKING_COMMERCE_ARCHITECTURE.md` — platform architecture
- `docs/DECISION_LOG.md` — AD-15, AD-16, AD-17, D27, D28
