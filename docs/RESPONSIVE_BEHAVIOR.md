# RESPONSIVE_BEHAVIOR.md — Responsive Behavior Specification

> Sprint 1 Product & Design Readiness deliverable. Comprehensive responsive behavior specification for all breakpoints and components.

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Dependencies**: `docs/DESIGN_TOKENS.md` (breakpoints, spacing), `docs/COMPONENT_SPECS.md` (component responsive specs)
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding

---

## 1. Breakpoint System

### 1.1 Defined Breakpoints (from DESIGN_TOKENS.md)

| Token | Value | Name | Target Devices |
|-------|-------|------|----------------|
| `--bp-mobile` | `375px` | Mobile | iPhone SE, standard phones |
| `--bp-mobile-lg` | `428px` | Mobile Large | iPhone 14/15 Pro Max |
| `--bp-tablet` | `768px` | Tablet | iPad portrait |
| `--bp-tablet-lg` | `1024px` | Tablet Large | iPad landscape, small laptops |
| `--bp-desktop` | `1280px` | Desktop | Standard desktop |
| `--bp-desktop-lg` | `1440px` | Desktop Large | Large desktop |
| `--bp-wide` | `1920px` | Wide | Ultra-wide monitors |

### 1.2 Breakpoint Usage Strategy

| Approach | Implementation |
|----------|----------------|
| **Mobile First** | Base styles for mobile, progressive enhancement via `min-width` media queries |
| **Key Breakpoints** | 768px (tablet), 1024px (desktop), 1280px (large desktop) |
| **Container Queries** | Where supported, for component-level responsiveness (future enhancement) |
| **Fluid Scaling** | `clamp()` for typography, spacing, container widths between breakpoints |

### 1.3 Media Query Definitions

```css
/* Mobile First — Base styles apply to all */
/* Tablet and up */
@media (min-width: 768px) { /* --bp-tablet */ }

/* Desktop and up */
@media (min-width: 1024px) { /* --bp-tablet-lg */ }

/* Large Desktop and up */
@media (min-width: 1280px) { /* --bp-desktop */ }

/* Extra Large Desktop */
@media (min-width: 1440px) { /* --bp-desktop-lg */ }

/* Wide */
@media (min-width: 1920px) { /* --bp-wide */ }

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) { }

/* High Contrast */
@media (prefers-contrast: more) { }

/* Dark Mode */
@media (prefers-color-scheme: dark) { }

/* Print */
@media print { }
```

---

## 2. Container & Layout System

### 2.1 Container Max-Widths

| Breakpoint | Container Max-Width | Horizontal Padding | Columns |
|------------|---------------------|-------------------|---------|
| Mobile (≤767px) | `100%` | `var(--space-4)` (16px) | 4 |
| Tablet (768–1023px) | `720px` | `var(--space-5)` (20px) | 8 |
| Desktop (1024–1279px) | `1080px` | `var(--space-6)` (24px) | 12 |
| Large Desktop (1280–1439px) | `1280px` | `var(--space-8)` (32px) | 12 |
| Wide (≥1440px) | `1440px` | `var(--space-10)` (40px) | 12 |

### 2.2 Grid Behavior

| Component | Mobile | Tablet | Desktop | Large Desktop |
|-----------|--------|--------|---------|---------------|
| **Discovery Cards** | 1 col | 2 cols | 4 cols | 4 cols (max-width) |
| **Tour Cards (Explore)** | 1 col | 2 cols | 3 cols | 3 cols (max-width) |
| **Related Tours** | Horizontal scroll | 2 cols + scroll | 4 cols | 4 cols |
| **Feature Cards** | 1 col | 2 cols | 4 cols | 4 cols |
| **Footer** | 1 col stack | 2 cols | 4 cols | 4 cols |

### 2.3 Fluid Spacing

```css
/* Section vertical padding — scales with viewport */
.section {
  padding-block: clamp(3rem, 6vw, 6rem); /* 48px → 96px */
}

/* Container horizontal padding */
.container {
  padding-inline: clamp(1rem, 3vw, 2rem); /* 16px → 32px */
}

/* Component internal padding */
.card {
  padding: clamp(1rem, 2vw, 1.5rem); /* 16px → 24px */
}

/* Gap between grid items */
.grid {
  gap: clamp(1rem, 2vw, 1.5rem); /* 16px → 24px */
}
```

---

## 3. Component Responsive Behavior

### 3.1 Navigation

| Component | Mobile (≤767px) | Tablet (768–1023px) | Desktop (≥1024px) |
|-----------|-----------------|---------------------|-------------------|
| **NavTop** | Hidden | Condensed: Logo + Hamburger + Contact CTA | Full: Logo + Links + ThemeToggle + Contact CTA |
| **HeaderMobile** | Visible: Logo + ThemeToggle + Compact Search Pill (48px height) | Hidden | Hidden |
| **NavBottom** | Fixed: 5 items (3 disabled) | Hidden | Hidden |
| **ThemeToggle** | HeaderMobile: right of logo, left of Search Pill | NavTop: right of nav links, left of Contact CTA | NavTop: right of nav links, left of Contact CTA |
| **Search Trigger** | **Removed** — Search Pill always visible in header | In NavTop (condensed) | In Search Pill (inline) |

### 3.2 Search Pill (AD-12, PD-21) — REVISED

| State | Mobile (≤767px) | Tablet (768–1023px) | Desktop (≥1024px) |
|-------|-----------------|---------------------|-------------------|
| **Default** | **Compact single-line pill in HeaderMobile** (48px header, 40px pill) | **Compact single-line pill** (sticky, inline or below nav) | **Compact single-line pill** (sticky below NavTop) |
| **Layout** | `[WHERE] [WHEN] [WHAT] [WHO] [🔍]` — horizontally scrollable if needed | `[WHERE] [WHEN] [WHAT] [WHO] [SEARCH]` — full width | `[WHERE] [WHEN] [WHAT] [WHO] [SEARCH]` — max-width container |
| **Trigger** | Tap any segment opens bottom sheet panel | Tap any segment opens dropdown panel | Tap any segment opens dropdown panel |
| **Segment Panel** | Full-width bottom sheet (fixed, `max-height: 85vh`) | Dropdown panel anchored to segment (`320px` wide) | Dropdown panel anchored to segment (`320px` wide) |
| **Search Button** | Icon-only (🔍) in pill, `80px` wide | "SEARCH" label, `100px` fixed width | "SEARCH" label, `100px` fixed width |
| **Sticky Behavior** | Header sticky at `top: 0` | Sticky at `top: 56px` (below condensed nav) | Sticky at `top: 64px` (below NavTop) |
| **Active Filters** | Shown in segment values + category filter bar (Explore) | Inline below Search Pill + category filter bar (Explore) | Inline below Search Pill + category filter bar (Explore) |
| **Close Panel** | Swipe down / backdrop tap / Escape / Close button | Click outside / Escape / Close button | Click outside / Escape / Close button |
| **ARIA** | `role="search"` on pill, `aria-expanded` on segment | `role="search"` on pill, `aria-expanded` on segment | `role="search"` on pill, `aria-expanded` on segment |

### 3.2.1 Explore Page: Sticky Search Pill + Category Filters

| Element | Mobile (≤767px) | Tablet (768–1023px) | Desktop (≥1024px) |
|---------|-----------------|---------------------|-------------------|
| **Search Pill** | In HeaderMobile (sticky `top: 0`) | Sticky `top: 56px` | Sticky `top: 64px` |
| **Category Filters** | Sticky bar below Search Pill (`top: 48px`), horizontal scroll | Sticky bar below Search Pill (`top: 104px`), horizontal scroll | Sticky bar below Search Pill (`top: 112px`), horizontal scroll |
| **Filter Chips** | 8 BaliGO categories, scrollable, 44px touch targets | Same, larger touch targets | Same, hover states |
| **Active Indicators** | Highlighted chips + Search Pill segment values | Highlighted chips + Search Pill segment values | Highlighted chips + Search Pill segment values |
| **Clear All** | Button at end of filter bar | Button at end of filter bar | Button at end of filter bar |
| **Viewport Protection** | Combined height ≤ 96px (48 + 48) | Combined height ≤ 120px (56 + 64) | Combined height ≤ 112px (64 + 48) |
| **Z-Index** | Search Pill: `var(--z-sticky)`, Filters: `calc(var(--z-sticky) - 1)` | Search Pill: `var(--z-sticky)`, Filters: `calc(var(--z-sticky) - 1)` | Search Pill: `var(--z-sticky)`, Filters: `calc(var(--z-sticky) - 1)` |

### 3.3 Hero Sections

| Page | Mobile | Tablet | Desktop |
|------|--------|--------|---------|
| **Homepage** | `min-height: 60dvh`, centered text, stacked CTAs | `min-height: 65dvh`, centered, inline CTAs | `min-height: 70dvh`, centered, inline CTAs, Search Pill below |
| **Product Detail** | Gallery swipe + dots, `4/3` aspect | Gallery arrows + thumbs, `4/3` | Gallery arrows + thumbs, `16/9`, sticky sidebar |

### 3.4 Content Layouts

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| **Tour Card** | Full width, vertical stack | 2-col grid | 3-col grid |
| **Feature Card** | Full width, centered | 2-col grid | 4-col grid |
| **Product Detail** | Single column, accordion tabs, sticky bottom CTA bar | Single column, accordion tabs, sticky bottom CTA bar | Two-column (content + sticky sidebar), horizontal tabs |
| **Contact Form** | Full width, stacked | Centered max 600px | Left column max 600px + right sidebar |
| **Footer** | Single stack | 2-col grid | 4-col grid |

### 3.5 Sticky Elements

| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| **NavTop** | N/A (hidden) | `top: 0`, `z-index: var(--z-sticky)` | `top: 0`, `z-index: var(--z-sticky)` |
| **HeaderMobile** | `top: 0`, `z-index: var(--z-sticky)` (48px, includes ThemeToggle + Search Pill) | N/A | N/A |
| **NavBottom** | `bottom: 0`, `z-index: var(--z-nav-mobile)` | N/A | N/A |
| **ThemeToggle** | In HeaderMobile (`top: 0`), right of logo | In NavTop (`top: 0`), right of nav links | In NavTop (`top: 0`), right of nav links |
| **Search Pill** | In HeaderMobile (`top: 0`), segments open bottom sheet | Sticky `top: 56px` (below condensed nav), segments open dropdown | Sticky `top: 64px` (below NavTop), segments open dropdown |
| **Category Filters (Explore)** | Sticky `top: 48px` (below Search Pill), horizontal scroll | Sticky `top: 104px` (below Search Pill), horizontal scroll | Sticky `top: 112px` (below Search Pill), horizontal scroll |
| **Product Detail Sidebar** | Sticky bottom CTA bar | Sticky bottom CTA bar | `top: 64px`, `max-height: calc(100vh - 64px)` |
| **Contact Form Sidebar** | N/A | N/A | `top: 64px + demo-banner` |
| **Results Toolbar (Explore)** | `top: 96px` (below header + Search Pill + filters) | `top: 160px` (below nav + Search Pill + filters) | `top: 176px` (below nav + Search Pill + filters) |
| **Demo Notice (Contact)** | `top: 48px` (below header) | `top: 56px` (below nav) | `top: 64px` (below nav) |

---

### 3.6 Theme Toggle Responsive Behavior

| Property | Mobile (≤767px) | Tablet (768–1023px) | Desktop (≥1024px) |
|----------|-----------------|---------------------|-------------------|
| **Placement** | HeaderMobile: right of logo, left of Search Pill | NavTop (condensed): right of nav links, left of Contact CTA | NavTop: right of nav links, left of Contact CTA |
| **Size** | 44×44px touch target, 24px icon | 44×44px touch target, 24px icon | 44×44px touch target, 24px icon |
| **Icon** | Moon (Light) / Sun (Dark) | Moon (Light) / Sun (Dark) | Moon (Light) / Sun (Dark) |
| **ARIA Label** | Dynamic: "Switch to Dark/Light Mode" | Dynamic: "Switch to Dark/Light Mode" | Dynamic: "Switch to Dark/Light Mode" |
| **Touch Target** | 44×44px minimum | 44×44px minimum | 44×44px minimum |
| **Focus Ring** | 3px brand primary | 3px brand primary | 3px brand primary |
| **Transition** | 200ms ease-out color/icon swap | 200ms ease-out color/icon swap | 200ms ease-out color/icon swap |
| **Z-Index** | `var(--z-sticky)` | `var(--z-sticky)` | `var(--z-sticky)` |

### 3.7 Theme Switching Behavior (Responsive)

| Behavior | All Viewports |
|----------|---------------|
| **Automatic Default** | Bali local time (`Asia/Makassar`): Light 06:00–17:59, Dark 18:00–05:59 WITA |
| **Manual Toggle** | Instant switch, persists to localStorage |
| **Manual Override** | Manual selection overrides automatic, persists across sessions |
| **Transition** | 200ms ease-out color transitions, no layout shift |
| **State Preservation** | Scroll position, search state, form data, panel states preserved |
| **Reduced Motion** | Instant theme switch (no transition) |
| **Focus Management** | Focus remains on ThemeToggle after switch |

---

## 4. Typography Responsive Behavior

### 4.1 Fluid Type Scale (from DESIGN_TOKENS.md)

| Token | Mobile | Tablet | Desktop | Implementation |
|-------|--------|--------|---------|----------------|
| `--text-display` | `clamp(2.5rem, 6vw, 4rem)` | `clamp(3rem, 5vw, 4.5rem)` | `clamp(3.5rem, 4vw, 5rem)` | `clamp(min, preferred, max)` |
| `--text-h1` | `clamp(2rem, 5vw, 3rem)` | `clamp(2.25rem, 4vw, 3.5rem)` | `clamp(2.5rem, 3vw, 4rem)` | Fluid |
| `--text-h2` | `1.75rem` | `2rem` | `2.25rem` | Step at breakpoints |
| `--text-h3` | `1.375rem` | `1.5rem` | `1.75rem` | Step at breakpoints |
| `--text-body` | `1rem` | `1rem` | `1rem` | Fixed |
| `--text-nav` | `0.75rem` | `0.75rem` | `0.875rem` | Step at desktop |

### 4.2 Line Length Control

```css
/* Max line width for readability */
.prose {
  max-width: 65ch; /* ~65 characters per line */
}

/* Responsive max-width */
.container-prose {
  max-width: clamp(320px, 90vw, 720px);
}
```

---

## 5. Image Responsive Behavior

### 5.1 Responsive Image Strategy

| Image Type | Approach | Srcset | Sizes |
|------------|----------|--------|-------|
| **Hero (LCP)** | `<img fetchpriority="high" preload>` | 375w, 768w, 1024w, 1280w, 1440w, 1920w | `100vw` |
| **Tour Cards** | `<img loading="lazy">` | 375w, 768w, 1024w | `(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw` |
| **Gallery (Product Detail)** | `<img loading="lazy">` | 375w, 768w, 1024w, 1280w | `100vw` |
| **Thumbnails** | `<img loading="lazy">` | 150w, 300w | `80px` |
| **Category/Feature** | `<img loading="lazy">` | 375w, 768w | `(max-width: 767px) 100vw, 50vw` |

### 5.2 Format & Optimization

| Requirement | Specification |
|-------------|---------------|
| **Formats** | WebP (primary), AVIF (progressive), JPEG/PNG fallback |
| **Compression** | Quality 75-80 (WebP), 50-60 (AVIF) |
| **Dimensions** | Max 1920px width for hero, 1280px for cards |
| **LCP Images** | Preloaded in `<head>`, `fetchpriority="high"`, NO lazy-load |
| **Non-LCP** | `loading="lazy"`, `decoding="async"` |
| **Placeholders** | Blur-up LQIP (base64) or solid color skeleton |

---

## 6. Touch & Interaction Responsive Behavior

### 6.1 Touch Targets (AD-12)

| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| **Buttons** | 48×48px min | 48×48px min | 48×48px min (hover states) |
| **Bottom Nav Items** | 56×56px | N/A | N/A |
| **Search Pill Segments** | 48px height (expanded) | 48px height | 48px height |
| **Form Inputs** | 48px height | 48px height | 48px height |
| **Links (inline)** | 44×44px hit area | 44×44px | 44×44px (hover) |
| **Gallery Thumbs** | 44×44px | 48×48px | 48×48px |

### 6.2 Gesture Support

| Gesture | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| **Tap/Click** | All interactive | All interactive | All interactive |
| **Swipe** | Gallery, Search Pill dismiss, Related Tours scroll | Gallery, Related Tours scroll | Related Tours scroll (trackpad) |
| **Scroll** | Native | Native | Native |
| **Pinch Zoom** | Images (optional) | Images | Images |
| **Long Press** | Disabled buttons tooltip | Disabled buttons tooltip | Hover tooltip |

### 6.3 Hover States

| Device | Hover Support | Implementation |
|--------|---------------|----------------|
| **Desktop** | Full | `:hover` on all interactive |
| **Tablet** | Partial (touch + pointer) | `:hover` + `:focus` unified |
| **Mobile** | None (touch) | `:active` for press feedback, no persistent hover |

```css
/* Unified hover/focus for touch+pointer devices */
@media (hover: hover) and (pointer: fine) {
  .button:hover { /* hover styles */ }
}

@media (hover: none) and (pointer: coarse) {
  .button:active { /* press styles */ }
}

/* Focus always visible */
.button:focus-visible { /* focus ring */ }
```

---

## 7. Safe Area Handling (AD-12)

### 7.1 Safe Area Insets

```css
/* Applied automatically via env() */
:root {
  --safe-top: env(safe-area-inset-top, 0);
  --safe-bottom: env(safe-area-inset-bottom, 0);
  --safe-left: env(safe-area-inset-left, 0);
  --safe-right: env(safe-area-inset-right, 0);
}
```

### 7.2 Component Safe Area Application

| Component | Safe Area Applied |
|-----------|-------------------|
| **NavBottom** | `padding-bottom: calc(var(--space-4) + var(--safe-bottom))` |
| **Search Pill (Mobile Expanded)** | `padding-bottom: calc(var(--space-6) + var(--safe-bottom))` |
| **Product Detail Sticky CTA Bar** | `padding-bottom: calc(var(--space-3) + var(--safe-bottom))` |
| **Contact Form Sticky CTA** | `padding-bottom: calc(var(--space-3) + var(--safe-bottom))` |
| **Hero (Mobile)** | `padding-top: var(--safe-top)` (if full-screen) |
| **Modals/Bottom Sheets** | `padding-bottom: var(--safe-bottom)` |

---

## 8. Reduced Motion (WCAG 2.3.3)

### 8.1 Motion Reduction Rules

```css
@media (prefers-reduced-motion: reduce) {
  /* Disable all animations */
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  /* Specific overrides */
  .search-pill.expanding { animation: none; }
  .gallery-transition { transition: none; }
  .skeleton-shimmer { animation: none; opacity: 0.4; }
  .hero-parallax { transform: none; }
}
```

### 8.2 Components Affected

| Component | Motion Reduced |
|-----------|----------------|
| Search Pill expand/collapse | Instant (no spring) |
| Gallery transitions | Instant |
| Skeleton shimmer | Static opacity |
| Hero parallax | Disabled |
| Page transitions | Instant |
| Modal/sheet animations | Instant |
| Toast enter/exit | Instant |

---

## 9. High Contrast Mode

### 9.1 Contrast Adjustments

```css
@media (prefers-contrast: more) {
  :root {
    --color-border-default: var(--color-text-primary);
    --color-border-focus: var(--color-brand-primary);
    --shadow-focus: 0 0 0 4px var(--color-brand-primary);
  }

  .button-secondary {
    border-width: 3px;
  }

  .input:focus {
    outline: 3px solid var(--color-brand-primary);
    outline-offset: 2px;
  }
}
```

---

## 10. Dark Mode (Implemented per Owner Directive)

### 10.1 Dark Mode Token Mapping (Owner Approved)

| Light Token | Dark Token | Usage |
|-------------|------------|-------|
| `--color-text-primary` | `#FFFFFF` | Primary body text, headings |
| `--color-text-secondary` | `#A3A3A3` | Secondary text, captions, metadata |
| `--color-text-muted` | `#737373` | Placeholder text, disabled text |
| `--color-text-inverse` | `#171717` | Text on brand primary backgrounds |
| `--color-text-link` | `#FB377F` | Link text (underlined) - brighter for dark mode |
| `--color-bg-primary` | `#171717` | Primary background |
| `--color-bg-secondary` | `#1E1E1E` | Secondary background, alternate rows |
| `--color-bg-tertiary` | `#262626` | Tertiary background, input backgrounds |
| `--color-surface-primary` | `#222222` | Primary surface, cards, modals |
| `--color-surface-secondary` | `#2A2A2A` | Secondary surface, alternate rows |
| `--color-surface-tertiary` | `#333333` | Tertiary surface, input backgrounds |
| `--color-surface-hover` | `#404040` | Card/surface hover state |
| `--color-border-subtle` | `#333333` | Subtle borders, dividers |
| `--color-border-default` | `#404040` | Default borders, input borders |
| `--color-border-focus` | `#FB377F` | Focus rings, active input borders |
| `--color-error` | `#EF4444` | Error states, destructive actions |
| `--color-error-bg` | `#450A0A` | Error message backgrounds |
| `--color-success` | `#22C55E` | Success states, confirmations |
| `--color-success-bg` | `#052E16` | Success message backgrounds |
| `--color-warning` | `#FB923C` | Warning states |
| `--color-warning-bg` | `#431407` | Warning message backgrounds |
| `--color-brand-primary` | `#FA055F` | Primary brand accent (same) |
| `--color-brand-primary-hover` | `#FB377F` | Brighter hover for dark mode |
| `--color-brand-50` to `--color-brand-400` | Supported | Tints for badges, icons, active states, visual depth |

### 10.2 Dark Mode Implementation Requirements

| Requirement | Specification |
|-------------|---------------|
| **Automatic Switching** | Based on Bali local time (`Asia/Makassar`): Light 06:00–17:59, Dark 18:00–05:59 WITA |
| **Manual Override** | ThemeToggle component, persists to localStorage |
| **CSS Implementation** | `[data-theme="dark"]` attribute on `<html>` element |
| **Transition** | 200ms ease-out for all color properties |
| **WCAG 2.2 AA** | All contrast ratios verified for both modes |
| **Reduced Motion** | Instant theme switch when `prefers-reduced-motion: reduce` |
| **Images** | No automatic inversion; use CSS filters only if needed for specific assets |

---

## 11. Print Styles

```css
@media print {
  .nav-top,
  .header-mobile,
  .nav-bottom,
  .search-pill,
  .sticky-cta,
  .demo-banner,
  .footer { display: none !important; }

  .hero { min-height: auto; page-break-inside: avoid; }

  .tour-card { break-inside: avoid; }

  a { text-decoration: none; color: inherit; }

  .button { border: 1px solid #000; background: none; color: #000; }
}
```

---

## 12. Viewport Units & Dynamic Viewport

### 12.1 Dynamic Viewport Units (Mobile)

| Unit | Use Case | Fallback |
|------|----------|----------|
| `dvh` | Hero min-height, full-screen sections | `vh` |
| `dvw` | Full-width elements | `vw` |
| `svh` | Small viewport (address bar hidden) | `vh` |
| `lvh` | Large viewport (address bar visible) | `vh` |

```css
.hero {
  min-height: 70dvh; /* Dynamic viewport height */
  min-height: 70vh;  /* Fallback */
}
```

---

## 13. Mega Menu Responsive Behavior

| Viewport | Behavior |
|----------|----------|
| **Desktop (≥1024px)** | Full Mega Menu on click/hover. Three-column layout: left nav groups, right content panel. Hover/tap to open. |
| **Tablet (768–1023px)** | Condensed single-column accordion. Tap group to expand/collapse. Right panel content stacks below. |
| **Mobile (<768px)** | Hidden. Use Search Pill + Category Filters as primary navigation. No Mega Menu on mobile. |

### 13.1 Mega Menu Sticky Behavior

| Element | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| **Mega Menu Dropdown** | Anchored to NavTop at `top: 64px` | Anchored to condensed NavTop at `top: 56px` | Hidden |
| **Z-Index** | `var(--z-dropdown)` | `var(--z-dropdown)` | N/A |
| **Max Height** | `60vh` with scroll | `70vh` with scroll | N/A |
| **Close Trigger** | Click outside / Escape / Focus loss | Tap outside / Escape / Tap close | N/A |

---

## 14. Anchor Navigation Responsive Behavior

| Viewport | Behavior |
|----------|----------|
| **Desktop (≥1024px)** | Horizontal tab bar, fixed height 52px. Sticky at `top: 112px` (below Search Pill + Category Filters). Animated indicator bar. |
| **Tablet (768–1023px)** | Same as desktop. Sticky at `top: 104px`. |
| **Mobile (<768px)** | Horizontally scrollable tabs (48px height). Sticky at `top: 48px` (below HeaderMobile). Scroll-snap tabs. Fade edge gradients. |

### 14.1 Anchor Navigation Sticky Behavior

| Element | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| **Sticky Position** | `top: 112px` (below Search Pill + Category Filters) | `top: 104px` | `top: 48px` (below HeaderMobile) |
| **Z-Index** | `calc(var(--z-sticky) - 1)` | `calc(var(--z-sticky) - 1)` | `calc(var(--z-sticky) - 1)` |
| **Shadow When Stuck** | `var(--anchor-nav-shadow)` | `var(--anchor-nav-shadow)` | `var(--anchor-nav-shadow)` |
| **Focus Padding** | `padding-top: 120px` on scroll target | `padding-top: 112px` | `padding-top: 56px` |

---

## 15. Breadcrumb Responsive Behavior

| Viewport | Behavior |
|----------|----------|
| **Desktop (≥1024px)** | Full breadcrumb path, all items visible. |
| **Tablet (768–1023px)** | Full breadcrumb path, all items visible. |
| **Mobile (<768px)** | Truncated: show Home + ellipsis + Parent + Current when > 3 items. Ellipsis has tooltip. |

---

## 17. Testing Matrix

| Device Category | Viewport | Test Scenarios |
|-----------------|----------|----------------|
| **Mobile Small** | 375×667 | iPhone SE, all pages, Search Pill, Mega Menu hidden, Anchor Nav scrollable, Breadcrumb truncated |
| **Mobile Large** | 428×926 | iPhone 15 Pro Max, same as above |
| **Tablet Portrait** | 768×1024 | iPad, Search Pill, Mega Menu accordion, Anchor Nav sticky, Breadcrumb full |
| **Tablet Landscape** | 1024×768 | iPad landscape, desktop-like but touch, Mega Menu click/hover |
| **Desktop Small** | 1280×720 | Laptop, Mega Menu full, Anchor Nav sticky, Breadcrumb full, Category Filters |
| **Desktop Large** | 1440×900 | Standard desktop, max-width containers, all navigation features |
| **Ultra-wide** | 1920×1080 | Wide monitor, max-width 1440px centered |

---

## 18. File References

- `docs/DESIGN_TOKENS.md` — Breakpoints, spacing, touch targets, safe areas, Mega Menu/Breadcrumb/Anchor Navigation tokens
- `docs/COMPONENT_SPECS.md` — Component responsive specs (MegaMenu 3.7, Breadcrumb 3.8, AnchorNavigation 3.9)
- `docs/PAGE_SPECS_HOMEPAGE.md` — Page-specific responsive
- `docs/PAGE_SPECS_EXPLORE.md` — Page-specific responsive
- `docs/PAGE_SPECS_PRODUCT_DETAIL.md` — Page-specific responsive
- `docs/PAGE_SPECS_CONTACT.md` — Page-specific responsive
- `AD-12` — Mobile-first UX, touch targets, safe areas
- `D16` — WCAG 2.2 AA (reduced motion, contrast)

---

## 20. Outstanding Owner Decisions

| Decision | Affected Area | Status |
|----------|---------------|--------|
| Dark mode implementation | 10 | **PENDING — PO to decide** |
| Print stylesheet priority | 11 | **PENDING — PO to decide** |
| Dynamic viewport unit support | 12 | **Implemented with fallbacks** |
| Mega Menu content mapping | 13 | **PENDING — PO to provide** |
| Anchor Navigation section hierarchy | 14 | **PENDING — PO to confirm** |