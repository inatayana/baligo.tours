# Product Data Model & Lifecycle — BaliGO Platform

> BGO-ARCH-01 deliverable. Defines how real commercial products are structured, verified, approved, published,
> and booked.
> **Single source of truth** for product fields and lifecycle. Schema implementation: `docs/DATABASE_SCHEMA.md`.

## 1. Principles

1. **Real products only** — no fabricated descriptions, prices, itineraries, images, meeting points, supplier
   credentials, availability, or customer promises (AD-14).
2. **Operationally verified before commercial use** — a product cannot be published or bookable until an admin
   with operations responsibility has verified operational feasibility, and the Owner has approved publication.
3. **Owner approval gates publication** — final catalog and commercial content require explicit Owner approval.
4. **Published data is stable** — changing critical commercial fields requires re-verification and re-approval;
   in-flight bookings keep an immutable snapshot of what was sold.
5. **Internal vs public** — supplier commercial terms, internal contacts, payout data, and incident notes are
   internal-only and never exposed on public pages/APIs.

## 2. Core Entities

```
Supplier/Operator (internal)
        │ 1..n
Product ──┬── Category (AD-10 taxonomy: exactly one primary; optional secondary themes)
          ├── Product Version (draft → verified → approved → published; immutable once published)
          ├── Media (images, alt text, captions, order)
          ├── Itinerary steps (day/sequence, duration)
          ├── Inclusions / Exclusions
          ├── Booking Options / Variants (participant categories, transport mode, add-ons)
          ├── Availability Rules + Slot Calendar + Blackout Dates
          ├── Pickup Zones / Meeting Points
          ├── SEO metadata
          ├── Verification Records (operational checks, evidence refs)
          └── Approval Records (Owner approval, approver, date, notes)
Booking references Published Product Version + price snapshot
```

## 3. Product Lifecycle

| State | Meaning | Publicly visible? | Bookable? | Who can move here |
|-------|---------|-------------------|-----------|-------------------|
| `DRAFT` | Content being prepared; incomplete fields allowed but validation shows gaps | No | No | Content/Admin creates |
| `OPERATIONALLY_VERIFIED` | Ops admin confirmed feasibility, supplier, meeting/pickup, duration, itinerary, inclusions, pricing, availability rules | No (internal review) | No | Operations/Admin verifies |
| `OWNER_APPROVED` | Owner explicitly approved commercial content, pricing, images | No (ready to publish) | No | Owner (or delegated publisher) |
| `PUBLISHED` | Live commercial listing; indexed and bookable | Yes | Yes | Owner/Publisher publishes |
| `TEMPORARILY_UNAVAILABLE` | Hidden from booking; page may show unavailable notice or be noindexed per decision | Page visible only if SEO-safe; not bookable | No | Ops/Admin sets; auto when no available slots for all future dates |
| `ARCHIVED` | Retired product; never bookable; URL 410/redirect per SEO policy | No (404/410) | No | Owner/Admin |

### Allowed transitions

| From → To | Trigger | Guard / Notes |
|-----------|---------|---------------|
| `DRAFT` → `OPERATIONALLY_VERIFIED` | Admin marks verified with checklist | All mandatory fields complete; at least one image; itinerary; price; availability rules; supplier record active |
| `OPERATIONALLY_VERIFIED` → `OWNER_APPROVED` | Owner approval recorded | Owner role; approval note + timestamp |
| `OPERATIONALLY_VERIFIED` / `OWNER_APPROVED` → `DRAFT` | Rework requested | Audit logged with reason |
| `OWNER_APPROVED` → `PUBLISHED` | Publish | All publish-gate checks pass; slug unique; SEO fields valid; no unapproved placeholders detected |
| `PUBLISHED` → `TEMPORARILY_UNAVAILABLE` | Ops/Owner action or automatic | Reason required; existing paid bookings unaffected; removed from sitemap/indexation per §6 |
| `TEMPORARILY_UNAVAILABLE` → `PUBLISHED` | Re-enable | Requires valid future availability; approval record still valid |
| `PUBLISHED` / `TEMPORARILY_UNAVAILABLE` / `OWNER_APPROVED` → `DRAFT` (new version) | Edit critical fields | Creates new draft version; **current published version stays live** until new version is re-approved and published |
| Any non-published state → `ARCHIVED` | Retire | Soft delete; never hard-delete referenced products |
| `PUBLISHED` → `ARCHIVED` | Retire | Requires no active future bookings or explicit migration plan; URL returns 410 or 301 to approved replacement |

### Critical fields (require re-verification + re-approval after publish)

Price, participant categories/pricing, inclusions/exclusions, duration, itinerary, meeting/pickup info,
availability rules/capacity, supplier/operator, what's included/not included, cancellation policy reference.
Cosmetic-only edits (typo in description, image alt text) may follow a lighter re-publish approval with audit log.

## 4. Required vs Optional Fields

### Required for `OPERATIONALLY_VERIFIED` (and `PUBLISHED`)

| Field group | Fields |
|-------------|--------|
| Identity | `slug` (kebab-case, immutable after publish), `title`, `short_summary` (≤160 chars), `category` (one of 8 AD-10 slugs), `product_type` |
| Supplier | `supplier_id` (verified active supplier), `operator_name` (public display if approved), supplier contact internal |
| Description | `overview` (rich text sanitized), `highlights[]`, `what_to_bring[]` (if applicable), `not_suitable_for[]` (if applicable) |
| Duration | `duration_minutes` or `duration_days`, `duration_label` |
| Location | `meeting_point` (name, address, lat/lng, maps URL, instructions), `pickup_zones[]` where transfer option exists |
| Itinerary | ordered steps with time/sequence, title, description |
| Inclusions / Exclusions | non-empty `inclusions[]`, explicit `exclusions[]` |
| Pricing | currency `IDR`, base price per participant category, child/infant rules, add-ons/optional extras, tax display rule (`tax_included` boolean) |
| Booking options | at least one active option/variant; participant categories with min/max; group size min/max |
| Availability | `availability_rules` (weekday schedule, time slots, capacity per slot, cut-off minutes, min/max advance days), blackout dates |
| Media | ≥1 approved image with alt text (recommended ≥3); no stock/placeholder misrepresentation |
| Operational | `operational_status_note`, emergency/ops contact (internal), check-in instructions, voucher redemption instructions |
| Cancellation | `cancellation_policy_id` (approved policy text) |
| SEO | `meta_title`, `meta_description`, canonical slug |
| Ownership | `verified_by`, `verified_at`, `approved_by`, `approved_at` |

### Optional fields

`secondary_categories[]` / discovery themes (e.g., Nature as discovery attribute only, never a primary category),
`languages_offered[]`, `accessibility_notes`, `what_to_bring`, `minimum_age`, `maximum_weight`, `fitness_level`,
`weather_dependency`, `photos` beyond minimum, `video_url` (approved only), `FAQ[]` (per product), `map_embed`,
`related_products[]`, `tags[]`, `badges[]` (only factual, e.g., "Private tour", never unverifiable claims).

### Prohibited / never fabricated

Fake reviews/ratings, fake scarcity ("only 1 left"), invented supplier credentials/licences, invented
sustainability claims, invented discounts, unavailable-in-reality schedules, copied third-party copy/images
without licence, placeholder prices presented as final.

## 5. Pricing & Participant Model

- **Currency**: IDR integer (no decimals). Display format per locale but source value integer IDR.
- **Participant categories** (configurable per product, not hard-coded globally): Adult, Child, Infant, Senior,
  Youth — each with age range, price, min/max per booking, eligibility rules.
- **Pricing calculation (server-side only)**:
  `subtotal = Σ(category_count × unit_price) + Σ(addon_qty × addon_price) + pickup_zone_surcharge`
  then policy tax/discount rules → `total_idr`. All calculations snapshotted to `booking_price_snapshot`.
- **Booking options / variants**: e.g., Activity Only (self-drive), Activity + Private Transfer (zone surcharge),
  Private vs Shared, time slot, language, add-ons. Each option has fulfillment mode and compatibility rules.
- **Price changes**: never affect existing bookings. New price applies to new bookings only after re-approval.
- **Price display**: show approved price on published products. "Contact for pricing" is only valid for
  inquiry-only listings (not bookable) and must be explicitly flagged; bookable products always show real price.

## 6. Availability & Inventory Model (summary)

Full concurrency rules in `docs/BOOKING_STATE_MACHINE.md` §4.

- `availability_rules`: per product option — weekdays, time slots, slot capacity, min/max participants,
  booking cut-off (minutes/hours before start), advance booking window.
- `availability_exceptions`: date/slot overrides — capacity override, blocked (blackout), extra capacity, or
  custom time slot.
- Computed availability for a date = rule capacity ± exception − confirmed bookings − active holds.
- Admin calendar shows per-slot capacity, holds, confirmed bookings, and blackout controls.
- Capacity slots are keyed by `product_id + option_code + date + time slot` (not by version-scoped option id), so
  publishing a new product version does not reset or double-count capacity for dates with existing holds/bookings.
- No real-time supplier inventory integration in initial release (AD-15); admin keeps availability current.
  Supplier integration is a future adapter behind the same availability interface.

## 7. Media & Asset Management

- Upload via authenticated admin UI to `product-media` Storage bucket; server validates MIME (JPEG/PNG/WebP/AVIF),
  size (e.g., ≤10 MB source), strips EXIF/GPS metadata, generates responsive variants (e.g., 400/800/1200/1600w).
- Each media row: `product_id`, `storage_path`, `alt_text` (required), `caption`, `credit`, `sort_order`,
  `is_primary`, `is_approved`, `width`, `height`, `license_note` (internal).
- Images must be genuinely owned/licensed for BaliGO/supplier use. Placeholder/stock mislabeling prohibited.
- Deletion is soft-delete to avoid breaking referenced pages/bookings.
- Public delivery URL is stable and cache-friendly; published page `<img>` uses `srcset`, `width`/`height`
  (CLS-safe), lazy-loading below the fold, priority loading for the LCP image only.

## 8. SEO Fields & Publication Rules

- `slug`: lowercase kebab-case, unique forever; changing a published slug requires a 301 redirect record.
- `meta_title` (≤70 chars), `meta_description` (≤165 chars, unique), `og_image` (approved 1200×630 or derived
  from primary image), canonical URL derived from slug.
- Structured data generated from real approved fields only: `TouristTrip` / `Product` + `Offer` (price, currency,
  availability URL), `BreadcrumbList`, `Organization`. No fabricated ratings/reviews.
- Indexability:
  - `PUBLISHED` + valid → indexable, in dynamic sitemap.
  - `DRAFT`, `OPERATIONALLY_VERIFIED`, `OWNER_APPROVED`, `TEMPORARILY_UNAVAILABLE`, `ARCHIVED` → 404/410 (or
    noindex unavailable page per SEO policy), never in sitemap.
  - Category pages rendered/indexed only when they contain ≥1 published product (same rule as existing site).
- Content quality gate at publish: unique description ≥120 words of factual content, complete inclusions/exclusions,
  real images with alt text, approved price, verified meeting point. Owner content approval is separate from SEO
  technical validation.

## 9. Supplier / Operator Relationship

`suppliers` table (internal): legal/trading name, contact person, phone, email, address, operational areas,
services provided, verification status (`PENDING`, `VERIFIED`, `SUSPENDED`), verification evidence notes,
contract/reference notes, internal rating/performance notes, payout details (restricted role). Only approved
public display fields (e.g., operator display name) may be exposed; internal contacts and commercial terms never
reach public APIs or pages (see PPS §18 vendor protection).

A product may be supplied by multiple operators only if the product definition explicitly supports assignments;
initially one primary supplier per product option to keep operational responsibility unambiguous.

## 10. Verification & Approval Records

- **Operational verification checklist** (stored per version): supplier active & reachable; licenses/permits where
  relevant (documented, not publicly claimed unless verified); route/itinerary feasible; duration realistic;
  meeting point accurate (verified on map/site visit or supplier confirmation); capacity confirmed; pricing
  confirmed; inclusions/exclusions accurate; cancellation policy assigned; emergency contact recorded; images
  authentic.
- **Owner approval**: snapshot hash of version content, approver identity, timestamp, notes. Any change to critical
  fields invalidates the approval for a new version (old published version remains live until replaced).
- **Audit trail**: every state change and field edit logged in `audit_logs` and `product_version_events`.

## 11. Cross-References

- `docs/DATABASE_SCHEMA.md` — tables/constraints for the above
- `docs/BOOKING_STATE_MACHINE.md` — booking and inventory semantics
- `docs/ADMIN_OPERATIONS_WORKFLOW.md` — who does verification/approval and how
- `docs/SEO_STANDARDS.md` — URL, metadata, structured data, indexability
- `docs/DECISION_LOG.md` — AD-10, AD-14, AD-19
