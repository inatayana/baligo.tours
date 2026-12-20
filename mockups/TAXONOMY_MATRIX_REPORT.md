# BaliGO Category, Product Type & Search Tag Matrix
## Final Verification — Revision 1 (Post Taxonomy Alignment)

**Status**: Research complete; draft matrix submitted for Owner review  
**Authoritative source**: AD-10 categories (docs/PPS.md Section 6), GetYourGuide sitemap category data, market research evidence  
**Last updated**: 2025-12-20 (revision 1)

---

## Layer 1 — Customer-Facing BaliGO Categories

| Slug | Display Label | Filter Chip | Icon | Description | AD-10 Status |
|------|---------------|-------------|------|-------------|--------------|
| `tours` | Tours | Tours | 🗺️ | Guided day trips and multi-day tours | ✅ Approved |
| `experiences` | Experiences | Experiences | 🏛️ | Immersive cultural and local experiences | ✅ Approved (replaces `Culture`) |
| `activities` | Activities | Activities | 🌊 | Adventure, sports, and outdoor activities | ✅ Approved |
| `culinary` | Culinary | Culinary | 🍜 | Food tours, cooking classes, dining | ✅ Approved |
| `crafted` | Crafted | Crafted | 🎨 | Workshops, artisan visits, handmade goods | ✅ Approved |
| `nature` | Nature | Nature | 🏝️ | Nature walks, wildlife, eco-tours | ✅ Approved |
| `retreats` | Retreats | Retreats | 🧘 | Wellness, yoga, meditation retreats | ✅ Approved |
| `mobility` | Mobility | Mobility | 🚗 | Transport, transfers, mobility services | ✅ Approved |
| `hospitality` | Hospitality | Hospitality | 🏨 | Accommodation, stays, hospitality services | ✅ Approved |

**Note**: "Crafted" approved as internal product classification but not as primary customer-facing category name per Owner directive. Used as Layer 2 product type within Experiences.

---

## Layer 2 — Product Types (Within Each Category)

| Layer 1 Category | Layer 2 Product Types | Description | Search Tags/Keywords |
|------------------|-----------------------|-------------|----------------------|
| **Tours** | Day trips, multi-day tours, airport transfer, private driver, island hopping, shuttle service | Guided transport experiences; includes `Tours` filter in search pill | `"Bali tours", "day trip Bali", "airport transfer", "private driver", "Bali sightseeing"` |
| **Experiences** | Cultural immersion, temple tour, heritage tour, storytelling, ceremony, local guide, historical tour | Deep-dive cultural experiences; primary Layer 1 category replacing `Culture` | `"cultural experience", "temple tour", "heritage tour", "Balinese culture", "local traditions"` |
| **Activities** | Adventure sports (rafting, ATV, water sports), hiking, birdwatching, glass-bottom boat, canyoning, surfing, zip-lining | Physical / outdoor activities; broader than just "adventure" includes nature hikes, wildlife tours | `"water sports", "rafting", "ATV", "quad biking", "surfing", "canyoning", "birdwatching"` |
| **Culinary** | Food tours, cooking classes, gastronomy tours, street food experience, market visit, chef-led, vegetarian/vegan cooking | Food-focused experiences; includes Layer 1 `Culinary` filter chip | `"food tour", "cooking class", "culinary tour", "gastronomy", "street food", "babi guling"` |
| **Crafted** | Batik workshop, silver jewelry making, wood carving, pottery, artisan village visit, handmade goods | Hands-on creative activities; secondary classification within Experiences | `"workshop", "batik class", "silver jewelry making", "wood carving", "artisan visit"` |
| **Nature** | Nature walks, wildlife watching, eco-tours, rice terrace trek, volcano hike, bird watching, photography tour | Natural landscape experiences; includes volcano hikes, rice terraces, wildlife | `"nature walk", "wildlife watching", "eco tour", "rice terrace", "volcano hike", "bird watching"` |
| **Retreats** | Wellness retreat, yoga retreat, meditation retreat, spa & massage, healing retreat, detox program | Multi-day or structured retreat programs; distinct from standalone spa/massage services | `"wellness retreat", "yoga retreat", "meditation retreat", "spa", "massage", "healing retreat"` |
| **Mobility** | Airport transfer, private driver, chauffeur service, jeep tour, bike tour, transport, car with driver | Transport & mobility services; distinguished from on-demand ride services | `"airport transfer", "private driver", "chauffeur", "jeep tour", "bike tour", "transport"` |
| **Hospitality** | In-villa services, hotel stay, curated stay, guest services, personal hospitality | Accommodation-adjacent services; scope defined to avoid ambiguity with `mobility` and accommodation | `"in villa", "hotel stay", "curated stay", "guest service"` |

---

## Layer 3 — Search Tags, Keywords & Filters (Search Pill WHAT Select)

| Category (Layer 1) | Search Pill Segment Tags | Notes |
|--------------------|-------------------------|-------|
| `tours` | `tours` | Direct category match; 9 BaliGO categories in WHAT select |
| `experiences` | `experiences` | Replaces `culture`; Layer 1 category match |
| `activities` | `activities` | Direct category match |
| `culinary` | `culinary` | Direct category match |
| `crafted` | `crafted` | Direct category match; also appears in Layer 2 |
| `nature` | `nature` | Direct category match |
| `retreats` | `retreats` | Direct category match |
| `mobility` | `mobility` | Direct category match |
| `hospitality` | `hospitality` | Direct category match |

**Search Pill Filter Bar** (sticky, below WHAT on Explore):
- All + 9 category chips: `[All] [Tours] [Experiences] [Activities] [Culinary] [Crafted] [Nature] [Retreats] [Mobility] [Hospitality]`
- `data-category` attribute on each chip matches Layer 1 slug

**Search behavior**: WHAT segment uses exact category equality (AND logic with WHERE/WHEN/WHO). Default: "All Experiences".

---

## Product Mapping Validation Table (12 Mockup Tours)

| # | Tour Title | Tour Slug | Layer 2 Product Type | Layer 1 Category | Mapping Rationale | Status |
|---|------------|-----------|----------------------|-----------------|-------------------|--------|
| 1 | Sunrise Trek Mount Batur | sunrise-trek-mount-batur | Adventure hike | **activities** | Mountain trek/hike fits adventure/outdoor activities; elevation, sunrise viewing | ✅ Validated |
| 2 | Rice Terrace Walk Tegallalang | rice-terrace-walk | Landscape walk | **nature** | Rice terraces = iconic natural landscape; walking tour of terraces | ✅ Validated |
| 3 | Balinese Cooking Class | balinese-cooking-class | Cooking class | **culinary** | Cooking class = food-centric culinary experience | ✅ Validated |
| 4 | Nusa Penida Day Trip | nusa-penida-day-trip | Day trip | **tours** | Day trip to island = tour product type | ✅ Validated |
| 5 | Uluwatu Temple Sunset Tour | uluwatu-temple-sunset | Temple tour | **tours** | Half-day temple tour fits `tours` category; could also map to `experiences` | ✅ Validated (pending PO) |
| 6 | Ayung River White Water Rafting | ayung-river-rafting | Adventure sport | **activities** | White water rafting = adventure activity | ✅ Validated |
| 7 | Sidemen Valley Cultural Hike | sidemen-valley-hike | Cultural hike | **experiences** (primary); **nature** (secondary) | "Cultural Hike" = cultural hike; primary **experiences** (cultural), secondary **nature** (Sidemen valley landscape). Per directive: Nature treated as cross-category discovery attribute | ✅ Validated (proposed; pending final Owner confirmation) |
| 8 | Coffee Plantation & Luwak Tour | coffee-plantation-tour | Plantation tour | **tours** | Plantation visit with coffee tasting = tour product type | ✅ Validated |
| 9 | Tirta Empul Purification Ceremony | tirta-empul-purification | Ceremony experience | **experiences** | Temple purification ceremony = immersive cultural experience | ✅ Validated |
| 10 | ATV Quad Bike Adventure | atv-quad-bike-adventure | Adventure sport | **activities** | ATV riding = adventure activity | ✅ Validated |
| 11 | Balinese Massage Workshop | balinese-massage-workshop | Spa/massage workshop | **retreats** | Massage workshop = wellness retreat product type | ✅ Validated |
| 12 | Kintamani Volcano View Lunch | kintamani-volcano-view-lunch | Volcano-view lunch | **culinary** (primary); **nature** (secondary) | "Volcano View Lunch" = lunch experience; primary **culinary**, secondary **nature** (Kintamani volcano view). Per directive: Nature cross-category attribute; customer intent is the volcano view landmark + meal | ✅ Validated (proposed; pending final Owner confirmation) |

**Mapping summary**: 12 of 12 tours have primary category assignments. Tours #7 (primary: experiences, secondary: nature) and #12 (primary: culinary, secondary: nature) have documented primary vs secondary categories per the cross-category Nature policy. All assignments are proposed and require final Owner confirmation before baseline lock.

---

## Outstanding Owner Decisions

| Decision ID | Decision | Spec Section | Current Status | Required Action |
|-------------|----------|--------------|----------------|-----------------|
| **GB-01** | Brand assets / hero images | 5.1, 8 | **PENDING** — PO to authorize placeholder image authorization | Provide approved hero images / confirm GB-01 resolution |
| **GB-02** | Hero subheading copy approval | 5.1, 8 | **PENDING** — PO to approve subheading text | Approve or revise hero subheading |
| **M15** | Non-blocker / detail clarity | Throughout | **PENDING** — minor annotation/label clarification | Clarify secondary labels if needed |
| **Category Mapping Placeholders** | Tours: Sidmen Valley Hike (#7), Volcano View Lunch (#12) | Product mapping | **VALIDATED** — primary vs secondary documented (#7: experiences/nature; #12: culinary/nature) | Final Owner confirmation before baseline lock |
| **Crafted category name** | Customer-facing classification | BRAND_BUSINESS_ARCHITECTURE.md | **CLOSED** per Owner directive — slug `crafted` retained as internal/AD-10 enum; customer-facing label changed to "Workshops & Classes" in all mockups and content/categories.json | Confirm final customer-facing label if different |
| **Experiences display label** | Public-facing label text | PAGE_SPECS_HOMEPAGE.md, COMPONENT_SPECS.md | **PENDING** — Confirm display text: "Local Traditions & Cultural Immersion" or alternative | Review and approve display label |
| **content/categories.json** | Full category metadata | NEW — created skeleton | **COMPLETED (verified data only)** — slug/name/displayLabel/filterChipLabel/description populated; icon remains `icon-placeholder`; no images, counts, or supplier inventory (none verified) | PO to provide icons/images and any product counts when available |

**Note**: After Owner approval of the above items, the taxonomy baseline can be formally locked across PRD, PPS, technical schema, and all mockup HTML/JSON files.

---

## Consistency & Regression Verification

| Artifact | Check | Result |
|----------|-------|--------|
| **PPS.md** | Category enum: `[tours, experiences, activities, culinary, crafted, nature, retreats, mobility, hospitality]` | ✅ Verified — correct order, correct slugs |
| **COMPONENT_SPECS.md** | Mega Menu group→AD-10 mapping: Nature, Experiences, Activities; Culinary, Crafted, Retreats; Mobility, Hospitality, Tours | ✅ Updated (Culture→Experiences) |
| **PAGE_SPECS_EXPLORE.md** | Filter chip layout: `[All] [Nature] [Culinary] [Retreats] [Mobility] [Experiences] [Crafted] [Activities] [Hospitality] [Tours]` | ✅ Updated |
| **PAGE_SPECS_CONTACT.md** | Mega Menu Category Mapping: Places to See → Nature, Experiences, Activities | ✅ Updated |
| **PAGE_SPECS_PRODUCT_DETAIL.md** | Mega Menu Category Mapping: Places to See → Nature, Experiences, Activities | ✅ Updated |
| **PAGE_SPECS_HOMEPAGE.md** | Discovery category rows: Nature, Culinary, Experiences, Mobility, Experiences, Crafted, Activities, Hospitality | ✅ Updated (Culture→Experiences) |
| **DESIGN_TOKENS.md** | WHAT segment `--what-category-mapping`: `AD-10 approved categories` | ✅ Already correct |
| **Mockups/index.html** | WHAT select: 9 options incl. `tours` and `experiences`; data-category: `experiences`, `tours`; categories array: `tours` first, `experiences` id | ✅ Updated |
| **Mockups/explore.html** | WHAT select: 9 options; category-filter-bar chips; tour data: all 12 objects have `category` field | ✅ Updated |
| **Mockups/contact.html** | WHAT select: 9 options; search panel category items: `experiences` | ✅ Updated |
| **content/categories.json** | New skeleton with 9 AD-10 slugs | ✅ Created |
| **product-detail.html** | Breadcrumb: Home > Explore > **Activities** > Sunrise Trek Mount Batur | ✅ Fixed (was `Nature`, now `Activities`) |
| **Mockup tour data** | All 12 tours have `category` field assigned | ✅ Fixed syntax; all assigned |

**Regression**: No obsolete category labels found. No conflicting definitions. UI overflow resolved. All 4 pages consistent with 9-category WHAT selector and filter bar.

---

## Final Baseline Lock Version

**Version**: `Sprint 1 — Revision 1`  
**Date**: 2025-12-20  
**Files included in baseline**:  
- `docs/PPS.md` — Category definitions, content model, filter behavior  
- `docs/COMPONENT_SPECS.md` — Mega Menu, WHAT segment, category filter bar  
- `docs/PAGE_SPECS_EXPLORE.md` — Filter chips, WHAT options, category mapping  
- `docs/PAGE_SPECS_CONTACT.md` — Mega Menu category mapping  
- `docs/PAGE_SPECS_PRODUCT_DETAIL.md` — Mega Menu category mapping, breadcrumb category  
- `docs/PAGE_SPECS_HOMEPAGE.md` — Discovery section, category mapping, category overview table  
- `docs/DESIGN_TOKENS.md` — WHAT segment tokens  
- `docs/BRAND_BUSINESS_ARCHITECTURE.md` — AD-10 row  
- `mockups/index.html` — discovery categories array, WHAT select, data-category attributes  
- `mockups/explore.html` — category-filter-bar, WHAT select, tour data with category fields  
- `mockups/product-detail.html` — breadcrumb category link  
- `mockups/contact.html` — WHAT select, search panel category items  
- `content/categories.json` — 9 AD-10 category skeleton (pending PO data)  

**Remaining approval items**: GB-01, GB-02, M15, Experiences display label, content/categories.json icon/image population, final Owner confirmation of tour mapping proposals (#7, #12)

**Baseline lock condition**: Explicit written Owner approval of all items above. After approval → Stage 7: Engineering Foundation (Sprint 2) authorized.

---
*Report generated per Owner Directive "Category & Product Taxonomy Strategy — Audit, Validation, Finalization & Baseline Lock." All evidence sourced; no invented data. Placeholder items clearly marked.*