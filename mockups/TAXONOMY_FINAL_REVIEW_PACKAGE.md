# BaliGO Taxonomy Final Review Package
## Sprint 1 — Revision 1 (Post Alignment)

**Status**: Research complete; draft submitted for Owner review. No baseline lock until explicit Owner approval.

---

## Decisions Applied (per Owner Directive — Final Taxonomy Consistency & Review)

| # | Decision | Applied |
|---|----------|---------|
| 1 | AD-10 kept as current internal category structure | Confirmed; enum unchanged across all files |
| 2 | Crafted → customer-facing label "Workshops & Classes"; internal slug `crafted` retained where technically necessary | Applied across all mockups (HTML `value="crafted"` labels, category-filter-chip text, search-panel names, JS object labels), `content/categories.json`, and all page/component specs |
| 3 | "Experiences" kept as customer-facing label (not renamed to "Local Traditions & Cultural Immersion") | Retained as-is across all files |
| 4 | Sidemen Valley Hike → primary Experiences + secondary Nature tag; Volcano View Lunch → primary Culinary + secondary Nature tag | Documented in Section 2; rationale documented; audit not reopened |
| 5 | Hero Copy Option A kept as unapproved draft | Marked PENDING in Section 4; no final approval claimed |
| 6 | Missing brand assets/icons kept as placeholders | Retained in `content/categories.json` (`icon-placeholder`); no invented or sourced assets |
| 7 | Remaining doc/mockup label inconsistencies resolved; targeted regression check run | All customer-facing "Crafted" → "Workshops & Classes" across mockups + docs; WHAT selects verified (9 options); breadcrumb fixed |

---

## 1. Confirmed Taxonomy (Layer 1 — AD-10)

| Slug | Display Label | Filter Chip Label | Description |
|------|---------------|-------------------|-------------|
| `tours` | Tours | Tours | Guided day trips and multi-day tours |
| `experiences` | Experiences | Experiences | Immersive cultural and local experiences |
| `activities` | Activities | Activities | Adventure, sports, and outdoor activities |
| `culinary` | Culinary | Culinary | Food tours, cooking classes, dining |
| `crafted` | Workshops & Classes | Workshops & Classes | Workshops, artisan visits, handmade goods *(internal slug `crafted` retained)* |
| `nature` | Nature | Nature | Nature walks, wildlife, eco-tours |
| `retreats` | Retreats | Retreats | Wellness, yoga, meditation retreats |
| `mobility` | Mobility | Mobility | Transport, transfers, mobility services |
| `hospitality` | Hospitality | Hospitality | Accommodation, stays, hospitality services |

---

## 2. Primary & Secondary Product Mapping (12 Mockup Tours)

| # | Tour Title | Tour Slug | Primary Category | Secondary Tags | Product Format & Customer Intent |
|---|------------|-----------|------------------|----------------|----------------------------------|
| 1 | Sunrise Trek Mount Batur | sunrise-trek-mount-batur | **activities** | — | Mountain trek/hike; adventure/sports offering |
| 2 | Rice Terrace Walk Tegallalang | rice-terrace-walk | **nature** | — | Walking tour of rice terraces; natural landscape |
| 3 | Balinese Cooking Class | balinese-cooking-class | **culinary** | — | Cooking class; food-centric culinary offering |
| 4 | Nusa Penida Day Trip | nusa-penida-day-trip | **tours** | — | Day trip to island; guided tour product type |
| 5 | Uluwatu Temple Sunset Tour | uluwatu-temple-sunset | **tours** | — | Half-day temple tour; fits tours category |
| 6 | Ayung River White Water Rafting | ayung-river-rafting | **activities** | — | White water rafting; adventure sport |
| 7 | Sidemen Valley Cultural Hike | sidemen-valley-hike | **experiences** (primary) | **nature** (secondary: Sidemen valley landscape) | Cultural hike through Sidemen valley; cultural experience as primary, nature as discovery attribute |
| 8 | Coffee Plantation & Luwak Tour | coffee-plantation-tour | **tours** | — | Plantation visit with coffee tasting; guided tour |
| 9 | Tirta Empul Purification Ceremony | tirta-empul-purification | **experiences** | — | Temple purification ceremony; immersive cultural experience |
| 10 | ATV Quad Bike Adventure | atv-quad-bike-adventure | **activities** | — | ATV riding; adventure sport |
| 11 | Balinese Massage Workshop | balinese-massage-workshop | **retreats** | — | Massage workshop; wellness retreat product type |
| 12 | Kintamani Volcano View Lunch | kintamani-volcano-view | **culinary** (primary) | **nature** (secondary: Kintamani volcano view) | Volcano-view lunch experience; culinary primary (lunch), nature secondary (volcano landmark) |

**Mapping rationale**: Primary categories reflect the product's dominant offering; secondary tags capture cross-cutting themes. Nature is treated as a cross-category discovery attribute per Owner directive #2 (not forced as a standalone primary category).

---

## 3. Confirmed Metadata vs Placeholders

| Artifact | Status | Details |
|----------|--------|---------|
| `content/categories.json` | **Completed (verified data only)** | Slug, name/displayLabel/filterChipLabel/description populated for all 9 AD-10 categories. Icon fields: `icon-placeholder` (retained per Owner directive #6). No product counts, supplier inventory, or unsupported descriptions. |
| Tour `category` fields (`mockups/explore.html`) | **Completed** | All 12 tours have `category` field assigned. #7 = experiences (primary), #12 = culinary (primary). |
| WHAT select options (4 mockup pages) | **Completed** | Each page has 9 options; internal slug `crafted` retained, customer-facing label "Workshops & Classes". No remaining `culture` data attribute/option value. |
| Mega Menu category mapping | **Completed** | Places to See → Nature, Experiences, Activities; Things to Do → Culinary, Workshops & Classes, Retreats; Trip Inspiration → Mobility, Hospitality, Tours. |
| Customer-facing "Crafted" → "Workshops & Classes" | **Completed** | Applied across all mockup HTML, page/component specs, PRD/PPS/CONTENT_MATRIX/acceptance docs. Internal slug `crafted` retained in AD-10 enum and code references. |
| product-detail.html breadcrumb | **Completed** | `/explore?what=Activities` (was `Nature`). Consistent with tour 1 category. |

---

## 4. Remaining Visual Owner Approvals

| Decision ID | Decision | Current Status | Required Owner Input |
|-------------|----------|----------------|----------------------|
| **GB-01** | Brand assets / hero images | **PENDING** | Provide approved hero images / confirm GB-01 resolution |
| **GB-02** | Hero subheading copy | **PENDING** | Approve Option A draft or provide custom alternative (do not claim final approval) |
| **M15** | Minor annotation/label clarification | **PENDING** | Clarify secondary labels if needed |
| **content/categories.json icon/image population** | Category icon assets | **PENDING** | Provide icon images when available; currently `icon-placeholder` |
| **Tour mapping final confirmation** | Tours #7 & #12 primary/secondary | **PENDING** (proposed determinations closed per directive #4) | Formal Owner confirmation of: #7 primary=experiences/secondary=nature; #12 primary=culinary/secondary=nature, before baseline lock |
| **Hero Copy Option A** | Hero subheading draft | **PENDING** (unapproved draft per directive #5) | Confirm Option A or custom alternative |

**Closed per Owner directives**: AD-10 enum correctness; Nature as cross-category discovery attribute; Crafted→Workshops & Classes label change; Experiences label retention; icon/image population (retained as placeholders).

---

## 5. Authoritative Files Requiring Baseline Lock (pending Owner approval)

| File | Section / Note |
|------|----------------|
| `docs/PPS.md` | Category enum; category table row `BaliGO Workshops & Classes` |
| `docs/COMPONENT_SPECS.md` | Mega Menu groups; filter layout; WHAT segment mapping; mapping table path ref uses internal slug `crafted` |
| `docs/PAGE_SPECS_EXPLORE.md` | Filter chips (`[Workshops & Classes]`); WHAT options; category mapping |
| `docs/PAGE_SPECS_CONTACT.md` | Mega Menu category mapping |
| `docs/PAGE_SPECS_PRODUCT_DETAIL.md` | Mega Menu mapping; breadcrumb |
| `docs/PAGE_SPECS_HOMEPAGE.md` | Discovery section; category overview table; category mapping; ASCII discovery boxes |
| `docs/DESIGN_TOKENS.md` | WHAT segment tokens |
| `docs/BRAND_BUSINESS_ARCHITECTURE.md` | AD-10 row (`BaliGO Workshops & Classes`) |
| `docs/DECISION_LOG.md` | AD-10 row |
| `docs/PRD.md` | Categories list |
| `mockups/index.html` | WHAT select 9 options; discovery categories array; data-category attributes |
| `mockups/explore.html` | WHAT select 9 options; category-filter-bar; tour data with category fields |
| `mockups/product-detail.html` | WHAT select 9 options; breadcrumb |
| `mockups/contact.html` | WHAT select 9 options; search panel category items |
| `content/categories.json` | 9 AD-10 category skeleton (verified metadata; icon placeholders) |

**Baseline lock condition**: Explicit written Owner approval of all items in Section 4. After approval → Stage 7: Engineering Foundation (Sprint 2) authorized.

---

## 6. Proposed Baseline Version

**Version**: `Sprint 1 — Revision 1`  
**Date**: 2025-12-20  

**Changes confirmed (applied to files, awaiting Owner formal baseline lock)**:
- Crafted customer-facing label → "Workshops & Classes" (mockups HTML + all specs docs + content/categories.json); internal slug `crafted` retained per AD-10
- Nature treated as cross-category discovery attribute (policy directive)
- #7 Sidemen Valley Hike: primary = **experiences**, secondary = **nature** (pending Owner confirmation)
- #12 Volcano View Lunch: primary = **culinary**, secondary = **nature** (pending Owner confirmation)
- Hero Copy Option A: `"Experience Bali through the eyes of locals — authentic tours, hidden gems, and meaningful connections curated by people who call this island home"` (current draft; Owner final approval required)
- All 4 mockup WHAT selects: 9 AD-10 options (tours added, `culture` replaced by `experiences`)
- product-detail.html breadcrumb: `/explore?what=Activities`
- content/categories.json: verified metadata only (no invented images/counts/descriptions)

---

## 7. Genuine Unresolved Blockers & Minor Inconsistencies

| Item | Detail | Severity |
|------|--------|----------|
| ASCII discovery boxes (PAGE_SPECS_HOMEPAGE.md:58) | Mockup diagram box label "Crafted" → "Workshops & Classes" exceeds fixed box width; minor visual re-layout needed | Minor (visual only, not functional taxonomy) |
| COMPONENT_SPECS.md:319 mapping path reference | First column "Things to Do → Crafted" references internal AD-10 slug `crafted` (technically necessary per directive #2); customer-facing label column already "Workshops & Classes" | Minor (mapping-key traceability, intentional) |

---

## Regression Check Results (per Owner directive #7)

| Check | Result |
|-------|--------|
| All 4 WHAT selects have 9 options | ✅ Verified (tours added, `culture`→`experiences`) |
| Internal slug `crafted` retained where technically necessary | ✅ Verified (option values, data-category, JS slugs, AD-10 enum) |
| Customer-facing "Crafted" → "Workshops & Classes" everywhere | ✅ Verified across all mockups + docs |
| No remaining `culture` option values / data-category labels | ✅ Verified (only prose at index.html:611 permitted) |
| All 12 tours have `category` field assigned | ✅ Verified |
| product-detail.html breadcrumb category consistent | ✅ Verified (`/explore?what=Activities`) |

**Not done**: production coding, baseline lock, deployment (awaiting explicit Owner authorization per directive #10).

---

*Package generated per Owner Directive "Category & Product Taxonomy Strategy — Final Taxonomy Consistency & Review." All evidence sourced; no invented data. Placeholder items clearly marked.*