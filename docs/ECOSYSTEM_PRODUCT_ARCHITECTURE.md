# BaliGO Ecosystem Product Architecture — Domain & Capability Map

> **Status:** Strategic reference (EXEC-10, 2026-12-27). **No implementation authorized.**
> **Governance:** Preserves AD-1..AD-21, D16..D35, M31 and EXEC-09 R-01..R-09. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** **Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.**
> **Documentation-only:** Mapping a future capability here does not authorize its implementation, merge, deployment, or BUILD.

## 1. Purpose & Scope Layers

This document defines BaliGO's strategic ecosystem product architecture: a coherent high-level domain and capability map that preserves the full ecosystem ambition while separating scope layers. It does not implement any domain or capability.

| Layer | Position | Implementation Status |
|-------|----------|----------------------|
| **Ecosystem Vision / Long-Term Target** | Comprehensive Bali-rooted ecosystem (§1 of `ECOSYSTEM_VISION_AND_MANDATE.md`) | Strategic direction only |
| **Complete Platform Capability Scope** | AD-20 governing scope (discovery, booking, payment, administration, e-voucher; supersedes AD-9) | Approved target; **not implemented, not provisioned** |
| **MVP Delivery Scope** | Historical static marketing website (AD-9 historical record) | Minimal scaffold on `main` |
| **Sprint-Level Implementation Scope** | Sprint 3 Core UI & Navigation | **IN PROGRESS — NOT ACCEPTED** |
| **Deferred Capabilities** | Ecosystem domains listed below | Not authorized; require separate Owner decision, gates, BUILD authorization |

## 2. Ecosystem Domain Map

Nine strategic ecosystem domains, grouped by domain category. Each domain is described by its strategic purpose, core entities, relationships, and indicative phase. **None are implemented or authorized for BUILD.**

| # | Domain | Category | Strategic Purpose | Core Entities | Indicative Phase |
|---|--------|----------|-------------------|---------------|------------------|
| D1 | Destination Discovery & Intelligence | Content, Destination Intelligence & Discovery | Organize discovery around Bali's places, regions, culture, and communities | Destination, Region, Place, CulturalSite, NatureArea, Community | Long-term target |
| D2 | Tours, Activities & Authentic Local Experiences | Core Business Domain | Curated bookable and inquiry-able experiences with verified operational info | Experience, Tour, Activity, Itinerary, Variant, Offering | Platform target (AD-20) |
| D3 | Culture, Heritage, Nature & Community Experiences | Content, Destination Intelligence & Discovery | Culture/heritage/nature/community as discovery attributes and journey themes | CultureTopic, HeritageSite, NatureTheme, CommunityEvent | Long-term target |
| D4 | Hospitality & Local Service Offerings | Core Business Domain | Local hospitality stays and services integrated into discovery | Accommodation, Stay, HospitalityService | Platform target (AD-20) |
| D5 | Accommodation, Mobility, Food, Wellness & Relevant Tourism Services | Supporting Business Domain | Adjacent tourism services enabling end-to-end trips | Transport, Transfer, Restaurant, WellnessService, TourismService | Long-term target |
| D6 | Local Provider, Operator, Artisan, Guide & Community Network | Local Provider & Community Participation | Local supply relationships and ecosystem integration | Provider, Operator, Artisan, Guide, Community, Supplier | Platform target (AD-20; AD-14 Listing Integrity) |
| D7 | Traveler Discovery, Personalization, Trip Planning & Booking Journey | Platform Capability | Traveler-facing search, filter, planning, inquiry/booking journey | Traveler, SearchSession, Trip, Inquiry, Booking, Reservation | Platform target (AD-20) |
| D8 | Local Economic Participation & Sustainable Tourism | Local Provider & Community Participation | Local value creation, community/regional development, responsible tourism | LocalBenefit, SustainabilityMetric, CommunityProgram | Long-term target |
| D9 | BaliGO Curation, Quality, Trust, Safety & Responsible Tourism Standards | Trust, Quality, Safety & Governance | Curated quality and trust framework (D17 BaliGO Curated Standard) | CurationRule, QualityScore, TrustSignal, SafetyStandard | Platform target (AD-20; D17 framework existence approved) |

### Domain Category Definitions

| Category | Included Domains | Description |
|----------|-----------------|-------------|
| **Core Business Domains** | D2, D4 | The primary revenue- and experience-facing domains: curated tours/activities/experiences and hospitality/local service offerings. |
| **Supporting Business Domains** | D5 | Adjacent tourism services (mobility, food, wellness, transport) that enable end-to-end trips but are not the core offering. |
| **Platform Capabilities** | D7 | Traveler-facing discovery, personalization, trip planning, inquiry/booking journey infrastructure. |
| **Content, Destination Intelligence & Discovery** | D1, D3 | Destination, place, culture, heritage, nature, and community intelligence that powers discovery beyond a flat product listing. |
| **Local Provider & Community Participation** | D6, D8 | Local supply relationships, provider/community network, and local economic participation considerations. |
| **Trust, Quality, Safety & Governance** | D9 | Curation, quality standards, trust signals, safety, and responsible tourism governance (D17 BaliGO Curated Standard). |

Relationship notes:

## 3. Domain Model & Entity Relationships

The domain model clarifies relationships among destinations, offerings, experiences, providers, hospitality services, communities, travelers, discovery, reservations, and platform operations. **This is a logical model only; no data model or schema is implemented.**

```
Destination (D1)
   ├── contains Place / CulturalSite / NatureArea / Community (D1, D3)
   └── hosts Experience / Tour / Activity / HospitalityService (D2, D4)
         ├── offered by Provider / Operator / Guide / Artisan (D6)
         ├── categorized under AD-10 eight categories (AD-10; Nature = discovery attribute only)
         └── bookable/inquirable via Booking / Reservation / Inquiry (D7, platform target AD-20)
Traveler (D7)
   ├── initiates SearchSession / Discovery (D7)
   └── plans Trip / Itinerary (D7)
Provider / Operator / Guide / Artisan / Community (D6, D8)
   ├── supplies Offering / Experience (D2, D6)
   └── participates in Local Economic Participation (D8)
BaliGO Curation / Quality / Trust / Safety (D9)
   ├── applies CurationRule / QualityScore / TrustSignal to Offerings (D2, D9)
   └── governs Responsible Tourism Standards (D9)
```

Relationship notes:
- **Destinations → Offerings:** A destination (region/place) hosts multiple offerings; an offering is associated with one or more places/destinations.
- **Providers → Offerings:** A local provider/operator/guide/artisan supplies one or more offerings; provider identity is represented where verified (AD-14).
- **Travelers → Bookings/Inquiries:** A traveler discovers, plans, and inquires or books (platform target; booking not implemented, not authorized).
- **Categories → Offerings:** Offerings map to the AD-10 eight categories; Nature is a secondary discovery/filter attribute, not a category value (EXEC-09 R-02).
- **Curation → Offerings:** D17 BaliGO Curated Standard (framework existence approved; detailed criteria pending Owner approval) applies quality/trust/safety standards to offerings.

## 4. Capability Map by Scope Layer

| Capability | Ecosystem Vision | Platform Target (AD-20) | MVP Delivery (AD-9 hist.) | Sprint Scope | Deferred |
|------------|-----------------|----------------------|--------------------------|--------------|----------|
| Destination & place intelligence | ✅ Target | ❌ Not implemented | ❌ No | ❌ No | ✅ Deferred |
| Curated experience catalogue | ✅ Target | ❌ Not implemented | ❌ No | ❌ No | ✅ Deferred |
| Client-side search/filter (8 cats) | ✅ Target | ❌ Not implemented | ✅ Scaffold only | Sprint 3 (IN PROGRESS) | — |
| Inquiry / contact form (placeholder) | ✅ Target | ❌ Not implemented | ✅ Placeholder | Sprint 3 (IN PROGRESS) | — |
| Booking / payment / reservation | ✅ Target | ✅ Scope (AD-15/16) | ❌ No | ❌ No | ✅ Deferred (D22..D29 pending) |
| Admin / provider / inventory mgmt | ✅ Target | ✅ Scope (AD-15/D25) | ❌ No | ❌ No | ✅ Deferred (M26 open) |
| E-voucher / confirmation | ✅ Target | ✅ Scope (AD-17) | ❌ No | ❌ No | ✅ Deferred |
| Local provider network (D6) | ✅ Target | ✅ Scope (AD-14/20) | ❌ No | ❌ No | ✅ Deferred |
| Sustainable / local participation (D8) | ✅ Target | ❌ Not implemented | ❌ No | ❌ No | ✅ Deferred |
| Curation / quality / trust (D9) | ✅ Target | ✅ Scope (D17) | ❌ No | ❌ No | ✅ Deferred (framework pending) |

## 5. Architecture / Data-Model Decisions Requiring Future Evolution

The following architecture or data-model decisions may require future evolution as the ecosystem target is pursued. **They are identified here for awareness only; none are implemented, authorized, or decided.**

- Move from Markdown collections (`src/content/tours/`) to a Supabase-backed catalog (D20) when platform scope is authorized.
- Introduce provider/operator/supplier entity model and verified listing workflow (AD-14, D6).
- Add booking/reservation, payment, e-voucher, confirmation lifecycle (AD-15/16/17; D22..D29 pending).
- Add admin RBAC, TOTP MFA, RLS (D25; M26 admin identity open).
- Add Astro Hybrid SSR for justified dynamic/transactional/server-only routes (D21; adapter/spike not performed).
- Add recovery objectives (PITR/RPO/RTO; D30 not verified/achievable on Free) and storage separation (D34).
- Add analytics/monitoring (D31 pending) and search URL/state synchronization (M18 open).

## 6. What This Document Does Not Authorize

- No domain or capability listed here is implemented or provisioned.
- No Sprint 4–7 BUILD, implementation, merge, or deployment.
- No business contracts, revenue models, supplier agreements, or legal commitments.
- No application source code, dependency, lockfile, CI, runtime, or deployment change.

---

**Document Status:** EXEC-10 strategic reference only; not evidence of implementation, acceptance, or deployment.
