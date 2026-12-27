# COMPONENT_SPECS.md — BaliGO Component Specifications

> Sprint 1 Product & Design Readiness deliverable. Detailed component specifications for design handoff and implementation.

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Dependencies**: `docs/DESIGN_TOKENS.md` (tokens), `docs/DESIGN_SYSTEM.md` (system overview)
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding

---

## 1. Button Components

### 1.1 Primary Button

| Property | Specification |
|----------|---------------|
| **Component Name** | `ButtonPrimary` |
| **Base Styles** | `background: var(--color-brand-primary)`, `color: var(--color-text-inverse)`, `border: none`, `border-radius: var(--radius-md)`, `padding: var(--space-3) var(--space-6)`, `font: var(--text-button)`, `min-height: var(--touch-target-comfortable)` (48px), `min-width: 120px` |
| **Hover** | `background: var(--color-brand-primary-hover)`, `cursor: pointer` |
| **Active/Pressed** | `background: var(--color-brand-primary-active)`, `transform: scale(0.98)` |
| **Focus** | `outline: none`, `box-shadow: var(--shadow-focus)` |
| **Disabled** | `opacity: var(--opacity-disabled)`, `cursor: not-allowed`, `pointer-events: none` |
| **Loading** | `position: relative`, `color: transparent`, spinner centered (20px, `var(--color-text-inverse)`) |
| **Icon Support** | Leading/trailing icon: `--icon-sm` (20px), gap: `var(--space-2)` |
| **Full Width** | `width: 100%` modifier class |
| **WCAG** | Contrast 4.8:1 ✓, Focus visible ✓, Touch target 48px ✓ |

### 1.2 Secondary Button

| Property | Specification |
|----------|---------------|
| **Component Name** | `ButtonSecondary` |
| **Base Styles** | `background: transparent`, `color: var(--color-brand-primary)`, `border: 2px solid var(--color-brand-primary)`, `border-radius: var(--radius-md)`, `padding: calc(var(--space-3) - 2px) calc(var(--space-6) - 2px)`, `font: var(--text-button)`, `min-height: var(--touch-target-comfortable)` (48px) |
| **Hover** | `background: rgba(0, 109, 91, 0.08)`, `cursor: pointer` |
| **Active/Pressed** | `background: rgba(0, 109, 91, 0.12)`, `transform: scale(0.98)` |
| **Focus** | `outline: none`, `box-shadow: var(--shadow-focus)` |
| **Disabled** | `opacity: var(--opacity-disabled)`, `cursor: not-allowed`, `border-color: var(--color-border-default)`, `color: var(--color-text-muted)` |
| **WCAG** | Contrast 4.8:1 ✓, Focus visible ✓, Touch target 48px ✓ |

### 1.3 Disabled Button (Booking CTA — Product Detail)

| Property | Specification |
|----------|---------------|
| **Component Name** | `ButtonDisabled` / `ButtonPrimary --disabled-booking` |
| **Base Styles** | `background: var(--color-border-default)`, `color: var(--color-text-muted)`, `border: none`, `border-radius: var(--radius-md)`, `padding: var(--space-3) var(--space-6)`, `font: var(--text-button)`, `min-height: var(--touch-target-comfortable)` (48px), `cursor: not-allowed` |
| **Tooltip** | On hover/focus: "Coming soon — booking engine launching soon" (positioned above, `var(--shadow-lg)`, `var(--radius-sm)`, `var(--color-text-primary)` on `var(--color-surface-primary)`) |
| **ARIA** | `aria-disabled="true"`, `tabindex="-1"` (removed from tab order) |
| **Visual Differentiation** | Muted appearance, no hover/active states, tooltip explains disabled reason |
| **WCAG** | Contrast 3.2:1 (muted) — acceptable for disabled state, Focus visible ✓ (tooltip), Not in tab order ✓ |

### 1.4 Ghost Button (Nav Links)

| Property | Specification |
|----------|---------------|
| **Component Name** | `ButtonGhost` |
| **Base Styles** | `background: transparent`, `color: var(--color-text-primary)`, `border: none`, `padding: var(--space-2) var(--space-3)`, `font: var(--text-nav)`, `min-height: var(--touch-target-min)` (44px) |
| **Hover** | `color: var(--color-brand-primary)`, `background: rgba(0, 109, 91, 0.08)`, `border-radius: var(--radius-sm)` |
| **Active** | `color: var(--color-brand-primary-active)` |
| **Focus** | `outline: none`, `box-shadow: var(--shadow-focus)` |
| **WCAG** | Contrast 4.8:1 ✓ (hover), Focus visible ✓, Touch target 44px ✓ |

---

## 2. Input Components

### 2.1 Text Input

| Property | Specification |
|----------|---------------|
| **Component Name** | `InputText` |
| **Base Styles** | `width: 100%`, `background: var(--color-surface-primary)`, `border: 2px solid var(--color-border-default)`, `border-radius: var(--radius-md)`, `padding: var(--space-3) var(--space-4)`, `font: var(--text-body)`, `color: var(--color-text-primary)`, `min-height: var(--touch-target-comfortable)` (48px) |
| **Placeholder** | `color: var(--color-text-muted)` |
| **Hover** | `border-color: var(--color-text-secondary)` |
| **Focus** | `border-color: var(--color-border-focus)`, `outline: none`, `box-shadow: var(--shadow-focus)` |
| **Error** | `border-color: var(--color-error)`, `background: var(--color-error-bg)` |
| **Disabled** | `background: var(--color-surface-secondary)`, `color: var(--color-text-muted)`, `cursor: not-allowed` |
| **Label** | `display: block`, `font: var(--text-body-sm)`, `color: var(--color-text-secondary)`, `margin-bottom: var(--space-2)` |
| **Helper Text** | `font: var(--text-caption)`, `color: var(--color-text-muted)`, `margin-top: var(--space-1)` |
| **Error Text** | `font: var(--text-caption)`, `color: var(--color-error)`, `margin-top: var(--space-1)`, `display: flex`, `align-items: center`, `gap: var(--space-1)` |
| **WCAG** | Label associated ✓, Focus visible ✓, Error announced ✓, Touch target 48px ✓ |

### 2.2 Select Input (Search Pill Segments)

| Property | Specification |
|----------|---------------|
| **Component Name** | `SelectSegment` |
| **Base Styles** | Inherits `InputText` + `appearance: none`, `background-image: url("chevron-down.svg")`, `background-position: right var(--space-3) center`, `background-repeat: no-repeat`, `padding-right: var(--space-10)` |
| **Segment-Specific** | Each segment (WHERE/WHEN/WHAT/WHO) has accent color top border: `border-top: 3px solid var(--color-pill-{segment})` |
| **Expanded State** | `box-shadow: var(--shadow-md)`, `z-index: var(--z-dropdown)` |
| **Options** | `max-height: 240px`, `overflow-y: auto`, `background: var(--color-surface-primary)`, `border: 1px solid var(--color-border-default)`, `border-radius: var(--radius-md)`, `margin-top: var(--space-1)` |
| **Option** | `padding: var(--space-3) var(--space-4)`, `font: var(--text-body)`, hover: `background: var(--color-surface-secondary)` |
| **WCAG** | Keyboard navigable ✓, ARIA expanded/collapsed ✓, Focus visible ✓, Touch target 48px ✓ |

### 2.3 Textarea (Contact Form)

| Property | Specification |
|----------|---------------|
| **Component Name** | `Textarea` |
| **Base Styles** | Inherits `InputText` + `min-height: 120px`, `resize: vertical`, `font-family: var(--font-sans)` |
| **Character Counter** | `font: var(--text-caption)`, `color: var(--color-text-muted)`, `text-align: right`, `margin-top: var(--space-1)` |
| **WCAG** | Label associated ✓, Focus visible ✓, Resize supported ✓ |

---

## 3. Navigation Components

### 3.1 Top Navigation (Desktop — AD-12)

| Property | Specification |
|----------|---------------|
| **Component Name** | `NavTop` |
| **Layout** | `display: flex`, `justify-content: space-between`, `align-items: center`, `height: 64px`, `padding: 0 var(--space-container-x)`, `position: sticky`, `top: 0`, `z-index: var(--z-sticky)`, `background: var(--color-surface-primary)`, `border-bottom: 1px solid var(--color-border-subtle)` |
| **Logo** | `font: var(--text-h3)`, `font-weight: 700`, `color: var(--color-brand-primary)`, `text-decoration: none` |
| **Nav Links** | `display: flex`, `gap: var(--space-1)`, `list-style: none` |
| **Nav Item** | `ButtonGhost` variant, `padding: var(--space-2) var(--space-4)`, active: `color: var(--color-brand-primary)`, `font-weight: 600` |
| **CTA Button** | `ButtonPrimary` — "Contact Us" |
| **Mobile Breakpoint** | Hidden below `--bp-tablet` (768px) |
| **WCAG** | Focus visible ✓, Touch target 44px ✓, Keyboard navigable ✓, ARIA current page ✓ |

### 3.2 Bottom Navigation (Mobile — AD-12)

| Property | Specification |
|----------|---------------|
| **Component Name** | `NavBottom` |
| **Layout** | `display: flex`, `justify-content: space-around`, `align-items: center`, `height: 72px`, `position: fixed`, `bottom: 0`, `left: 0`, `right: 0`, `z-index: var(--z-nav-mobile)`, `background: var(--color-surface-primary)`, `border-top: 1px solid var(--color-border-subtle)`, `padding-bottom: var(--safe-area-inset-bottom)` |
| **Nav Items** | 5 items: Discover, Explore, Saved, Trips, Profile |
| **Item Structure** | `display: flex`, `flex-direction: column`, `align-items: center`, `gap: var(--space-1)`, `padding: var(--space-2) var(--space-3)`, `min-width: var(--touch-target-large)` (56px), `min-height: var(--touch-target-large)` (56px) |
| **Icon** | `--icon-md` (24px), `color: var(--color-text-muted)` |
| **Label** | `font: var(--text-caption)`, `color: var(--color-text-muted)` |
| **Active State** | `color: var(--color-brand-primary)` (icon + label), `font-weight: 600` |
| **Disabled State (Saved/Trips/Profile — PD-20)** | `opacity: var(--opacity-disabled)`, `pointer-events: none`, `aria-disabled="true"`, tooltip on long-press: "Coming soon — sign in to access" |
| **WCAG** | Touch target 56px ✓, Focus visible ✓, Disabled announced ✓, Safe area respected ✓ |

### 3.3 Mobile Header (Mobile — AD-12)

| Property | Specification |
|----------|---------------|
| **Component Name** | `HeaderMobile` |
| **Layout** | `display: flex`, `justify-content: space-between`, `align-items: center`, `height: 48px`, `padding: 0 var(--space-3)`, `position: sticky`, `top: 0`, `z-index: var(--z-sticky)`, `background: var(--color-surface-primary)`, `border-bottom: 1px solid var(--color-border-subtle)` |
| **Logo** | `font: var(--text-h4)`, `font-weight: 700`, `color: var(--color-brand-primary)` |
| **Theme Toggle** | `ThemeToggle` component (see Section 3.4), positioned right of logo |
| **Search Pill** | Embedded compact Search Pill (40px height), fills remaining space |
| **WCAG** | Touch target 44px ✓, Focus visible ✓ |

---

## 3.4 Theme Toggle Component (Owner Directive)

### 3.4.1 Component Overview

| Property | Specification |
|----------|---------------|
| **Component Name** | `ThemeToggle` |
| **Description** | Icon-only toggle for manual Light/Dark mode switching. Single button, no dropdown, no settings panel. |
| **States** | `light` (shows Moon icon), `dark` (shows Sun icon) |
| **Trigger** | Click/tap toggles theme instantly |
| **Animation** | Icon swap with `var(--transition-fast)` (120ms), color transitions `var(--theme-transition-duration)` (200ms) |
| **Persistence** | Manual selection stored in localStorage (`baligo-theme-preference`), overrides automatic Bali-time switching |

### 3.4.2 Visual Design

| Property | Specification |
|----------|---------------|
| **Size** | `var(--theme-toggle-size)` (44×44px minimum) |
| **Icon Size** | `var(--theme-toggle-icon-size)` (24×24px) |
| **Padding** | `var(--theme-toggle-padding)` (10px) |
| **Background** | `var(--theme-toggle-bg)` |
| **Border** | `var(--theme-toggle-border)` |
| **Border Radius** | `var(--theme-toggle-radius)` (fully rounded) |
| **Icon Color** | `var(--theme-toggle-icon-color)` |
| **Icon Dimensions** | `var(--theme-toggle-icon-size)` (24×24px) |

### 3.4.3 State-Specific Icons

| Mode | Icon Displayed | Action |
|------|----------------|--------|
| **Light Mode** | Moon icon (`--theme-toggle-icon-light`) | Tap → switch to Dark Mode |
| **Dark Mode** | Sun icon (`--theme-toggle-icon-dark`) | Tap → switch to Light Mode |

### 3.4.4 Interaction States

| State | Visual Feedback |
|-------|-----------------|
| **Default** | Icon centered, background `var(--theme-toggle-bg)` |
| **Hover** | Background `var(--theme-toggle-hover-bg)` |
| **Focus** | `outline: none`, `box-shadow: var(--theme-toggle-focus-ring)` |
| **Active/Pressed** | `transform: scale(0.95)` |
| **Transition** | All properties `var(--theme-transition-duration)` `var(--theme-transition-easing)` |

### 3.4.5 Accessibility

| Requirement | Implementation |
|-------------|----------------|
| **ARIA Label** | Dynamic: `aria-label="Switch to Dark Mode"` (in Light), `aria-label="Switch to Light Mode"` (in Dark) |
| **ARIA Pressed** | `aria-pressed="true"` when in Dark Mode, `false` in Light Mode |
| **Role** | `role="switch"` |
| **Focus Visible** | 3px brand primary focus ring (`var(--theme-toggle-focus-ring)`) |
| **Touch Target** | 44×44px minimum (`var(--theme-toggle-size)`) |
| **Screen Reader** | Announces current mode and toggle action |

### 3.4.6 Placement

| Viewport | Placement |
|----------|-----------|
| **Desktop** | NavTop: right side, after nav links, before Contact CTA |
| **Tablet** | NavTop (condensed): right side, before Contact CTA |
| **Mobile** | HeaderMobile: right of logo, left of Search Pill |

### 3.4.7 Theme Switching Logic

| Behavior | Specification |
|----------|---------------|
| **Default (First Visit)** | Automatic Bali-time mode (Light 06:00–17:59, Dark 18:00–05:59 WITA, `Asia/Makassar`) |
| **Manual Toggle** | Instant switch, saves `light` or `dark` to localStorage (`baligo-theme-preference`) |
| **Manual Override** | Manual selection persists across sessions, overrides automatic switching |
| **Automatic Mode** | When no manual preference stored (`auto`), follows Bali local time (`Asia/Makassar`, UTC+8) |
| **Timezone** | Uses `Intl.DateTimeFormat` with `timeZone: 'Asia/Makassar'` for Bali local time |
| **Switch Transition** | Smooth color transitions (`var(--theme-transition-duration)` 200ms) without page reload |
| **State Preservation** | Search state, scroll position, form data preserved during theme switch |

---

## 3.5 Theme Toggle Mobile Header Integration

| Property | Specification |
|----------|---------------|
| **Header Height** | 48px (reduced from 56px) |
| **Layout** | `[Logo] [ThemeToggle] [Search Pill]` |
| **Theme Toggle Position** | Right of logo, left of Search Pill |
| **Theme Toggle Size** | 44×44px touch target, 24px icon |
| **Search Pill** | Fills remaining horizontal space, 40px height |

---

## 3.6 Theme Toggle Desktop NavTop Integration

| Property | Specification |
|----------|---------------|
| **NavTop Height** | 64px |
| **Layout** | `[Logo] [Nav Links] [ThemeToggle] [Contact CTA]` |
| **Theme Toggle Position** | Right of nav links, left of Contact CTA |
| **Theme Toggle Size** | 44×44px touch target, 24px icon |

---

## 3.7 Mega Menu Component (Desktop — Owner Directive)

### 3.7.1 Component Overview

| Property | Specification |
|----------|---------------|
| **Component Name** | `MegaMenu` |
| **Description** | Desktop-only expanded navigation dropdown with three primary groups: Places to See, Things to Do, Trip Inspiration. Maps to BaliGO's 8 approved categories (AD-10 canonical, EXEC-09 R-02; Nature is a discovery/filter attribute, not a ninth category). |
| **Trigger** | Click or accessible hover on NavTop nav items (Places to See, Things to Do, Trip Inspiration) |
| **Position** | Full-width dropdown anchored to NavTop, `top: 64px` |
| **Width** | `var(--mega-menu-width)` (max 1280px, centered) |
| **Max Height** | `var(--mega-menu-max-height)` (60vh) with internal scroll |
| **Background** | `var(--color-surface-primary)` |
| **Border** | `1px solid var(--color-border-subtle)` bottom edge only |
| **Box Shadow** | `var(--shadow-xl)` |
| **Z-Index** | `var(--z-dropdown)` |
| **Animation** | Slide down + fade: `var(--transition-base)` (200ms ease-out) |
| **Close** | Click outside / Escape key / Focus loss / Click another trigger |
| **ARIA** | `role="menu"`, `aria-label="Main navigation"`, `aria-expanded` on triggers |

### 3.7.2 Layout Structure

| Area | Specification |
|------|---------------|
| **Left Column** | Fixed width `var(--mega-menu-left-width)` (280px). Vertical navigation list of category groups. |
| **Right Panel** | Flexible width `var(--mega-menu-right-width)`. Content panels corresponding to selected left item. |
| **Gap** | `var(--mega-menu-gap)` (32px) between columns |
| **Padding** | `var(--space-6)` (24px) all sides |

### 3.7.3 Left Column — Navigation Groups

| Group | Maps to BaliGO Categories (AD-10) | Icon |
|-------|-----------------------------------|------|
| **Places to See** | Experiences, Activities (Nature is a discovery/filter attribute, not a category) | 🏝️ |
| **Things to Do** | Culinary, Workshops & Classes, Retreats | 🍜 |
| **Trip Inspiration** | Mobility, Hospitality, Tours | 🗺️ |

| Property | Specification |
|----------|---------------|
| **Item Height** | `var(--mega-menu-item-height)` (44px) |
| **Padding** | `var(--space-3) var(--space-4)` |
| **Font** | `var(--font-body)`, `var(--text-nav)`, `var(--color-text-primary)` |
| **Active State** | `background: var(--color-brand-50)`, `color: var(--color-brand-primary)`, `font-weight: 600` |
| **Hover State** | `background: var(--color-surface-hover)` |
| **Focus** | `outline: none`, `box-shadow: var(--shadow-focus)` |

### 3.7.4 Right Panel — Content Sections

| Section Type | Specification |
|--------------|---------------|
| **Featured Destination** | Large thumbnail (`var(--mega-menu-thumb-size)` 120px) + label + tour count |
| **Popular Destinations Grid** | 2-column grid of destination cards: image + name + count |
| **Activity Highlights** | Icon + title + short description + "Explore" link |
| **Editorial/Inspiration** | Article card: image + title + excerpt + "Read more" |

| Property | Specification |
|----------|---------------|
| **Thumbnail Size** | `var(--mega-menu-thumb-size)` (120px), `var(--mega-menu-thumb-radius)` |
| **Image Aspect** | 4:3 |
| **Card Hover** | `transform: translateY(-2px)`, `box-shadow: var(--shadow-md)` |
| **Focus** | `outline: none`, `box-shadow: var(--shadow-focus)` |

### 3.7.5 Content Mapping (BaliGO Categories)

| Mega Menu Group | BaliGO Category | Display Label |
|-----------------|-----------------|---------------|
| Places to See → Experiences | Experiences | Cultural & Local Journeys |
| Places to See → Activities | Activities | Adventure & Water Sports |
| Things to Do → Culinary | Culinary | Flavors of Bali |
| Things to Do → Crafted | Workshops & Classes | Artisan Workshops |
| Things to Do → Retreats | Retreats | Wellness & Retreats |
| Trip Inspiration → Mobility | Mobility | Travel & Transport |
| Trip Inspiration → Hospitality | Hospitality | Curated Stays |
| Trip Inspiration → Tours | Tours | Guided Journeys |

### 3.7.6 Responsive Behavior

| Viewport | Behavior |
|----------|----------|
| **Desktop (≥1024px)** | Full Mega Menu on click/hover |
| **Tablet (768–1023px)** | Condensed: single-column accordion version |
| **Mobile (<768px)** | Hidden — use Search Pill + Category Filters instead |

---

## 3.8 Breadcrumb Component

### 3.8.1 Component Overview

| Property | Specification |
|----------|---------------|
| **Component Name** | `Breadcrumb` |
| **Description** | Hierarchical navigation showing current page position. Supports truncation on mobile. |
| **Height** | `var(--breadcrumb-height)` (48px) |
| **Background** | `var(--color-surface-secondary)` |
| **Border** | `1px solid var(--color-border-subtle)` bottom |
| **Padding** | `0 var(--space-container-x)` |
| **Font** | `var(--font-body)`, `var(--breadcrumb-font-size)`, `var(--breadcrumb-font-weight)` |
| **Separator** | `var(--breadcrumb-separator)` (`/`) with `var(--breadcrumb-gap)` spacing |
| **Truncation** | Mobile: show first + last + ellipsis (`var(--breadcrumb-ellipsis)`) when > `var(--breadcrumb-truncate-max)` items |

### 3.8.2 Item States

| State | Style |
|-------|-------|
| **Default** | `color: var(--breadcrumb-color)` |
| **Hover** | `color: var(--breadcrumb-hover-color)`, underline |
| **Focus** | `outline: none`, `box-shadow: var(--shadow-focus)` |
| **Current Page** | `color: var(--breadcrumb-current-color)`, `font-weight: 600`, `aria-current="page"` |
| **Separator** | `color: var(--color-text-muted)`, `aria-hidden="true"` |

### 3.8.3 Hierarchy Examples

| Page | Breadcrumb |
|------|------------|
| Explore | Home / Explore |
| Category | Home / Explore / Activities |
| Location | Home / Explore / Activities / Ubud |
| Product Detail | Home / Explore / Activities / Ubud / Sunrise Trek Mount Batur |
| Contact | Home / Contact |

### 3.8.4 Mobile Truncation

| Scenario | Display |
|----------|---------|
| ≤ 3 items | Full breadcrumb |
| > 3 items | Home / … / Parent / Current |
| Very long | Home / … / Current (with tooltip on ellipsis) |

---

## 3.9 Anchor Navigation Component (Product Detail)

### 3.9.1 Component Overview

| Property | Specification |
|----------|---------------|
| **Component Name** | `AnchorNavigation` |
| **Description** | Horizontal tab bar for scrolling to page sections. Sticky when scrolling past. |
| **Sections** | Overview, Experience Details, What's Included, What to Expect, Location, Reviews (conditional), About BaliGO / Local Operator (conditional) |
| **Height** | `var(--anchor-nav-height)` (52px desktop), `var(--anchor-nav-height-mobile)` (48px mobile) |
| **Background** | `var(--anchor-nav-bg)` |
| **Border** | `1px solid var(--anchor-nav-border-color)` bottom |
| **Sticky Behavior** | `position: sticky`, `top: var(--anchor-nav-sticky-offset)` (112px), `z-index: var(--anchor-nav-z-index)` |
| **Shadow (Sticky)** | `var(--anchor-nav-shadow)` when scrolled past |
| **Animation** | Smooth scroll to section: `var(--transition-base)` (200ms ease-out) |
| **ARIA** | `role="tablist"`, `aria-label="Tour sections"`, tabs `role="tab"`, panels `role="tabpanel"` |

### 3.9.2 Tab Structure

| Property | Specification |
|----------|---------------|
| **Gap** | `var(--anchor-nav-gap)` (4px) |
| **Padding** | `var(--anchor-nav-padding)` horizontal |
| **Tab Padding** | `var(--anchor-nav-tab-padding)` (12px 20px) |
| **Min Width** | `var(--anchor-nav-tab-min-width)` (120px) |
| **Font** | `var(--font-body)`, `var(--anchor-nav-tab-font-size)`, `var(--anchor-nav-tab-font-weight)` |
| **Color (Default)** | `var(--anchor-nav-tab-color)` |
| **Color (Active)** | `var(--anchor-nav-tab-active-color)`, `font-weight: 600` |
| **Color (Hover)** | `var(--anchor-nav-tab-hover-color)` |
| **Indicator** | Bottom bar: `var(--anchor-nav-indicator-height)` (3px), `var(--anchor-nav-indicator-color)`, animated slide |
| **Border** | `1px solid var(--anchor-nav-border-color)` bottom of nav bar |

### 3.9.3 Section Definitions (Conditional Rendering)

| Section | Anchor ID | Condition | Content Source |
|---------|-----------|-----------|----------------|
| **Overview** | `#overview` | Always | Tour description (markdown) |
| **Experience Details** | `#experience-details` | Always | Highlights, duration, difficulty, group size |
| **What's Included** | `#whats-included` | Always | Includes/Excludes lists |
| **What to Expect** | `#what-to-expect` | Always | Itinerary, preparation notes |
| **Location** | `#location` | Always | Map embed (future), address, pickup info |
| **Reviews** | `#reviews` | **Only if** genuine review data exists | Review cards, rating summary |
| **About BaliGO / Local Operator** | `#about-operator` | **Only if** verified operator content exists | Operator bio, certifications, contact |

> **Rule**: Do not render tabs for sections without genuine content. Reviews and About tabs only appear when real data exists.

### 3.9.4 Tab States

| State | Style |
|-------|-------|
| **Default** | `color: var(--anchor-nav-tab-color)`, no indicator |
| **Hover** | `color: var(--anchor-nav-tab-hover-color)` |
| **Active** | `color: var(--anchor-nav-tab-active-color)`, `font-weight: 600`, indicator bar visible |
| **Focus** | `outline: none`, `box-shadow: var(--shadow-focus)` |
| **Disabled** | Not rendered (conditional sections omitted entirely) |

### 3.9.5 Mobile Behavior

| Property | Specification |
|----------|---------------|
| **Height** | `var(--anchor-nav-height-mobile)` (48px) |
| **Layout** | Horizontally scrollable (`overflow-x: auto`, `scroll-snap-type: x mandatory`) |
| **Tab Width** | `min-width: var(--anchor-nav-tab-min-width)`, `flex-shrink: 0` |
| **Scroll Indicators** | Fade gradients on left/right edges when scrollable |
| **Active Tab** | `scroll-snap-align: center` on activation |
| **Sticky** | `position: sticky`, `top: var(--mobile-header-height)` (48px) |

---

## 3.10 Theme Toggle Mobile Header Integration

### 4.1 Component Overview

| Property | Specification |
|----------|---------------|
| **Component Name** | `SearchPill` |
| **Description** | Compact global search entry point with four segments: WHERE, WHEN, WHAT, WHO + SEARCH button. Single-line unified pill on all viewports. Mobile: compact in header. Desktop: sticky below nav/hero. |
| **States** | `default`, `segment-open` (dropdown/panel), `loading`, `error` |
| **Trigger** | Click/tap any segment opens its contextual panel. Search button always visible. |
| **Animation** | Panel slide-down: `200ms ease-out`. Segment highlight: `120ms ease-out`. |
| **Layout Principle** | No logo in pill. Four segments + search button in one unified container. Clear dividers between segments. |

### 4.2 Desktop State (Always Visible, Compact Single-Line)

| Property | Specification |
|----------|---------------|
| **Layout** | Horizontal unified pill: `[WHERE] | [WHEN] | [WHAT] | [WHO] | [SEARCH]` |
| **Container** | `max-width: var(--container-desktop)`, `margin: 0 auto`, `padding: var(--space-2) var(--space-container-x)` |
| **Height** | `var(--search-pill-height)` (48px) |
| **Background** | `var(--search-pill-bg)` |
| **Border Radius** | `var(--search-pill-radius)` (fully rounded ends) |
| **Box Shadow** | `var(--search-pill-shadow)` |
| **Segment Dividers** | `1px solid var(--search-pill-divider-color)` between segments |
| **Segments** | 4 equal-flex segments + fixed-width search button |
| **Segment Structure** | `display: flex`, `align-items: center`, `gap: var(--space-2)`, `padding: 0 var(--search-pill-segment-padding)`, `height: 100%`, `min-width: var(--search-pill-segment-min-width)` |
| **Segment Content** | Icon (`--icon-sm`, segment color) + Label/Value (`var(--text-body-sm)`, `var(--color-text-primary)`) |
| **Selected State** | Background: `var(--search-pill-selection-bg)`, Text: `var(--search-pill-selection-text)`, shows concise summary |
| **Default State** | Placeholder text: `var(--color-text-muted)`, shows segment label (WHERE/WHEN/WHAT/WHO) |
| **Search Button** | Fixed width `var(--search-pill-search-btn-width)` (100px), `background: var(--search-pill-search-btn-bg)`, `color: var(--search-pill-search-btn-text)`, full height, rounded end |
| **Sticky Behavior** | `position: sticky`, `top: 64px` (below NavTop), `z-index: var(--z-sticky)` |
| **ARIA** | `role="search"`, `aria-label="Global tour search"` |

### 4.3 Mobile State (Compact in Header)

| Property | Specification |
|----------|---------------|
| **Header Height** | `var(--mobile-header-height)` (48px, reduced from 56px) |
| **Header Layout** | `[Logo] [Search Pill]` — no separate search trigger button |
| **Search Pill Height** | `var(--mobile-header-search-pill-height)` (40px) |
| **Search Pill Layout** | Same 5-segment structure as desktop, horizontally scrollable if needed |
| **Segment Padding** | Reduced: `0 var(--space-2)` |
| **Font Size** | `var(--text-caption)` for labels/values |
| **Search Button** | Width: `80px`, icon-only (magnifying glass) + "Search" on wider screens |
| **Header Logo** | `var(--mobile-header-logo-size)`, no tagline |
| **ARIA** | `role="search"`, `aria-label="Global tour search"` |

### 4.4 Segment Dropdown/Panel Behaviors

#### General Panel Behavior (All Segments)
| Property | Specification |
|----------|---------------|
| **Trigger** | Click/tap segment (not hover) |
| **Position** | Desktop: dropdown anchored to segment. Mobile: full-width bottom sheet. |
| **Width** | Desktop: `var(--search-panel-width)` (320px). Mobile: `100vw`. |
| **Max Height** | `var(--search-panel-max-height)` (360px) with internal scroll |
| **Background** | `var(--search-panel-bg)` |
| **Border** | `var(--search-panel-border)` |
| **Border Radius** | `var(--search-panel-radius)` |
| **Shadow** | `var(--search-panel-shadow)` |
| **Z-Index** | `var(--z-dropdown)` |
| **Header** | Segment label + icon + close button, height `var(--search-panel-header-height)` |
| **Close** | Click outside / Escape key / Close button / Swipe down (mobile) |
| **Focus Trap** | Within panel when open |
| **ARIA** | `role="dialog"`, `aria-modal="true"`, `aria-labelledby="panel-title"` |

#### WHERE Segment — Destination Selection
| Property | Specification |
|----------|---------------|
| **Layout** | Search input at top + Popular destinations + All destinations list |
| **Search Input** | `var(--search-panel-search-input-height)`, placeholder `var(--where-search-placeholder)`, debounced filter |
| **Popular Destinations** | Grid of `var(--where-popular-limit)` (6) cards: icon + name + tour count |
| **All Destinations** | Alphabetical list, grouped by region, searchable |
| **Selection** | Single select. Clicking updates segment value, closes panel |
| **Clear** | "Clear location" button (`var(--where-clear-label)`) when value selected |
| **Selected Display** | Destination name (e.g., "Ubud") |
| **Data Source** | `content/locations.json` — [PLACEHOLDER: PO to provide] |

#### WHEN Segment — Date Picker/Calendar
| Property | Specification |
|----------|---------------|
| **Layout** | Calendar grid (month view) + Quick select chips at top |
| **Quick Selects** | Chips: "Today", "Tomorrow", "This Weekend", "Next Week" — `var(--when-quick-options)` |
| **Date Range** | Support single date or range (start + end) |
| **Navigation** | Month/year dropdowns, prev/next arrows |
| **Constraints** | No past dates. Max 12 months forward. |
| **Selection** | Click date(s) → updates segment, closes panel |
| **Clear** | "Clear dates" button (`var(--when-clear-label)`) when value selected |
| **Selected Display** | Single: `var(--when-date-format)` (e.g., "Dec 19, 2026"). Range: "Dec 19 – Dec 21, 2026" |
| **Default** | "Any date" |

#### WHAT Segment — Experience Interests & Categories
| Property | Specification |
|----------|---------------|
| **Layout** | Category grid with icons + labels + tour counts |
| **Default** | `var(--what-default-label)` ("All Experiences") |
| **Categories** | 8 BaliGO categories (AD-10 canonical): Tours, Experiences, Activities, Culinary, Workshops & Classes, Retreats, Mobility, Hospitality (customer-friendly display labels map to these approved categories; Nature is a discovery/filter attribute, not a category) |
| **Multi-Select** | `var(--what-multi-select)` (true) — checkboxes, max `var(--what-max-selections)` (3) |
| **Selection** | Toggle categories. "Apply" button confirms, closes panel |
| **Clear** | "Clear all" when any selected |
| **Selected Display** | Single: category name. Multiple: "Culinary, Retreats" (truncated with +N) |
| **Mapping** | Customer-friendly labels → approved AD-10 categories. No new categories without PO approval. |

#### WHO Segment — Guest Counters
| Property | Specification |
|----------|---------------|
| **Layout** | Two counter rows: Adults, Children (optional: Infants) |
| **Controls** | `[-] {count} [+]` with `var(--touch-target-comfortable)` (48px) buttons |
| **Limits** | Adults: `var(--who-adults-min)` (1) to `var(--who-adults-max)` (10). Children: `var(--who-children-min)` (0) to `var(--who-children-max)` (8). Infants: 0 to `var(--who-infant-max)` (2). |
| **Validation** | Total guests ≤ 12. At least 1 adult required. Infants ≤ Adults. |
| **Quick Presets** | Chips: "Solo", "Couple", "Family (3-4)", "Group (5-8)", "Large (9+)" |
| **Clear** | Reset to defaults (1 Adult, 0 Children) |
| **Selected Display** | `var(--who-summary-format)` (e.g., "2 Adults, 1 Child") |
| **Default** | "1 Adult" |

### 4.5 State Diagram (Revised)

```
┌─────────────┐     Click Segment              ┌──────────────────┐
│   DEFAULT   │ ─────────────────────────────► │  SEGMENT OPEN    │
│  (Compact)  │                                 │  (Dropdown/Sheet)│
└─────────────┘                                 └────────┬─────────┘
        ▲                                                │
        │                                                │ Select Value /
        │         Click Outside / Escape /               │ Tap "Apply" /
        │         Tap Close / Swipe Down                 │ Tap "Search"
        └────────────────────────────────────────────────┘

DEFAULT ──► SEARCH CLICKED ──► NAVIGATE TO /explore?where=&when=&what=&who=
   │                                                        │
   │                                                        ▼
   └────────────────────────────────────────────────────────┘ (Results Page)

Mobile: DEFAULT (in header) ──► SEGMENT OPEN (bottom sheet, full-width)
         │                          │
         │                          ▼
         │                   Select Value → Update Segment → Close
         │                          │
         └──────────────────────────┘
```

### 4.6 Explore Page: Sticky Search Pill + Category Filters

| Property | Specification |
|----------|---------------|
| **Search Pill** | Sticky at `top: 64px` (below NavTop), same compact single-line as other pages |
| **Category Filters** | Sticky bar directly below Search Pill at `top: 112px` (64 + 48) |
| **Filter Layout** | Horizontal scroll: `[All] [Culinary] [Retreats] [Mobility] [Experiences] [Workshops & Classes] [Activities] [Hospitality] [Tours]` |
| **Filter Chips** | `ButtonGhost` variant, `padding: var(--space-2) var(--space-3)`, `border-radius: var(--radius-full)`, active: `background: var(--color-brand-primary)`, `color: var(--color-text-inverse)` |
| **Active Indicators** | Selected category chips highlighted. Search Pill segments show selected values. |
| **Clear All** | Button at end of filter bar: "Clear all filters" — resets Search Pill segments + category filter |
| **Viewport Protection** | Combined height ≤ 120px. On mobile: category filters horizontally scrollable, Search Pill compact in header. |
| **Sticky Z-Index** | Search Pill: `var(--z-sticky)`. Category Filters: `calc(var(--z-sticky) - 1)`. |

---

## 5. Card Components

### 5.1 Tour Card (Explore/Catalogue, Related Tours)

| Property | Specification |
|----------|---------------|
| **Component Name** | `TourCard` |
| **Layout** | `display: flex`, `flex-direction: column`, `background: var(--color-surface-primary)`, `border-radius: var(--radius-lg)`, `overflow: hidden`, `box-shadow: var(--shadow-xs)`, `transition: box-shadow var(--transition-base), transform var(--transition-fast)` |
| **Hover** | `box-shadow: var(--shadow-md)`, `transform: translateY(-2px)` |
| **Focus Within** | `outline: none`, `box-shadow: var(--shadow-focus)` |
| **Image** | `aspect-ratio: 16/9`, `object-fit: cover`, `width: 100%`, loading="lazy" (non-LCP) |
| **Badge** | Position: absolute top-left, `margin: var(--space-3)`, `padding: var(--space-1) var(--space-2)`, `background: var(--color-brand-primary)`, `color: var(--color-text-inverse)`, `font: var(--text-caption)`, `font-weight: 600`, `border-radius: var(--radius-full)` |
| **Content** | `padding: var(--space-4)`, `display: flex`, `flex-direction: column`, `flex: 1` |
| **Location** | `font: var(--text-caption)`, `color: var(--color-text-secondary)`, `display: flex`, `align-items: center`, `gap: var(--space-1)`, icon: `--icon-xs` |
| **Title** | `font: var(--text-h4)`, `color: var(--color-text-primary)`, `margin: var(--space-2) 0`, `line-height: 1.3`, `display: -webkit-box`, `-webkit-line-clamp: 2`, `-webkit-box-orient: vertical`, `overflow: hidden` |
| **Meta Row** | `display: flex`, `flex-wrap: wrap`, `gap: var(--space-3)`, `margin-top: auto`, `padding-top: var(--space-3)`, `border-top: 1px solid var(--color-border-subtle)` |
| **Meta Item** | `display: flex`, `align-items: center`, `gap: var(--space-1)`, `font: var(--text-caption)`, `color: var(--color-text-secondary)` |
| **Price/CTA** | `margin-top: var(--space-3)`, `ButtonPrimary` full-width — "View Details" (or "Contact for Inquiry" on Product Detail related) |
| **WCAG** | Focus visible ✓, Touch target 48px ✓, Image alt text ✓, Heading structure ✓ |

### 5.2 Feature Card (Homepage Discovery)

| Property | Specification |
|----------|---------------|
| **Component Name** | `FeatureCard` |
| **Layout** | `display: flex`, `flex-direction: column`, `align-items: center`, `text-align: center`, `padding: var(--space-6) var(--space-4)`, `background: var(--color-surface-secondary)`, `border-radius: var(--radius-xl)`, `border: 1px solid var(--color-border-subtle)`, `transition: all var(--transition-base)` |
| **Hover** | `border-color: var(--color-brand-primary)`, `box-shadow: var(--shadow-md)`, `transform: translateY(-4px)` |
| **Icon** | `--icon-xl` (48px), `color: var(--color-brand-primary)`, `margin-bottom: var(--space-4)` |
| **Title** | `font: var(--text-h4)`, `color: var(--color-text-primary)`, `margin-bottom: var(--space-2)` |
| **Description** | `font: var(--text-body)`, `color: var(--color-text-secondary)`, `max-width: 280px` |
| **WCAG** | Focus visible ✓, Color not sole indicator ✓, Contrast 4.5:1 ✓ |

---

## 6. Hero Components

### 6.1 Homepage Hero

| Property | Specification |
|----------|---------------|
| **Component Name** | `HeroHomepage` |
| **Layout** | `position: relative`, `min-height: 70vh`, `min-height: 70dvh`, `display: flex`, `align-items: center`, `justify-content: center`, `text-align: center`, `padding: var(--space-16) var(--space-container-x)`, `overflow: hidden` |
| **Background** | `position: absolute`, `inset: 0`, `z-index: -1`, `background-image: url("[PLACEHOLDER: hero-image.jpg]")`, `background-size: cover`, `background-position: center`, `background-attachment: scroll` (not fixed — LCP priority) |
| **Overlay** | `position: absolute`, `inset: 0`, `background: linear-gradient(180deg, rgba(26,26,46,0.3) 0%, rgba(26,26,46,0.6) 100%)` |
| **Content** | `position: relative`, `z-index: 1`, `max-width: 800px`, `color: var(--color-text-inverse)` |
| **Tagline** | `font: var(--text-body-lg)`, `font-weight: 500`, `margin-bottom: var(--space-3)`, `opacity: 0.9` |
| **Headline** | `font: var(--text-display)`, `font-weight: 700`, `line-height: 1.1`, `margin-bottom: var(--space-4)` |
| **Subheadline** | `font: var(--text-h2)`, `font-weight: 400`, `margin-bottom: var(--space-6)`, `opacity: 0.9` |
| **CTA Group** | `display: flex`, `flex-wrap: wrap`, `justify-content: center`, `gap: var(--space-3)` |
| **Primary CTA** | `ButtonPrimary` — "Start Exploring" |
| **Secondary CTA** | `ButtonSecondary` — "View All Tours" |
| **Search Pill** | Desktop: integrated below hero (sticky). Mobile: triggered via header search icon. |
| **LCP Priority** | Hero image: `fetchpriority="high"`, `preload` in `<head>`, NO lazy-load |
| **WCAG** | Contrast 7:1+ on overlay ✓, Focus visible ✓, Reduced motion respected ✓ |

---

## 7. Form Components

### 7.1 Contact Form (Demo — No Submission Mechanism in MVP)

| Property | Specification |
|----------|---------------|
| **Component Name** | `ContactForm` |
| **Layout** | `max-width: 600px`, `margin: 0 auto`, `padding: var(--space-8) var(--space-4)` |
| **Demo Notice** | `position: sticky`, `top: 0`, `background: var(--color-warning-bg)`, `border: 1px solid var(--color-warning)`, `border-radius: var(--radius-md)`, `padding: var(--space-3) var(--space-4)`, `margin-bottom: var(--space-6)`, `font: var(--text-body-sm)`, `color: var(--color-text-primary)`, `display: flex`, `align-items: center`, `gap: var(--space-2)`, icon: `⚠` `--icon-sm` |
| **Notice Text** | **"Demo Notice: This form has no submission mechanism in MVP. Inquiries will not be sent. Contact details are placeholders."** |
| **Fields** | Name (required), Email (required), Tour Interest (select, optional), Message (required, Textarea) |
| **Field Group** | `margin-bottom: var(--space-5)` |
| **Submit Button** | `ButtonPrimary` full-width — "Send Inquiry (Demo)" |
| **Success State (Demo)** | Toast: "Demo: Form submitted (no actual submission). In production, this would send to [PLACEHOLDER: inquiry@baligo.tours]" |
| **Error State** | Inline validation per field, `aria-invalid="true"`, `aria-describedby="field-error-id"` |
| **WCAG** | Labels associated ✓, Required announced ✓, Error announced ✓, Focus management ✓, Demo notice announced ✓ |

---

## 8. Footer Component

| Property | Specification |
|----------|---------------|
| **Component Name** | `Footer` |
| **Layout** | `background: var(--color-surface-dark)`, `color: var(--color-text-inverse)`, `padding: var(--space-12) var(--space-container-x) var(--space-6)` |
| **Grid** | Desktop: 4 columns (Brand, Quick Links, Categories, Contact). Mobile: stacked |
| **Brand Column** | Logo, tagline, social icons (24px, gap: `var(--space-3)`, `opacity: 0.7`, hover: `opacity: 1`) |
| **Link Columns** | `font: var(--text-body-sm)`, `color: var(--color-text-inverse)`, `opacity: 0.8`, hover: `opacity: 1`, `color: var(--color-brand-secondary)` |
| **Contact Column** | All `[PLACEHOLDER]` — email, phone, address |
| **Bottom Bar** | `border-top: 1px solid rgba(255,255,255,0.1)`, `margin-top: var(--space-8)`, `padding-top: var(--space-6)`, `display: flex`, `flex-wrap: wrap`, `justify-content: space-between`, `align-items: center`, `gap: var(--space-4)` |
| **Copyright** | `font: var(--text-caption)`, `opacity: 0.6` |
| **Legal Links** | Privacy, Terms, License — `font: var(--text-caption)`, `opacity: 0.6`, hover: `opacity: 1` |
| **WCAG** | Contrast 4.5:1 ✓, Focus visible ✓, Link purpose clear ✓ |

---

## 9. Utility Components

### 9.1 Skeleton Loader

| Property | Specification |
|----------|---------------|
| **Component Name** | `Skeleton` |
| **Base** | `background: linear-gradient(90deg, var(--color-surface-tertiary) 25%, var(--color-surface-secondary) 50%, var(--color-surface-tertiary) 75%)`, `background-size: 200% 100%`, `animation: shimmer 1.5s infinite`, `border-radius: var(--radius-md)` |
| **Variants** | `text` (h: 1rem, w: 100%), `title` (h: 1.5rem, w: 60%), `card` (complex: image + 3 text lines + button), `circular` (avatar) |
| **Reduced Motion** | `animation: none`, `opacity: var(--opacity-skeleton)` |
| **WCAG** | Motion reduced ✓, Contrast sufficient ✓ |

### 9.2 Toast/Notification

| Property | Specification |
|----------|---------------|
| **Component Name** | `Toast` |
| **Position** | Fixed bottom-right, `z-index: var(--z-toast)`, `display: flex`, `flex-direction: column`, `gap: var(--space-2)`, `padding: var(--space-4)` |
| **Variants** | `success` (green), `error` (red), `warning` (yellow), `info` (blue) |
| **Structure** | `display: flex`, `align-items: flex-start`, `gap: var(--space-3)`, `padding: var(--space-3) var(--space-4)`, `background: var(--color-surface-primary)`, `border-radius: var(--radius-lg)`, `box-shadow: var(--shadow-lg)`, `min-width: 280px`, `max-width: 400px` |
| **Icon** | `--icon-md`, semantic color |
| **Content** | `flex: 1`, `font: var(--text-body-sm)` |
| **Close** | `ButtonGhost` icon-only, `aria-label: "Dismiss"` |
| **Auto-dismiss** | 5s (success/info), 8s (warning), persistent (error) |
| **WCAG** | Focus management ✓, Dismissible ✓, Live region `aria-live="polite"` ✓ |

---

## 10. Component Inventory Summary

| Component | File | States | Breakpoints | WCAG Verified |
|-----------|------|--------|-------------|---------------|
| ButtonPrimary | `ButtonPrimary.astro` | default, hover, active, focus, disabled, loading | All | ✓ |
| ButtonSecondary | `ButtonSecondary.astro` | default, hover, active, focus, disabled | All | ✓ |
| ButtonDisabled | `ButtonDisabled.astro` | default, focus (tooltip) | All | ✓ |
| ButtonGhost | `ButtonGhost.astro` | default, hover, active, focus | All | ✓ |
| InputText | `InputText.astro` | default, hover, focus, error, disabled | All | ✓ |
| SelectSegment | `SelectSegment.astro` | default, hover, focus, expanded, error | All | ✓ |
| Textarea | `Textarea.astro` | default, hover, focus, error | All | ✓ |
| NavTop | `NavTop.astro` | default, active, focus | ≥768px | ✓ |
| NavBottom | `NavBottom.astro` | default, active, focus, disabled | <768px | ✓ |
| HeaderMobile | `HeaderMobile.astro` | default, focus | <768px | ✓ |
| SearchPill | `SearchPill.astro` | collapsed, expanded, loading, error | All | ✓ |
| TourCard | `TourCard.astro` | default, hover, focus | All | ✓ |
| FeatureCard | `FeatureCard.astro` | default, hover, focus | All | ✓ |
| HeroHomepage | `HeroHomepage.astro` | default | All | ✓ |
| ContactForm | `ContactForm.astro` | default, focus, error, success (demo) | All | ✓ |
| Footer | `Footer.astro` | default, focus | All | ✓ |
| Skeleton | `Skeleton.astro` | default, reduced-motion | All | ✓ |
| Toast | `Toast.astro` | enter, exit, persistent | All | ✓ |

---

## 11. Outstanding Owner Decisions

| Decision | Components Affected | Status |
|----------|---------------------|--------|
| Verified contact email | ContactForm, Footer, Content Tokens | **PENDING** |
| Verified contact phone | ContactForm, Footer, Content Tokens | **PENDING** |
| Verified business address | Footer, Content Tokens | **PENDING** |
| Tourism license | Footer, Content Tokens | **PENDING** |
| Social media handles | Footer, Hero, Content Tokens | **PENDING** |
| Hero background image | HeroHomepage | **PENDING — GB-01** |
| Hero subheadline copy | HeroHomepage | **PENDING — GB-02** |
| Location list (WHERE) | SearchPill | **PENDING — PO to provide** |
| Category images | TourCard, FeatureCard | **PENDING — GB-01** |

---

## 12. File References

- `docs/DESIGN_TOKENS.md` — All design tokens referenced here
- `docs/DESIGN_SYSTEM.md` — Design system overview
- `docs/VISUAL_REVIEW_PACKAGE.md` — Visual mockups (ASCII)
- `docs/WIREFRAMES.md` — Wireframe layouts
- `docs/ACCEPTANCE_CRITERIA.md` — S3-11, S3-12 for Search Pill; S3-13 for disabled states
- `AD-12` — Mobile-first UX/Navigation requirements
- `D16` — WCAG 2.2 AA target
- `D5` — System fonts
- `PD-20` — Saved/Trips/Profile disabled state
- `PD-21` — Search Pill collapsed/expanded states