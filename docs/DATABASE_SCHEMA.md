# Database Schema — BaliGO Platform (PostgreSQL / Supabase)

> BGO-ARCH-01 deliverable. Logical and physical schema baseline for the Supabase PostgreSQL system of record.
> **Status**: DESIGN BASELINE for Sprint 7+ migrations (`supabase/migrations/`). Not yet implemented.
> All timestamps `timestamptz` (UTC). All money `bigint` integer IDR. All primary keys `uuid`
> (`gen_random_uuid()`), except reference codes. No soft-delete on financial records; status/archival only.

## 1. Conventions

- Migrations versioned in `supabase/migrations/NNNN_description.sql`; applied staging → production via CI.
- Every table has `created_at timestamptz not null default now()`, `updated_at` (trigger), and `created_by`/
  `updated_by` where admin-owned.
- Enums via `CREATE TYPE`; transitions enforced by RPC + triggers (no direct writes from clients).
- RLS enabled on **all** tables; default deny. Direct writes to transactional tables revoked from `anon`/
  `authenticated`; writes only via `SECURITY DEFINER` RPC functions with explicit authorization checks.
- Immutable/append-only tables: `booking_status_history`, `payment_events`, `audit_logs`,
  `voucher_events`, `product_version_events`.
- PII columns (guest names, email, phone, pickup address) are never exposed by public views; support role sees
  masked values where applicable.

## 2. Enums

```sql
admin_role:            OWNER | ADMIN | OPERATIONS | FINANCE | CONTENT | SUPPORT
supplier_status:       PENDING | VERIFIED | SUSPENDED
product_status:        DRAFT | OPERATIONALLY_VERIFIED | OWNER_APPROVED | PUBLISHED
                       | TEMPORARILY_UNAVAILABLE | ARCHIVED
product_version_status:DRAFT | VERIFIED | APPROVED | PUBLISHED | SUPERSEDED
booking_status:        PENDING_CONFIRMATION | APPROVED_AWAITING_PAYMENT | PAYMENT_PROCESSING
                       | CONFIRMED | PAYMENT_FAILED | REJECTED | EXPIRED | CANCELLED
                       | REFUND_PENDING | REFUNDED | COMPLETED | NO_SHOW
hold_status:           ACTIVE | CONSUMED | RELEASED | REJECTED
payment_status:        CREATED | PENDING | PAID | FAILED | EXPIRED | CANCELLED
                       | LATE_PAID | EXCESS | AMOUNT_MISMATCH | DUPLICATE
refund_status:         REQUESTED | APPROVED | PROCESSING | SUCCEEDED | FAILED | REJECTED
voucher_status:        ACTIVE | REDEEMED | CANCELLED | REISSUED
notification_status:   QUEUED | SENDING | SENT | DELIVERED | FAILED | BOUNCED
inquiry_status:        NEW | RESPONDED | CLOSED
page_status:           DRAFT | APPROVED | PUBLISHED | ARCHIVED   -- legal/FAQ/content pages
```

## 3. Identity, Admin & RBAC

### `admin_users`
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid PK | references `auth.users(id)` on delete restrict |
| `email` | citext unique not null | from Supabase Auth |
| `full_name` | text not null | |
| `role` | admin_role not null | single role per user (simplicity); permission function maps role |
| `is_active` | boolean not null default true | deactivation blocks RPC access immediately |
| `mfa_required` | boolean not null default true | enforced via Supabase Auth TOTP |
| `last_login_at` | timestamptz | updated on login |

**Helper function** `public.has_permission(action text) returns boolean` — maps `auth.uid()` → active admin role →
allowed action. Used in RLS policies and RPC guards. Service role bypasses RLS only in server-only routes.

Admin auth: Supabase Auth email+password, mandatory TOTP MFA enrollment before first admin use, session cookies
set server-side via `@supabase/ssr` (`HttpOnly`, `Secure`, `SameSite=Lax`), idle timeout configured, login events
written to `audit_logs`. No self-signup; admin users provisioned by Owner via SQL/admin UI.

### `audit_logs` (append-only)
`id`, `actor_type` (`ADMIN|SYSTEM|GUEST`), `actor_id` (uuid null), `action` (text), `entity_type`, `entity_id`,
`before` jsonb, `after` jsonb, `ip` inet, `user_agent` text, `request_id` text, `created_at`.
Indexes: `(entity_type, entity_id)`, `(actor_id, created_at)`, `(created_at)`.

## 4. Supplier & Product Catalog

### `suppliers` (internal)
`id`, `display_name` (public only if approved), `legal_name`, `contact_name`, `contact_email`, `contact_phone`,
`address`, `operational_areas text[]`, `services_provided`, `status supplier_status`, `verification_notes`,
`contract_reference`, `payout_details jsonb` (finance-only via column-level/RLS restriction), `created_by`,
`verified_by`, `verified_at`, `updated_at`.
Only `display_name` (when `is_public_name_approved`) and public contact fields (if approved) may be exposed.

### `categories` (seeded — AD-10 taxonomy)
`id`, `slug` unique (`tours`, `experiences`, `activities`, `culinary`, `crafted`, `retreats`, `mobility`,
`hospitality`), `display_label`, `filter_chip_label`, `description`, `sort_order`, `is_active`.
Discovery themes (e.g., `nature`) stored in `discovery_themes` + `product_themes` — never a primary category.

### `products` (identity + lifecycle)
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid PK | |
| `slug` | text unique not null | immutable after publish; kebab-case check |
| `status` | product_status not null default 'DRAFT' | lifecycle |
| `category_id` | uuid not null FK categories | exactly one primary category |
| `supplier_id` | uuid not null FK suppliers | primary operator |
| `draft_version_id` | uuid FK product_versions | current working version |
| `published_version_id` | uuid FK product_versions | currently live version |
| `published_at` | timestamptz | |
| `unavailable_reason` | text | when TEMPORARILY_UNAVAILABLE |
| `archived_at` | timestamptz | |
| `created_by`, `updated_by` | uuid FK admin_users | |

### `product_versions` (immutable once PUBLISHED)
`id`, `product_id` FK, `version_no` int, `status product_version_status`, `title`, `short_summary`,
`overview` (sanitized rich text/HTML → stored as JSON blocks or sanitized markdown), `highlights text[]`,
`duration_minutes int`, `duration_days int`, `duration_label`, `location_name`, `meeting_point_name`,
`meeting_point_address`, `meeting_point_lat numeric`, `meeting_point_lng numeric`, `meeting_point_maps_url`,
`meeting_point_instructions`, `checkin_instructions`, `what_to_bring text[]`, `not_suitable_for text[]`,
`min_age int`, `max_weight_kg int`, `fitness_level`, `languages_offered text[]`, `accessibility_notes`,
`tax_included boolean`, `cancellation_policy_id` FK, `seo_meta_title`, `seo_meta_description`,
`og_image_media_id`, `verified_by`, `verified_at`, `verification_checklist jsonb`, `approved_by`, `approved_at`,
`approval_note`, `content_hash` (sha256 of critical fields for approval integrity), `created_at`, `created_by`.
Constraint: `UNIQUE(product_id, version_no)`; one `PUBLISHED` version per product (partial unique index).

### Child tables (keyed to `product_version_id` — draft edits never affect live)
- `product_media`: `id`, `product_version_id`, `storage_path`, `alt_text` not null, `caption`, `credit`,
  `sort_order`, `is_primary`, `is_approved`, `width`, `height`, `mime_type`, `sha256`.
- `product_itinerary_steps`: `id`, `product_version_id`, `day_no`, `step_no`, `title`, `description`,
  `start_offset_minutes`, `duration_minutes`.
- `product_inclusions`: `product_version_id`, `kind` (`INCLUSION|EXCLUSION`), `item`, `sort_order`.
- `product_options` (variant/fulfillment): `id`, `product_version_id`, `code`, `name`, `description`,
  `fulfillment_mode` (`SELF_DRIVE|PRIVATE_TRANSFER|SHARED_TRANSFER|PRESENTIAL|DELIVERY|OTHER`),
  `is_active`, `min_participants`, `max_participants`, `base_price_idr` (nullable if categories define price),
  `sort_order`.
- `product_participant_categories`: `id`, `product_option_id`, `code` (`ADULT|CHILD|INFANT|SENIOR|YOUTH|CUSTOM`),
  `label`, `min_age`, `max_age`, `price_idr` not null, `min_qty`, `max_qty`, `is_active`.
- `product_addons`: `id`, `product_option_id`, `name`, `description`, `price_idr`, `pricing_unit`
  (`PER_BOOKING|PER_PERSON|PER_UNIT`), `is_active`.
- `pickup_zones`: `id`, `product_version_id`, `name`, `description`, `surcharge_idr`, `is_active`.
- `product_pickup_zone_options`: `(product_option_id, pickup_zone_id)`.
- `product_faqs`: `id`, `product_version_id`, `question`, `answer`, `sort_order`.
- `product_themes`: `(product_version_id, theme_id)` — discovery only.
- `product_related`: `(product_version_id, related_product_id)`.

### Approval/verification history
`product_version_events`: `id`, `product_version_id`, `event` (`CREATED|SUBMITTED|VERIFIED|APPROVAL_REQUESTED|
APPROVED|REJECTED|PUBLISHED|UNPUBLISHED|SUPERSEDED`), `actor_id`, `note`, `created_at` (append-only).

## 5. Availability & Inventory

### `availability_rules`
`id`, `product_version_id`, `product_option_id`, `weekday` smallint (0–6), `start_time time`, `end_time time`,
`slot_label`, `capacity int not null check (capacity > 0)`, `cutoff_minutes int not null default 1440`,
`min_advance_days int not null default 0`, `max_advance_days int`, `is_active`.
Unique `(product_option_id, weekday, start_time)`.

### `availability_exceptions`
`id`, `product_option_id`, `exception_date date`, `start_time time`, `kind` (`BLOCKED|CAPACITY_OVERRIDE|
EXTRA_SLOT`), `capacity_override int`, `reason`, `created_by`, `created_at`.
Unique `(product_option_id, exception_date, start_time, kind)`.

### `capacity_slots` (materialized per product/option/date/slot for locking)
`id`, `product_id` FK `products`, `option_code text not null` (stable option identity across product versions),
`slot_date date`, `start_time time`, `capacity int not null`, `is_blocked boolean default false`,
`updated_at`.
Unique `(product_id, option_code, slot_date, start_time)`.
Rows are generated lazily on first booking/hold for a date (computed from the **currently published version's**
`availability_rules` + `availability_exceptions`, mapped to `product_id` + `option_code`) and then locked with
`SELECT ... FOR UPDATE` for capacity operations. Capacity is therefore stable across product version changes:
existing confirmed bookings/holds keep consuming the same slot when a new version is published; new versions only
change future availability rules, not historical capacity accounting.

### `inventory_holds`
`id`, `booking_id` FK, `capacity_slot_id` FK, `quantity int not null check (quantity > 0)`,
`status hold_status not null default 'ACTIVE'`, `expires_at timestamptz not null`,
`created_at`, `released_at`, `released_reason`.
Partial index/constraint: at most one `ACTIVE` hold per booking+slot.

**Capacity invariant** (enforced in RPC inside transaction on locked slot row):
`confirmed_participants_for_slot + Σ(active holds quantity) + requested_qty <= capacity`.
Confirmed participants are derived from `bookings` where `status IN ('CONFIRMED','COMPLETED','NO_SHOW')` and
`capacity_slot_id` matches (store `capacity_slot_id` on booking item for exact accounting).

## 6. Customers & Bookings

### `customers`
`id`, `email citext not null`, `full_name`, `phone` (E.164/WhatsApp), `country`, `preferred_language` default 'en',
`marketing_opt_in boolean default false`, `notes_internal` (admin only), `created_at`, `updated_at`.
Unique index on lower(email). Guest checkout creates/links customer by email; no password/account initially.
PII access restricted (admin/ops/support masked; finance sees billing fields only).

### `bookings`
| Column | Type | Notes |
|--------|------|-------|
| `id` | uuid PK | |
| `reference` | text unique not null | `BGO-YYYYMMDD-XXXXXX` (Crockford base32 random, ≥30 bits entropy; retry on collision) |
| `access_token_hash` | text | hash of token for guest status page link |
| `customer_id` | uuid FK customers | |
| `product_id` | uuid FK products | |
| `product_version_id` | uuid FK product_versions | version sold (immutable) |
| `product_option_id` | uuid FK product_options | |
| `capacity_slot_id` | uuid FK capacity_slots | slot being held/booked |
| `activity_date` | date not null | denormalized for queries |
| `start_time` | time not null | |
| `timezone` | text not null default 'Asia/Makassar' | display |
| `status` | booking_status not null default 'PENDING_CONFIRMATION' | |
| `participant_count` | int not null check (>0) | total |
| `participants` | jsonb not null | snapshot: [{category, qty, unit_price_idr, names?}] |
| `addons` | jsonb | snapshot |
| `pickup_zone_id` | uuid | |
| `pickup_address` | text | guest pickup if transfer |
| `price_snapshot` | jsonb not null | line items, subtotal, tax, total_idr, currency, policy version |
| `total_idr` | bigint not null check (total_idr >= 0) | |
| `currency` | char(3) not null default 'IDR' | |
| `cancellation_policy_snapshot` | jsonb | policy applied |
| `request_expires_at` | timestamptz | admin response deadline |
| `payment_deadline` | timestamptz | set on approval |
| `approved_by`, `approved_at` | uuid, timestamptz | |
| `rejected_by`, `rejected_at`, `rejection_reason` | | |
| `confirmed_at` | timestamptz | |
| `cancelled_at`, `cancelled_by`, `cancellation_reason` | | |
| `idempotency_key` | text unique not null | booking submission idempotency |
| `guest_note` | text | |
| `created_at`, `updated_at` | | |
| `version` | int not null default 1 | optimistic locking helper |

Indexes: `reference`, `status`, `activity_date`, `customer_id`, `product_id`, `payment_deadline`,
`(status) WHERE status IN ('PENDING_CONFIRMATION','APPROVED_AWAITING_PAYMENT','PAYMENT_PROCESSING')`.

### `booking_status_history` (append-only)
`id`, `booking_id`, `from_status`, `to_status`, `event` text, `actor_type` (`GUEST|ADMIN|SYSTEM`), `actor_id`,
`reason`, `metadata jsonb`, `created_at`.

### `booking_participants`
Optional normalized breakdown if names required per participant: `id`, `booking_id`, `category_code`,
`full_name`, `age`, `notes`.

## 7. Payments & Refunds

### `payment_attempts`
`id` uuid PK (= provider order id or mapped via `provider_order_id` unique), `booking_id` FK,
`attempt_no int not null`, `idempotency_key` text unique not null, `provider text not null default 'midtrans'`,
`provider_order_id` text unique not null, `provider_transaction_id` text, `status payment_status not null default 'CREATED'`,
`amount_idr bigint not null check (> 0)`, `currency char(3) not null default 'IDR'`, `payment_method text`,
`redirect_url text`, `token text` (provider snap token, server-side only), `expires_at timestamptz`,
`paid_at timestamptz`, `failure_reason text`, `raw_status_payload jsonb`, `created_by`, `created_at`, `updated_at`.
Unique `(booking_id, attempt_no)`.

### `payment_events` (append-only, idempotent)
`id`, `provider text not null`, `provider_event_id text not null`, `payment_attempt_id` (nullable for unmatched),
`provider_order_id text`, `signature_verified boolean not null`, `raw_payload jsonb not null`,
`normalized_status text`, `processing_result text` (`APPLIED|DUPLICATE|REJECTED|LATE_PAID|EXCESS|
AMOUNT_MISMATCH|UNKNOWN_ORDER|INVALID_SIGNATURE`), `processed_at`, `created_at`.
Unique `(provider, provider_event_id)`.

### `refunds`
`id` uuid PK, `booking_id` FK, `payment_attempt_id` FK, `amount_idr bigint not null check (>0)`,
`reason text not null`, `status refund_status not null default 'REQUESTED'`, `requested_by` (uuid / actor),
`approved_by`, `approved_at`, `provider_refund_id`, `idempotency_key` unique not null,
`settlement_reference` (manual bank transfer ref), `proof_storage_path` (private), `processed_at`, `failure_reason`,
`created_at`, `updated_at`.
DB trigger/check: `SUM(refunds.amount_idr WHERE status='SUCCEEDED') <= payment_attempts.amount_idr`.

### `reconciliation_exceptions`
`id`, `booking_id`, `payment_attempt_id`, `refund_id`, `kind` (`LATE_PAID|EXCESS|AMOUNT_MISMATCH|REFUND_FAILED|
MISSING_EVENT|STUCK_PENDING|OTHER`), `details jsonb`, `status` (`OPEN|RESOLVED|IGNORED`), `resolved_by`,
`resolved_at`, `resolution_note`, `created_at`.

## 8. Vouchers, Notifications & Inquiries

### `vouchers`
`id` uuid PK, `booking_id` uuid not null FK, `token` text unique not null (≥128-bit random),
`booking_reference` text not null, `status voucher_status not null default 'ACTIVE'`, `issued_at timestamptz`,
`redeemed_at`, `redeemed_by`, `cancelled_at`, `cancel_reason`, `superseded_by_voucher_id`,
`pdf_storage_path` (private bucket), `payload_snapshot jsonb not null` (product/date/participants/meeting/instructions
at issuance), `created_at`.
Partial unique index: `UNIQUE(booking_id) WHERE status = 'ACTIVE'`.

### `voucher_events` (append-only)
`id`, `voucher_id`, `event` (`ISSUED|DELIVERED|RESENT|REDEEMED|CANCELLED|REISSUED|VERIFIED`), `actor_type`,
`actor_id`, `metadata`, `created_at`.

### `notifications` (transactional outbox)
`id` uuid PK, `event_key` text unique not null, `booking_id` (nullable), `template_key` text not null,
`channel` (`EMAIL|ADMIN_EMAIL`), `recipient_email citext not null`, `recipient_name`, `payload jsonb not null`,
`status notification_status not null default 'QUEUED'`, `attempts int not null default 0`,
`next_attempt_at timestamptz`, `provider_message_id text`, `last_error text`, `sent_at`, `delivered_at`,
`bounced_at`, `created_at`, `updated_at`.
Index `(status, next_attempt_at)` for worker claim.

### `message_deliveries` (provider webhook events)
`id`, `notification_id`, `provider`, `provider_event_id` unique, `event_type`, `payload jsonb`, `occurred_at`,
`created_at`.

### `inquiries`
`id`, `product_id` (nullable), `name`, `email`, `whatsapp`, `preferred_contact`, `message`, `consent boolean`,
`status inquiry_status default 'NEW'`, `assigned_to`, `internal_notes`, `ip_hash`, `user_agent`, `created_at`,
`closed_at`.

## 9. CMS Pages & Settings

### `content_pages`
`id`, `slug` unique (`about`, `faq`, `privacy`, `terms`, or landing sections), `title`, `body` (sanitized blocks),
`meta_title`, `meta_description`, `status page_status default 'DRAFT'`, `noindex boolean default true`,
`approved_by`, `approved_at`, `published_at`, `updated_by`, `updated_at`.
SEO rule: only `PUBLISHED` + `noindex=false` pages are indexed/sitemapped. Legal/FAQ stay noindex until approved.

### `site_settings` (key/value, admin-managed, audited)
Keys include `payment_deadline_hours`, `request_expiry_hours`, `payment_retry_limit`, `booking_terms_version`,
`refund_approval_threshold_idr`, `whatsapp_number`, `business_email`, `support_hours`,
`cancellation_policy_default_id`, `reminder_schedule`. Values validated by RPC; changes audited.

### `cancellation_policies`
`id`, `name`, `version`, `rules jsonb` (tiers: hours_before → refund_percent/fixed_fee),
`is_default`, `is_active`, `approved_by`, `approved_at`. Immutable once referenced by a confirmed booking
(snapshot stored on booking).

### `faq_items`
`id`, `question`, `answer`, `category`, `sort_order`, `is_published`, `approved_by`, `approved_at`.

### `redirects`
`source_path` unique, `target_path`, `status_code` (301/302), `reason`, `created_at`.

## 10. RPC Functions (security definer, auth checks inside)

| Function | Purpose |
|----------|---------|
| `quote_booking(product_version_id, option_id, date, time, participants, addons, pickup_zone)` | Server-side price + availability preview (no state change) |
| `create_booking_request(...)` | T1; validates quote/publish state, creates booking + status history + notifications |
| `admin_approve_booking(booking_id, note)` | T2; locks slot, creates hold + deadline + approval fields + notifications |
| `admin_reject_booking(booking_id, reason)` | T3 |
| `cancel_booking(booking_id, actor, reason)` | T4/T8/T9/T14/T17; releases hold/cancels attempts |
| `begin_payment_attempt(booking_id, idempotency_key)` | T6/T15; creates attempt row; server calls provider then stores order id |
| `apply_payment_event(provider, event...)` | Idempotent webhook/status processing: T10–T13, exceptions |
| `confirm_booking_and_issue_voucher(booking_id)` | Internal transactional helper: T10 + voucher + outbox |
| `request_cancellation(booking_id, reason, actor)` | T18; policy computation; voucher cancel; refund row |
| `approve_refund(refund_id, note)` / `reject_refund` / `complete_refund` | Refund workflow T19/T20 |
| `reschedule_booking(booking_id, new_slot, actor)` | T24 atomic slot transfer + voucher reissue |
| `redeem_voucher(token/scan, staff_id)` | Voucher redeem + booking T22; idempotent guard |
| `mark_no_show(booking_id, reason)` | T23 |
| `expire_stale_bookings()` | pg_cron sweep: T5/T7/T13/T16 + release holds |
| `enqueue_notification(...)` / `claim_notifications(limit)` | Outbox helpers |
| `admin_publish_product(product_id)` | Lifecycle publish gate checks (Owner only) |
| `admin_verify_product(product_version_id, checklist)` / `admin_approve_product` | Lifecycle transitions |
| `submit_inquiry(...)` | Rate-limited inquiry persistence + admin notification |
| `log_audit(...)` | Internal audit helper |

All state-changing RPCs: verify actor via `auth.uid()`/role or service-role context flag, check current state
with `FOR UPDATE`, enforce allowed transition, write status history + audit, and are safe to retry where applicable.

## 11. RLS Policy Summary

| Table(s) | `anon` / public | `authenticated` admin | Notes |
|----------|-----------------|----------------------|-------|
| `products`, published child tables | SELECT via `published_products` view only | Full per role (content edit, owner publish) | Public views exclude internal fields |
| `suppliers` | none | Role-based; `payout_details` finance/owner only | Internal only |
| `bookings`, `customers`, `participants` | none (guest access via server API) | Role-based; support sees masked PII | Server route validates guest reference+email |
| `payment_attempts`, `payment_events`, `refunds` | none | Finance/owner read; writes via RPC only | Service role only for provider server calls |
| `vouchers` | none | Ops/admin read/redeem; guest via token route | Token possession + rate limit |
| `notifications`, `inquiries` | none | Admin/ops/support per scope | |
| `audit_logs` | none | Owner; finance scope | Append-only; no update/delete policy |
| `content_pages` public view | SELECT where status='PUBLISHED' | Content/owner write | |

## 12. Data Retention & Backups

- Retention defaults (Owner/legal confirm D33): bookings/payments/refunds/invoices retained ≥ 7 years (tax/
  dispute); audit logs ≥ 2 years; inquiries 12 months; marketing consent records as long as consent active;
  abandoned `PENDING_CONFIRMATION` bookings anonymized after 12 months; PII minimization on public voucher
  verification pages.
- Backups: Supabase Pro daily automated backups + Point-in-Time Recovery; weekly logical `pg_dump` exported to
  encrypted Cloudflare R2/Storage bucket; restore procedure tested quarterly; RPO ≤ 15 min (PITR), RTO ≤ 4 h
  (recommended targets).
- Deletion requests: legal/owner process; pseudonymize non-financial PII while retaining legally required
  financial records.

## 13. Cross-References

- `docs/PRODUCT_DATA_MODEL.md` — product fields/lifecycle
- `docs/BOOKING_STATE_MACHINE.md` — states/transitions/invariants
- `docs/PAYMENT_AND_REFUND_FLOW.md` — payment/refund rules
- `docs/NOTIFICATION_AND_E_VOUCHER.md` — voucher/notification content
- `docs/THREAT_MODEL.md`, `docs/SECURITY_STANDARDS.md` — controls
