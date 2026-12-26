# PAGE_SPECS_PRODUCT_DETAIL.md — Product Detail Design Specification

> **SCOPE UPDATE (BGO-ARCH-01, 2026-12-26):** References below to a disabled "Book This Tour" CTA under AD-9 are
> historical and **superseded by AD-13..AD-21** (AD-20). Published, operationally verified, Owner-approved products
> now have an active booking flow plus working inquiry CTAs (AD-15/AD-16/AD-18); see `docs/BOOKING_STATE_MACHINE.md`.

> Sprint 1 Product & Design Readiness deliverable. Detailed page specification for visual mockup creation.

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Route**: `/tours/[slug]`
> **Dependencies**: `docs/DESIGN_TOKENS.md`, `docs/COMPONENT_SPECS.md`, `docs/VISUAL_REVIEW_PACKAGE.md`, `docs/PAGE_SPECS_EXPLORE.md`
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding
> **Key Revision**: CTA Hierarchy — "Contact for Inquiry" is PRIMARY, "Book This Tour" is DISABLED (AD-9, AD-12)

---

## 1. Page Overview

| Property | Value |
|----------|-------|
| **Page Name** | Product Detail (Tour Detail) |
| **Route** | `/tours/[slug]` |
| **Purpose** | Detailed tour information, conversion to inquiry (only actionable path in MVP) |
| **Entry Points** | Explore page "View Details", Homepage discovery cards, direct URL, sharing |
| **Key Features** | Hero image gallery, Sticky inquiry CTA (primary), Disabled booking CTA (secondary), Rich content tabs, Related tours |
| **Conversion Funnel** | View → Read details → **Contact for Inquiry** (only MVP action) |

---

## 2. Page Structure (Desktop ≥1024px) — Two-Column, Right Sticky

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV TOP (sticky)                                                            │
│  BaliGO                                    Tours  Experiences  ☾  Contact Us  │  ← ThemeToggle (Moon in Light)
├─────────────────────────────────────────────────────────────────────────────┤
│ BREADCRUMB                                                                  │
│  Home / Explore / Nature / Sunrise Trek Mount Batur                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────┐  ┌────────────────────────┐   │
│ │ MAIN CONTENT (flex: 1)                   │  │ STICKY SIDEBAR         │   │
│ │                                          │  │ (position: sticky,     │   │
│ │ ┌────────────────────────────────────┐   │  │  top: 64px,            │   │
│ │ │ HERO IMAGE GALLERY                 │   │  │  max-height: calc(     │   │
│ │ │ [Large Image]                      │   │  │  100vh - 64px),        │   │
│ │ │ ◀  1/5  ▶                          │   │  │  overflow-y: auto)    │   │
│ │ │ [Thumb] [Thumb] [Thumb] [Thumb] [Thumb] │  │ ┌──────────────────┐   │   │
│ │ └────────────────────────────────────┘   │  │ │ 📍 Ubud, Bali    │   │   │
│ │                                          │  │ │ 👥 2-8 people    │   │   │
│ │  TITLE & META                           │  │ │ 🏋️ Moderate      │   │   │
│ │  Sunrise Trek Mount Batur               │  │ │ 💰 Contact for   │   │   │
│ │  🏷️ Featured  📍 Ubud  👥 2-8  🏋️ Moderate │  │ │    pricing       │   │   │
│ │                                          │  │ ├──────────────────┤   │   │
│ │  DESCRIPTION TAB (default open)         │  │ │ CONTACT FOR      │ ← │   │
│ │  Rich text from markdown...             │  │ │ INQUIRY          │ PRIMARY │
│ │                                          │  │ │ [Primary Button] │   │   │
│ │  HIGHLIGHTS                             │  │ ├──────────────────┤   │   │
│ │  • Witness sunrise from volcano summit  │  │ │ BOOK THIS TOUR   │ ← │   │
│ │  • Light breakfast included             │  │ │ (Coming soon)    │ DISABLED │
│ │  • Professional guide & transport       │  │ │ [Disabled Button]│   │   │
│ │                                          │  │ └──────────────────┘   │   │
│ │  INCLUDES / EXCLUDES                    │  │                        │   │
│ │  ✓ Includes: Guide, transport, breakfast│  │  KEY FACTS           │   │
│ │  ✗ Excludes: Personal expenses, tips    │  │  Duration: 6 hours   │   │
│ │                                          │  │  Start: 3:30 AM      │   │
│ │  ITINERARY                              │  │  Language: EN, ID    │   │
│ │  03:30 - Hotel pickup                   │  │  Cancellation: Free  │   │
│ │  04:30 - Begin ascent                   │  │  24h before          │   │
│ │  06:00 - Sunrise at summit              │  │                        │   │
│ │  ...                                     │  │  SHARE               │   │
│ │                                          │  │  [Share] [Save] 💔   │   │
│ └──────────────────────────────────────────┘  └────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────────┤
│ RELATED TOURS                                                               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │ [Image]     │  │ [Image]     │  │ [Image]     │  │ [Image]     │       │
│  │  Tour Title │  │  Tour Title │  │  Tour Title │  │  Tour Title │       │
│  │ 📍 Loc      │  │ 📍 Loc      │  │ 📍 Loc      │  │ 📍 Loc      │       │
│  │ 💰 Contact  │  │ 💰 Contact  │  │ 💰 Contact  │  │ 💰 Contact  │       │
│  │ [View]      │  │ [View]      │  │ [View]      │  │ [View]      │       │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘       │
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
│ BREADCRUMB — Dark background, white text                                   │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────┐  ┌────────────────────────┐   │
│ │ MAIN CONTENT — Dark surfaces             │  │ STICKY SIDEBAR — Dark  │   │
│ │ HERO IMAGE GALLERY                       │  │  top: 64px, dark bg    │   │
│ │ TITLE & META — White text                │  │ CONTACT FOR INQUIRY  │ ← │
│ │ TABS/ACCORDION — Dark panels             │  │ BOOK THIS TOUR       │ ← │
│ │                                          │  │ KEY FACTS — White text │   │
│ └──────────────────────────────────────────┘  └────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────────┤
│ RELATED TOURS — Dark cards, hover #404040                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER — Dark background (#171717), white text                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Page Structure (Tablet 768–1023px) — Stacked with Sticky CTA Bar

```
┌─────────────────────────────────────────────────────┐
│ NAV TOP (sticky) — condensed                        │
├─────────────────────────────────────────────────────┤
│ BREADCRUMB                                          │
├─────────────────────────────────────────────────────┤
│ HERO IMAGE GALLERY (full width)                     │
│  [Large Image] ◀ 1/5 ▶                              │
│  [Thumb] [Thumb] [Thumb] [Thumb] [Thumb]            │
├─────────────────────────────────────────────────────┤
│ TITLE & META                                        │
│  Sunrise Trek Mount Batur                           │
│  🏷️ Featured  📍 Ubud  👥 2-8  🏋️ Moderate          │
├─────────────────────────────────────────────────────┤
│ DESCRIPTION / HIGHLIGHTS / INCLUDES / ITINERARY     │
│  (Accordion tabs — one open at a time)              │
│  ┌─────────────────────────────────────────────┐   │
│  │ ▼ Description        Rich text...           │   │
│  ├─────────────────────────────────────────────┤   │
│  │ ▶ Highlights         • Bullet 1 • Bullet 2  │   │
│  ├─────────────────────────────────────────────┤   │
│  │ ▶ Includes/Excludes  ✓ Guide ✗ Tips        │   │
│  ├─────────────────────────────────────────────┤   │
│  │ ▶ Itinerary          03:30 Pickup...       │   │
│  └─────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────┤
│ KEY FACTS & SHARE                                   │
│  Duration: 6h  Start: 3:30 AM  Lang: EN,ID          │
│  [Share] [Save] 💔                                  │
├─────────────────────────────────────────────────────┤
│ RELATED TOURS (2-col grid, horizontal scroll)       │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │
│  │ [Img]   │ │ [Img]   │ │ [Img]   │ │ [Img]   │   │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘   │
├─────────────────────────────────────────────────────┤
│ FOOTER                                              │
├─────────────────────────────────────────────────────┤
│ STICKY CTA BAR (fixed bottom, safe area)            │
│  ┌─────────────────────────────────────────────┐   │
│  │ CONTACT FOR INQUIRY        ← PRIMARY, full  │   │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │ BOOK THIS TOUR (Coming soon) ← DISABLED     │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

---

## 4. Page Structure (Mobile ≤767px) — Stacked with Sticky CTA Bar

```
┌─────────────────────┐
│ HEADER MOBILE       │
│  BaliGO      🔍     │
├─────────────────────┤
│ BREADCRUMB (scrollable)                              │
│  Home / Explore / Nature / Sunrise Trek...           │
├─────────────────────┤
│ HERO IMAGE GALLERY                                     │
│  [Large Image] ◀ 1/5 ▶                                │
│  [Thumb] [Thumb] [Thumb] [Thumb] [Thumb]              │
├─────────────────────┤
│ TITLE & META                                          │
│  Sunrise Trek Mount Batur                             │
│  🏷️ Featured  📍 Ubud  👥 2-8  🏋️ Moderate            │
├─────────────────────┤
│ CONTENT ACCORDION                                     │
│  ┌─────────────────────────────────────────────┐     │
│  │ ▼ Description        Rich text...           │     │
│  ├─────────────────────────────────────────────┤     │
│  │ ▶ Highlights         • Bullet 1 • Bullet 2  │     │
│  ├─────────────────────────────────────────────┤     │
│  │ ▶ Includes/Excludes  ✓ Guide ✗ Tips        │     │
│  ├─────────────────────────────────────────────┤     │
│  │ ▶ Itinerary          03:30 Pickup...       │     │
│  └─────────────────────────────────────────────┘     │
├─────────────────────┤
│ KEY FACTS & SHARE                                     │
│  Duration: 6h  Start: 3:30 AM  Lang: EN,ID            │
│  [Share] [Save] 💔                                    │
├─────────────────────┤
│ RELATED TOURS (horizontal scroll)                     │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                 │
│  │ [Img]   │ │ [Img]   │ │ [Img]   │  ← scroll →    │
│  └─────────┘ └─────────┘ └─────────┘                 │
├─────────────────────┤
│ FOOTER                                              │
├─────────────────────┤
│ STICKY CTA BAR (fixed bottom, safe area)            │
│  ┌─────────────────────────────────────────────┐    │
│  │ CONTACT FOR INQUIRY        ← PRIMARY, full  │    │
│  └─────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────┐    │
│  │ BOOK THIS TOUR (Coming soon) ← DISABLED     │    │
│  └─────────────────────────────────────────────┘    │
└─────────────────────┘
```

---

## 5. Section Specifications

### 5.1 Hero Image Gallery

| Property | Specification |
|----------|---------------|
| **Component** | Custom `ImageGallery` |
| **Main Image** | `aspect-ratio: 16/9` (desktop), `4/3` (tablet), `16/9` (mobile), `object-fit: cover`, `width: 100%` |
| **Navigation** | Desktop/Tablet: Arrow buttons (◀ ▶) on hover/focus. Mobile: Swipe gestures + dots indicator. |
| **Thumbnails** | 5 thumbnails below main, `aspect-ratio: 16/9`, `gap: var(--space-2)`, active: `border: 2px solid var(--color-brand-primary)`, `border-radius: var(--radius-sm)` |
| **Keyboard** | Left/Right arrows navigate, Enter on thumb sets main |
| **LCP** | First image: `fetchpriority="high"`, `preload`, NO lazy-load |
| **Placeholders** | `[PLACEHOLDER: tour-{slug}-1.jpg]` through `-5.jpg` — **GB-01** |
| **Accessibility** | `role="region"`, `aria-label="Tour image gallery"`, `aria-live="polite"` for counter |

### 5.2 Title & Meta

| Property | Specification |
|----------|---------------|
| **Title** | `var(--text-h1)` — Tour name |
| **Badges** | `Featured` / `Popular` — `var(--radius-full)`, `var(--color-brand-primary)` bg |
| **Meta Row** | `display: flex`, `flex-wrap: wrap`, `gap: var(--space-3)`, `font: var(--text-body-sm)`, `color: var(--color-text-secondary)` |
| **Meta Items** | 📍 Location, 👥 Group size, 🏋️ Difficulty, 💰 "Contact for pricing" (D9) |

### 5.3 Content Tabs (Desktop) / Accordion (Mobile/Tablet)

| Property | Specification |
|----------|---------------|
| **Desktop** | Tabs: `role="tablist"`, `aria-orientation="horizontal"`. Panels: `role="tabpanel"`, `aria-labelledby`. |
| **Tablet/Mobile** | Accordion: `<details>`/`<summary>` or custom with `aria-expanded`. One open at a time. |
| **Tabs/Sections** | 1. **Description** (default open) — Rich text from markdown. 2. **Highlights** — Bullet list. 3. **Includes/Excludes** — Two-column list (✓/✗). 4. **Itinerary** — Timeline format. |
| **Typography** | Headings: `var(--text-h3)`. Body: `var(--text-body)`. Bullets: `var(--text-body)`. Timeline: `var(--text-body-sm)` for times. |
| **Accessibility** | Focus visible on tabs/summaries. Keyboard: arrows between tabs, Enter/Space toggles accordion. |

### 5.4 Sticky Sidebar (Desktop) / Sticky CTA Bar (Tablet/Mobile)

#### Desktop — Right Sticky Sidebar

| Property | Specification |
|----------|---------------|
| **Position** | `position: sticky`, `top: 64px`, `max-height: calc(100vh - 64px)`, `overflow-y: auto`, `padding: var(--space-5)`, `background: var(--color-surface-primary)`, `border-left: 1px solid var(--color-border-subtle)`, `border-radius: 0 var(--radius-lg) var(--radius-lg) 0` |
| **Width** | `320px` fixed, `flex-shrink: 0` |
| **Sections** | 1. Key Facts (location, group, difficulty, price). 2. **Primary CTA: Contact for Inquiry** — `ButtonPrimary` full-width. 3. **Disabled CTA: Book This Tour** — `ButtonDisabled` full-width, tooltip "Coming soon". 4. Key Facts (duration, start time, languages, cancellation). 5. Share/Save actions. |
| **CTA Hierarchy** | **Contact for Inquiry** = PRIMARY (top, prominent). **Book This Tour** = DISABLED, secondary, below. |

#### Tablet/Mobile — Sticky Bottom CTA Bar

| Property | Specification |
|----------|---------------|
| **Position** | `position: fixed`, `bottom: 0`, `left: 0`, `right: 0`, `z-index: var(--z-sticky)`, `background: var(--color-surface-primary)`, `border-top: 1px solid var(--color-border-subtle)`, `padding: var(--space-3) var(--space-4)`, `padding-bottom: calc(var(--space-3) + var(--safe-area-inset-bottom))`, `box-shadow: var(--shadow-lg)` |
| **Layout** | `display: flex`, `flex-direction: column`, `gap: var(--space-2)` |
| **Primary CTA** | `ButtonPrimary` full-width — **"Contact for Inquiry"** |
| **Disabled CTA** | `ButtonDisabled` full-width — **"Book This Tour (Coming soon)"**, `aria-disabled="true"`, tooltip on long-press |
| **Safe Area** | `padding-bottom` includes `env(safe-area-inset-bottom)` |

### 5.5 Related Tours

| Property | Specification |
|----------|---------------|
| **Component** | `TourCard` (see `COMPONENT_SPECS.md`) — "View Details" CTA |
| **Desktop** | 4-column grid, `gap: var(--space-5)` |
| **Tablet** | 2-column grid + horizontal overflow scroll, snap points |
| **Mobile** | Horizontal scroll, snap points, `gap: var(--space-3)`, `padding: 0 var(--space-4)` |
| **Data** | Same category, exclude current tour, limit 4 |
| **Accessibility** | `aria-label="Related tours"`, scroll region keyboard accessible |

### 5.6 Share & Save Actions

| Property | Specification |
|----------|---------------|
| **Share** | `ButtonGhost` with share icon — Web Share API (fallback: copy link toast) |
| **Save** | `ButtonGhost` with heart icon — **Disabled in MVP (PD-20)**, `aria-disabled="true"`, tooltip "Coming soon — sign in to save" |
| **Visual** | Heart outline (unsaved), filled (saved — not in MVP) |

### 5.7 Anchor Navigation (New — Owner Directive)

| Property | Specification |
|----------|---------------|
| **Component** | `AnchorNavigation` (see `COMPONENT_SPECS.md` Section 3.9) |
| **Desktop Placement** | Below Breadcrumb, above content. Sticky at `top: 112px` (below Search Pill + Category Filters). |
| **Tablet Placement** | Same as desktop. Sticky at `top: 104px`. |
| **Mobile Placement** | Below HeaderMobile. Horizontally scrollable. Sticky at `top: 48px`. |
| **Sections** | Overview, Experience Details, What's Included, What to Expect, Location, Reviews (conditional), About BaliGO/Local Operator (conditional) |
| **Height** | 52px (desktop/tablet), 48px (mobile) |
| **Background** | `var(--anchor-nav-bg)` |
| **Border** | `1px solid var(--anchor-nav-border-color)` bottom |
| **Active Indicator** | Bottom bar: 3px, `var(--anchor-nav-indicator-color)`, animated slide |
| **Sticky Behavior** | `position: sticky`, shadow when scrolled past |
| **Mobile Scroll** | Horizontal scroll with scroll-snap, fade edge gradients |
| **ARIA** | `role="tablist"`, tabs `role="tab"`, panels `role="tabpanel"` |
| **Conditional Sections** | Reviews tab only if genuine reviews exist. About tab only if verified operator content exists. |
| **Focus Padding** | `padding-top: 120px` (desktop) / `56px` (mobile) on scroll target to prevent obscuring |

### 5.8 Breadcrumb Section (Detailed)

| Property | Specification |
|----------|---------------|
| **Component** | `Breadcrumb` (see `COMPONENT_SPECS.md` Section 3.8) |
| **Placement** | Below NavTop, above Anchor Navigation (desktop/tablet). Below HeaderMobile (mobile). |
| **Hierarchy** | Home > Explore Bali > {Category} > {Location} > {Tour Title} |
| **Height** | 48px |
| **Background** | `var(--color-surface-secondary)` |
| **Font** | `var(--breadcrumb-font-size)`, `var(--breadcrumb-font-weight)` |
| **Separator** | `/` with `var(--breadcrumb-gap)` spacing |
| **Current Page** | `aria-current="page"`, `font-weight: 600`, not a link |
| **Mobile Truncation** | > 3 items: Home / … / {Current} with ellipsis tooltip |
| **ARIA** | `<nav aria-label="Breadcrumb">` with `<ol>` |
| **Structured Data** | `BreadcrumbList` (JSON-LD): Home → Explore → Category → Location → Tour |

### 5.9 Mega Menu Section (Desktop Only)

| Property | Specification |
|----------|---------------|
| **Component** | `MegaMenu` (see `COMPONENT_SPECS.md` Section 3.7) |
| **Desktop Placement** | NavTop: hover/click on "Places to See", "Things to Do", "Trip Inspiration" nav items |
| **Tablet Placement** | Condensed accordion version (single-column) |
| **Mobile Placement** | Hidden — use Search Pill + Category Filters |
| **Left Column** | Three navigation groups: Places to See, Things to Do, Trip Inspiration |
| **Right Panel** | Content per group: Featured Destination, Popular Destinations Grid, Activity Highlights, Editorial/Inspiration |
| **Category Mapping** | Places to See → Nature, Experiences, Activities; Things to Do → Culinary, Workshops & Classes, Retreats; Trip Inspiration → Mobility, Hospitality, Tours |
| **Width** | Max 1280px centered |
| **Max Height** | 60vh with internal scroll |
| **Close** | Click outside / Escape / Focus loss / Click another trigger |
| **ARIA** | `role="menu"`, triggers `aria-expanded`, `aria-controls` |

---

## 6. CTA Hierarchy — REVISED (Per VISUAL_REVIEW_PACKAGE.md)

| CTA | Priority | Visual Treatment | Rationale |
|-----|----------|------------------|-----------|
| **Contact for Inquiry** | **Primary** | `ButtonPrimary` — prominent, top position, sticky | Only actionable conversion path in MVP; leads to `/contact` with tour context |
| **Book This Tour** | Disabled (Secondary) | `ButtonDisabled` — muted, `aria-disabled`, tooltip "Coming soon" | Per AD-9: booking engine excluded from MVP; AD-12: non-functional controls not represented as completed |
| **Contact for Inquiry (Sticky)** | Persistent | Sticky on scroll (desktop sidebar / mobile bottom bar) | Ensures inquiry path always accessible |

> **Key UX Principle:** Inquiry is the ONLY actionable conversion path in MVP. Booking is visibly disabled with clear "Coming soon" messaging to avoid confusion.

---

## 7. Data & Content

### 6.1 Tour Data Schema (Detail Page)

| Field | Source | Display |
|-------|--------|---------|
| `id`, `slug` | CMS/API | URL, sharing |
| `title` | CMS/API | Page title, H1 |
| `shortDescription` | CMS/API | Meta description, card preview |
| `description` | CMS/API (markdown) | Description tab — rendered HTML |
| `highlights` | CMS/API (array) | Highlights tab — bullet list |
| `includes` | CMS/API (array) | Includes/Excludes — ✓ list |
| `excludes` | CMS/API (array) | Includes/Excludes — ✗ list |
| `itinerary` | CMS/API (array of {time, activity}) | Itinerary tab — timeline |
| `location` | CMS/API | Meta, sidebar, breadcrumb |
| `category` | CMS/API | Breadcrumb, related tours |
| `groupSizeMin/Max` | CMS/API | Meta, sidebar |
| `difficulty` | CMS/API | Meta, sidebar (Easy/Moderate/Challenging) |
| `priceType` | CMS/API | "Contact for pricing" (D9) |
| `duration` | CMS/API | Key Facts — "X hours" |
| `startTime` | CMS/API | Key Facts — "HH:MM AM/PM" |
| `languages` | CMS/API | Key Facts — "EN, ID" |
| `cancellationPolicy` | CMS/API | Key Facts — "Free 24h before" |
| `images` | CMS/API (array) | Gallery — `[PLACEHOLDER]` |
| `featured`, `popular` | CMS/API | Badges |

---

## 8. Responsive Behavior

| Breakpoint | Layout | Sidebar/CTA | Content Tabs | Gallery |
|------------|--------|-------------|--------------|---------|
| Mobile (≤767px) | Single column | Sticky bottom bar (2 CTAs) | Accordion | Swipe + dots |
| Tablet (768–1023px) | Single column | Sticky bottom bar (2 CTAs) | Accordion | Arrows + thumbs |
| Desktop (≥1024px) | Two-column (content + sidebar) | Right sticky sidebar | Tabs (horizontal) | Arrows + thumbs |

---

## 9. Accessibility Annotations (WCAG 2.2 AA)

| Criterion | Implementation |
|-----------|----------------|
| **1.1.1 Non-text Content** | Gallery images: descriptive `alt` per image. Thumbnails: `alt=""` (decorative). Icons: `aria-hidden="true"` + text. |
| **1.3.1 Info & Relationships** | `<main>`, `<article>` for tour, `<aside>` for sidebar, `<nav>` for breadcrumb, `<section>` for tabs/accordion. Headings: h1 (title), h2 (tabs), h3 (subsections). |
| **1.4.3 Contrast** | All text 4.5:1+. Disabled button: 3.2:1 (acceptable for disabled). Focus rings 3:1+. |
| **2.1.1 Keyboard** | Gallery: arrows, Enter. Tabs: arrows, Home/End. Accordion: Enter/Space. CTAs: Enter/Space. |
| **2.1.2 No Keyboard Trap** | Gallery: Escape exits. Accordion: focus management. |
| **2.4.3 Focus Order** | Breadcrumb → Gallery → Title → Anchor Navigation → Sidebar/CTA Bar → Related → Footer. |
| **2.4.7 Focus Visible** | All interactive: 3px brand primary ring. Gallery arrows, thumbs, tabs, accordion summaries, buttons. |
| **2.5.5 Target Size** | All buttons ≥48px. Gallery thumbs 44×44px. Accordion summary full-width. |
| **3.2.2 On Input** | No auto-navigation. Tab change: no auto-submit. |
| **3.3.2 Labels** | Gallery: `aria-label`. Accordion: `aria-expanded`. Disabled button: `aria-disabled="true"`. |
| **4.1.3 Status Messages** | Image change: `aria-live="polite"`. Accordion toggle: `aria-expanded` updated. |

---

## 10. Content Placeholders (Require PO)

| Placeholder | Location | Status |
|-------------|----------|--------|
| `[PLACEHOLDER: tour-{slug}-1.jpg]` | Gallery images (5) | **GB-01 — PO to authorize** |
| `[PLACEHOLDER: tour data]` | All tour fields | **PO to provide** |
| `[PLACEHOLDER: related tours]` | Related tours section | **PO to provide** |

---

## 11. Analytics Events

| Event | Trigger | Properties |
|-------|---------|------------|
| `product_detail_view` | Page load | `tour_id`, `tour_slug`, `entry_point: "explore\|homepage\|direct\|share"` |
| `gallery_image_change` | Image navigation | `tour_id`, `image_index`, `method: "arrow\|thumb\|swipe\|keyboard"` |
| `tab_opened` | Tab/accordion opened | `tour_id`, `tab: "description\|highlights\|includes\|itinerary"` |
| `cta_contact_inquiry_click` | "Contact for Inquiry" clicked | `tour_id`, `tour_slug`, `location: "sidebar\|sticky_bar"` |
| `cta_book_tour_attempt` | "Book This Tour" clicked (disabled) | `tour_id`, `tour_slug`, `location: "sidebar\|sticky_bar"` |
| `share_click` | Share button clicked | `tour_id`, `method: "web_share\|copy_link"` |
| `save_attempt` | Save button clicked (disabled) | `tour_id` |
| `related_tour_click` | Related tour card clicked | `tour_id`, `related_tour_id`, `position` |

---

## 12. SEO & Meta

| Property | Value |
|----------|-------|
| **Title** | `{tour.title} — BaliGO Tours` |
| **Description** | `{tour.shortDescription}` (truncated to 160 chars) |
| **Canonical** | `https://baligo.tours/tours/{slug}` |
| **OG Image** | First gallery image — `[PLACEHOLDER]` |
| **Structured Data** | `TouristTrip` (JSON-LD): name, description, image, offers (priceSpecification: "Contact for pricing"), location, duration, startTime, language, cancellationPolicy |
| **Breadcrumb Structured Data** | `BreadcrumbList`: Home → Explore → Category → Tour |

---

## 13. Performance Budgets

| Metric | Budget |
|--------|--------|
| **LCP** | ≤ 2.5s (hero gallery first image) |
| **INP** | ≤ 200ms (gallery navigation, tab/accordion, CTA clicks) |
| **CLS** | ≤ 0.1 (gallery layout stable, sidebar sticky) |
| **Gallery Images** | ≤ 100KB each (WebP, responsive srcset) |
| **Initial JS** | ≤ 50KB (gz) — gallery, tabs/accordion, sticky |

---

## 14. File References

- `docs/DESIGN_TOKENS.md` — Tokens
- `docs/COMPONENT_SPECS.md` — ButtonPrimary, ButtonDisabled, TourCard, NavTop, NavBottom
- `docs/VISUAL_REVIEW_PACKAGE.md` — Visual mockup (ASCII) with revised CTA hierarchy
- `docs/PAGE_SPECS_EXPLORE.md` — Explore page (entry point)
- `AD-9` — MVP exclusions (no booking, pricing = contact)
- `AD-12` — Sticky CTA, touch targets, safe areas
- `D9` — Contact for pricing
- `D16` — WCAG 2.2 AA
- `PD-20` — Saved/Profile disabled
- `GB-01` — Brand assets/placeholder authorization

---

## 15. Outstanding Owner Decisions

| Decision | Spec Section | Status |
|----------|--------------|--------|
| Tour gallery images | 5.1, 10 | **GB-01 — PENDING** |
| Verified tour data | 7, 10 | **PENDING — PO to provide** |
| Related tours data | 5.6, 10 | **PENDING — PO to provide** |
| Booking CTA tooltip text | 5.4, 6 | **Current: "Coming soon — booking engine launching soon"** |
| Anchor Navigation sections | 5.7 | **PENDING — PO to confirm** |
| Reviews section (conditional) | 5.7 | **PENDING — PO to provide genuine review data** |
| About/Operator section (conditional) | 5.7 | **PENDING — PO to provide verified operator content** |
| Mega Menu content mapping | 5.9 | **PENDING — PO to provide** |
| Breadcrumb hierarchy | 5.8 | **PENDING — PO to confirm** |