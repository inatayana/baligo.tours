# BaliGO Phased Ecosystem Product Roadmap

> **Status:** Strategic reference (EXEC-10, 2026-12-27). **No implementation authorized.**
> **Governance:** Preserves AD-1..AD-21, D16..D35, M31 and EXEC-09 R-01..R-09. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** **Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.**
> **Documentation-only:** Documenting a future capability or phase does not authorize its implementation. Every capability's approval and implementation status is recorded separately.

## 1. Roadmap Principles

- **Vision ≠ Target ≠ MVP ≠ Sprint ≠ Deferred:** Each scope layer is recorded separately and must not be conflated (see §2).
- **Delivery discipline:** The MVP may be delivered incrementally; the architecture, domain model, and roadmap preserve the full ecosystem ambition without authorizing it.
- **No authorization by documentation:** Including a capability on this roadmap does not approve, implement, merge, deploy, or authorize Sprint 4–7 BUILD.
- **Gates apply:** Ecosystem and platform-target capabilities require separate Owner decisions, gates (M26/G3/G4), and BUILD authorization before any implementation.

## 2. Scope Layer Separation

| Layer | Definition | Example Contents | Authorized for Implementation? |
|-------|------------|------------------|-------------------------------|
| **Ecosystem Vision / Long-Term Target** | Comprehensive Bali-rooted ecosystem ambition | All 9 domains (D1–D9) as long-term target | No |
| **Complete Platform Capability Scope** | AD-20 governing scope: discovery, booking, payment, administration, e-voucher platform | AD-13..AD-21, D20/D21/D25/D30/D34 | No (approved target; not implemented/provisioned) |
| **MVP Delivery Scope** | Historical static marketing website (AD-9 historical record) | Minimal scaffold: `/`, `/tours`, `/tours/[slug]` only | Scaffold exists; Sprint 3 IN PROGRESS |
| **Sprint-Level Implementation Scope** | Sprint 3 Core UI & Navigation | Search Pill, bottom/top nav, safe areas, touch targets | **IN PROGRESS — NOT ACCEPTED** |
| **Deferred Capabilities** | Ecosystem domains and platform capabilities not yet authorized | D1–D8 long-term domains; D22–D35 pending decisions | No |

## 3. Phased Capability Map

| Capability | Strategic Purpose | User / Community / Business Value | Dependencies | Suggested Phase | Architectural Implications | Risks / Unresolved Decisions | Approval & Implementation Status |
|------------|-------------------|-----------------------------------|--------------|-----------------|---------------------------|------------------------------|----------------------------------|
| Documentation & governance baseline | Align docs with ecosystem mandate | Decision clarity, scope discipline | EXEC-09 reconciliation | Complete (EXEC-09/EXEC-10 docs only) | None | None | Docs only; not implemented |
| Search Pill + bottom/top nav (Sprint 3) | Core discovery UI | Traveler finds experiences | AD-12, AD-10 | Sprint 3 | Client-side filtering, static build | Acceptance evidence pending | **IN PROGRESS — NOT ACCEPTED** |
| Tour catalogue + client-side filter (Sprint 4 target) | Curated experience discovery | Traveler browses by category/location | AD-10, AD-12, M2 tour catalog | Sprint 4 (NOT AUTHORIZED) | `src/content/tours/` collection | M2 open; content missing | Not authorized |
| PWA service worker / offline / manifest | Offline access, installability | Traveler access without connection | AD-11, M16/M17, D11/D12 | Sprint 4 (NOT AUTHORIZED) | SW registration, caching (pending) | Installability not verified | Not authorized |
| SEO meta tags, sitemap, robots | Discoverability | Search engine indexing | AD-19, D13/D14 | Sprint 5 (NOT AUTHORIZED) | `@astrojs/sitemap`, OG tags | D13/D14 pending | Not authorized |
| WCAG 2.2 AA accessibility | Inclusive access | Equal access for users with disabilities | D16, D15 | Sprint 5 (NOT AUTHORIZED) | Semantic HTML, focus, contrast | Manual validation not evidenced | Not authorized |
| CSP headers, caching | Security/performance | Protected delivery, faster loads | AD-7, D11/D12 | Sprint 5 (NOT AUTHORIZED) | Cloudflare `_headers` (pending) | Deployed CSP not verified | Not authorized |
| Booking / payment / reservation | End-to-end guest journey | Guest books and pays for experiences | AD-15/16, D20/D25/D30/D34, D22–D29 | Platform target (NOT AUTHORIZED) | Supabase, SSR (D21), payments | D22 gateway, D25 auth, M26 open | Not implemented; not authorized |
| Admin / provider / inventory mgmt | Local supply operations | Providers manage listings/availability | AD-14/15, D25, M26 | Platform target (NOT AUTHORIZED) | RBAC, RLS, TOTP MFA | M26 admin identity open | Not implemented; not authorized |
| E-voucher / confirmation | Guest fulfillment | Guest receives verified voucher | AD-17 | Platform target (NOT AUTHORIZED) | Voucher issuance/delivery | Not implemented | Not implemented; not authorized |
| Destination & place intelligence (D1) | Destination-first discovery | Rich local context around places | M1–M6, editorial content | Long-term target (NOT AUTHORIZED) | Destination content model | Content TBD | Not implemented |
| Local provider network (D6) | Local supply relationships | Verified local suppliers participate | AD-14, AD-20 | Platform target (NOT AUTHORIZED) | Provider entity model, listing integrity | AD-14 catalog approval required | Not implemented |
| Sustainable / local participation (D8) | Local value creation | Community/regional benefit, responsible tourism | D8 design considerations | Long-term target (NOT AUTHORIZED) | None implemented | Impacts not guaranteed | Design consideration only |
| Curation / quality / trust (D9) | Curated quality framework | Trust signals, curation standards | D17 framework pending | Platform target (NOT AUTHORIZED) | Curation rules, quality scores | Detailed criteria pending Owner approval | Framework existence approved only |

## 4. Foundational vs Dependent Capabilities

The following sequencing clarifies logical dependencies: foundational capabilities must be in place before dependent capabilities can be implemented. **This sequencing does not authorize implementation of any capability.**

| Capability | Type | Logical Dependencies | Notes |
|------------|------|---------------------|-------|
| Search Pill + bottom/top nav (Sprint 3) | Foundational | AD-12, AD-10 | Core discovery UI; Sprint 3 IN PROGRESS — NOT ACCEPTED |
| Tour catalogue + client-side filter | Dependent on Sprint 3 | AD-10, AD-12, M2 tour catalog | Requires search/filter UI foundation; Sprint 4 target — NOT AUTHORIZED |
| PWA service worker / offline / manifest | Dependent on Sprint 3 | AD-11, M16/M17, D11/D12 | Requires static build foundation; Sprint 4 target — NOT AUTHORIZED |
| SEO meta tags, sitemap, robots | Dependent on Sprint 3 | AD-19, D13/D14 | Requires page structure foundation; Sprint 5 target — NOT AUTHORIZED |
| WCAG 2.2 AA accessibility | Dependent on Sprint 3 | D16, D15 | Requires UI component foundation; Sprint 5 target — NOT AUTHORIZED |
| CSP headers, caching | Dependent on Sprint 3 | AD-7, D11/D12 | Requires hosting/deployment foundation; Sprint 5 target — NOT AUTHORIZED |
| Booking / payment / reservation | Dependent on platform target authorization | AD-15/16, D20/D25/D30/D34, D22–D29 | Requires Supabase, SSR (D21), payment gateway (D22); Platform target — NOT AUTHORIZED |
| Admin / provider / inventory mgmt | Dependent on platform target authorization | AD-14/15, D25, M26 | Requires RBAC, RLS, TOTP MFA; admin identity (M26) open; Platform target — NOT AUTHORIZED |
| E-voucher / confirmation | Dependent on booking capability | AD-17 | Requires booking lifecycle confirmation; Platform target — NOT AUTHORIZED |
| Destination & place intelligence (D1) | Dependent on ecosystem content | M1–M6, editorial content | Requires destination content model; Long-term target — NOT AUTHORIZED |
| Local provider network (D6) | Dependent on platform target authorization | AD-14, AD-20 | Requires verified supplier onboarding (AD-14 catalog approval); Platform target — NOT AUTHORIZED |
| Sustainable / local participation (D8) | Dependent on ecosystem strategy | D8 design considerations | Design consideration only; impacts not guaranteed; Long-term target — NOT AUTHORIZED |
| Curation / quality / trust (D9) | Dependent on D17 framework approval | D17 framework pending | Requires curation rules/quality scores criteria; Platform target — NOT AUTHORIZED |

**Sequencing rule:** Foundational capabilities (e.g., Sprint 3 navigation) precede dependent capabilities (e.g., tour catalogue, PWA). Platform-target capabilities (booking, admin, e-voucher) depend on multiple foundational layers and on unresolved Owner decisions (D22–D35, M26, G3/G4). No capability is authorized for implementation by this sequencing.

## 5. Gates & Pending Decisions

| Gate / Decision | ID | Status | Required Before Ecosystem/Platform Implementation |
|-----------------|----|--------|---------------------------------------------------|
| Admin identity/role designation | M26 | Open | Platform admin/RBAC (D25) |
| Staging access | G3 | Open | Staging environment for platform target |
| Sprint 7 BUILD MODE | G4 | NOT AUTHORIZED | Any platform build/sprint 4–7 implementation |
| Payment gateway | D22 | Open | Booking/payment (AD-16) |
| Customer accounts | D26 | Open | User auth (D25) |
| Cancellation/refund/reschedule | D28 | Open | Booking lifecycle (AD-15) |
| Voucher/reminder | D29 | Open | E-voucher (AD-17) |
| Analytics/monitoring | D31 | Open | Platform observability |
| Data retention/privacy | D33 | Open | User data handling (M5/M6) |
| Currency/tax | D35 | Open | Payments (AD-16) |
| Final Free Tier staging setup | M31 | Pending | Staging under FREE-TIER-FIRST; no paid upgrade approved |

## 5. What This Roadmap Does Not Authorize

- No Sprint 4–7 BUILD or any platform implementation.
- No merge, deployment, or production release.
- No business contracts, revenue models, supplier agreements, or legal commitments.
- No application source code, dependency, lockfile, CI, runtime, or deployment change.

---

**Document Status:** EXEC-10 strategic reference only; not evidence of implementation, acceptance, or deployment.
