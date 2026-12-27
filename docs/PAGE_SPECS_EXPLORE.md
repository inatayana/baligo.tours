# PAGE_SPECS_EXPLORE.md — Explore / Catalogue Design Specification

> Sprint 1 Product & Design Readiness deliverable. Detailed page specification for visual mockup creation.

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Route**: `/explore`
> **Dependencies**: `docs/DESIGN_TOKENS.md`, `docs/COMPONENT_SPECS.md`, `docs/VISUAL_REVIEW_PACKAGE.md`, `docs/PAGE_SPECS_HOMEPAGE.md`
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding

---

## 1. Page Overview

| Property | Value |
|----------|-------|
| **Page Name** | Explore / Catalogue |
| **Route** | `/explore` |
| **Purpose** | Browse, filter, and discover all BaliGO tours. Primary product listing page. |
| **Entry Points** | Homepage CTAs, Homepage Search Pill, direct URL, category links from Discovery |
| **URL Params** | `?where=&when=&what=&who=&page=&sort=` — prepopulated from Search Pill |
| **Key Features** | Search Pill (sticky), Results toolbar, Tour card grid, Infinite scroll / pagination, Empty state |

---

## 2. Page Structure (Desktop ≥1024px)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV TOP (sticky)                                                            │
│  BaliGO                                    Tours  Experiences  ☾  Contact Us  │  ← ThemeToggle (Moon in Light)
├─────────────────────────────────────────────────────────────────────────────┤
│ SEARCH PILL (sticky, top: 64px) — COMPACT SINGLE-LINE                      │
│  [WHERE ▼] [WHEN ▼] [WHAT ▼] [WHO ▼] [SEARCH]                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ CATEGORY FILTERS (sticky, top: 112px) — HORIZONTAL SCROLL                  │
│  [All] [Culinary] [Retreats] [Mobility] [Experiences] [Workshops & Classes] [Activities] [Hospitality] [Tours]  [Clear All] │
├─────────────────────────────────────────────────────────────────────────────┤
│ RESULTS TOOLBAR                                                             │
│  ─────────────────────────────────────────────────────────────────────────  │
│  Showing 24 of 142 tours                                    [Sort ▼] [Map] │
│  ─────────────────────────────────────────────────────────────────────────  │
├─────────────────────────────────────────────────────────────────────────────┤
│ TOUR GRID (3 columns)                                                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                         │
│  │ [Image]     │  │ [Image]     │  │ [Image]     │                         │
│  │ 🏷️ Featured │  │             │  │ 🏷️ Popular │                         │
│  │  Sunrise    │  │  Rice       │  │  Cooking    │                         │
│  │  Trek       │  │  Terrace    │  │  Class      │                         │
│  │ 📍 Ubud     │  │ 📍 Tegallalang│ │ 📍 Ubud    │                         │
│  │ 👥 2-8  🏋️  │  │ 👥 1-4  🏋️  │  │ 👥 4-10 🏋️  │                         │
│  │ 💰 Contact  │  │ 💰 Contact  │  │ 💰 Contact  │                         │
│  │ [View Details]              [View Details]  [View Details]             │
│  └─────────────┘  └─────────────┘  └─────────────┘                         │
│  ... (infinite scroll / pagination)                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 2.1 Dark Mode (Desktop)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV TOP (sticky) — Dark Mode                                                │
│  BaliGO                                    Tours  Experiences  ☀  Contact Us  │  ← ThemeToggle (Sun in Dark)
├─────────────────────────────────────────────────────────────────────────────┤
│ SEARCH PILL (sticky) — Dark surfaces, Raspberry Red accents               │
│  [WHERE ▼] [WHEN ▼] [WHAT ▼] [WHO ▼] [SEARCH]                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ CATEGORY FILTERS — Dark chips, active Raspberry Red                        │
│  [All] [Culinary] [Retreats] [Mobility] [Experiences] [Workshops & Classes] [Activities] [Hospitality] [Tours] [Clear All] │
├─────────────────────────────────────────────────────────────────────────────┤
│ RESULTS TOOLBAR — Dark background, white text                              │
│  Showing 24 of 142 tours                                    [Sort ▼] [Map] │
├─────────────────────────────────────────────────────────────────────────────┤
│ TOUR GRID (3 columns) — Dark cards (#222222), hover #404040               │
│  ... same layout, dark mode colors                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER — Dark background (#171717), white text                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Page Structure (Tablet 768–1023px)

```
┌─────────────────────────────────────────────────────┐
│ NAV TOP (sticky) — condensed                        │
├─────────────────────────────────────────────────────┤
│ SEARCH PILL (sticky, top: 56px) — COMPACT SINGLE-LINE│
│  [WHERE ▼] [WHEN ▼] [WHAT ▼] [WHO ▼] [SEARCH]      │
├─────────────────────────────────────────────────────┤
│ CATEGORY FILTERS (sticky, top: 104px) — HORIZONTAL SCROLL│
│  [All] [Culinary] [Retreats] [Mobility] [Experiences] [Workshops & Classes] [Activities] [Hospitality] [Tours] [Clear All] │
├─────────────────────────────────────────────────────┤
│ RESULTS TOOLBAR                                     │
│  Showing 16 of 142 tours              [Sort ▼]      │
├─────────────────────────────────────────────────────┤
│ TOUR GRID (2 columns)                               │
│  ┌─────────────┐  ┌─────────────┐                   │
│  │ [Image]     │  │ [Image]     │                   │
│  │ ...         │  │ ...         │                   │
│  └─────────────┘  └─────────────┘                   │
│  [Load More] button (infinite scroll fallback)     │
├─────────────────────────────────────────────────────┤
│ FOOTER                                              │
└─────────────────────────────────────────────────────┘
```

---

## 4. Page Structure (Mobile ≤767px)

```
┌─────────────────────┐
│ HEADER MOBILE (48px)│
│  BaliGO  ☀  [WHERE][WHEN][WHAT][WHO][🔍]  │  ← ThemeToggle (Sun in Dark) + Search Pill
├─────────────────────┤
│ CATEGORY FILTERS (sticky, top: 48px) — HORIZONTAL SCROLL│
│  [All] [Culinary] [Retreats] [Mobility] [Experiences] [Workshops & Classes] [Activities] [Hospitality] [Tours] [Clear All] │
├─────────────────────┤
│ ACTIVE FILTERS BAR (sticky, below filters)         │
│  ─────────────────────────────────────            │
│  Filters: Ubud, This Weekend        [Clear] [🔍] │
│  ─────────────────────────────────────            │
├─────────────────────┤
│ TOUR LIST (single column)                         │
│  ┌─────────────────┐                              │
│  │ [Image]         │                              │
│  │ 🏷️ Featured     │                              │
│  │  Sunrise Trek   │                              │
│  │ 📍 Ubud  👥 2-8 │                              │
│  │ 🏋️ Moderate     │                              │
│  │ 💰 Contact      │                              │
│  │ [View Details]  │  ← full width ButtonPrimary  │
│  └─────────────────┘                              │
│  ┌─────────────────┐                              │
│  │ [Image]         │                              │
│  │ ...             │                              │
│  └─────────────────┘                              │
│  [Load More] — appears after 10 cards             │
├─────────────────────┤
│ NAV BOTTOM (fixed)                                │
│  🏠  🔍  💔  🗺️  👤                              │
└─────────────────────┘
```

### 4.1 Mobile Light Mode

```
┌─────────────────────┐
│ HEADER MOBILE (48px)│
│  BaliGO  ☾  [WHERE][WHEN][WHAT][WHO][🔍]  │  ← ThemeToggle (Moon in Light) + Search Pill
├─────────────────────┤
│ CATEGORY FILTERS — Light chips, active Raspberry Red                     │
│  ... same layout, light mode colors                                      │
├─────────────────────┤
│ TOUR LIST — Light cards, dark text                                       │
│  ... same layout, light mode colors                                      │
├─────────────────────┤
│ NAV BOTTOM (fixed) — Light background, dark icons                       │
└─────────────────────┘
```

### 4.1 Mobile Viewport Protection

| Element | Height | Cumulative |
|---------|--------|------------|
| HeaderMobile (with Search Pill) | 48px | 48px |
| Category Filters | 48px | 96px |
| Active Filters Bar (when active) | 44px | 140px |
| **Total Max** | | **≤ 140px** (leaves ≥ 60% viewport for results) |

---

## 5. Section Specifications

### 5.1 Search Pill (REVISED — Compact Single-Line)

| Property | Specification |
|----------|---------------|
| **Component** | `SearchPill` (see `COMPONENT_SPECS.md` Section 4 — REVISED) |
| **Desktop** | Compact single-line: `[WHERE] [WHEN] [WHAT] [WHO] [SEARCH]`, sticky at `top: 64px` |
| **Tablet** | Compact single-line: `[WHERE] [WHEN] [WHAT] [WHO] [SEARCH]`, sticky at `top: 56px` |
| **Mobile** | Compact single-line in HeaderMobile (48px): `[WHERE][WHEN][WHAT][WHO][🔍]` |
| **Segment Panels** | Desktop/Tablet: Dropdown anchored to segment. Mobile: Full-width bottom sheet. |
| **Prepopulation** | URL params → segment values on load. `?what=activities` → WHAT segment = "Activities" (AD-10 canonical; Nature is a discovery/filter attribute, not a category) |
| **Active Filters Display** | Shown in segment values (concise summaries) + Category Filter chips |
| **Clear All** | `ButtonGhost` at end of Category Filters bar — clears segments + category filter |
| **Search Button** | Desktop/Tablet: "SEARCH" (100px). Mobile: Icon-only 🔍 (80px). Triggers navigation to `/explore` with params. |

### 5.2 Category Filters (NEW — Sticky Below Search Pill)

| Property | Specification |
|----------|---------------|
| **Component** | `CategoryFilterBar` |
| **Layout** | Horizontal scroll: `[All] [Culinary] [Retreats] [Mobility] [Experiences] [Workshops & Classes] [Activities] [Hospitality] [Tours]` |
| **Chips** | `ButtonGhost` variant, `padding: var(--space-2) var(--space-3)`, `border-radius: var(--radius-full)`, `min-height: 44px` |
| **Active State** | `background: var(--color-brand-primary)`, `color: var(--color-text-inverse)`, `font-weight: 600` |
| **Default** | "All" chip active (no category filter) |
| **Clear All** | Button at end: "Clear all filters" — resets Search Pill segments + category filter |
| **Sticky Position** | Desktop: `top: 112px` (64 + 48). Tablet: `top: 104px` (56 + 48). Mobile: `top: 48px` (below Search Pill in header). |
| **Z-Index** | `calc(var(--z-sticky) - 1)` (below Search Pill) |
| **Viewport Protection** | Combined with Search Pill: Desktop 112px, Tablet 104px, Mobile 96px max |

### 5.3 Results Toolbar

| Property | Specification |
|----------|---------------|
| **Layout** | `display: flex`, `justify-content: space-between`, `align-items: center`, `padding: var(--space-3) var(--space-container-x)`, `border-bottom: 1px solid var(--color-border-subtle)`, `background: var(--color-surface-primary)`, `position: sticky`, `top: 64px` (desktop) / `top: 56px` (mobile), `z-index: var(--z-sticky) - 1` |
| **Count Text** | `font: var(--text-body-sm)`, `color: var(--color-text-secondary)` — "Showing {start}-{end} of {total} tours" |
| **Sort Select** | `SelectSegment` variant — options: "Recommended", "Price: Low to High", "Price: High to Low", "Duration: Shortest", "Duration: Longest", "Newest" |
| **Map Toggle** | `ButtonGhost` with map icon — "Map View" — **MVP: disabled, tooltip "Coming soon"** (AD-9) |
| **Mobile** | Sort only (no map). Count above list. |

### 5.3 Tour Grid / List

| Property | Specification |
|----------|---------------|
| **Component** | `TourCard` (see `COMPONENT_SPECS.md` Section 5.1) |
| **Desktop** | 3 columns, CSS Grid: `grid-template-columns: repeat(3, 1fr)`, `gap: var(--space-5)` |
| **Tablet** | 2 columns, `grid-template-columns: repeat(2, 1fr)`, `gap: var(--space-4)` |
| **Mobile** | Single column stack, `gap: var(--space-4)` |
| **Container** | `max-width: var(--container-desktop)`, `margin: 0 auto`, `padding: var(--space-4) var(--space-container-x)` |
| **Loading** | `Skeleton` variant `card` — 6 skeletons desktop, 4 tablet, 2 mobile |
| **Empty State** | `FeatureCard` variant — icon: 🔍, title: "No tours found", description: "Try adjusting your filters or search criteria", CTA: `ButtonPrimary` "Clear All Filters" |
| **Infinite Scroll** | IntersectionObserver at 80% scroll → fetch next page. Fallback: `ButtonSecondary` "Load More" at bottom. |
| **Pagination (SSR fallback)** | `?page=2` — traditional pagination if JS disabled |
| **Analytics** | `tour_card_impression` (batch), `tour_card_click`, `load_more_click` |

### 5.4 Active Filters Bar (Mobile Only)

| Property | Specification |
|----------|---------------|
| **Layout** | `position: sticky`, `top: 56px`, `z-index: var(--z-sticky) - 1`, `background: var(--color-surface-primary)`, `border-bottom: 1px solid var(--color-border-subtle)`, `padding: var(--space-2) var(--space-4)`, `display: flex`, `flex-wrap: wrap`, `gap: var(--space-2)`, `align-items: center` |
| **Filter Chips** | `display: inline-flex`, `align-items: center`, `gap: var(--space-1)`, `padding: var(--space-1) var(--space-2)`, `background: var(--color-brand-primary)`, `color: var(--color-text-inverse)`, `border-radius: var(--radius-full)`, `font: var(--text-caption)`, `font-weight: 500` |
| **Chip Remove** | `ButtonGhost` icon-only (×), `aria-label: "Remove {filter} filter"` |
| **Clear All** | `ButtonGhost` — "Clear all", `margin-left: auto` |
| **Reopen Pill** | `ButtonGhost` with search icon — "Filters", `aria-label: "Open search filters"`, `aria-expanded="false"`, `aria-controls="search-pill"` |

---

## 6. Data & Content

### 6.1 Tour Data Schema (per card)

| Field | Source | Display |
|-------|--------|---------|
| `id` | CMS/API | — |
| `slug` | CMS/API | URL: `/tours/{slug}` |
| `title` | CMS/API | Card title (h3) |
| `shortDescription` | CMS/API | — (detail page only) |
| `location` | CMS/API | 📍 Location badge |
| `category` | CMS/API | Maps to WHAT segment |
| `groupSizeMin/Max` | CMS/API | 👥 X-Y people |
| `difficulty` | CMS/API | 🏋️ Easy/Moderate/Challenging |
| `priceType` | CMS/API | "Contact for pricing" (historical MVP; D9 superseded by AD-14/AD-16 real pricing for bookable products under AD-20 — not implemented) |
| `featured` | CMS/API | 🏷️ "Featured" badge |
| `popular` | CMS/API | 🏷️ "Popular" badge |
| `image` | CMS/API | Card image (16:9) — `[PLACEHOLDER]` |
| `gallery` | CMS/API | Detail page only |

### 6.2 Filter Options

| Segment | Options | Source |
|---------|---------|--------|
| WHERE | All locations + `[PLACEHOLDER: location list]` | `content/locations.json` — **PO to provide** |
| WHEN | "Any date", "This weekend", "Next week", "Next month", "Custom range" | Hardcoded presets + date picker |
| WHAT | 8 BaliGO categories (AD-10) | `content/categories.json` — **PO to provide** |
| WHO | "Any group size", "Solo", "Couple", "Family (3-4)", "Group (5-8)", "Large group (9+)" | Hardcoded |

---

### 5.5 Theme Toggle Section

| Property | Specification |
|----------|---------------|
| **Component** | `ThemeToggle` (see `COMPONENT_SPECS.md` Section 3.4) |
| **Desktop Placement** | NavTop: right of nav links, left of Contact CTA |
| **Tablet Placement** | NavTop (condensed): right of nav links, left of Contact CTA |
| **Mobile Placement** | HeaderMobile: right of logo, left of Search Pill |
| **Light Mode Icon** | Moon icon (☾) — switches to Dark Mode |
| **Dark Mode Icon** | Sun icon (☀) — switches to Light Mode |
| **Touch Target** | 44×44px minimum (`var(--theme-toggle-size)`) |
| **Icon Size** | 24×24px (`var(--theme-toggle-icon-size)`) |
| **ARIA Label (Light)** | "Switch to Dark Mode" |
| **ARIA Label (Dark)** | "Switch to Light Mode" |
| **ARIA Role** | `role="switch"` |
| **ARIA Pressed** | `false` (Light), `true` (Dark) |
| **Transition** | 200ms ease-out color/icon swap |
| **Automatic Default** | Bali local time (`Asia/Makassar`): Light 06:00–17:59, Dark 18:00–05:59 WITA |
| **Manual Override** | Persists to localStorage (`baligo-theme-preference`), overrides automatic |
| **Transition Duration** | 200ms ease-out (`var(--theme-transition-duration)`) |
| **Focus Ring** | 3px brand primary (`var(--theme-toggle-focus-ring)`) |

### 5.6 Mega Menu Section (Desktop Only)

| Property | Specification |
|----------|---------------|
| **Component** | `MegaMenu` (see `COMPONENT_SPECS.md` Section 3.7) |
| **Desktop Placement** | NavTop: hover/click on "Places to See", "Things to Do", "Trip Inspiration" nav items |
| **Tablet Placement** | Condensed accordion version (single-column) |
| **Mobile Placement** | Hidden — use Search Pill + Category Filters |
| **Left Column** | Three navigation groups: Places to See, Things to Do, Trip Inspiration |
| **Right Panel** | Content per group: Featured Destination, Popular Destinations Grid, Activity Highlights, Editorial/Inspiration |
| **Category Mapping** | Places to See → Experiences, Activities; Things to Do → Culinary, Workshops & Classes, Retreats; Trip Inspiration → Mobility, Hospitality, Tours (eight AD-10 categories; Nature is a discovery/filter attribute, not a category) |
| **Width** | Max 1280px centered |
| **Max Height** | 60vh with internal scroll |
| **Close** | Click outside / Escape / Focus loss / Click another trigger |
| **ARIA** | `role="menu"`, triggers `aria-expanded`, `aria-controls` |

### 5.7 Breadcrumb Section

| Property | Specification |
|----------|---------------|
| **Component** | `Breadcrumb` (see `COMPONENT_SPECS.md` Section 3.8) |
| **Placement** | Below NavTop, above Search Pill (desktop/tablet). Below HeaderMobile (mobile). |
| **Hierarchy** | Home > Explore Bali > {Category} (when category filter active) |
| **Height** | 48px |
| **Background** | `var(--color-surface-secondary)` |
| **Font** | `var(--breadcrumb-font-size)`, `var(--breadcrumb-font-weight)` |
| **Separator** | `/` with `var(--breadcrumb-gap)` spacing |
| **Current Page** | `aria-current="page"`, `font-weight: 600`, not a link |
| **Mobile Truncation** | > 3 items: Home / … / {Current} with ellipsis tooltip |
| **ARIA** | `<nav aria-label="Breadcrumb">` with `<ol>` |

### 5.8 Dark Mode Specifications

| Property | Light Mode | Dark Mode |
|----------|------------|-----------|
| **Background** | `#FFFFFF` | `#171717` |
| **Surface / Cards** | `#FFFFFF` | `#222222` |
| **Card Hover** | `#F5F5F5` | `#404040` |
| **Primary Text** | `#1A1A1A` | `#FFFFFF` |
| **Secondary Text** | `#525252` | `#A3A3A3` |
| **Primary Accent** | `#FA055F` | `#FA055F` |
| **Focus Ring** | `rgba(250, 5, 95, 0.4)` | `rgba(251, 55, 127, 0.4)` |
| **Search Pill BG** | `#FFFFFF` | `#222222` |
| **Search Pill Dividers** | `#D4D4D4` | `#404040` |
| **Category Filter Chips** | `#FAFAFA` / `#FA055F` (active) | `#2A2A2A` / `#FA055F` (active) |
| **Buttons Primary** | `#FA055F` | `#FA055F` |
| **Buttons Secondary** | Transparent + `#FA055F` border | Transparent + `#FA055F` border |
| **Disabled Buttons** | `#D4D4D4` bg, `#A3A3A3` text | `#404040` bg, `#737373` text |
| **Form Inputs** | `#FFFFFF` bg, `#D4D4D4` border | `#262626` bg, `#404040` border |
| **Footer** | `#1A1A2E` bg | `#171717` bg |
| **NavBottom** | `#FFFFFF` bg | `#222222` bg |
| **Tour Card** | `#FFFFFF` bg, `#E5E5E5` borders | `#222222` bg, `#333333` borders |
| **Category Filter Chips** | `#FAFAFA` bg, `#FA055F` active | `#2A2A2A` bg, `#FA055F` active |

### 5.9 Theme Toggle Analytics

| Event | Trigger | Properties |
|-------|---------|------------|
| `theme_toggle_click` | ThemeToggle clicked | `from_mode: "light\|dark"`, `to_mode: "light\|dark"`, `method: "manual"` |
| `theme_auto_switch` | Automatic Bali-time switch | `from_mode: "light\|dark"`, `to_mode: "light\|dark"`, `method: "auto"`, `bali_time: "HH:MM"` |
| `theme_preference_saved` | Manual preference stored | `preference: "light\|dark\|auto"` |

---

## 7. Responsive Behavior

| Breakpoint | Search Pill | Category Filters | Toolbar | Grid | Load More |
|------------|-------------|------------------|---------|------|-----------|
| Mobile (≤767px) | Compact in header (48px), segments → bottom sheet | Sticky below header (48px), horizontal scroll | Below filters, Count + Sort | 1 col | Button after 10 cards |
| Tablet (768–1023px) | Compact single-line, sticky (56px) | Sticky below Search Pill (48px), horizontal scroll | Below filters, Count + Sort | 2 cols | Button after 16 cards |
| Desktop (≥1024px) | Compact single-line, sticky (64px) | Sticky below Search Pill (48px), horizontal scroll | Below filters, Count + Sort + Map | 3 cols | Infinite scroll |
| Large Desktop (≥1440px) | Compact single-line, max-width 1280px | Sticky below Search Pill, max-width 1280px | Below filters, Count + Sort + Map | 3 cols, max-width 1280px | Infinite scroll |

---

## 8. Accessibility Annotations (WCAG 2.2 AA)

| Criterion | Implementation |
|-----------|----------------|
| **1.3.1 Info & Relationships** | `<main>`, `<section aria-labelledby="results-heading">`, `<h2 id="results-heading">Search Results</h2>`, `<article>` per card, `<aside>` for Search Pill. |
| **1.4.3 Contrast** | All text 4.5:1+. Filter chips on brand primary: 4.8:1. Focus rings 3:1+. |
| **2.1.1 Keyboard** | Search Pill: tab through segments, Enter/Space opens select, arrows navigate, Escape closes. Grid: tab through cards, Enter on "View Details". |
| **2.1.2 No Keyboard Trap** | Search Pill bottom sheet: focus trap, Escape closes, focus returns. |
| **2.4.3 Focus Order** | Skip link → Search Pill → Toolbar → Tour cards (row-major) → Load More → Footer. |
| **2.4.7 Focus Visible** | All interactive: 3px brand primary ring. Cards: focus-within ring. |
| **2.5.5 Target Size** | Cards: entire card clickable (44×44px min). Buttons: 48px. Chips: 44px. |
| **3.2.2 On Input** | Segment change: no auto-submit. Search button required. Sort: auto-submit (standard select behavior). |
| **3.3.2 Labels** | Search Pill segments: visible labels. Sort: `<label for="sort">`. Chips: `aria-label`. |
| **4.1.3 Status Messages** | Results count updates: `aria-live="polite"` on count text. Loading: `aria-busy="true"` on grid. |

---

## 9. Content Placeholders (Require PO)

| Placeholder | Location | Status |
|-------------|----------|--------|
| `[PLACEHOLDER: tour images]` | TourCard images | **GB-01 — PO to authorize** |
| `[PLACEHOLDER: content/locations.json]` | WHERE segment | **PO to provide** |
| `[PLACEHOLDER: content/categories.json]` | WHAT segment, category mapping | **PO to provide** |
| `[PLACEHOLDER: verified tour data]` | All tour fields | **PO to provide** |

---

## 10. Analytics Events

| Event | Trigger | Properties |
|-------|---------|------------|
| `explore_page_view` | Page load | `entry_point: "homepage_cta\|homepage_search\|direct\|category_link"`, `initial_filters: {...}` |
| `search_pill_segment_changed` | Segment value changed | `segment`, `value`, `previous_value` |
| `search_submitted` | Search button clicked | `filters: {where, when, what, who}`, `results_count` |
| `filter_cleared` | Clear All clicked | `cleared_filters: [...]` |
| `sort_changed` | Sort select changed | `sort_by`, `results_count` |
| `tour_card_impression` | Card enters viewport (batched) | `tour_ids: []`, `positions: []` |
| `tour_card_click` | "View Details" clicked | `tour_id`, `tour_slug`, `position` |
| `load_more_click` | Load More / infinite scroll trigger | `page`, `filters` |

---

## 11. SEO & Meta

| Property | Value |
|----------|-------|
| **Title** | `Explore Bali Tours — BaliGO` (dynamic: `{count} Tours in {where} | BaliGO`) |
| **Description** | `Browse {count} curated Bali tours. Filter by location, date, activity & group size. Verified by BaliGO Curated Standard.` |
| **Canonical** | `https://baligo.tours/explore` (strips pagination params) |
| **Robots** | `index, follow` |
| **Structured Data** | `ItemList` of `TouristTrip` (JSON-LD), `BreadcrumbList` |
| **Pagination** | `rel="next"` / `rel="prev"` for paginated fallback |

---

## 12. Performance Budgets

| Metric | Budget |
|--------|--------|
| **LCP** | ≤ 2.5s (first card image) |
| **INP** | ≤ 200ms (filter interactions, scroll) |
| **CLS** | ≤ 0.1 (grid layout stable, skeleton placeholders) |
| **Image Weight** | ≤ 50KB per card (WebP, responsive srcset) |
| **Initial JS** | ≤ 50KB (gz) — Astro islands for Search Pill, infinite scroll |

---

## 13. File References

- `docs/DESIGN_TOKENS.md` — Tokens
- `docs/COMPONENT_SPECS.md` — SearchPill, TourCard, NavTop, NavBottom, Skeleton
- `docs/VISUAL_REVIEW_PACKAGE.md` — Visual mockup (ASCII)
- `docs/WIREFRAMES.md` — Wireframes
- `docs/PAGE_SPECS_HOMEPAGE.md` — Homepage (Search Pill entry)
- `AD-9` — MVP exclusions (no booking, pricing = contact)
- `AD-10` — 8 categories
- `AD-12` — Search Pill, Nav requirements
- `D9` — Contact for pricing
- `D16` — WCAG 2.2 AA
- `GB-01` — Brand assets/placeholder authorization

---

## 14. Outstanding Owner Decisions

| Decision | Spec Section | Status |
|----------|--------------|--------|
| Tour images | 5.3, 9 | **GB-01 — PENDING** |
| Location list (WHERE) | 6.2, 9 | **PENDING — PO to provide** |
| Category data (8 categories) | 6.2, 9 | **PENDING — PO to provide** |
| Verified tour data | 6.1, 9 | **PENDING — PO to provide** |
| Map View toggle | 5.2 | **AD-9 — Disabled in MVP, tooltip "Coming soon"** |
| Mega Menu content mapping | 5.6 | **PENDING — PO to provide** |
| Breadcrumb hierarchy | 5.7 | **PENDING — PO to confirm** |