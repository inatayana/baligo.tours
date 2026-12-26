# Payment, Reconciliation & Refund Flow — BaliGO Platform

> BGO-ARCH-01 deliverable. Single source of truth for payment gateway integration, webhook verification,
> reconciliation, cancellation, expiry, refunds, and failed-payment handling.
> **Status**: RECOMMENDED DESIGN — payment provider recommendation (D22) and business policy values (D27, D28)
> require Owner approval.

## 1. Payment Gateway Selection

### Evaluation (Indonesian tourism e-commerce context)

| Criterion | Midtrans Snap (RECOMMENDED) | Xendit | Stripe |
|-----------|-----------------------------|--------|--------|
| Local payment methods (QRIS, GoPay, OVO, DANA, ShopeePay, VA banks, cards) | ● Broad | ● Broad | ○ Limited local wallet support |
| Indonesia merchant onboarding | ● Established, tourism/SME common | ● Strong | ◐ Restricted availability/policies |
| Hosted checkout (PCI scope reduction) | ● Snap popup/redirect | ● Checkout/invoice | ● Checkout |
| Webhook signature | ● SHA-512 checksum (`order_id`+`status_code`+`gross_amount`+ServerKey) | ● Callback token/signature | ● HMAC |
| Status query API | ● | ● | ● |
| Refund API / dashboard | ● Full/partial via API + dashboard | ● API + dashboard | ● |
| Sandbox quality | ● | ● | ● |
| Fees / settlement (must confirm with provider quote) | Standard Indonesian gateway rates — obtain current quote | Comparable — obtain current quote | Higher for IDR/cross-border |
| Lock-in risk | ◐ Snap token model; mitigated by `PaymentProvider` abstraction | ◐ Same | ◐ |

**Recommendation: Midtrans Snap as primary gateway**, behind a `PaymentProvider` interface so Xendit can be
added/swapped if commercial terms are better. Owner must create the merchant account, complete KYC, provide
sandbox + production credentials, and confirm fees/settlement/payout account (D22/M19).

## 2. Payment Lifecycle & States

Payment attempt status (`payment_attempts.status`):
`CREATED` → `PENDING` → `PAID` | `FAILED` | `EXPIRED` | `CANCELLED` → (refund tracking in `refunds`)

Normalized gateway status mapping (Midtrans):

| Midtrans `transaction_status` | Normalized | Booking effect (if state allows) |
|-------------------------------|------------|-----------------------------------|
| `pending` | `PENDING` | none |
| `capture` + `fraud_status=accept` (card) | `PAID` | confirm booking |
| `capture` + `fraud_status=challenge` | `PENDING` (manual review alert) | none until accept/deny |
| `settlement` | `PAID` | confirm booking |
| `deny` / `failure` | `FAILED` | booking `PAYMENT_FAILED` (retry allowed before deadline) |
| `cancel` | `CANCELLED` attempt | `PAYMENT_FAILED`/`APPROVED_AWAITING_PAYMENT` per deadline |
| `expire` | `EXPIRED` attempt | retry if deadline not passed, else booking `EXPIRED` |
| `refund` / `partial_refund` | reflected in `refunds` | refund flow |
| `chargeback` / `partial_chargeback` | finance exception | manual review, evidence submission |

## 3. End-to-End Payment Flow (Happy Path)

```
Guest (browser)            Astro server (Cloudflare)              Postgres (Supabase)             Midtrans
      │                              │                                  │                             │
      │ 1. Submit booking request    │                                  │                             │
      ├─────────────────────────────▶│ create_booking_request (RPC)     │                             │
      │                              ├─────────────────────────────────▶│ PENDING_CONFIRMATION        │
      │◀── request received ─────────┤                                  │                             │
      │                              │         Admin verifies availability & approves (T2)           │
      │                              │                                  │ APPROVED_AWAITING_PAYMENT   │
      │                              │                                  │ + ACTIVE hold + deadline    │
      │◀── email: payment required ──┴──────────────────────────────────┤ outbox → Resend             │
      │ 2. Click "Pay now"           │                                  │                             │
      ├─────────────────────────────▶│ begin_payment_attempt (RPC)      │                             │
      │                              ├─────────────────────────────────▶│ lock + verify deadline/hold │
      │                              │                                  │ create attempt PENDING      │
      │                              ├──── create Snap transaction ────────────────────────────────────▶│
      │                              │◀─── token / redirect_url ────────────────────────────────────────┤
      │◀── Snap UI + redirect ───────┤                                  │ booking PAYMENT_PROCESSING │
      │ 3. Guest pays in Snap UI     │                                  │                             │
      │                              │                                  │                             │
      │                              │◀────── webhook (HTTP POST /api/webhooks/midtrans) ──────────────┤
      │                              │ verify signature (raw body + ServerKey)                        │
      │                              │ validate amount/order/status     │                             │
      │                              ├── apply_payment_event (RPC, idempotent) ──────────────────────▶│
      │                              │                                  │ PAID + CONFIRMED + voucher  │
      │                              │                                  │ + outbox notification       │
      │◀── confirmation + voucher email (outbox worker → Resend) ───────┤                             │
      │ 4. Browser return page       │                                  │                             │
      ├─────────────────────────────▶│ reads booking status from DB     │                             │
      │◀── shows verified status only (never trusts URL param alone) ───┤                             │
```

### Rules
1. **Server creates the transaction** with `amount_idr` read from the booking snapshot — never from the client.
2. `order_id` = `payment_attempts.id` / unique `provider_order_id` mapped 1:1 to one attempt.
3. Snap `expiry` set to `payment_deadline` (same instant stored on hold).
4. Browser redirect (`finish_redirect_url`) is **not** proof of payment; the return page polls/reads server
   state, which only changes after verified webhook or server-side status query.
5. Payment instructions (if manual instructions are shown by Snap) come from the gateway; BaliGO email contains
   the payment link, booking reference, amount, and deadline.

## 4. Webhook Verification & Idempotency

Endpoint: `POST /api/webhooks/midtrans` (server route; CSRF-exempt but signature-verified; no auth cookie; raw body).

Processing steps:
1. Read raw body bytes; parse JSON; extract `order_id`, `status_code`, `gross_amount`, `transaction_status`,
   `fraud_status`, `transaction_id`, `payment_type`, `transaction_time`, `signature_key`.
2. Compute `SHA512(order_id + status_code + gross_amount + serverKey)` and compare constant-time with received
   `signature_key`. Reject mismatch with 401 + security log.
3. Reject unknown `order_id` (no booking/payment match) with logged alert.
4. Validate `gross_amount` == attempt amount and currency IDR; mismatch → reject + finance/security alert.
5. Insert into `payment_events` with `UNIQUE(provider, provider_event_id)` (or hash of raw body when event id
   absent); if conflict → duplicate, return 200 without mutation.
6. Call `apply_payment_event(...)` in one transaction:
   - Lock payment attempt + booking row (`FOR UPDATE`).
   - Update attempt status; if paid and booking eligible → T10 (CONFIRMED + voucher + outbox), else if paid but
     ineligible → mark `LATE_PAID` / `EXCESS` exception.
   - If failure/expiry → apply T11/T12/T13 rules respecting deadline.
   - Write `payment_events.processing_result`, audit log.
7. Return 200 quickly (gateway retries on non-2xx). All heavy work (email) is via outbox, outside the request.

**Reconciliation job** (pg_cron, every 15 min + daily):
- For `PENDING` attempts near expiry or stuck `PAYMENT_PROCESSING`, query gateway status API and apply any missed
  event idempotently (same `apply_payment_event` path).
- Daily settlement/ledger report comparison: gateway settlement vs `payments`/`refunds`; produce exception list
  (late paid, amount mismatch, refund pending > X days) in admin Finance view.
- Alert on any failed job run.

## 5. Failed, Expired, Retry, Duplicate Handling

| Scenario | Behavior |
|----------|----------|
| Guest closes Snap before paying | Attempt stays `PENDING` until gateway expiry/deadline; booking remains `PAYMENT_PROCESSING` or reverts to `APPROVED_AWAITING_PAYMENT` on attempt expiry; guest may retry |
| Gateway failure/deny | T11 → `PAYMENT_FAILED`; retry allowed before deadline (new attempt, max 3 recommended) |
| Retry after failure | T15 → new payment attempt with new idempotency key; old attempt never reused; hold unchanged |
| Deadline passes unpaid | T13/T16 → `EXPIRED`; hold released; open attempts cancelled; guest notified |
| Duplicate webhook | Unique event constraint; 200 no-op |
| Two attempts paid | Second payment recorded as `EXCESS`/`DUPLICATE_PAID`; booking confirmed once; excess refunded via finance workflow |
| Paid after expiry/cancel | Recorded `LATE_PAID` on payment; booking not revived; refund initiated/flagged |
| Paid amount mismatch (under/over) | Reject as `AMOUNT_MISMATCH`; never confirm; alert; refund or manual resolution |
| `capture/challenge` (card fraud review) | Attempt stays `PENDING`; alert admin/finance; booking not confirmed until `accept` |
| Gateway/n8n/webhook outage | Outbox + reconciliation job catches missed status; gateway retries webhooks; status query fallback |
| Chargeback/dispute | Finance records dispute case, submits evidence, updates refund/chargeback ledger; booking remains historical |

## 6. Refund & Cancellation Policy Framework

Policy values are business/legal decisions (D28) — the platform supports them; defaults below are **recommended
until Owner/legal approves final policy**:

| When cancelled | Recommended policy (placeholder pending D28) | Refund |
|----------------|----------------------------------------------|--------|
| Before admin approval (`PENDING_CONFIRMATION`) | Free cancellation | None due (unpaid) |
| After approval, before payment | Free cancellation | None due (unpaid) |
| After `CONFIRMED`, ≥ 7 days before activity | Full refund minus any non-recoverable gateway fee (or full) | Configurable % |
| After `CONFIRMED`, 2–7 days before | 50% refund (configurable) | Configurable % |
| After `CONFIRMED`, < 48h / no-show | No refund (or per product policy) | Configurable |
| BaliGO cancels (operational infeasibility) | Full refund + priority rebooking option | 100% |
| Force majeure / weather cancellation by operator | Per approved reschedule/refund policy | Configurable |

Implementation: `cancellation_policies` table with rules (hours before start → refund percentage, fixed fee),
assigned to product; booking stores the policy snapshot/version applied at confirmation. Admin can override with
reason + Owner/finance authority (audited).

### Refund flow

```
Guest requests cancellation (or admin cancels)
  → request_cancellation RPC: compute refund_percent/amount per policy snapshot; booking CONFIRMED → REFUND_PENDING;
    voucher CANCELLED; create refunds row REQUESTED (or APPROVED if admin-initiated within authority)
  → Finance reviews (admin UI): approve / reject (if reject → T20 back to CONFIRMED when valid)
  → Process refund:
      • Gateway refund API (Midtrans `refund` / `cancel` for unsettled) using idempotency key
      • If gateway refund unavailable: manual bank transfer, record transfer reference/proof
  → Provider success verified (webhook or status poll or finance verification of bank transfer)
  → complete_refund RPC: refund SUCCEEDED; booking REFUNDED; audit; email receipt
```

Rules:
- **Single money trail**: every refund is a row in `refunds` linked to payment + booking; no refund without a row.
- Refund amount can never exceed captured amount minus previous successful refunds (DB check + transaction lock).
- Refund approval threshold: Finance can approve up to configured amount; Owner approval above threshold or
  goodwill exceptions (D27).
- Refund failure keeps `REFUND_PENDING`; retry uses same provider refund id where supported; never marked
  REFUNDED until funds are confirmed returned.
- Cancellation of unpaid booking (T4/T8/T9) needs no refund row.
- Voucher is invalidated at cancellation request; if refund rejected (T20), reissue a new voucher and notify.
- Customer receives cancellation/refund status emails at each verified milestone.

## 7. Pricing, Currency, Tax & Fees

- Store integer IDR; gateway amount = booking total in IDR.
- Tax display rule (`tax_included`) is product/booking-level and shown on checkout summary; Owner confirms tax
  (e.g., PPN) treatment (D35/M35).
- Payment gateway fees are a cost of sale unless policy explicitly passes them to guest (Owner decision).
- Optional deposit model (D27): if approved, add `payment_type` (`FULL` / `DEPOSIT`) and remaining-balance due
  date; recommended **full payment at launch** for simplicity, with schema prepared for deposits later.

## 8. Security Controls (payment-specific)

- Server key and webhook secrets only in server environment (Cloudflare encrypted vars / Supabase secrets).
- Never log full card data, server key, or full webhook signature; mask PII in logs.
- Webhook endpoint: signature verification, body size limit (e.g., 64 KB), rate limit, no verbose errors.
- Payment return/status endpoints require booking access token/reference + email match or signed session; never
  return other bookings' data (IDOR tests).
- Admin finance actions re-authenticated/MFA admin session; refunds require permission + audit log.
- CSP allowlist minimal gateway domains only; review `Permissions-Policy` (`payment` directive) for Snap.
- Regular reconciliation + exception alerts catch state drift and suspected fraud.

## 9. Owner Decisions Required

| ID | Decision | Recommended |
|----|----------|-------------|
| D22 / M19 | Payment gateway + merchant account, fees, settlement account | Midtrans Snap |
| D27 | Full payment vs deposit; payment deadline; retry limit; refund approval threshold | Full payment; 24h deadline; 3 retries; finance threshold IDR value to be set |
| D28 / M21 | Cancellation/refund/reschedule policy (legal + product-level) | Draft framework §6 pending legal review |
| D35 / M35 | Tax treatment and price display | Confirm with accountant |

## 10. Cross-References

- `docs/BOOKING_STATE_MACHINE.md` — booking states/transitions
- `docs/DATABASE_SCHEMA.md` — payments/payment_events/refunds tables and RPCs
- `docs/NOTIFICATION_AND_E_VOUCHER.md` — payment notification emails
- `docs/THREAT_MODEL.md` — payment fraud and webhook threats
- `docs/DECISION_LOG.md` — AD-16, D22, D27, D28
