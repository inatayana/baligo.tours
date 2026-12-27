# BaliGO Ecosystem Gap Analysis

> **Status:** Focused gap analysis (EXEC-10, 2026-12-27). **No implementation authorized.**
> **Governance:** Preserves AD-1..AD-21, D16..D35, M31 and EXEC-09 R-01..R-09. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** **Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.**
> **Scope:** Focused review of architectural limitations, unresolved Owner decisions, and future implementation dependencies relative to the ecosystem vision. Not a broad re-audit.

## 1. Current State vs Ecosystem Vision

| Dimension | Current State (`main`, EXEC-09 reconciled) | Ecosystem Vision Target | Gap | Status |
|-----------|-------------------------------------------|-------------------------|-----|--------|
| Product framing | Static pre-launch marketing website (AD-9 historical) | Bali-rooted destination/tourism/experiences/hospitality/community ecosystem | Conceptual reframing; no code change | Documented (EXEC-10) |
| Approved taxonomy | 8 AD-10 categories; Nature = discovery attribute | 8 AD-10 categories preserved; Nature secondary | None (aligned) | Aligned (EXEC-09 R-02) |
| Platform scope | AD-20 governing scope recognized (not implemented) | Complete discovery/booking/payment/admin/e-voucher | Full platform not built | Not implemented; not authorized |
| Destination content | None on `main`; all copy TBD (M1–M6, M7–M11) | Multi-region destination intelligence, places, culture, nature, heritage, community | All destination content TBD | Not implemented |
| Provider/supplier network | None | Verified local providers, operators, artisans, guides, communities (D6; AD-14) | No provider network | Not implemented |
| Booking/payment/reservation | None (placeholder CTAs) | Booking, payment, confirmation, e-voucher (AD-15/16/17) | Not built | Not implemented; not authorized |
| Admin/RBAC/auth | None | Supabase Auth, TOTP MFA, RBAC, RLS (D25; M26 open) | Not built | Not implemented; not authorized |
| Curation/quality/trust | None | D17 BaliGO Curated Standard (framework existence approved) | Detailed criteria pending | Framework pending Owner approval |
| Sustainable/local participation | None | Local economic participation & community/regional development (D8) | Design consideration only | Not implemented; impacts not guaranteed |
| Deployment | None verified (no Pages/Cloudflare/DNS audit) | Production deployment at baligo.tours | Not verified | Not verified; not authorized |
| CI | `main` CI failing at `npm ci` | Green CI on exact SHA | R3 baseline unmerged | Tool-reported; not merged |

## 2. Architectural Limitations (Future Evolution, Not Implemented)

| Limitation | Current | Required for Ecosystem Target | Implementation Status |
|------------|---------|------------------------------|----------------------|
| Content model | Markdown collections (`src/content/tours/`); none on `main` | Supabase-backed catalog with provider/supplier entities (D20) | Not implemented |
| Rendering | Static-only (Astro `adapter-static`) | Astro Hybrid SSR for justified dynamic/transactional routes (D21) | Direction recognized; adapter/spike not performed |
| Auth | None | Supabase Auth + TOTP MFA + RBAC + RLS (D25) | Not implemented; M26 open |
| Backend | None | Supabase PostgreSQL (Singapore), pg_cron/Edge Functions (D20/D30) | Not provisioned; Free tier limits (PITR/RPO/RTO not verified) |
| Storage | None | Supabase Storage public/private separation (D34) | Not implemented |
| Payments | None | Online payment gateway + webhook-verified status (AD-16; D22 pending) | Not implemented |
| Booking | None | Booking/inventory/confirmation/e-voucher lifecycle (AD-15/16/17) | Not implemented |
| CSP/caching | Pending (D11/D12) | Deployed CSP + caching strategy | Not verified; not implemented |
| PWA | None on `main` | Manifest, SW, offline, installability (AD-11) | Not implemented; not verified |

## 3. Unresolved Owner Decisions

These decisions must be resolved by the Product Owner before any ecosystem or platform-target implementation. **Do not implement by assumption.**

- D22 payment gateway; D23 transactional email; D24 WhatsApp automation; D26 customer accounts; D27 payment policy; D28 cancellation/refund/reschedule; D29 voucher/reminder; D31 analytics/monitoring; D32 business contact/sender identity; D33 data retention/privacy; D35 currency/tax.
- Legacy pending: D6 dark mode, D7 blog, D8 contact form endpoint, D10 PWA implementation details, D11 CSP details, D12 caching, D13 SEO meta tags implementation, D14 sitemap/robots generation, D15 accessibility audit tooling.
- M13/M14 legal registration/trademark; M16/M17/M18; M26 admin identity/role designation.
- Gates: G3 staging access; G4 Sprint 7 BUILD MODE NOT AUTHORIZED; M31 final Free Tier staging service setup pending.

## 4. Future Implementation Dependencies

| Dependency | Why Needed | Owner Input Required? |
|------------|------------|----------------------|
| M2 Tour catalog (titles, descriptions, durations, locations, prices) | Tour listing/detail content | Yes (Product Owner) |
| M3 Contact details (address, email, phone/WhatsApp) | Contact page | Yes (Product Owner) |
| M4 FAQ Q&A pairs | FAQ page | Yes (Product Owner) |
| M5/M6 Privacy Policy / Terms of Service | Legal pages | Yes (Product Owner + legal review) |
| M7 Copyright text | Footer | Yes (Product Owner) |
| M8/M9 Logo and brand colors | Design system | Yes (Product Owner) |
| M16 PWA icons & manifest metadata | PWA installability | Yes (Product Owner / Designer) |
| M17 Offline fallback content | PWA offline capability | Yes (Product Owner) |
| M18 Search URL parameter convention | Search/state sync | Architect |

## 5. Scope Layer Consistency

All documents reviewed in this gap analysis consistently distinguish the five scope layers:

| Layer | Status in Reviewed Documents |
|-------|------------------------------|
| 1. Ecosystem Vision / Long-Term Target | Authoritative strategic reference only (`docs/ECOSYSTEM_VISION_AND_MANDATE.md`); not implemented |
| 2. Complete Platform Capability Scope (AD-20) | Approved target; not implemented/provisioned; Sprint 4–7 BUILD NOT AUTHORIZED |
| 3. MVP Delivery Scope (AD-9 historical) | Preserved as historical record; minimal scaffold on `main`; not the final product definition |
| 4. Sprint-Level Implementation Scope | Sprint 3 Core UI & Navigation — IN PROGRESS — NOT ACCEPTED |
| 5. Deferred and Future Capabilities | Not authorized; require separate Owner decisions, gates, and BUILD authorization |

No reviewed document conflates historical MVP/scaffold content with the final product definition, nor implies approval of any deferred or platform-target capability.

## 6. What Remains Out of Scope (EXEC-10)

- No broad re-audit unrelated to EXEC-10.
- No implementation of any ecosystem domain or platform capability.
- No application source code, dependency, lockfile, CI, runtime, or deployment change.
- No merge, branch deletion, history rewrite, deployment, or GitHub protection change.
- No confirmation of business contracts, revenue models, supplier agreements, or legal commitments.
- No Sprint 4–7 BUILD authorization.

---

**Document Status:** EXEC-10 focused gap analysis only; not evidence of implementation, acceptance, or deployment.
