# Missing Information & Assumptions — BaliGO Full Platform

> BGO-ARCH-01 consolidated register. Supersedes the Sprint 0 "pre-launch website" version; historical unresolved
> items are preserved with updated disposition.
> **Status**: PLANNING — no assumption is a fact until confirmed by Product Owner. Owner decisions requiring
> approval are tracked in `docs/DECISION_LOG.md` (AD-1..AD-21, D16–D35, M1–M35).

## 1. Missing Information (Requires Product Owner / Supplier / Legal Input)

| # | Item | Why Needed | Blocker For | Requested From | Status |
|---|------|-----------|-------------|----------------|--------|
| M1 | Brand value proposition / hero copy (AD-3 tagline approved) | Homepage content | Sprint 16 content launch | Product Owner | Open |
| M2 | Final tour catalog (titles, descriptions, durations, locations, prices) | Commercial listings | Sprint 8–10, 16 | Product Owner / suppliers | Open — see M24 |
| M3 | Contact details (address, email, phone/WhatsApp) | Contact page, footer, inquiries | Sprint 13/16 | Product Owner | Open — see M22 |
| M4 | FAQ questions and answers | FAQ page | Sprint 16 | Product Owner | Open (stays noindex until approved) |
| M5 | Privacy Policy text | Required before collecting real customer data | **Production launch (blocker)** | Product Owner / legal | Open |
| M6 | Terms of Service text (incl. booking/payment/cancellation terms) | Required for bookings/payments | **Production launch (blocker)** | Product Owner / legal | Open |
| M7 | Copyright / legal entity line | Footer/legal | Sprint 16 | Product Owner | Open |
| M8 | Logo, brand assets, og:image, favicon | Design/PWA/SEO | Sprint 16 | Product Owner | Open |
| M9 | Final brand palette (current AA split pending) | Design tokens | Sprint 16 | Product Owner | Open |
| M10 | Font selection | Typography | — | — | Resolved: Sora headings + Plus Jakarta Sans body (design package) |
| M11 | Social media handles/links | Footer/contact | Sprint 16 | Product Owner | Open |
| M12 | Repository name/GitHub org | Repo setup | — | — | Resolved: existing repo `inatayana/baligo.tours` |
| M13 | Legal registration / tourism licenses per business model | Compliance, Terms, launch | Production launch | Product Owner / legal | Open |
| M14 | Trademark status | Brand protection | Launch | Product Owner / legal | Open |
| M15 | Original definition requires source verification | — | — | — | Unresolved (historical) |
| M16 | PWA icons + manifest metadata | PWA installability | Sprint 16 | Product Owner / Designer | Open |
| M17 | Offline fallback content | PWA polish | Sprint 16 | Product Owner | Open |
| M18 | Search URL parameter convention | Search state sync / indexability | Sprint 10 | Architect (propose default) | Open |
| M19 | Payment gateway merchant account, KYC, sandbox/prod credentials, fees, settlement/payout account | Payment integration | Sprint 12 | Product Owner | Open (D22) |
| M20 | Payment policy: full vs deposit, payment deadline, accepted methods, retry limit | Booking/payment configuration | Sprint 11–12 | Product Owner | Open (D27) |
| M21 | Cancellation / refund / reschedule policy (customer-facing legal + product tiers) | Checkout, voucher, refund engine, Terms | Sprint 14/16 | Product Owner / legal | Open (D28) |
| M22 | Business WhatsApp number, business email, support hours, sending domain + DNS access | WhatsApp CTAs, email sender, contact page | Sprint 13/16 | Product Owner | Open (D32) |
| M23 | Tax treatment (PPN), invoice/receipt requirements | Pricing/receipts | Sprint 12/16 | Product Owner / accountant | Open (D35) |
| M24 | Real product operational data per product: descriptions, images with rights, itinerary, duration, inclusions/exclusions, meeting/pickup, pricing, participant rules, availability schedule/capacity, cancellation policy | Commercial listings | Sprint 8–10, 16 | Product Owner / verified suppliers | Open |
| M25 | Supplier/operator verification data: identity, contacts, agreements, operational credentials/permits, service areas | Supplier records + operational verification | Sprint 8 | Product Owner | Open |
| M26 | Admin user list and role assignments (Owner/Admin/Operations/Finance/Content/Support) | Admin accounts/RBAC | Sprint 7–8 | Product Owner | Open — **admin identity/role designation gate (G2)** |
| M27 | Refund approval threshold and goodwill authority | Finance workflow | Sprint 14 | Product Owner | Open |
| M28 | Data retention periods and privacy/DSAR process | Privacy compliance | Sprint 15 | Product Owner / legal | Open (D33) |
| M29 | Voucher branding/design, reminder timing, redemption instructions copy | Voucher/notification templates | Sprint 13 | Product Owner | Open (D29) |
| M30 | WhatsApp Business API budget decision | Automated WhatsApp | Post-launch decision | Product Owner | Open (D24) |
| M31 | Supabase/Cloudflare plan and billing approval | Infrastructure provisioning | Sprint 7 | Product Owner | **FREE-TIER-FIRST strategy APPROVED** (BGO-S7-FREE-TIER-BASELINE-01: Supabase Free Singapore + Cloudflare Pages Free + GitHub Free/CI baseline). **Final Free Tier staging service setup remains subject to explicit Owner approval; any paid upgrade requires triggers + explicit Owner approval; no paid plan approved.** See `docs/SPRINT7_FREE_TIER_BASELINE.md`. |
| M32 | Analytics tool and privacy/consent decision | Analytics/Search Console | Sprint 16 | Product Owner | Open (D31) |
| M33 | Customer account scope at launch | Saved/Trips/Profile functionality | Sprint 10/16 | Product Owner | Open (D26) |
| M34 | Product publication approval signatory (Owner or delegate) | Publication gate | Sprint 8 | Product Owner | Open |
| M35 | Currency/price display rules (children/infants, rounding, display) | Pricing | Sprint 9 | Product Owner | Open |

## 2. Assumptions (To Be Validated)

| # | Assumption | Basis | Risk if Wrong | Validation Needed |
|---|-----------|-------|---------------|-------------------|
| A1 | Target audience is international tourists visiting Bali | Project identity | Content tone/SEO intent wrong | PO confirm |
| A2 | **Superseded**: "prices hidden / contact for pricing" | AD-14/16 require bookable products with real prices | Pricing display/compliance | PO confirms price display rules (M35) |
| A3 | **Superseded**: no user accounts/auth in MVP | AD-20 puts admin auth/RBAC in scope; guest checkout now, customer accounts optional (D26) | Saved/Profile scope | PO confirm D26 |
| A4 | **Superseded**: no payments in MVP | AD-16 requires payment gateway | — | Confirmed by AD-16 |
| A5 | Product content managed in DB via admin, not Markdown | AD-20 platform scope | Migration effort | Confirmed by architecture |
| A5b | Fonts: approved design tokens (Sora + Plus Jakarta Sans) | Design package | Brand mismatch | Retained |
| A6 | Single-language English at launch | AD-5 | Future i18n | Retained |
| A7 | 1-week sprints | D18 | Schedule | Retained |
| A8 | Cloudflare Pages hosting baseline | AD-7 | Adapter/deploy | Retained (D19 resolved to Cloudflare) |
| A9 | **Superseded**: no analytics | Platform requires analytics/SEO monitoring (AD-19), privacy-safe tool pending D31 | — | PO confirm D31 |
| A10 | PWA approved; details implemented for public content only (private routes excluded) | AD-11 | Cache leaks if misconfigured | Verified in QA |
| A11 | Admin-managed availability is sufficient initially; no real-time supplier inventory API | AD-15 | Oversell if admin calendar stale | Ops SOP + verification at approval |
| A12 | Currency IDR only; money stored as integer rupiah | Indonesian market | Multi-currency display later | PO confirm M23/M35 |
| A13 | Guest checkout without customer account is acceptable at launch | D26 recommended | Saved/Profile expectations | PO confirm D26 |
| A14 | Email is the dependable transactional channel; WhatsApp automated messaging deferred | AD-18/D24 | Deliverability issues | DNS/DKIM setup + monitoring |
| A15 | Payment gateway Midtrans supports required local methods and preferred commercial terms | D22 recommended | Provider switch via abstraction | Obtain current quotes/M19 |
| A16 | Supabase Singapore region meets latency/data-locality needs | D20 Owner Approved | Latency/compliance | Confirm during Sprint 7 |
| A17 | Small admin team (approx. 2–6 users), low-to-moderate booking concurrency | Business context | Plan limits | Monitor usage |
| A18 | Cloudflare Astro adapter + Pages Functions supports hybrid SSR as required | D21 Owner Approved | Adapter change | Sprint 7 technical spike |
| A19 | Staging can use isolated test products/data without public exposure | AD-20 | Risk if exposed | Access protection + noindex tests |
| A20 | Owner/legal will supply Privacy Policy, Terms, cancellation policy, and business/legal registration before production launch | Compliance requirement | Launch delay | Track M5/M6/M13/M21 |

## 3. Owner Decisions — Approved Baseline & Pending Summary

See `docs/DECISION_LOG.md` §4 for the full register. **D20, D21, D25, D30, D34 are Owner Approved** (explicit Owner
directive, recorded via BGO-S7-DOCSYNC-01); all other rows remain pending/Open. **M31 FREE-TIER-FIRST strategy is
APPROVED** (`docs/SPRINT7_FREE_TIER_BASELINE.md`); **final Free Tier staging service setup and any paid upgrade
remain subject to explicit Owner approval; no paid plan is approved.** M26 remains Open.

| ID | Decision | Recommended | Status |
|----|----------|-------------|--------|
| D20 | Backend/database platform | Supabase PostgreSQL, Singapore; initial staging on **Supabase Free** (FREE-TIER-FIRST); Pro is paid upgrade target | **Owner Approved** — M31 strategy approved (Free baseline); final service setup/paid upgrade require Owner approval |
| D21 | Hybrid rendering on Cloudflare | Astro Hybrid + prerender evergreen + justified SSR on Cloudflare Pages (Pages Free staging baseline) | **Owner Approved** |
| D22 | Payment gateway | Midtrans Snap | Open — pending Owner |
| D23 | Transactional email provider + sender | Resend + `bookings@baligo.tours` | Open — pending Owner |
| D24 | WhatsApp Business API automation | Defer; click-to-chat now | Open — pending Owner |
| D25 | Admin auth model | Supabase Auth + mandatory TOTP MFA + server-side RBAC + RLS; no open registration | **Owner Approved** — M26 admin identity gate pending |
| D26 | Customer accounts at launch | Guest checkout; accounts optional later | Open — pending Owner |
| D27 | Payment policy | Full payment; 24h deadline; 3 retries; threshold TBD | Open — pending Owner |
| D28 | Cancellation/refund/reschedule policy | Framework in PAYMENT_AND_REFUND_FLOW §6 | Open — pending Owner/legal |
| D29 | Voucher/reminder defaults | Standard template; H-2/H-1 reminders | Open — pending Owner |
| D30 | Jobs/backups/RPO-RTO | pg_cron and/or Edge Functions; PITR; weekly encrypted export; RPO ≤15m/RTO ≤4h objectives (not verified achievements; **Free Tier has no automatic backups/PITR**) | **Owner Approved** — Free baseline uses weekly encrypted export; PITR/daily backups require paid upgrade + Owner approval; targets unverified |
| D31 | Analytics/monitoring | Cloudflare Web Analytics + GSC; Sentry optional | Open — pending Owner |
| D32 | Business contact/sender identity | Owner-supplied | Open — pending Owner |
| D33 | Data retention/privacy | Defaults in DATABASE_SCHEMA §12; legal review | Open — pending Owner/legal |
| D34 | Media storage | Supabase Storage — public product media separated from private voucher storage | **Owner Approved** |
| D35 | Currency/tax display | IDR only; tax per accountant | Open — pending Owner |

## 4. Content & Data Gaps (Launch-Critical)

1. **Real product catalog** (M24): complete operational data, images with usage rights, prices, schedules,
   meeting/pickup, policies for every product intended for launch.
2. **Supplier verification** (M25): identity/contacts/permits/confirmation channels.
3. **Business facts** (M22/M3): WhatsApp number, business email, address, support hours, legal entity.
4. **Legal** (M5/M6/M13/M14/M21): Privacy Policy, Terms incl. booking/payment/cancellation, registration/licences,
   trademark status.
5. **Brand/assets** (M8/M9/M16/M17): logo, og:image, PWA icons, final palette approval, offline copy.
6. **Commerce policy** (M19/M20/M21/M23/M27): gateway account, payment deadline/deposit, refund tiers/threshold,
   tax/receipts.
7. **Access/infrastructure** (M26/M31): admin users/roles; M31 FREE-TIER-FIRST strategy approved (final Free staging service setup/paid upgrades require Owner approval), DNS access.

## 5. Dependencies Clarification

- **M5/M6/M13/M21/M22** are launch-critical now (platform collects PII and takes payments) — previously deferred
  as non-blocking for a static site.
- **M24/M25** block Sprint 8–10 real-data testing and Sprint 16 publication; staging must use clearly isolated
  test data that is never exposed publicly.
- **M19** must be initiated early (Sprint 7–8) because merchant onboarding can take time and blocks Sprint 12.
- **M31** strategy is **FREE-TIER-FIRST approved**; final Free Tier staging service setup and any paid upgrade
  remain subject to explicit Owner approval (no paid plan approved; Free Tier has no automatic backups/PITR and is
  not production-approved). **M26** remains Open as an admin identity/role designation gate. D20/D21/D25/D30/D34
  architecture decisions are Owner Approved, but final service setup, BUILD MODE, staging access, and production
  provisioning are separate gates and are not authorized by this document. Remaining business/legal/vendor
  decisions (D22, D23, D24, D26–D29, D31–D33, D35) cannot be assumed.

## 6. Open Questions for Product Owner (Updated)

1. Confirm commercial model details: who supplies/operates each product, any own-operated tours, supplier
   responsibility/confirmation process?
2. Resolve pending decisions D22, D23, D24, D26–D29, D31–D33, D35 (D20/D21/D25/D30/D34 already Owner Approved)
   or specify alternatives; approve final Free Tier staging service setup (M31 FREE-TIER-FIRST strategy already
   approved; any paid upgrade requires separate approval) and designate M26 admin identities before provisioning.
3. Confirm payment policy (deposit/full, deadline, accepted methods, fee treatment) and refund/cancellation policy.
4. Confirm launch catalog scope (which products at launch) and content/approval owner.
5. Supply business contact details, WhatsApp number, business email, domain/DNS access.
6. Supply legal documents/entity/licences/trademark status and approve Privacy/Terms.
7. Confirm customer account scope (guest-only vs accounts at launch).
8. Confirm analytics/privacy stance and whether an independent penetration test is commissioned pre-launch.
9. Confirm admin users/roles and refund authority thresholds.
10. Target launch window (to sequence content/legal/gateway onboarding).

## 7. Risks from Missing Information

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Real product content/supplier data not delivered | Blocks publication/launch | High | Start collection Sprint 7; assign content owner; staging test data isolated; no placeholder publishing |
| Privacy/Terms/legal not approved | Cannot collect data/take payments | High | Start legal review early (Sprint 7–8); block launch until approved |
| Payment gateway onboarding delayed | Blocks payment sprint/launch | Medium | Initiate merchant account immediately; sandbox first; abstraction allows provider switch |
| Business contact/DNS not supplied | Inquiry/email delivery blocked | Medium | Track M22; use staging provider domain until production domain verified |
| Policy decisions delayed (D27/D28) | Blocks config/templates/refunds | Medium | Use recommended defaults for staging; final values required before production |
| Brand assets delayed | Degraded SEO/PWA/visual | Medium | Placeholders remain honestly labeled; og:image/icons before launch |
| Remaining pending Owner decisions (D22, D23, D24, D26–D29, D31–D33, D35) or M26/G3/G4 gates or final Free Tier service setup delayed | Blocks specific sprints/provisioning | Medium | D20/D21/D25/D30/D34 + FREE-TIER-FIRST strategy locked; time-box decisions; escalate only consequential items with recommendations; no paid upgrade without Owner approval |
| Free Tier limits/pause/no automatic backups/no PITR | Data loss risk, staging unavailability, blocked sprint | Medium | Monitor usage; weekly encrypted logical export; follow upgrade triggers/process in `docs/SPRINT7_FREE_TIER_BASELINE.md`; no claim of production-grade uptime/PITR/RPO/RTO |

## 8. Sign-Off Required

- [ ] AD-13..AD-21 acknowledged as governing platform scope (AD-9 superseded)
- [x] D20/D21/D25/D30/D34 architecture decisions Owner Approved (recorded BGO-S7-DOCSYNC-01); **M31 FREE-TIER-FIRST strategy Owner Approved** (BGO-S7-FREE-TIER-BASELINE-01); remaining decisions D22, D23, D24, D26–D29, D31–D33, D35 pending; final Free Tier service setup/paid upgrades require explicit Owner approval; M26/G3/G4 remain OPEN gates
- [ ] M5/M6/M13/M14/M21/M22/M24–M27/M31–M34 Owner inputs scheduled/provided per roadmap
- [ ] Authorization to begin Sprint 7 (BUILD MODE) — **NOT AUTHORIZED** (requires separate Owner approval after pre-build package acceptance, final Free Tier service setup approval, and gates M26/G3); production provisioning excluded from Sprint 7
