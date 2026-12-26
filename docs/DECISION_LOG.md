# Decision Log — BaliGO Full Platform

> BGO-ARCH-01 consolidated decision register. Single source of truth for Owner decisions, recommended technical
> decisions pending approval, missing information, and supersessions.
> Historical Sprint 0 decisions are preserved; superseded entries are marked, not deleted.

## 1. Approved Product Owner Decisions (AD-1 through AD-12)

| ID | Decision | Approved Value | Status |
|----|----------|----------------|--------|
| AD-1 | Master Brand | BaliGO | Approved (retained) |
| AD-2 | Descriptor | Destination & Hospitality | Approved (retained) |
| AD-3 | Working Tagline | Discover Bali Beyond the Ordinary | Approved (retained) |
| AD-4 | Domain | baligo.tours | Approved (retained) |
| AD-5 | Primary Language | English | Approved (retained) |
| AD-6 | Technology Stack | Astro + React + TypeScript + Tailwind CSS | Approved (retained) |
| AD-7 | Hosting | Cloudflare Pages | Approved (retained; D19 resolved to Cloudflare) |
| AD-8 | Architecture | Static-first, islands architecture | Approved (retained for public content/rendering; transactional features are server-side per AD-20) |
| AD-9 | MVP Exclusions | No Supabase/Auth, no Midtrans, no booking engine, no user authentication | **SUPERSEDED by AD-20** (historical record retained) |
| AD-10 | Strategic Business Categories | Eight BaliGO-prefixed categories: BaliGO Tours, Experiences, Activities, Culinary, Workshops & Classes, Retreats, Mobility, Hospitality (Nature = secondary discovery attribute) | Approved (retained) |
| AD-11 | PWA | Approved product requirement (install prompt not guaranteed; implementation details in platform) | Approved (retained) |
| AD-12 | Mobile-first UX / Navigation | Global Search Pill (WHERE, WHEN, WHAT, WHO); bottom nav Discover/Explore/Saved/Trips/Profile; desktop top nav; safe areas; 44px touch targets; unobstructed search/booking flows; non-functional controls not represented as complete | Approved (retained) |

## 2. New Owner Decisions — Full Platform (AD-13 through AD-21)

Recorded from the BGO-ARCH-01 Owner directive (2026-12-26). These decisions revise the commercial and platform
scope and are the governing baseline for all subsequent work.

| ID | Decision | Approved Value | Status |
|----|----------|----------------|--------|
| AD-13 | Commercial Model | BaliGO is a tourism DMC, travel agent, and experience marketplace/reseller. Products are provided by BaliGO and/or verified suppliers/operators. | Approved (Owner directive) |
| AD-14 | Listing Integrity | Only real products with verified operational information may be commercial listings. Required fields: valid descriptions, images, itinerary, duration, price, inclusions, exclusions, meeting/pickup info, operational status where applicable. Never fabricate product info, supplier availability, operational credentials, or customer promises. Final catalog/commercial content requires Owner approval. | Approved (Owner directive) |
| AD-15 | Booking & Inventory Model | BaliGO admin team manages availability and booking confirmation. No real-time supplier inventory integration required initially. Guest submits booking request → admin verifies availability/feasibility → approves or rejects → approved booking proceeds to payment per policy. | Approved (Owner directive) |
| AD-16 | Payment & Commerce | Online payment required. Payment gateway integration required. Booking status synchronized with verified payment status. Never trust browser/client success. Verify via authenticated gateway callbacks/webhooks or secure server-side verification. Prevent duplicate payment/confirmation/voucher issuance. Design reconciliation, cancellation, expiry, refund, failed-payment handling. | Approved (Owner directive) |
| AD-17 | Confirmation & E-Voucher | Booking confirmation only after configured confirmation + payment conditions. E-voucher generated automatically. Customer receives confirmation + voucher via configured channels. Voucher contains unique booking reference, product, date, guest details, participants, meeting/pickup info, redemption instructions. Issuance/delivery tracked. Design resend, cancellation, reissue, fraud-prevention rules. | Approved (Owner directive) |
| AD-18 | Customer Communication | WhatsApp Business is primary inquiry channel; business email alternative. Product pages have working inquiry CTAs. No frontend-only contact form falsely implying delivery. Reliable notification architecture for confirmation, payment instructions, receipt, voucher, reminders, operational updates. Investigate WhatsApp Business API requirements/cost before proposing automated transactional messaging. Email is dependable transactional delivery channel where appropriate. | Approved (Owner directive) |
| AD-19 | SEO & Discovery | SEO implemented from beginning (not deferred). Real catalog + accurate info basis for SEO. Design category taxonomy, canonical URLs, metadata, structured data, internal linking, sitemap, indexability, content quality, search intent into architecture. Index only approved valid content. Noindex incomplete legal/FAQ/temporary content. Never use robots.txt disallow as substitute for noindex where page must be crawled. | Approved (Owner directive) |
| AD-20 | Platform Scope & Single Launch | Build from existing repo into complete tourism product discovery, booking, payment, administration, and e-voucher platform. Single end-to-end development journey toward one production launch. No interim preview website, no placeholder commercial products, no temporary soft launch followed by rebuild. Backend, DB, admin auth/RBAC, booking, payments, notifications, e-voucher are in scope for production launch (supersedes AD-9). | Approved (Owner directive) |
| AD-21 | Documentation Consolidation | BGO-ARCH-01 consolidates architecture/product roadmap; PLAN MODE only (no app code, deps, infra, deploy, merge, preview, or placeholder products). Consequential missing decisions documented with ID, rationale, options, recommendation, consequences, and Owner-approval flag. | Approved (Owner directive) |

## 3. Additional Approved Decisions (D16–D19)

| ID | Decision | Status |
|----|----------|--------|
| D16 | WCAG 2.2 AA accessibility target | APPROVED (retained) |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED (retained) |
| D18 | Sprint cadence: one week per sprint | APPROVED (retained) |
| D19 | Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers | **RESOLVED (recommended): Cloudflare retained — Cloudflare Pages + Pages Functions (or Workers Static Assets if adapter requires), per `TECHNICAL_ARCHITECTURE.md` §9; Owner acknowledgment requested** |

## 4. Pending / Recommended Decisions Requiring Owner Input

Selections marked **Recommended** are technical defaults proposed by the Architect; Owner approval is required
for consequential business/vendor/cost decisions. None blocks BGO-ARCH-01 documentation completion.

### 4a. Architecture, Vendors & Operations

| ID | Decision | Options | Recommended | Consequence if deferred | Owner approval? | Status |
|----|----------|---------|-------------|--------------------------|-----------------|--------|
| D20 | Backend/database platform | Supabase (Postgres+Auth+Storage) / Cloudflare D1+Workers / VPS+Postgres / Firebase | **Supabase** (Singapore region, Pro plan for backups/PITR) | Blocks Sprint 7 foundations; schema/RPC design assumes Postgres | Yes (vendor + recurring cost) | Open |
| D21 | Public rendering model | Keep static-only / Hybrid Astro SSR on Cloudflare Pages | **Hybrid**: prerender evergreen, SSR catalog/transactional/admin | Blocks DB-driven catalog and booking pages | Yes (architecture) | Open |
| D22 | Payment gateway | Midtrans Snap / Xendit / Stripe | **Midtrans Snap** behind `PaymentProvider` abstraction | Blocks Sprint 12 payment integration; merchant onboarding takes time | Yes (merchant+KYC+fees) | Open |
| D23 | Transactional email provider | Resend / Postmark / other | **Resend** behind `EmailProvider`; sender `bookings@baligo.tours` (confirm) | Blocks Sprint 13 notification delivery | Yes (DNS/sender/cost) | Open |
| D24 | WhatsApp Business API automation | Defer / implement now | **Defer**; click-to-chat inquiry now, email transactional; obtain current API quotes before deciding | No launch blocker; manual WhatsApp inquiry remains primary | Yes (budget) | Open |
| D25 | Admin auth model | Supabase Auth + TOTP MFA + RBAC table/RLS / other | **Supabase Auth + mandatory TOTP MFA + RBAC + RLS** | Blocks Sprint 7 admin foundation | Acknowledge (technical) | Open |
| D26 | Customer accounts | Guest-only at launch / full accounts at launch | **Guest checkout + reference/email booking access; optional accounts post-launch** (Saved/Profile honestly labeled until then) | Affects Saved/Trips/Profile implementation timing | Yes (product scope) | Open |
| D27 | Payment policy | Full vs deposit; deadline; retries; refund approval threshold | **Full payment; 24h payment deadline; max 3 attempts; finance threshold TBD** | Blocks booking/payment config in Sprint 11–12 | Yes (business policy) | Open |
| D28 | Cancellation/refund/reschedule policy | Various tiered policies | Draft framework in `PAYMENT_AND_REFUND_FLOW.md` §6 pending legal/business review | Blocks final policy text on voucher/site | Yes (business + legal) | Open |
| D29 | Voucher design, reminder timing | Standard template; H-2/H-1 reminders | **Standard BaliGO template; reminders H-2 and H-1** | Cosmetic/scheduling; defaults can proceed | Acknowledge | Open |
| D30 | Background jobs & backup targets | pg_cron + Edge Function; PITR + weekly export | **pg_cron/Edge Function; Supabase Pro PITR + weekly encrypted logical export; RPO ≤15 min, RTO ≤4h** | Blocks reliability implementation in Sprints 7/15 | Yes (cost/plan) | Open |
| D31 | Analytics & monitoring | Cloudflare Web Analytics + GSC; Sentry optional | **Cookieless Cloudflare Web Analytics + Google Search Console; Sentry optional pending privacy** | Analytics setup in Sprint 16 | Yes (privacy/tooling) | Open |
| D32 | Business contact details & sender identity | Owner-supplied | Verified WhatsApp number, business email, address, support hours | Blocks contact/footer/email sender/legal pages (M22) | Yes (business facts) | Open |
| D33 | Data retention & privacy specifics | Retention schedule, DSAR process | Defaults in `DATABASE_SCHEMA.md` §12; privacy policy legal review | Blocks privacy compliance sign-off | Yes (legal) | Open |
| D34 | Media storage | Supabase Storage / Cloudflare R2 | **Supabase Storage** (`product-media` public, `vouchers` private) | Blocks media upload in Sprint 8 | Acknowledge (technical) | Open |
| D35 | Currency/tax display | IDR only; tax included vs excluded | **IDR only; tax treatment confirmed by Owner/accountant (`tax_included` per product)** | Blocks final pricing display and receipts | Yes (finance/legal) | Open |

### 4b. Prior Open Decisions — Disposition

| Prior ID | Item | Disposition under full platform |
|----------|------|----------------------------------|
| D1 | Package manager | Existing repo uses npm; retained |
| D3/D4 | Linter/pre-commit | Existing ESLint/Prettier/Husky/lint-staged in repo; retained |
| D5 | Font source (system fonts) | Superseded by approved design tokens: Sora headings + Plus Jakarta Sans body (see `DESIGN_TOKENS.md`) |
| D6 | Dark mode | Deferred (retained) |
| D7 | Blog | Deferred (retained) |
| D8 | Contact form endpoint | **Superseded by AD-18**: real inquiry endpoint (`POST /api/inquiries`) + WhatsApp/email CTAs |
| D9 | Price display "Contact for pricing" | **Superseded by AD-14/AD-16**: bookable published products show approved real prices; inquiry-only listings may use contact-for-pricing if flagged |
| D10 | PWA implementation | AD-11 retained; platform routing rules in `TECHNICAL_ARCHITECTURE.md` §5 |
| D11 | CSP implementation | Retained + extended for SSR nonce CSP and payment/Supabase allowlist (`SECURITY_STANDARDS.md` §3) |
| D12 | Caching strategy | Platform plan: `/_astro/*` immutable; public SSR CDN cache + purge on publish; private routes no-store (`SECURITY_STANDARDS.md`) |
| D13/D14 | SEO meta/sitemap | Implemented; extended to dynamic DB-driven sitemap/metadata (AD-19) |
| D15 | Accessibility audit tooling | Existing automated axe/Lighthouse + manual QA retained, extended to booking/admin |

## 5. Missing Information (M1–M18 updated + M19–M35)

| # | Item | Why Needed | Blocker For | Requested From | Status |
|---|------|-----------|-------------|----------------|--------|
| M1 | Hero value proposition copy | Homepage copy | Content launch | Product Owner | Open |
| M2 | Final tour catalog | Product listings | Published catalog, bookings | Product Owner / suppliers | Open (see M24) |
| M3 | Contact details | Contact/footer/inquiries | Launch | Product Owner | Open (see M22) |
| M4 | FAQ Q&A | FAQ page | Launch content | Product Owner | Open (AD-19 noindex until approved) |
| M5 | Privacy Policy text | Legal compliance | Launch (required now that data is collected) | Product Owner / legal | Open — **now launch-blocking** |
| M6 | Terms of Service text | Legal compliance, booking terms | Launch (required for payments/bookings) | Product Owner / legal | Open — **now launch-blocking** |
| M7 | Copyright/legal entity line | Footer/legal | Launch | Product Owner | Open |
| M8 | Logo, brand assets, og:image | Design/PWA/SEO | Content launch | Product Owner | Open |
| M9 | Final brand palette | Design tokens | Visual sign-off | Product Owner | Open |
| M10 | Font selection | — | — | — | Resolved (Sora + Plus Jakarta Sans per design package) |
| M11 | Social media handles | Footer/contact | Launch | Product Owner | Open |
| M12 | Repository org/name | Repo | — | — | Resolved (existing repo `inatayana/baligo.tours`) |
| M13 | Legal registration/tourism licenses | Compliance/terms | Production launch | Product Owner / legal | Open |
| M14 | Trademark status | Brand protection | Launch | Product Owner / legal | Open |
| M15 | Original definition requires source verification | — | — | — | Unresolved (historical) |
| M16 | PWA icons/manifest metadata | PWA installability | Launch polish | Product Owner / Designer | Open |
| M17 | Offline fallback content | PWA | Launch polish | Product Owner | Open |
| M18 | Search URL parameter convention | Search state sync | Sprint 10 | Architect | Open (technical default proposed in Sprint 10) |
| M19 | Payment gateway merchant account, sandbox/prod credentials, fees, settlement account | Payment integration | Sprint 12 | Product Owner | Open (blocks D22 execution) |
| M20 | Payment policy: full/deposit, deadline, retries, methods | Booking/payment config | Sprint 11–12 | Product Owner | Open (D27) |
| M21 | Cancellation/refund/reschedule policy (legal + product-level) | Checkout/voucher/legal/refund engine | Sprint 14 | Product Owner / legal | Open (D28) |
| M22 | Business WhatsApp number, business email, support hours, sending domain/DNS access | Inquiry CTAs, email sender, contact page | Sprint 13/16 | Product Owner | Open (D32) |
| M23 | Tax treatment / invoice/receipt requirements | Pricing, receipts | Sprint 12/16 | Product Owner / accountant | Open (D35) |
| M24 | Real product operational data per product (itinerary, duration, inclusions/exclusions, meeting/pickup, pricing, availability rules, images with rights) | Commercial listings | Sprint 8–10, 16 | Product Owner / suppliers | Open |
| M25 | Supplier/operator verification data (identity, contacts, agreements, operational credentials) | Supplier records, verification checklist | Sprint 8 | Product Owner | Open |
| M26 | Admin user list and role assignments | Admin accounts/RBAC | Sprint 7/8 | Product Owner | Open |
| M27 | Refund approval threshold / goodwill authority | Finance workflow | Sprint 14 | Product Owner | Open |
| M28 | Data retention periods & privacy/DSAR process | Privacy compliance | Sprint 15 | Product Owner / legal | Open (D33) |
| M29 | Voucher branding/design, reminder timing, redemption instructions copy | Voucher/notification templates | Sprint 13 | Product Owner | Open (D29) |
| M30 | WhatsApp Business API budget decision | Automated messaging | Post-launch decision | Product Owner | Open (D24) |
| M31 | Supabase/Cloudflare plan & billing approval | Infrastructure provisioning | Sprint 7 | Product Owner | Open (D20/D30) |
| M32 | Analytics tool & privacy consent decision | Analytics/Search Console | Sprint 16 | Product Owner | Open (D31) |
| M33 | Customer account scope at launch | Saved/Trips/Profile scope | Sprint 10/16 | Product Owner | Open (D26) |
| M34 | Product publication approval signatory (Owner or delegate) | Publish gate | Sprint 8 | Product Owner | Open |
| M35 | Currency/price display rules incl. children/infants, rounding | Pricing | Sprint 9 | Product Owner | Open |

## 6. Approved Documentation History

- **Sprint 0 documentation closure — ACCEPTED** by Owner directive (2026-12-20); baseline lock recorded in prior
  `DECISION_LOG.md` revision. All AD-1..AD-12, D16–D19 preserved.
- **BGO-ARCH-01 Architecture Consolidation — 2026-12-26**: AD-13..AD-21 recorded; AD-9 superseded by AD-20;
  technical architecture consolidated; new docs created (`BOOKING_COMMERCE_ARCHITECTURE`, `BOOKING_STATE_MACHINE`,
  `PAYMENT_AND_REFUND_FLOW`, `PRODUCT_DATA_MODEL`, `ADMIN_OPERATIONS_WORKFLOW`, `NOTIFICATION_AND_E_VOUCHER`,
  `DATABASE_SCHEMA`, `THREAT_MODEL`); governing docs updated. **No code, dependencies, infrastructure, deployment,
  or merge performed.**

## 7. Sign-Off Required (Full Platform Baseline)

- [ ] AD-13..AD-21 acknowledged as governing commercial/platform scope
- [ ] AD-9 supersession acknowledged (backend/booking/payment/auth/admin now in scope)
- [ ] D20 Supabase + region/plan/billing
- [ ] D21 Hybrid rendering
- [ ] D22 Midtrans merchant account + fees/settlement
- [ ] D23 Email provider + sender domain
- [ ] D24 WhatsApp automation deferral/budget
- [ ] D25 Admin auth model
- [ ] D26 Customer accounts scope
- [ ] D27 Payment policy (full/deposit, deadline, retries, refund threshold)
- [ ] D28 Cancellation/refund/reschedule policy (with legal)
- [ ] D31 Analytics/privacy
- [ ] D33 Data retention/privacy process
- [ ] D35 Tax/currency display
- [ ] M5/M6/M13/M14/M21/M22/M24–M27/M31–M34 Owner inputs per roadmap

**Next gate:** Owner approval of architecture baseline (D20–D35 defaults) and authorization to begin Sprint 7.
