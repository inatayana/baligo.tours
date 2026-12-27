# BaliGO Destination, Content & Discovery Architecture

> **Status:** Strategic reference (EXEC-10, 2026-12-27). **No implementation authorized.**
> **Governance:** Preserves AD-1..AD-21, D16..D35, M31 and EXEC-09 R-01..R-09. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** **Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.**
> **Taxonomy:** The approved eight-category taxonomy (AD-10) is preserved. Nature is a discovery/filter attribute, not an additional customer-facing category (EXEC-09 R-02).

## 1. Purpose

Ensure BaliGO's information architecture can support Bali as a multi-region destination ecosystem, not merely a collection of tour product listings. This document describes the destination, content, and discovery architecture at the strategic level. **No content, destination hierarchy, or discovery feature is implemented on `main`.**

## 2. Destination & Geographic Hierarchy

| Level | Entity | Purpose | Status |
|-------|--------|---------|--------|
| L1 | Island / Region (Bali) | Top-level destination framing | Strategic; not implemented |
| L2 | Region / Area (e.g., Ubud, Seminyak, Canggu, Uluwatu, Lovina, Amed) | Multi-region grouping of places and experiences | Strategic; not implemented |
| L3 | Place | Town, village, landmark, or locality within a region | Strategic; not implemented |
| L4 | CulturalSite / NatureArea / HeritageSite | Specific cultural, nature, or heritage points of interest | Strategic; not implemented |
| L5 | Community | Local community associated with experiences and providers | Strategic; not implemented |

Relationship: Region → Place → CulturalSite/NatureArea/HeritageSite → Experience/Offering → Provider. **This is a logical hierarchy only; no data model or content is implemented.**

## 3. Local Places, Culture, Nature, Heritage & Community Context

Content surfaces local context around each destination:
- Place descriptions, cultural significance, heritage sites, nature areas (where evidence exists).
- Community context and local participation (design consideration; not a claimed impact).
- Sustainable and responsible tourism information where evidence exists (not guaranteed outcomes).

**Content status:** All destination, culture, nature, heritage, and community content is TBD (M1–M6, M7–M11 per `MISSING_INFO_ASSUMPTIONS.md`). No destination content exists on `main`.

## 4. Experience & Service Taxonomy

The taxonomy preserves the approved eight AD-10 customer-facing categories:

1. BaliGO Tours
2. BaliGO Experiences
3. BaliGO Activities
4. BaliGO Culinary
5. BaliGO Workshops & Classes
6. BaliGO Retreats
7. BaliGO Mobility
8. BaliGO Hospitality

Nature is a secondary discovery/filter attribute, **not** a ninth category and not a category value in the WHAT filter (EXEC-09 R-02). `crafted` is the internal slug retained for Workshops & Classes (per AD-10 / EXEC-09 R-05).

Offerings may carry secondary discovery attributes (e.g., nature, culture, culinary) in addition to their primary AD-10 category.

## 5. Cross-Category Discovery & Filtering

- Global Search Pill: WHERE (location), WHEN (date), WHAT (category), WHO (traveler count) — AD-12.
- WHAT filter: All + 8 AD-10 categories (Nature excluded as a category value).
- Destination-led discovery: browse by region/place/theme before category.
- Experience-led discovery: browse by category before destination.
- Cross-category filtering combines destination + category + date + travelers.

**Implementation status:** Search Pill and bottom/top navigation are Sprint 3 scope (**IN PROGRESS — NOT ACCEPTED**); full filtering is Sprint 4 scope (**NOT AUTHORIZED**). No search/filter wiring exists on `main`.

## 6. Destination-Led & Experience-Led User Journeys

| Journey | Entry | Flow | Status |
|---------|-------|------|--------|
| Destination-led | Home / region page | Region → Place → Experiences → Offering detail → Inquiry | Strategic; not implemented |
| Experience-led | Home / Tours | Category (WHAT) → Filtered listings → Offering detail → Inquiry | Sprint 3/4 scope; not accepted/authorized |
| Inquiry | Offering detail | Contact for inquiry → Contact form (placeholder) | Sprint 3 placeholder; not authorized for real submission |

## 7. Local Provider Identity & Representation

Local providers, operators, artisans, guides, and communities are represented as first-class participants (D6 domain, `ECOSYSTEM_PRODUCT_ARCHITECTURE.md`). Provider identity is shown where verified; no unverified claims of certification or exclusivity (AD-14 Listing Integrity). **Not implemented; no provider network exists.**

## 8. Editorial Knowledge, Storytelling & Destination Intelligence

Editorial content (destination guides, stories, cultural context, responsible tourism notes) supplements product listings. Tone: warm, knowledgeable, inspiring, trustworthy (`CONTENT_MATRIX.md` §7). **All editorial content is TBD (M1 hero subheading, M2 tour catalog, M3–M6 legal, M7–M11 brand assets).**

## 9. Sustainable & Responsible Tourism Information

Sustainable and responsible tourism information may be included where evidence exists. **No sustainability claims, certifications, or impact guarantees are made.** These are design considerations (D8 domain), not implemented capabilities.

## 10. Information Architecture Implications (Future Evolution)

The following IA considerations may require future evolution as the ecosystem target is pursued. **None are implemented or authorized:**

- Destination/region/place content model (currently no `src/content/tours/` on `main`; Markdown collections per `PPS.md` §9).
- Multi-region URL conventions (`/destinations/{region}/{place}`) — current URL conventions are kebab-case tour slugs (`SITEMAP.md` §4).
- Provider/supplier profile pages and verified listing workflow (AD-14).
- Editorial/article content type (blog deferred to post-MVP per `CONTENT_MATRIX.md` §5).
- Structured data for places, events, and organizations (current SEO uses Product/Tour/ItemList/Organization per `PPS.md` §13).

## 11. What This Document Does Not Authorize

- No destination content, hierarchy, or discovery feature is implemented.
- No Sprint 4–7 BUILD, implementation, merge, or deployment.
- No content commitments, supplier facts, or operational claims.
- No application source code, dependency, lockfile, CI, runtime, or deployment change.

---

**Document Status:** EXEC-10 strategic reference only; not evidence of implementation, acceptance, or deployment.
