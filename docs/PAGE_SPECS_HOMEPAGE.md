# PAGE_SPECS_HOMEPAGE.md — Homepage Design Specification

> Sprint 1 Product & Design Readiness deliverable. Detailed page specification for visual mockup creation.

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Route**: `/` (root)
> **Dependencies**: `docs/DESIGN_TOKENS.md`, `docs/COMPONENT_SPECS.md`, `docs/VISUAL_REVIEW_PACKAGE.md`
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding

---

## 1. Page Overview

| Property | Value |
|----------|-------|
| **Page Name** | Homepage |
| **Route** | `/` |
| **Purpose** | Brand introduction, value proposition, primary conversion entry point (Search Pill), discovery navigation |
| **Primary CTA** | "Start Exploring" → Explore page with Search Pill pre-focused |
| **Secondary CTA** | "View All Tours" → Explore page |
| **Key Features** | Hero (LCP priority), Search Pill (sticky on scroll), Discovery categories, Trust signals, Footer |

---

## 2. Page Structure (Desktop ≥1024px)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV TOP (sticky)                                                            │
│  BaliGO                                    Tours  Experiences  ☾  Contact Us  │  ← ThemeToggle (Moon in Light)
├─────────────────────────────────────────────────────────────────────────────┤
│ HERO (min-height: 70dvh)                                                    │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ [Background Image — LCP Priority, fetchpriority="high"]             │   │
│  │ ┌───────────────────────────────────────────────────────────────┐  │   │
│  │ │ Discover Bali Beyond the Ordinary                              │  │   │
│  │ │ Curated tours, authentic experiences, local connections       │  │   │
│  │ │ [Start Exploring] [View All Tours]                             │  │   │
│  │ └───────────────────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────────┤
│ SEARCH PILL (sticky on scroll, top: 64px) — COMPACT SINGLE-LINE           │
│  [WHERE ▼] [WHEN ▼] [WHAT ▼] [WHO ▼] [SEARCH]                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ DISCOVERY SECTION                                                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   🧭        │  │   🍜        │  │   🧘        │  │   🚗        │       │
│  │  Tours      │  │  Culinary   │  │  Retreats   │  │  Mobility   │       │
│  │  Explore    │  │  Discover   │  │  Unwind     │  │  Travel     │       │
│  │  Bali's     │  │  Flavors    │  │  & Recharge │  │  Easy       │       │
│  │  Journeys   │  │  of Bali    │  │             │  │             │       │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   🏛️        │  │   🎨        │  │   🌊        │  │   🏨        │       │
│  │  Experiences│  │  Workshops   │  │  Activities │  │  Hospitality│       │
│  │  & Local Traditions│  │  & Classes   │  │  & Adventure│  │  & Stays    │       │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘       │
├─────────────────────────────────────────────────────────────────────────────┤
│ TRUST SIGNALS                                                               │
│  ⭐ 4.9/5 Guest Rating    🛡️ BaliGO Curated Standard    🌱 Sustainable      │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                      │
│  Brand  |  Quick Links  |  Categories  |  Contact [PLACEHOLDER]           │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 2.1 Dark Mode (Desktop)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV TOP (sticky) — Dark Mode                                                │
│  BaliGO                                    Tours  Experiences  ☀  Contact Us  │  ← ThemeToggle (Sun in Dark)
├─────────────────────────────────────────────────────────────────────────────┤
│ HERO (min-height: 70dvh) — Dark overlay                                     │
│  [Background Image — Dark overlay gradient]                                 │
│  ┌───────────────────────────────────────────────────────────────┐          │
│  │ Discover Bali Beyond the Ordinary                              │          │
│  │ Curated tours, authentic experiences, local connections       │          │
│  │ [Start Exploring] [View All Tours]                             │          │
│  └───────────────────────────────────────────────────────────────┘          │
├─────────────────────────────────────────────────────────────────────────────┤
│ SEARCH PILL (sticky) — Dark surfaces, Raspberry Red accents               │
│  [WHERE ▼] [WHEN ▼] [WHAT ▼] [WHO ▼] [SEARCH]                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ DISCOVERY SECTION — Dark cards (#222222), hover #404040                   │
│  ... same layout, dark mode colors                                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ TRUST SIGNALS — Dark backgrounds, white text                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER — Dark background (#171717), white text                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Page Structure (Tablet 768–1023px)

```
┌─────────────────────────────────────────────────────┐
│ NAV TOP (sticky) — condensed                        │
│  BaliGO                    ☰  Contact Us           │
├─────────────────────────────────────────────────────┤
│ HERO (min-height: 65dvh)                            │
│  [Background Image]                                 │
│  Discover Bali Beyond the Ordinary                  │
│  Curated tours, authentic experiences...            │
│  [Start Exploring] [View All Tours]                 │
├─────────────────────────────────────────────────────┤
│ SEARCH PILL (sticky on scroll) — COMPACT SINGLE-LINE│
│  [WHERE ▼] [WHEN ▼] [WHAT ▼] [WHO ▼] [SEARCH]      │
├─────────────────────────────────────────────────────┤
│ DISCOVERY — 2 columns × 4 rows                      │
│  🧭 Tours       🍜 Culinary                         │
│  🧘 Retreats    🚗 Mobility                         │
│  🏛️ Experiences  🎨 Workshops & Classes                         │
│  🌊 Activities  🏨 Hospitality                      │
├─────────────────────────────────────────────────────┤
│ TRUST SIGNALS (stacked)                             │
├─────────────────────────────────────────────────────┤
│ FOOTER (2 columns)                                  │
└─────────────────────────────────────────────────────┘
```

---

## 4. Page Structure (Mobile ≤767px)

```
┌─────────────────────┐
│ HEADER MOBILE (48px)│
│  BaliGO  ☾  [WHERE][WHEN][WHAT][WHO][🔍]  │  ← ThemeToggle (Moon in Light) + Search Pill
├─────────────────────┤
│ HERO (min-height: 60dvh)                          │
│  [Background Image]                               │
│  Discover Bali Beyond the Ordinary                │
│  Curated tours, authentic experiences...          │
│  [Start Exploring]        ← full width            │
│  [View All Tours]         ← full width            │
├─────────────────────┤
│ DISCOVERY — Single column, 8 cards                │
│  ┌─────────────────┐                              │
│  │ 🧭  Tours       │  ← FeatureCard               │
│  │  Explore Bali's │                              │
│  │  Journeys       │                              │
│  └─────────────────┘                              │
│  ┌─────────────────┐                              │
│  │ 🍜  Culinary    │                              │
│  │  Discover       │                              │
│  │  Flavors of Bali│                              │
│  └─────────────────┘                              │
│  ... (6 more)                                     │
├─────────────────────┤
│ TRUST SIGNALS — Stacked                           │
│  ⭐ 4.9/5 Guest Rating                            │
│  🛡️ BaliGO Curated Standard                       │
│  🌱 Sustainable Tourism                           │
├─────────────────────┤
│ FOOTER — Stacked                                  │
│  BaliGO                                           │
│  Discover Bali Beyond the Ordinary                │
│  [Social Icons]                                   │
│  ─────────────────                                │
│  Quick Links                                      │
│  Tours • Experiences • Activities • Contact       │
│  ─────────────────                                │
│  Categories                                       │
│  (8 category links — AD-10 canonical; R-02)        │
│  ─────────────────                                │
│  Contact [PLACEHOLDER]                            │
│  ─────────────────                                │
│  © 2025 BaliGO  Privacy  Terms  License          │
├─────────────────────┤
│ NAV BOTTOM (fixed)                                │
│  🏠  🔍  💔  🗺️  👤                              │
│  Dis  Exp  Sav  Tri  Pro                          │
│  (Saved/Trips/Profile disabled — PD-20)           │
└─────────────────────┘
```

### 4.1 Mobile Dark Mode

```
┌─────────────────────┐
│ HEADER MOBILE (48px)│
│  BaliGO  ☀  [WHERE][WHEN][WHAT][WHO][🔍]  │  ← ThemeToggle (Sun in Dark) + Search Pill
├─────────────────────┤
│ HERO (min-height: 60dvh) — Dark overlay         │
│  [Background Image — Dark overlay]              │
│  Discover Bali Beyond the Ordinary              │
│  Curated tours, authentic experiences...        │
│  [Start Exploring] [View All Tours]             │
├─────────────────────┤
│ DISCOVERY — Dark cards (#222222), hover #404040 │
│  ... same layout, dark mode colors              │
├─────────────────────┤
│ TRUST SIGNALS — Dark backgrounds, white text    │
├─────────────────────┤
│ FOOTER — Dark background (#171717), white text  │
├─────────────────────┤
│ NAV BOTTOM (fixed) — Dark background, white icons│
└─────────────────────┘
```

### 4.1 Mobile Search Pill Interactions

| Interaction | Behavior |
|-------------|----------|
| **Tap WHERE** | Opens bottom sheet panel: Search input + Popular destinations + All locations list |
| **Tap WHEN** | Opens bottom sheet panel: Calendar + Quick selects (Today, Tomorrow, This Weekend, Next Week) |
| **Tap WHAT** | Opens bottom sheet panel: 8 category grid with checkboxes (multi-select, max 3; Nature is a discovery/filter attribute, not a category) |
| **Tap WHO** | Opens bottom sheet panel: Adults/Children counters with +/- buttons + Quick presets |
| **Tap SEARCH (🔍)** | Navigates to `/explore` with all segment values as query params |
| **Panel Close** | Swipe down / Backdrop tap / Escape / Close button → Focus returns to triggering segment |

---

## 5. Section Specifications

### 5.1 Hero Section

| Property | Specification |
|----------|---------------|
| **Component** | `HeroHomepage` (see `COMPONENT_SPECS.md`) |
| **LCP Priority** | **CRITICAL** — Hero image must be preloaded, `fetchpriority="high"`, NO lazy-loading |
| **Image** | `[PLACEHOLDER: hero-image.jpg]` — **GB-01: PO to authorize brand assets/placeholders** |
| **Aspect Ratio** | Desktop: ~2.4:1, Tablet: ~2:1, Mobile: ~1.8:1 (responsive crop) |
| **Overlay Gradient** | `linear-gradient(180deg, rgba(26,26,46,0.3) 0%, rgba(26,26,46,0.6) 100%)` — ensures 7:1 contrast |
| **Headline** | `var(--text-display)` — **"Discover Bali Beyond the Ordinary"** (approved AD-3) |
| **Subheadline** | `var(--text-h2)` — **[PLACEHOLDER: "Curated tours, authentic experiences, local connections"]** — **GB-02: PO to approve hero subheading** |
| **CTA Group** | Primary: `ButtonPrimary` "Start Exploring" → `/explore` with Search Pill focused. Secondary: `ButtonSecondary` "View All Tours" → `/explore` |
| **Search Pill Integration** | Desktop: rendered below hero, sticky on scroll. Mobile: accessed via header search icon (triggers SearchPill expanded). |
| **Reduced Motion** | `prefers-reduced-motion: reduce` → disable parallax, instant transitions |

### 5.2 Search Pill Section (REVISED — Compact Single-Line)

| Property | Specification |
|----------|---------------|
| **Component** | `SearchPill` (see `COMPONENT_SPECS.md` Section 4 — REVISED) |
| **Desktop** | Compact single-line: `[WHERE] [WHEN] [WHAT] [WHO] [SEARCH]`, sticky at `top: 64px` |
| **Tablet** | Compact single-line: `[WHERE] [WHEN] [WHAT] [WHO] [SEARCH]`, sticky |
| **Mobile** | Compact single-line in HeaderMobile (48px): `[WHERE][WHEN][WHAT][WHO][🔍]` |
| **Segment Panels** | Desktop/Tablet: Dropdown anchored to segment. Mobile: Full-width bottom sheet. |
| **WHERE Panel** | Search input + Popular destinations (6) + All locations list. Single select. |
| **WHEN Panel** | Calendar + Quick selects (Today, Tomorrow, This Weekend, Next Week). Date/range. |
| **WHAT Panel** | 8 BaliGO category grid with checkboxes. Multi-select (max 3). "All Experiences" default. |
| **WHO Panel** | Adults/Children counters with +/- buttons. Limits: Adults 1-10, Children 0-8. Quick presets. |
| **Search Action** | Navigate to `/explore` with query params: `?where=&when=&what=&who=` |
| **Analytics** | Track: `search_pill_segment_opened`, `search_pill_segment_changed`, `search_submitted` |

### 5.3 Discovery Section

| Property | Specification |
|----------|---------------|
| **Component** | 8 × `FeatureCard` (see `COMPONENT_SPECS.md`) |
| **Layout** | Desktop: 4×2 grid. Tablet: 2×4 grid. Mobile: 1×8 stack. |
| **Categories** | 8 BaliGO categories (AD-10) |
| **Category Mapping** | |
| | 1. **Tours** — `BaliGO Tours` — 🗺️ — "Guided Journeys" |
| | 2. **Experiences** — `BaliGO Experiences` — 🏛️ — "Local Traditions & Cultural Immersion" |
| | 3. **Activities** — `BaliGO Activities` — 🌊 — "Adventure & Water Sports" |
| | 4. **Culinary** — `BaliGO Culinary` — 🍜 — "Discover Flavors of Bali" |
| | 5. **Workshops & Classes** — `BaliGO Workshops & Classes` — 🎨 — "Artisan Workshops" |
| | 6. **Retreats** — `BaliGO Retreats` — 🧘 — "Unwind & Recharge" |
| | 7. **Mobility** — `BaliGO Mobility` — 🚗 — "Travel Easy" |
| | 8. **Hospitality** — `BaliGO Hospitality` — 🏨 — "Curated Stays" |
| | 8. **Tours** — `BaliGO Tours` — 🗺️ — "Guided Journeys" (or combined) |
| **CTA** | Each card links to `/explore?what={category-slug}` |
| **Images** | `[PLACEHOLDER: category-{slug}.jpg]` — **GB-01: PO to authorize** |
| **Accessibility** | Each card: `<article>`, heading `<h3>`, descriptive alt text, focus visible |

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

### 5.9 Theme Toggle Analytics

| Event | Trigger | Properties |
|-------|---------|------------|
| `theme_toggle_click` | ThemeToggle clicked | `from_mode: "light\|dark"`, `to_mode: "light\|dark"`, `method: "manual"` |
| `theme_auto_switch` | Automatic Bali-time switch | `from_mode: "light\|dark"`, `to_mode: "light\|dark"`, `method: "auto"`, `bali_time: "HH:MM"` |
| `theme_preference_saved` | Manual preference stored | `preference: "light\|dark\|auto"` |

---

### 5.5 Trust Signals Section

| Property | Specification |
|----------|---------------|
| **Layout** | 3 columns desktop, stacked mobile |
| **Signals** | |
| | 1. ⭐ **Guest Rating** — "4.9/5 from 2,800+ reviews" — `[PLACEHOLDER: verified metric]` |
| | 2. 🛡️ **BaliGO Curated Standard** — "Every experience verified for authenticity, safety & quality" — links to `/about#curated-standard` (D17) |
| | 3. 🌱 **Sustainable Tourism** — "Supporting local communities & environment" — links to `/about#sustainability` |
| **Visual** | Icon (`--icon-lg` 32px) + heading (`var(--text-h4)`) + description (`var(--text-body)`) |
| **Accessibility** | Icons decorative (`aria-hidden="true"`), text conveys full meaning |

---

## 6. Responsive Behavior

| Breakpoint | Hero Height | Search Pill | Discovery Grid | Nav |
|------------|-------------|-------------|----------------|-----|
| Mobile (≤767px) | 60dvh | Compact in header (48px), segments open bottom sheet | 1 column | HeaderMobile (48px) + NavBottom |
| Tablet (768–1023px) | 65dvh | Compact single-line, sticky, segments open dropdown | 2 columns | NavTop (condensed) |
| Desktop (≥1024px) | 70dvh | Compact single-line, sticky, segments open dropdown | 4 columns | NavTop (full) |
| Large Desktop (≥1440px) | 70dvh | Compact single-line, max-width 1280px | 4 columns, max-width 1280px | NavTop, max-width 1280px |

---

## 7. Accessibility Annotations (WCAG 2.2 AA)

| Criterion | Implementation |
|-----------|----------------|
| **1.1.1 Non-text Content** | Hero image: `alt="Bali landscape — rice terraces and temple"` (descriptive). Category icons: `aria-hidden="true"` + text labels. |
| **1.3.1 Info & Relationships** | Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<article>` for cards. Headings: h1 (hero), h2 (sections), h3 (cards). |
| **1.4.3 Contrast (Minimum)** | Hero overlay ensures 7:1. All text 4.5:1+. Brand secondary only on dark. Focus rings 3px brand primary. |
| **1.4.4 Resize Text** | Fluid type clamps, no fixed px for text. Zoom to 200% no horizontal scroll. |
| **1.4.10 Reflow** | Single column mobile, no horizontal scroll at 320px. |
| **1.4.11 Non-text Contrast** | Focus rings 3px, button borders 2px, input borders 2px — all 3:1+. |
| **2.1.1 Keyboard** | All interactive: tab order logical, skip link to main, Search Pill keyboard operable. |
| **2.1.2 No Keyboard Trap** | Search Pill bottom sheet: Escape closes, focus trapped, focus returns to trigger. |
| **2.4.1 Bypass Blocks** | Skip link: "Skip to main content" (first focusable element). |
| **2.4.3 Focus Order** | Hero → Search Pill → Discovery cards → Trust signals → Footer. |
| **2.4.7 Focus Visible** | All interactive: 3px brand primary focus ring, offset 2px. |
| **2.5.5 Target Size** | All touch targets ≥44px (buttons 48px, bottom nav 56px). |
| **2.5.8 Target Size (Minimum)** | 44×44px minimum met. |
| **3.2.1 On Focus** | No unexpected navigation on focus. Search Pill expands on click, not focus. |
| **3.2.2 On Input** | No auto-submit on input change. Search requires explicit button. |
| **3.3.2 Labels** | All inputs have `<label>`. Search Pill segments have visible labels. |
| **3.3.3 Error Suggestion** | Contact form: inline errors with suggestions. |

---

## 8. Content Placeholders (Require PO)

| Placeholder | Location | Status |
|-------------|----------|--------|
| `[PLACEHOLDER: hero-image.jpg]` | Hero background | **GB-01 — PO to authorize** |
| `[PLACEHOLDER: hero subheadline]` | Hero subheadline | **GB-02 — PO to approve** |
| `[PLACEHOLDER: content/locations.json]` | Search Pill WHERE | **PO to provide** |
| `[PLACEHOLDER: content/categories.json]` | Search Pill WHAT, Discovery | **PO to provide** |
| `[PLACEHOLDER: category-{slug}.jpg]` | Discovery cards | **GB-01 — PO to authorize** |
| `[PLACEHOLDER: verified metric]` | Trust signals rating | **PO to provide** |

---

## 9. Analytics Events

| Event | Trigger | Properties |
|-------|---------|------------|
| `hero_cta_click` | Primary/Secondary CTA click | `cta_type: "primary\|secondary"`, `destination: "/explore"` |
| `search_pill_opened` | Mobile: tap pill / header icon | `trigger: "pill\|header_icon"` |
| `search_pill_segment_changed` | Segment value changed | `segment: "where\|when\|what\|who"`, `value: string` |
| `search_submitted` | Search button clicked | `where, when, what, who` values |
| `discovery_card_click` | Category card clicked | `category: "tours\|culinary\|..."` (AD-10 canonical categories), `destination: "/explore?what=..."` |
| `trust_signal_click` | Trust signal link clicked | `signal: "rating\|curated\|sustainable"` |

---

## 10. SEO & Meta

| Property | Value |
|----------|-------|
| **Title** | `BaliGO — Discover Bali Beyond the Ordinary` |
| **Description** | `Curated Bali tours & authentic experiences. Explore nature, local experiences, culinary, retreats & more. Verified by BaliGO Curated Standard.` |
| **Canonical** | `https://baligo.tours/` |
| **OG Image** | `[PLACEHOLDER: og-homepage.jpg]` — **GB-01** |
| **Structured Data** | `WebSite`, `Organization`, `TouristDestination` (JSON-LD) |
| **Hreflang** | `en` (primary, AD-5), future: `id`, `zh`, `ja` |

---

## 11. Performance Budgets

| Metric | Budget | Measurement |
|--------|--------|-------------|
| **LCP** | ≤ 2.5s | Hero image (priority) |
| **INP** | ≤ 200ms | Search Pill interactions, button clicks |
| **CLS** | ≤ 0.1 | Hero overlay, Search Pill sticky, font loading |
| **TBT** | ≤ 150ms | Minimal main-thread work |
| **Hero Image** | ≤ 150KB | WebP/AVIF, responsive sizes |
| **Total JS** | ≤ 50KB (gz) | Astro islands only |

---

## 12. File References

- `docs/DESIGN_TOKENS.md` — Tokens used
- `docs/COMPONENT_SPECS.md` — Component specs referenced
- `docs/VISUAL_REVIEW_PACKAGE.md` — Visual mockup (ASCII)
- `docs/WIREFRAMES.md` — Wireframe layouts
- `docs/ACCEPTANCE_CRITERIA.md` — S3-1 (Hero), S3-2 (Search Pill), S3-3 (Discovery)
- `AD-3` — Tagline approved
- `AD-10` — 8 categories
- `AD-12` — Search Pill, Nav requirements
- `D16` — WCAG 2.2 AA
- `GB-01` — Brand assets/placeholder authorization
- `GB-02` — Hero subheading approval

---

## 13. Outstanding Owner Decisions

| Decision | Spec Section | Status |
|----------|--------------|--------|
| Hero background image | 5.1, 8 | **GB-01 — PENDING** |
| Hero subheading copy | 5.1, 8 | **GB-02 — PENDING** |
| Verified guest rating metric | 5.5, 8 | **PENDING — PO to provide** |
| Location list (WHERE segment) | 5.2 | **PENDING — PO to provide** |
| Category images | 5.3, 8 | **GB-01 — PENDING** |
| Category data (8 categories) | 5.3 | **PENDING — PO to provide** |
| Mega Menu content mapping | 5.6 | **PENDING — PO to provide** |