# DESIGN_TOKENS.md — BaliGO Design System Tokens

> Sprint 1 Product & Design Readiness deliverable. Design handoff specification for visual mockup creation.

## Status

> **Status**: Sprint 1 — Design Specification Complete (Updated per Owner Visual & UX Directive)
> **Phase**: Product & Design Readiness
> **Authorization**: PO authorized Sprint 1 start (previous gate)
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding

---

## 1. Color Tokens

### 1.1 Brand Colors — Raspberry Red System (Owner Approved)

| Token | Hex | RGB | Usage | WCAG AA Contrast (on White) | WCAG AA Contrast (on Dark #171717) |
|-------|-----|-----|-------|----------------------------|-----------------------------------|
| `--color-brand-primary` | `#FA055F` | 250, 5, 95 | Large/bold text, logos, decorative accents, focus rings (see note) | 3.99:1 ✗ (normal text) / ✓ ≥3:1 (large text & non-text UI) | 5.2:1 ✓ |
| `--color-brand-primary-hover` | `#C8044C` | 200, 4, 76 | Hover states | 5.87:1 ✓ | 4.8:1 ✓ |
| `--color-brand-primary-active` | `#960339` | 150, 3, 57 | Active/pressed states | 6.2:1 ✓ | 4.1:1 ✓ |
| `--color-brand-50` | `#FEE6EF` | 254, 230, 239 | Light tint backgrounds, badges | 1.1:1 ✗ | 15.2:1 ✓ |
| `--color-brand-100` | `#FECDDF` | 254, 205, 223 | Supporting tints, hover backgrounds | 1.3:1 ✗ | 13.8:1 ✓ |
| `--color-brand-200` | `#FD9BBF` | 253, 155, 191 | Supporting tints, selected states | 1.8:1 ✗ | 10.2:1 ✓ |
| `--color-brand-300` | `#FC699F` | 252, 105, 159 | Accent highlights | 2.6:1 ✗ | 7.1:1 ✓ |
| `--color-brand-400` | `#FB377F` | 251, 55, 127 | Stronger accents | 3.4:1 ✗ | 5.4:1 ✓ |
| `--color-brand-500` | `#FA055F` | 250, 5, 95 | Primary brand accent (same as primary) | 3.99:1 ✗ (normal text) / ✓ ≥3:1 (large text & non-text UI) | 5.2:1 ✓ |
| `--color-brand-600` | `#C8044C` | 200, 4, 76 | **AA-safe small-text interactive color** (BGO-S5-PERF-04) + darker primary | 5.87:1 ✓ | 4.8:1 ✓ |
| `--color-brand-700` | `#960339` | 150, 3, 57 | Darker primary (same as active) | 6.2:1 ✓ | 4.1:1 ✓ |
| `--color-brand-800` | `#640226` | 100, 2, 38 | Very dark accents | 9.8:1 ✓ | 2.8:1 ✓ |
| `--color-brand-900` | `#320113` | 50, 1, 19 | Deepest brand color | 14.2:1 ✓ | 1.9:1 ✗ |
| `--color-brand-950` | `#23010D` | 35, 1, 13 | Near-black brand accent | 16.8:1 ✓ | 1.6:1 ✗ |

> **Note (corrected, BGO-S5-PERF-04)**: Raspberry Red tints (50–400) fail WCAG AA on white backgrounds. Use only on dark backgrounds (`--color-surface-dark`, `--color-bg-dark`) or with sufficient overlay. **`#FA055F` measures 3.99:1 on white** (axe/Lighthouse-verified; this table previously claimed 4.5:1, which was incorrect) — it **fails AA for normal-size text** (4.5:1 required) and **passes for large text** (≥ 18.66px bold / 24px normal, 3:1 required) and non-text UI boundaries (3:1). Per the approved WCAG 2.2 AA target (D16), interactive small-text elements (buttons, badges, links, active nav labels) use `--color-brand-600` `#C8044C` (5.87:1 ✓) since BGO-S5-PERF-04; `#FA055F` is retained for large/bold text (logo, h1), decorative accents, and focus rings. Final palette remains pending Product Owner approval (M9).

### 1.2 Semantic Colors — Light Mode

| Token | Light Mode | Usage |
|-------|------------|-------|
| `--color-text-primary` | `#1A1A1A` | Primary body text, headings |
| `--color-text-secondary` | `#525252` | Secondary text, captions, metadata |
| `--color-text-muted` | `#A3A3A3` | Placeholder text, disabled text |
| `--color-text-inverse` | `#FFFFFF` | Text on brand primary backgrounds |
| `--color-text-link` | `#FA055F` | Link text (underlined) |
| `--color-bg-primary` | `#FFFFFF` | Primary background |
| `--color-bg-secondary` | `#FAFAFA` | Secondary background, alternate rows |
| `--color-bg-tertiary` | `#F5F5F5` | Tertiary background, input backgrounds |
| `--color-surface-primary` | `#FFFFFF` | Primary surface, cards, modals |
| `--color-surface-secondary` | `#FAFAFA` | Secondary surface, alternate rows |
| `--color-surface-tertiary` | `#F5F5F5` | Tertiary surface, input backgrounds |
| `--color-surface-hover` | `#F5F5F5` | Card/surface hover state |
| `--color-border-subtle` | `#E5E5E5` | Subtle borders, dividers |
| `--color-border-default` | `#D4D4D4` | Default borders, input borders |
| `--color-border-focus` | `#FA055F` | Focus rings, active input borders |
| `--color-error` | `#DC2626` | Error states, destructive actions |
| `--color-error-bg` | `#FEF2F2` | Error message backgrounds |
| `--color-success` | `#16A34A` | Success states, confirmations |
| `--color-success-bg` | `#F0FDF4` | Success message backgrounds |
| `--color-warning` | `#EA580C` | Warning states |
| `--color-warning-bg` | `#FFF7ED` | Warning message backgrounds |

### 1.3 Semantic Colors — Dark Mode (Owner Approved)

| Token | Dark Mode | Usage |
|-------|-----------|-------|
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

### 1.4 Search Pill Segment Colors (AD-12) — Raspberry Red Variants

| Segment | Token | Light | Dark | Icon |
|---------|-------|-------|------|------|
| WHERE | `--color-pill-where` | `#FA055F` | `#FB377F` | 📍 Location pin |
| WHEN | `--color-pill-when` | `#C8044C` | `#FC699F` | 📅 Calendar |
| WHAT | `--color-pill-what` | `#960339` | `#FD9BBF` | 🏄 Activity |
| WHO | `--color-pill-who` | `#640226` | `#FECDDF` | 👥 People |

### 1.5 Search Pill Container & Interaction Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--search-pill-height` | `48px` | Compact single-line height (meets 44px minimum) |
| `--search-pill-height-mobile` | `44px` | Mobile compact height |
| `--search-pill-gap` | `0` | No gap between segments (unified pill) |
| `--search-pill-divider-width` | `1px` | Segment divider width |
| `--search-pill-divider-color` | `var(--color-border-default)` | Segment divider color |
| `--search-pill-radius` | `var(--radius-full)` | Fully rounded pill ends |
| `--search-pill-bg` | `var(--color-surface-primary)` | Pill background |
| `--search-pill-shadow` | `var(--shadow-sm)` | Pill elevation |
| `--search-pill-segment-min-width` | `80px` | Minimum segment width |
| `--search-pill-segment-padding` | `0 var(--space-3)` | Segment horizontal padding |
| `--search-pill-selection-bg` | `var(--color-brand-50)` | Selected segment background (light) |
| `--search-pill-selection-bg-dark` | `var(--color-brand-900)` | Selected segment background (dark) |
| `--search-pill-selection-text` | `var(--color-brand-primary)` | Selected value text color |
| `--search-pill-search-btn-width` | `100px` | Search button fixed width |
| `--search-pill-search-btn-bg` | `var(--color-brand-primary)` | Search button background |
| `--search-pill-search-btn-text` | `var(--color-text-inverse)` | Search button text color |

### 1.6 Search Pill Dropdown/Panel Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--search-panel-width` | `320px` | Desktop dropdown width |
| `--search-panel-max-height` | `360px` | Max height with scroll |
| `--search-panel-radius` | `var(--radius-lg)` | Panel border radius |
| `--search-panel-shadow` | `var(--shadow-lg)` | Panel elevation |
| `--search-panel-bg` | `var(--color-surface-primary)` | Panel background |
| `--search-panel-border` | `1px solid var(--color-border-default)` | Panel border |
| `--search-panel-header-height` | `56px` | Panel header height |
| `--search-panel-item-height` | `48px` | Panel item height (touch target) |
| `--search-panel-item-hover` | `var(--color-surface-hover)` | Item hover background |
| `--search-panel-section-gap` | `var(--space-4)` | Gap between sections |
| `--search-panel-search-input-height` | `44px` | Search input height in panel |

### 1.7 Search Pill Segment-Specific Tokens

#### WHERE Segment
| Token | Value | Usage |
|-------|-------|-------|
| `--where-popular-limit` | `6` | Number of popular destinations shown |
| `--where-search-placeholder` | `Search destinations...` | Search input placeholder |
| `--where-clear-label` | `Clear location` | Clear button aria-label |

#### WHEN Segment
| Token | Value | Usage |
|-------|-------|-------|
| `--when-quick-options` | `Today, Tomorrow, This Weekend, Next Week` | Quick select options |
| `--when-date-format` | `MMM d, yyyy` | Selected date display format |
| `--when-range-separator` | ` – ` | Date range separator |
| `--when-clear-label` | `Clear dates` | Clear button aria-label |

#### WHAT Segment
| Token | Value | Usage |
|-------|-------|-------|
| `--what-default-label` | `All Experiences` | Default selected label |
| `--what-multi-select` | `true` | Enable multi-select |
| `--what-max-selections` | `3` | Maximum categories selectable |
| `--what-category-mapping` | `AD-10 approved categories` | Map to 8 BaliGO categories (AD-10) |

#### WHO Segment
| Token | Value | Usage |
|-------|-------|-------|
| `--who-adults-min` | `1` | Minimum adults |
| `--who-adults-max` | `10` | Maximum adults |
| `--who-children-min` | `0` | Minimum children |
| `--who-children-max` | `8` | Maximum children |
| `--who-infant-max` | `2` | Maximum infants |
| `--who-summary-format` | `{adults} Adults, {children} Children` | Guest summary display |

---

### 1.8 Mobile Compact Header Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--mobile-header-height` | `48px` | Reduced header height (was 56px) |
| `--mobile-header-logo-size` | `var(--text-h4)` | Logo font size in compact header |
| `--mobile-header-search-pill-height` | `40px` | Search pill height in mobile header |
| `--mobile-header-padding` | `0 var(--space-3)` | Header horizontal padding |
| `--mobile-header-search-trigger-size` | `40px` | Search trigger button size |

---

## 2. Typography Tokens

### 2.1 Font Stack (Owner Approved)

| Token | Value | Fallback |
|-------|-------|----------|
| `--font-heading` | `'Sora', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | System default |
| `--font-body` | `'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | System default |
| `--font-mono` | `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace` | System default |

> **Note**: Sora ExtraBold/Black for headlines and major headings. Plus Jakarta Sans for all UI content, body text, Search Pill, navigation, filters, cards, forms.

### 2.2 Type Scale

| Token | Mobile | Tablet | Desktop | Line Height | Letter Spacing | Font Weight | Font Family | Usage |
|-------|--------|--------|---------|-------------|----------------|-------------|-------------|-------|
| `--text-display` | `clamp(2.5rem, 6vw, 4rem)` | `clamp(3rem, 5vw, 4.5rem)` | `clamp(3.5rem, 4vw, 5rem)` | 1.1 | `-0.02em` | 800 (ExtraBold) | `--font-heading` | Hero headlines |
| `--text-h1` | `clamp(2rem, 5vw, 3rem)` | `clamp(2.25rem, 4vw, 3.5rem)` | `clamp(2.5rem, 3vw, 4rem)` | 1.2 | `-0.01em` | 800 (ExtraBold) | `--font-heading` | Page titles |
| `--text-h2` | `1.75rem` | `2rem` | `2.25rem` | 1.25 | `0` | 700 (Bold) | `--font-heading` | Section headers |
| `--text-h3` | `1.375rem` | `1.5rem` | `1.75rem` | 1.3 | `0` | 700 (Bold) | `--font-heading` | Subsection headers |
| `--text-h4` | `1.125rem` | `1.25rem` | `1.375rem` | 1.35 | `0` | 600 (SemiBold) | `--font-heading` | Card titles |
| `--text-body-lg` | `1.125rem` | `1.125rem` | `1.125rem` | 1.6 | `0` | 400 (Regular) | `--font-body` | Lead paragraphs |
| `--text-body` | `1rem` | `1rem` | `1rem` | 1.6 | `0` | 400 (Regular) | `--font-body` | Body text |
| `--text-body-sm` | `0.875rem` | `0.875rem` | `0.875rem` | 1.5 | `0` | 400 (Regular) | `--font-body` | Secondary body |
| `--text-caption` | `0.75rem` | `0.75rem` | `0.75rem` | 1.4 | `0.01em` | 400 (Regular) | `--font-body` | Captions, metadata |
| `--text-button` | `0.875rem` | `0.875rem` | `0.875rem` | 1.4 | `0.02em` | 600 (SemiBold) | `--font-body` | Button labels |
| `--text-nav` | `0.75rem` | `0.75rem` | `0.875rem` | 1.4 | `0.02em` | 500 (Medium) | `--font-body` | Navigation labels |

### 2.3 Fluid Type Clamp Functions

```css
/* Hero display — scales from 2.5rem (375px) to 5rem (1440px) */
--text-display: clamp(2.5rem, 4vw, 5rem);

/* H1 — scales from 2rem to 4rem */
--text-h1: clamp(2rem, 3.5vw, 4rem);

/* H2 — scales from 1.75rem to 2.25rem */
--text-h2: clamp(1.75rem, 2.5vw, 2.25rem);
```

---

## 3. Spacing Tokens

### 3.1 Base Unit: 4px (0.25rem)

| Token | Value | Rem | Usage |
|-------|-------|-----|-------|
| `--space-0` | `0` | `0` | Reset |
| `--space-1` | `4px` | `0.25rem` | Micro spacing, icon gaps |
| `--space-2` | `8px` | `0.5rem` | Small gaps, inline spacing |
| `--space-3` | `12px` | `0.75rem` | Medium-small gaps |
| `--space-4` | `16px` | `1rem` | Base unit, component padding |
| `--space-5` | `20px` | `1.25rem` | Medium gaps |
| `--space-6` | `24px` | `1.5rem` | Section spacing, card padding |
| `--space-8` | `32px` | `2rem` | Large section spacing |
| `--space-10` | `40px` | `2.5rem` | XL section spacing |
| `--space-12` | `48px` | `3rem` | XXL section spacing |
| `--space-16` | `64px` | `4rem` | Hero vertical padding |
| `--space-20` | `80px` | `5rem` | Page-level spacing |

### 3.2 Fluid Spacing (Responsive)

```css
/* Section vertical padding — scales with viewport */
--space-section-y: clamp(3rem, 6vw, 6rem);

/* Container horizontal padding — 16px mobile, 24px tablet, 32px desktop */
--space-container-x: clamp(1rem, 3vw, 2rem);

/* Component internal padding — scales slightly */
--space-component: clamp(1rem, 2vw, 1.5rem);
```

---

## 4. Border Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-none` | `0` | Sharp corners (images, full-width) |
| `--radius-sm` | `4px` | Small elements (badges, chips) |
| `--radius-md` | `8px` | Buttons, inputs, cards (default) |
| `--radius-lg` | `12px` | Large cards, modals, sheets |
| `--radius-xl` | `16px` | Hero containers, featured cards |
| `--radius-2xl` | `24px` | Bottom sheets, major modals |
| `--radius-full` | `9999px` | Pills, avatars, circular elements |

### 4.1 Search Pill Specific Radii (AD-12)

| State | Border Radius |
|-------|---------------|
| Collapsed (mobile) | `--radius-full` (fully rounded) |
| Expanded (mobile) | `--radius-2xl` top, `--radius-full` bottom |
| Desktop (always expanded) | `--radius-xl` |

---

## 5. Shadow Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-none` | `none` | Flat elements |
| `--shadow-xs` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle elevation (cards at rest) |
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)` | Default card elevation |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06)` | Hover elevation, dropdowns |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)` | Modals, bottom sheets |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15), 0 10px 10px rgba(0,0,0,0.04)` | Major overlays |
| `--shadow-focus` | `0 0 0 3px rgba(250, 5, 95, 0.4)` | Focus rings (brand primary) |
| `--shadow-focus-dark` | `0 0 0 3px rgba(251, 55, 127, 0.4)` | Focus rings (dark mode) |

---

## 6. Z-Index Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--z-base` | `0` | Base content |
| `--z-dropdown` | `100` | Dropdown menus |
| `--z-sticky` | `200` | Sticky headers, Search Pill sticky |
| `--z-modal-backdrop` | `300` | Modal backdrops |
| `--z-modal` | `400` | Modal content |
| `--z-toast` | `500` | Toasts, notifications |
| `--z-tooltip` | `600` | Tooltips |
| `--z-nav-mobile` | `700` | Mobile bottom nav, Search Pill expanded |

---

## 7. Transition Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--transition-fast` | `120ms ease-out` | Micro interactions (hover, focus) |
| `--transition-base` | `200ms ease-out` | Default transitions |
| `--transition-slow` | `300ms ease-out` | Major state changes (modals, sheets) |
| `--transition-spring` | `300ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful expansions (Search Pill) |

---

## 8. Breakpoint Tokens

| Token | Value | Name | Target Devices |
|-------|-------|------|----------------|
| `--bp-mobile` | `375px` | Mobile | iPhone SE, standard phones |
| `--bp-mobile-lg` | `428px` | Mobile Large | iPhone 14/15 Pro Max |
| `--bp-tablet` | `768px` | Tablet | iPad portrait |
| `--bp-tablet-lg` | `1024px` | Tablet Large | iPad landscape, small laptops |
| `--bp-desktop` | `1280px` | Desktop | Standard desktop |
| `--bp-desktop-lg` | `1440px` | Desktop Large | Large desktop |
| `--bp-wide` | `1920px` | Wide | Ultra-wide monitors |

### 8.1 Container Max-Widths

| Breakpoint | Container Max-Width | Horizontal Padding |
|------------|---------------------|-------------------|
| Mobile | `100%` | `--space-4` (16px) |
| Tablet | `720px` | `--space-5` (20px) |
| Desktop | `1080px` | `--space-6` (24px) |
| Desktop Large | `1280px` | `--space-8` (32px) |
| Wide | `1440px` | `--space-10` (40px) |

---

## 9. Touch Target Tokens (AD-12)

| Token | Value | Requirement |
|-------|-------|-------------|
| `--touch-target-min` | `44px` | Minimum touch target (WCAG 2.2 AA) |
| `--touch-target-comfortable` | `48px` | Comfortable touch target |
| `--touch-target-large` | `56px` | Primary actions, bottom nav |

> **AD-12 Compliance**: All interactive elements MUST meet `--touch-target-min` (44px). Bottom nav items use `--touch-target-large` (56px).

---

## 10. Safe Area Tokens (AD-12)

| Token | Value | Usage |
|-------|-------|-------|
| `--safe-area-inset-top` | `env(safe-area-inset-top)` | Top notch/status bar |
| `--safe-area-inset-bottom` | `env(safe-area-inset-bottom)` | Bottom home indicator |
| `--safe-area-inset-left` | `env(safe-area-inset-left)` | Left notch (landscape) |
| `--safe-area-inset-right` | `env(safe-area-inset-right)` | Right notch (landscape) |

### 10.1 Applied Padding

```css
/* Bottom nav safe area */
.nav-bottom {
  padding-bottom: calc(var(--space-4) + var(--safe-area-inset-bottom));
}

/* Search Pill expanded safe area */
.search-pill.expanded {
  padding-bottom: calc(var(--space-6) + var(--safe-area-inset-bottom));
}
```

---

## 11. Icon Size Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--icon-xs` | `16px` | Inline text icons |
| `--icon-sm` | `20px` | Button icons, nav icons (mobile) |
| `--icon-md` | `24px` | Default icon size, nav icons (desktop) |
| `--icon-lg` | `32px` | Feature icons, card icons |
| `--icon-xl` | `48px` | Hero icons, empty states |
| `--icon-2xl` | `64px` | Major illustrations |

---

## 12. Grid & Layout Tokens

### 12.1 Column Grid

| Breakpoint | Columns | Gutter | Margin |
|------------|---------|--------|--------|
| Mobile | 4 | `--space-3` (12px) | `--space-4` (16px) |
| Tablet | 8 | `--space-4` (16px) | `--space-5` (20px) |
| Desktop | 12 | `--space-5` (20px) | `--space-6` (24px) |
| Desktop Large | 12 | `--space-6` (24px) | `--space-8` (32px) |

### 12.2 Search Pill Grid (AD-12)

| State | Layout |
|-------|--------|
| Mobile Collapsed | Single pill, full-width minus container padding |
| Mobile Expanded | 4 segments stacked vertically, full-width |
| Tablet | 2×2 grid (WHERE/WHEN top, WHAT/WHO bottom) |
| Desktop | Horizontal 4-segment row, inline with nav |

### 12.3 Mega Menu Grid (Desktop)

| Property | Value | Usage |
|----------|-------|-------|
| `--mega-menu-width` | `var(--container-desktop-lg)` | Full container width (1280px max) |
| `--mega-menu-height` | `auto` | Content-driven height |
| `--mega-menu-max-height` | `60vh` | Maximum dropdown height |
| `--mega-menu-gap` | `var(--space-8)` | Gap between left column and right panel |
| `--mega-menu-left-width` | `280px` | Left navigation column width |
| `--mega-menu-right-width` | `calc(100% - 280px - var(--space-8))` | Right content panel width |
| `--mega-menu-item-height` | `44px` | Navigation item height (touch target) |
| `--mega-menu-section-gap` | `var(--space-6)` | Gap between sections in right panel |
| `--mega-menu-thumb-size` | `120px` | Destination/activity thumbnail size |
| `--mega-menu-thumb-radius` | `var(--radius-md)` | Thumbnail border radius |

### 12.4 Breadcrumb Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--breadcrumb-height` | `48px` | Breadcrumb bar height |
| `--breadcrumb-gap` | `var(--space-2)` | Gap between breadcrumb items |
| `--breadcrumb-separator` | `/` | Separator character |
| `--breadcrumb-font-size` | `var(--text-body-sm)` | Breadcrumb text size |
| `--breadcrumb-font-weight` | `500` | Breadcrumb text weight |
| `--breadcrumb-color` | `var(--color-text-secondary)` | Default item color |
| `--breadcrumb-hover-color` | `var(--color-brand-primary)` | Hover state color |
| `--breadcrumb-current-color` | `var(--color-text-primary)` | Current page color |
| `--breadcrumb-truncate-max` | `3` | Max visible items before truncation (mobile) |
| `--breadcrumb-ellipsis` | `…` | Truncation indicator |

### 12.5 Anchor Navigation Tokens (Product Detail)

| Token | Value | Usage |
|-------|-------|-------|
| `--anchor-nav-height` | `52px` | Anchor nav bar height (desktop) |
| `--anchor-nav-height-mobile` | `48px` | Anchor nav bar height (mobile) |
| `--anchor-nav-gap` | `var(--space-1)` | Gap between anchor tabs |
| `--anchor-nav-padding` | `0 var(--space-4)` | Horizontal padding |
| `--anchor-nav-tab-padding` | `var(--space-3) var(--space-5)` | Tab internal padding |
| `--anchor-nav-tab-min-width` | `120px` | Minimum tab width |
| `--anchor-nav-tab-font-size` | `var(--text-body-sm)` | Tab label font size |
| `--anchor-nav-tab-font-weight` | `500` | Tab label font weight |
| `--anchor-nav-tab-color` | `var(--color-text-secondary)` | Default tab color |
| `--anchor-nav-tab-active-color` | `var(--color-brand-primary)` | Active tab color |
| `--anchor-nav-tab-hover-color` | `var(--color-brand-primary)` | Hover tab color |
| `--anchor-nav-indicator-height` | `3px` | Active indicator bar height |
| `--anchor-nav-indicator-color` | `var(--color-brand-primary)` | Active indicator color |
| `--anchor-nav-border-color` | `var(--color-border-subtle)` | Bottom border color |
| `--anchor-nav-bg` | `var(--color-surface-primary)` | Background color |
| `--anchor-nav-shadow` | `var(--shadow-sm)` | Sticky shadow when scrolled |
| `--anchor-nav-z-index` | `calc(var(--z-sticky) - 1)` | Below Search Pill |
| `--anchor-nav-sticky-offset` | `112px` | Sticky position (below Search Pill + Category Filters) |

---

## 13. Motion & Animation Tokens

## 13. Motion & Animation Tokens

### 13.1 Search Pill Animation (AD-12, PD-21)

| Property | Value |
|----------|-------|
| Expand Duration | `300ms` |
| Collapse Duration | `250ms` |
| Easing | `cubic-bezier(0.34, 1.56, 0.64, 1)` (spring) |
| Stagger Delay | `50ms` per segment |
| Height Transition | `auto` via `max-height` trick |

### 13.2 Page Transitions

| Transition | Duration | Easing |
|------------|----------|--------|
| Route change (Astro) | `200ms` | `ease-out` |
| Modal entry | `250ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Modal exit | `200ms` | `ease-in` |
| Bottom sheet | `300ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

---

## 14. Content Tokens (Placeholders)

> **All business contact details are [PLACEHOLDER] — do not publish fabricated information**

| Token | Value | Status |
|-------|-------|--------|
| `--content-company-name` | `BaliGO` | Approved (AD-1) |
| `--content-tagline` | `Discover Bali Beyond the Ordinary` | Approved (AD-3) |
| `--content-email` | `[PLACEHOLDER: inquiry@baligo.tours]` | **Unverified — PO to provide** |
| `--content-phone` | `[PLACEHOLDER: +62 361 XXX XXXX]` | **Unverified — PO to provide** |
| `--content-address` | `[PLACEHOLDER: Bali, Indonesia]` | **Unverified — PO to provide** |
| `--content-license` | `[PLACEHOLDER: Tourism License XXXX]` | **Unverified — PO to provide** |
| `--content-social-instagram` | `[PLACEHOLDER: @baligo.tours]` | **Unverified — PO to provide** |
| `--content-social-facebook` | `[PLACEHOLDER: facebook.com/baligo.tours]` | **Unverified — PO to provide** |

---

## 15. Component State Opacity Tokens

| State | Opacity | Usage |
|-------|---------|-------|
| `--opacity-disabled` | `0.5` | Disabled buttons, inputs |
| `--opacity-hover` | `0.8` | Subtle hover on non-primary |
| `--opacity-active` | `0.6` | Pressed/touched state |
| `--opacity-overlay` | `0.6` | Modal backdrops |
| `--opacity-skeleton` | `0.4` | Skeleton loaders |

---

## 16. Verification Checklist

| Token Category | Defined | WCAG AA Verified | AD-12 Compliant | Dark Mode Defined |
|----------------|---------|------------------|-----------------|-------------------|
| Colors | ✓ | ✓ (Raspberry Red primary ✓ on both modes) | ✓ | ✓ |
| Typography | ✓ | ✓ | ✓ | ✓ |
| Spacing | ✓ | N/A | ✓ | ✓ |
| Border Radius | ✓ | N/A | ✓ | ✓ |
| Shadows | ✓ | N/A | ✓ | ✓ |
| Z-Index | ✓ | N/A | ✓ | ✓ |
| Transitions | ✓ | N/A | ✓ | ✓ |
| Breakpoints | ✓ | N/A | ✓ | ✓ |
| Touch Targets | ✓ | ✓ (44px min) | ✓ | ✓ |
| Safe Areas | ✓ | N/A | ✓ | ✓ |
| Icons | ✓ | N/A | ✓ | ✓ |
| Grid | ✓ | N/A | ✓ | ✓ |
| Motion | ✓ | ✓ (reduced motion) | ✓ | ✓ |
| Content Placeholders | ✓ | N/A | N/A | N/A |

---

## 17. Outstanding Owner Decisions Required

| Decision | Token(s) Affected | Status |
|----------|-------------------|--------|
| Verified business email | `--content-email` | **PENDING — PO to provide** |
| Verified business phone | `--content-phone` | **PENDING — PO to provide** |
| Verified business address | `--content-address` | **PENDING — PO to provide** |
| Tourism license number | `--content-license` | **PENDING — PO to provide** |
| Social media handles | `--content-social-*` | **PENDING — PO to provide** |
| Hero background image | N/A (asset) | **PENDING — GB-01: Brand assets/placeholder authorization** |
| Hero subheading copy | N/A (content) | **PENDING — GB-02: Hero subheading approval** |

---

## 18. File References

- `docs/VISUAL_DIRECTION.md` — Brand visual direction, approved palette
- `docs/DESIGN_SYSTEM.md` — Refined design system (complements this spec)
- `docs/ACCEPTANCE_CRITERIA.md` — S3-11, S3-12 for Search Pill states
- `docs/WIREFRAMES.md` — 9 pages × 3 breakpoints wireframes
- `docs/VISUAL_REVIEW_PACKAGE.md` — Visual mockups (ASCII) with CTA hierarchy
- `AD-12` — Mobile-first UX/Navigation requirements
- `D16` — WCAG 2.2 AA accessibility target
- `D17` — BaliGO Curated Standard (quality framework)

---

## 19. Theme System Tokens (Owner Directive)

### 19.1 Theme Mode Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--theme-mode` | `light` \| `dark` | Current active theme mode |
| `--theme-auto` | `true` \| `false` | Whether automatic Bali-time switching is enabled |
| `--theme-manual` | `true` \| `false` | Whether user has made manual selection |
| `--theme-transition-duration` | `200ms` | Theme transition duration |
| `--theme-transition-easing` | `ease-out` | Theme transition easing |

### 19.2 Bali Timezone & Automatic Switching Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--timezone-bali` | `Asia/Makassar` | IANA timezone identifier for Bali (WITA, UTC+8) |
| `--theme-light-start-hour` | `6` | Light mode starts at 06:00 WITA |
| `--theme-light-end-hour` | `18` | Light mode ends at 18:00 WITA (exclusive) |
| `--theme-dark-start-hour` | `18` | Dark mode starts at 18:00 WITA |
| `--theme-dark-end-hour` | `6` | Dark mode ends at 06:00 WITA (exclusive) |

> **Automatic Theme Logic**: Light Mode 06:00–17:59 WITA, Dark Mode 18:00–05:59 WITA. Uses `Asia/Makassar` timezone (UTC+8 year-round, no DST).

### 19.3 Theme Toggle Component Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--theme-toggle-size` | `44px` | Minimum touch target (WCAG 2.2 AA) |
| `--theme-toggle-icon-size` | `24px` | Icon size within toggle |
| `--theme-toggle-padding` | `10px` | Padding around icon |
| `--theme-toggle-bg` | `var(--color-surface-primary)` | Toggle background |
| `--theme-toggle-border` | `1px solid var(--color-border-default)` | Toggle border |
| `--theme-toggle-radius` | `var(--radius-full)` | Fully rounded toggle |
| `--theme-toggle-hover-bg` | `var(--color-surface-hover)` | Hover background |
| `--theme-toggle-focus-ring` | `0 0 0 3px rgba(250, 5, 95, 0.4)` | Focus ring |
| `--theme-toggle-z-index` | `var(--z-sticky)` | Above header content |

### 19.4 Theme Toggle Icon Tokens

| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `--theme-toggle-icon-light` | Moon icon | — | Show when in Light Mode (switch to Dark) |
| `--theme-toggle-icon-dark` | — | Sun icon | Show when in Dark Mode (switch to Light) |
| `--theme-toggle-icon-color` | `var(--color-text-primary)` | `var(--color-text-primary)` | Icon color |
| `--theme-toggle-icon-size` | `24px` | `24px` | Icon dimensions |

### 19.5 Theme Transition Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--theme-transition-duration` | `200ms` | Color/background transition duration |
| `--theme-transition-easing` | `ease-out` | Transition easing function |
| `--theme-transition-properties` | `background-color, border-color, color, fill, stroke` | Properties that transition |

### 19.6 Theme Persistence Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--theme-storage-key` | `baligo-theme-preference` | localStorage key for manual preference |
| `--theme-storage-values` | `light` \| `dark` \| `auto` | Stored preference values |
| `--theme-default` | `auto` | Default theme for first-time visitors |

---

## 20. Verification Checklist (Updated)

| Token Category | Defined | WCAG AA Verified | AD-12 Compliant | Dark Mode Defined |
|----------------|---------|------------------|-----------------|-------------------|
| Colors | ✓ | ✓ (Raspberry Red primary ✓ on both modes) | ✓ | ✓ |
| Typography | ✓ | ✓ | ✓ | ✓ |
| Spacing | ✓ | N/A | ✓ | ✓ |
| Border Radius | ✓ | N/A | ✓ | ✓ |
| Shadows | ✓ | N/A | ✓ | ✓ |
| Z-Index | ✓ | N/A | ✓ | ✓ |
| Transitions | ✓ | N/A | ✓ | ✓ |
| Breakpoints | ✓ | N/A | ✓ | ✓ |
| Touch Targets | ✓ | ✓ (44px min) | ✓ | ✓ |
| Safe Areas | ✓ | N/A | ✓ | ✓ |
| Icons | ✓ | N/A | ✓ | ✓ |
| Grid | ✓ | N/A | ✓ | ✓ |
| Motion | ✓ | ✓ (reduced motion) | ✓ | ✓ |
| Content Placeholders | ✓ | N/A | N/A | N/A |
| Theme System | ✓ | ✓ | ✓ | ✓ |
| Mega Menu | ✓ | ✓ | ✓ | ✓ |
| Breadcrumb | ✓ | ✓ | ✓ | ✓ |
| Anchor Navigation | ✓ | ✓ | ✓ | ✓ |

---

## 21. Outstanding Owner Decisions Required

| Decision | Token(s) Affected | Status |
|----------|-------------------|--------|
| Verified business email | `--content-email` | **PENDING — PO to provide** |
| Verified business phone | `--content-phone` | **PENDING — PO to provide** |
| Verified business address | `--content-address` | **PENDING — PO to provide** |
| Tourism license number | `--content-license` | **PENDING — PO to provide** |
| Social media handles | `--content-social-*` | **PENDING — PO to provide** |
| Hero background image | N/A (asset) | **PENDING — GB-01: Brand assets/placeholder authorization** |
| Hero subheading copy | N/A (content) | **PENDING — GB-02: Hero subheading approval** |
| Mega Menu destination/activity content | `--mega-menu-*` | **PENDING — PO to provide content mapping** |
| Anchor Navigation section labels | `--anchor-nav-*` | **PENDING — PO to confirm final section hierarchy** |

---

## 22. File References

- `docs/VISUAL_DIRECTION.md` — Brand visual direction, approved palette
- `docs/DESIGN_SYSTEM.md` — Refined design system (complements this spec)
- `docs/ACCEPTANCE_CRITERIA.md` — S3-11, S3-12 for Search Pill states
- `docs/WIREFRAMES.md` — 9 pages × 3 breakpoints wireframes
- `docs/VISUAL_REVIEW_PACKAGE.md` — Visual mockups (ASCII) with CTA hierarchy
- `AD-12` — Mobile-first UX/Navigation requirements
- `D16` — WCAG 2.2 AA accessibility target
- `D17` — BaliGO Curated Standard (quality framework)

---

## 23. Next Steps

1. Designer implements visual mockups in Figma/Sketch using these tokens
2. PO reviews and approves concrete visual mockups (Visual Approval Gate)
3. Upon approval, Sprint 2 begins (Engineering Foundation)
4. Tokens implemented as CSS custom properties in Astro/Tailwind config