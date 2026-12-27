# ACCESSIBILITY_ANNOTATIONS.md — WCAG 2.2 AA Accessibility Annotations

> Sprint 1 Product & Design Readiness deliverable. Comprehensive accessibility annotations for all pages and components per WCAG 2.2 AA (D16 approved).

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Standard**: WCAG 2.2 Level AA (D16 approved)
> **Dependencies**: `docs/DESIGN_TOKENS.md`, `docs/COMPONENT_SPECS.md`, `docs/RESPONSIVE_BEHAVIOR.md`, all `PAGE_SPECS_*.md`
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding

---

## 1. Conformance Statement

| Property | Value |
|----------|-------|
| **Standard** | WCAG 2.2 Level AA |
| **Scope** | All 4 core pages: Homepage, Explore, Product Detail, Contact |
| **Components** | 17 reusable components + page-specific patterns |
| **Testing Target** | Automated (axe-core) + Manual (keyboard, screen reader, zoom) |
| **Conformance Claim** | Target: Full conformance at launch (Sprint 6) |

---

## 2. Principle 1: Perceivable

### 2.1 Text Alternatives (1.1.1)

| Element | Annotation | Implementation |
|---------|------------|----------------|
| **Hero Images** | Descriptive `alt` conveying mood + key visual | `alt="Bali rice terraces at sunrise with Mount Agung in background"` |
| **Tour Card Images** | Tour name + location | `alt="Sunrise Trek Mount Batur — Ubud, Bali"` |
| **Gallery Images** | Specific view description | `alt="Summit view at sunrise showing volcanic crater"` |
| **Thumbnails** | Decorative | `alt=""` + `aria-hidden="true"` |
| **Category Icons** | Decorative (text label adjacent) | `aria-hidden="true"` |
| **UI Icons** (nav, buttons) | Decorative | `aria-hidden="true"` |
| **Status Icons** (badges, error) | Meaning conveyed in text | `aria-hidden="true"` |
| **Logo** | `alt="BaliGO — Destination & Hospitality"` | SVG with `<title>` |

### 2.2 Time-based Media (1.2.1–1.2.5)

> **Not Applicable** — No audio/video content in MVP.

### 2.3 Adaptable (1.3.1–1.3.6)

#### 1.3.1 Info and Relationships

| Pattern | Annotation |
|---------|------------|
| **Page Structure** | `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`, `<section>`, `<article>` |
| **Headings** | h1 (page title), h2 (major sections), h3 (subsections), h4 (cards) — logical hierarchy |
| **Forms** | `<fieldset>` + `<legend>` for groups, `<label for="id">` for all inputs, `aria-describedby` for errors/helpers |
| **Tables** | Not used in MVP |
| **Lists** | `<ul>`/`<ol>` for navigation, highlights, includes/excludes, itinerary |
| **Search Pill** | `<form role="search" aria-label="Global tour search">`, each segment as `<button role="combobox" aria-expanded="false" aria-controls="panel-{segment}" aria-haspopup="dialog">`, panels as `<div role="dialog" aria-modal="true" aria-labelledby="panel-title">` |
| **Accordions/Tabs** | Native `<details>`/`<summary>` or `role="tablist"` + `role="tabpanel"` with `aria-labelledby` |
| **Mega Menu** | `<nav aria-label="Main navigation">` with `<ul role="menu">`, triggers as `<button aria-expanded="false" aria-controls="mega-menu-panel">`, panels with `role="menu"` + `role="menuitem"` |
| **Breadcrumb** | `<nav aria-label="Breadcrumb">` with `<ol>`, items as `<li>` + `<a>`, current page as `<span aria-current="page">` |
| **Anchor Navigation** | `<nav aria-label="Tour sections">` with `<ul role="tablist">`, tabs as `<button role="tab" aria-selected="false" aria-controls="panel-{id}">`, panels as `<div role="tabpanel" aria-labelledby="tab-{id}">` |

#### 1.3.2 Meaningful Sequence

| Page | Reading Order |
|------|---------------|
| **Homepage** | Hero → Search Pill → Discovery → Trust Signals → Footer |
| **Explore** | Breadcrumb → Search Pill → Toolbar → Tour Grid (row-major) → Load More → Footer |
| **Product Detail** | Breadcrumb → Gallery → Title/Meta → Anchor Navigation → Content → Sidebar/CTA → Related → Footer |
| **Contact** | Breadcrumb → Demo Banner → Form → Contact Info → FAQ → Footer |

#### 1.3.3 Sensory Characteristics

| Requirement | Implementation |
|-------------|----------------|
| **No shape/color/position only** | All instructions use text: "Select a date from the WHEN dropdown" not "Click the blue button" |
| **Color not sole indicator** | Error: icon + text + border. Active: underline + color. Required: asterisk + "required" text. |

#### 1.3.4 Orientation

| Requirement | Implementation |
|-------------|----------------|
| **Portrait/Landscape** | No orientation lock. All layouts responsive (see RESPONSIVE_BEHAVIOR.md) |

#### 1.3.5 Identify Input Purpose

| Field | `autocomplete` Value |
|-------|---------------------|
| Name | `name` |
| Email | `email` |
| Tour Interest | `off` (custom) |
| Message | `off` (custom) |

#### 1.3.6 Identify Purpose

> **Future**: Landmark regions, ARIA landmarks for UI components.

### 2.4 Distinguishable (1.4.1–1.4.13)

#### 1.4.1 Use of Color

| Element | Color + Alternative |
|---------|---------------------|
| **Active Nav** | Color + underline (`text-decoration: underline`) |
| **Error State** | Red border + error icon + error text |
| **Required Fields** | Red asterisk + "(required)" text |
| **Disabled Buttons** | Muted + `aria-disabled` + tooltip |
| **Focus** | 3px brand primary ring (not color-only) |

#### 1.4.3 Contrast (Minimum) — 4.5:1

| Element | Foreground | Background | Ratio | Status |
|---------|------------|------------|-------|--------|
| **Body Text** | `--color-text-primary` (#1A1A2E) | `--color-surface-primary` (#FFFFFF) | 12.6:1 | ✓ |
| **Secondary Text** | `--color-text-secondary` (#4A4A6A) | `--color-surface-primary` | 7.2:1 | ✓ |
| **Muted Text** | `--color-text-muted` (#6B6B8A) | `--color-surface-primary` | 4.8:1 | ✓ |
| **Primary Button** | `--color-text-inverse` (#FFFFFF) | `--color-brand-primary` (#006D5B) | 4.8:1 | ✓ |
| **Secondary Button** | `--color-brand-primary` | `--color-surface-primary` | 4.8:1 | ✓ |
| **Disabled Button** | `--color-text-muted` | `--color-border-default` | 3.2:1 | ✓ (disabled exception) |
| **Input Border** | `--color-border-default` | `--color-surface-primary` | 3.1:1 | ✓ (3:1 for UI components) |
| **Focus Ring** | `--color-brand-primary` | `--color-surface-primary` | 4.8:1 | ✓ |
| **Brand Secondary** | `--color-brand-secondary` (#E8A838) | `--color-surface-dark` (#1A1A2E) | 9.8:1 | ✓ |
| **Brand Secondary on White** | `--color-brand-secondary` | `#FFFFFF` | 2.1:1 | ✗ — **Restricted to dark backgrounds only** |
| **Error Text** | `--color-error` (#C0392B) | `--color-surface-primary` | 5.2:1 | ✓ |
| **Placeholder** | `--color-text-muted` | `--color-surface-primary` | 4.8:1 | ✓ |

#### 1.4.4 Resize Text — 200% Zoom

| Test | Result |
|------|--------|
| **Text only zoom 200%** | No horizontal scroll at 320px width. All content readable. |
| **Page zoom 200%** | Layout adapts (fluid type, responsive grid). No loss of function. |
| **Mobile viewport 320px** | Single column layouts, no horizontal scroll. |

#### 1.4.5 Images of Text

| Requirement | Implementation |
|-------------|----------------|
| **No images of text** | All text is real text. Logos: SVG with text. |

#### 1.4.10 Reflow

| Viewport | Behavior |
|----------|----------|
| **320×256** (mobile) | Single column, no horizontal scroll |
| **256×320** (landscape mobile) | Single column, no horizontal scroll |
| **1280×1024** (desktop) | Multi-column within container max-width |

#### 1.4.11 Non-text Contrast — 3:1

| Element | Contrast | Status |
|---------|----------|--------|
| **Button Borders** | 3.1:1 | ✓ |
| **Input Borders** | 3.1:1 | ✓ |
| **Focus Rings** | 4.8:1 | ✓ |
| **Icons (interactive)** | 4.5:1 | ✓ |
| **Divider Lines** | 3.1:1 | ✓ |
| **Tooltip Borders** | 3.1:1 | ✓ |

#### 1.4.12 Text Spacing

| Property | Value | Test |
|----------|-------|------|
| **Line Height** | ≥ 1.5 | `var(--text-body)` = 1.6 ✓ |
| **Paragraph Spacing** | ≥ 2× line height | `margin-block: 1.5em` ✓ |
| **Letter Spacing** | ≥ 0.12× font size | Body: 0, Caption: 0.01em ✓ |
| **Word Spacing** | ≥ 0.16× font size | Default ✓ |

#### 1.4.13 Content on Hover/Focus

| Component | Hover/Focus Behavior |
|-----------|---------------------|
| **Tooltips** (disabled booking) | Dismissible (Escape), hoverable, persistent on focus |
| **Dropdowns** (Search Pill selects) | Dismissible (Escape, click outside), hoverable |
| **Nav Dropdowns** | N/A in MVP (flat nav) |
| **Image Gallery** | No hover content |

---

## 3. Principle 2: Operable

### 3.1 Keyboard Accessible (2.1.1–2.1.4)

#### 2.1.1 Keyboard

| Component | Keyboard Operation |
|-----------|-------------------|
| **All Links/Buttons** | Tab → Enter/Space |
| **Search Pill Segments** | Tab to segment → Enter/Space opens panel → Tab into panel → Arrows navigate options → Enter selects → Escape closes panel, focus returns to segment |
| **Search Pill Search Button** | Tab → Enter/Space submits search (navigates to /explore with params) |
| **Search Pill Category Filters (Explore)** | Tab through chips → Enter/Space toggles → Arrow keys navigate between chips |
| **Select/Dropdown** | Tab → Enter/Space opens → Arrows → Enter → Escape |
| **Gallery** | Tab to arrows/thumbs → Enter/Space activates → Arrows navigate |
| **Tabs (Desktop)** | Tab to tab list → Arrows between tabs → Enter/Space activates |
| **Accordion (Mobile)** | Tab to summary → Enter/Space toggles |
| **Form Inputs** | Tab → Type → Tab |
| **Related Tours Scroll** | Tab into scroll region → Arrows scroll |
| **NavBottom** | Tab through items (disabled skipped via `tabindex="-1"`) |
| **Modals/Sheets** | Focus trap, Tab cycles, Escape closes |
| **Mega Menu** | Tab to trigger → Enter/Space opens → Tab into menu → Arrows navigate items → Enter activates → Escape closes |
| **Breadcrumb** | Tab through links → Enter/Space activates |
| **Anchor Navigation** | Tab to tab list → Arrows between tabs → Enter/Space activates → Focus moves to section |

#### 2.1.2 No Keyboard Trap

| Component | Trap Prevention |
|-----------|-----------------|
| **Search Pill Bottom Sheet (Mobile)** | Focus trap within sheet. Escape closes, focus returns to triggering segment. |
| **Search Pill Dropdown (Desktop)** | Focus trap within dropdown. Escape closes, focus returns to triggering segment. Click outside closes. |
| **Mega Menu** | Focus trap within menu when open. Escape closes, focus returns to trigger. Click outside closes. |
| **Mobile Nav** | No trap (flat). |
| **Modals** | Focus trap. Escape closes. |
| **Gallery** | No trap (inline). |

#### 2.1.4 Character Key Shortcuts

> **Not Implemented** — No single-key shortcuts.

### 3.2 Enough Time (2.2.1–2.2.6)

#### 2.2.1 Timing Adjustable

| Feature | Timing | Adjustable |
|---------|--------|------------|
| **Toast Auto-dismiss** | 5s (success), 8s (warning), persistent (error) | No — but persistent error option |
| **Session Timeout** | N/A (no auth in MVP) | N/A |

#### 2.2.2 Pause, Stop, Hide

| Moving Content | Control |
|----------------|---------|
| **Skeleton Shimmer** | `prefers-reduced-motion` → static |
| **Hero Parallax** | `prefers-reduced-motion` → disabled |
| **Auto-carousel** | Not in MVP |

### 3.3 Seizures and Physical Reactions (2.3.1–2.3.3)

#### 2.3.1 Three Flashes

> **No flashing content** in MVP.

#### 2.3.3 Animation from Interactions

| Animation | Reduced Motion |
|-----------|----------------|
| Search Pill expand | Spring → instant |
| Gallery transition | Slide → instant |
| Page transitions | Fade → instant |
| Modal/sheet | Slide → instant |
| Toast | Fade → instant |

### 3.4 Navigable (2.4.1–2.4.13)

#### 2.4.1 Bypass Blocks

| Page | Skip Link Target |
|------|------------------|
| **All** | `<a href="#main-content" class="skip-link">Skip to main content</a>` — first focusable |

#### 2.4.2 Page Titled

| Page | `<title>` |
|------|-----------|
| Homepage | `BaliGO — Discover Bali Beyond the Ordinary` |
| Explore | `Explore Bali Tours — BaliGO` |
| Product Detail | `{Tour Title} — BaliGO Tours` |
| Contact | `Contact Us — BaliGO` |

#### 2.4.3 Focus Order

| Page | Tab Order |
|------|-----------|
| Homepage | Skip → Nav/HeaderMobile → Hero CTAs → Search Pill (WHERE→WHEN→WHAT→WHO→SEARCH) → Discovery Cards → Trust → Footer |
| Explore | Skip → Nav/HeaderMobile → Search Pill (WHERE→WHEN→WHAT→WHO→SEARCH) → Category Filters → Toolbar → Tour Cards → Load More → Footer |
| Product Detail | Skip → Nav/HeaderMobile → Breadcrumb → Gallery → Title → Anchor Nav → Sidebar/CTA → Related → Footer |
| Contact | Skip → Nav/HeaderMobile → Breadcrumb → Demo Banner → Form Fields → Submit → Contact Info → FAQ → Footer |

#### 2.4.4 Link Purpose (In Context)

| Link Type | Purpose Clear |
|-----------|---------------|
| **Nav Links** | "Tours", "Experiences", "Contact Us" — clear |
| **Card CTAs** | "View Details" + tour title in heading — clear |
| **Footer Links** | "Privacy", "Terms", "License" — clear |
| **Breadcrumb** | "Home / Explore / Activities / Sunrise Trek" — clear (AD-10 canonical; Nature is not a category) |
| **Related Tours** | "View Details" + tour title — clear |

#### 2.4.5 Multiple Ways

| Navigation Method | Available |
|-------------------|-----------|
| **Main Nav** | Yes (NavTop/HeaderMobile) |
| **Mega Menu** | Yes (Desktop: Places to See, Things to Do, Trip Inspiration) |
| **Search** | Yes (Search Pill) |
| **Breadcrumb** | Yes (Inner pages: Explore, Product Detail, Contact) |
| **Footer** | Yes |
| **Sitemap** | Not in MVP |

#### 2.4.6 Headings and Labels

| Element | Descriptive |
|---------|-------------|
| **Page h1** | Unique, descriptive |
| **Section h2** | Descriptive: "Discovery", "Search Results", "Tour Details" |
| **Card h3/h4** | Tour names |
| **Form Labels** | "Name", "Email", "Tour Interest", "Message" |
| **Search Pill Segments** | "WHERE, [selected value or 'All locations']", "WHEN, [selected value or 'Any date']", "WHAT, [selected value or 'All Experiences']", "WHO, [selected value or '1 Adult']" |
| **Search Pill Search Button** | "Search tours" |
| **Search Pill Category Filters (Explore)** | Category name + "filter" (e.g., "Activities filter, selected") |

#### 2.4.7 Focus Visible

| Element | Focus Indicator |
|---------|-----------------|
| **All Interactive** | 3px solid `var(--color-brand-primary)`, `outline-offset: 2px` |
| **Cards** | `focus-within` ring on container |
| **Gallery Thumbs** | Ring on thumb |
| **Accordion Summary** | Ring on summary |
| **Disabled Buttons** | No focus (removed from tab order via `tabindex="-1"`) |

#### 2.4.11 Focus Not Obscured (Minimum)

| Sticky Element | Focus Padding |
|----------------|---------------|
| **NavTop** | `padding-top: 64px` on scroll target |
| **Search Pill** | `padding-top: 64px` / `56px` |
| **Anchor Navigation** | `padding-top: 120px` (desktop) / `56px` (mobile) on scroll target |
| **Sticky CTA Bar** | `padding-bottom: 80px` on scroll target |

#### 2.4.12 Focus Not Obscured (Enhanced)

> **Target**: Enhanced — no sticky element obscures focused element.

#### 2.4.13 Focus Appearance

| Requirement | Met |
|-------------|-----|
| **Min 2px thick** | 3px ✓ |
| **Contrast 3:1** | 4.8:1 ✓ |
| **Not hidden** | `outline-offset: 2px` ✓ |

### 3.5 Input Modalities (2.5.1–2.5.8)

#### 2.5.1 Pointer Gestures

| Gesture | Alternative |
|---------|-------------|
| **Swipe Gallery** | Arrow buttons, keyboard arrows |
| **Swipe Search Pill Dismiss** | Backdrop tap, Escape, handle tap |
| **Pinch Zoom** | Not required |

#### 2.5.2 Pointer Cancellation

| Event | Behavior |
|-------|----------|
| **Down + Up** | Click fires on up. Drag off cancels. |
| **Long Press** | Tooltip only, no action |

#### 2.5.3 Label in Name

| Component | Accessible Name |
|-----------|-----------------|
| **Search Trigger** | `aria-label="Open search filters"` |
| **NavBottom Items** | Text label (visible) |
| **Icon Buttons** | `aria-label="Share"`, `aria-label="Save"` |
| **Gallery Arrows** | `aria-label="Previous image"`, `aria-label="Next image"` |
| **Close Buttons** | `aria-label="Close"` |

#### 2.5.4 Motion Actuation

> **No motion-only actions** in MVP.

#### 2.5.5 Target Size (Minimum) — 44×44px

| Element | Size | Status |
|---------|------|--------|
| **Buttons** | 48×48px | ✓ |
| **Bottom Nav** | 56×56px | ✓ |
| **Search Pill Segments** | 48px height | ✓ |
| **Form Inputs** | 48px height | ✓ |
| **Gallery Thumbs** | 44×44px | ✓ |
| **Accordion Summary** | Full width × 48px | ✓ |
| **Dropdown Options** | 44px height | ✓ |
| **Toast Close** | 44×44px | ✓ |
| **Mega Menu Items** | 44px height | ✓ |
| **Anchor Nav Tabs** | 48px height (desktop) / 44px (mobile) | ✓ |
| **Breadcrumb Links** | 44×44px | ✓ |

#### 2.5.6 Concurrent Input Mechanisms

| Input | Supported |
|-------|-----------|
| **Mouse** | Yes |
| **Touch** | Yes |
| **Keyboard** | Yes |
| **Stylus** | Yes |
| **Voice** | Via OS |

#### 2.5.7 Dragging Movements

> **No drag-and-drop** in MVP.

#### 2.5.8 Target Size (Minimum) — Enhanced

> **Target**: All targets ≥ 44×44px. Comfortable targets ≥ 48×48px.

---

## 4. Principle 3: Understandable

### 4.1 Readable (3.1.1–3.1.6)

#### 3.1.1 Language of Page

| Page | `lang` Attribute |
|------|------------------|
| **All** | `lang="en"` (AD-5: Primary language English) |

#### 3.1.2 Language of Parts

> **Future**: Multi-language support (Indonesian, Chinese, Japanese).

### 4.2 Predictable (3.2.1–3.2.4)

#### 3.2.1 On Focus

| Component | Focus Behavior |
|-----------|----------------|
| **Search Pill Segments** | Focus → no expand. Click → expand. |
| **Dropdowns** | Focus → no open. Click/Enter → open. |
| **Links** | Focus → no navigation. Enter → navigate. |
| **Accordion** | Focus → no toggle. Enter/Space → toggle. |

#### 3.2.2 On Input

| Component | Input Behavior |
|-----------|----------------|
| **Search Pill Selects** | Change → no submit. Search button required. |
| **Sort Select (Explore)** | Change → auto-submit (standard select behavior). |
| **Tour Interest Select** | Change → no action. |
| **Form Inputs** | Input → no submit. |

#### 3.2.3 Consistent Navigation

| Element | Consistency |
|---------|-------------|
| **NavTop/HeaderMobile** | Same order, same positions all pages |
| **NavBottom** | Same 5 items, same order all mobile pages |
| **Footer** | Same columns, same order all pages |
| **Search Pill** | Same segments, same order all pages |

#### 3.2.4 Consistent Identification

| Component | Consistent |
|-----------|------------|
| **Buttons** | Primary/Secondary/Disabled consistent styling |
| **Icons** | Same icon = same meaning (search, share, save, chevron) |
| **Form Fields** | Same label/placeholder/error patterns |

### 4.3 Input Assistance (3.3.1–3.3.9)

#### 3.3.1 Error Identification

| Field | Error Detection |
|-------|-----------------|
| **Required** | On blur/submit: `aria-invalid="true"`, inline error text |
| **Email** | Format validation: "Enter a valid email address" |
| **Message** | Min length: "Message must be at least 20 characters" |

#### 3.3.2 Labels or Instructions

| Field | Label | Instruction |
|-------|-------|-------------|
| **Name** | "Name *" | — |
| **Email** | "Email *" | — |
| **Tour Interest** | "Tour Interest" | "Optional — select a tour or General Inquiry" |
| **Message** | "Message *" | "Minimum 20 characters" + counter |

#### 3.3.3 Error Suggestion

| Error | Suggestion |
|-------|------------|
| **Required** | "This field is required" |
| **Email** | "Enter a valid email address (e.g., name@example.com)" |
| **Min Length** | "Message must be at least 20 characters. You have {count}." |

#### 3.3.4 Error Prevention (Legal/Financial/Data)

> **Not Applicable** — No legal/financial transactions in MVP.

#### 3.3.7 Redundant Entry

| Scenario | Prevention |
|----------|------------|
| **Contact Form Prefill** | From Product Detail: tour interest + message prefilled |
| **Search Pill** | Segments persist across pages via URL params |

#### 3.3.8 Accessible Authentication

> **Not Applicable** — No authentication in MVP.

#### 3.3.9 Redundant Entry (Enhanced)

> **Target**: Minimize re-entry. Prefill from context.

---

## 5. Principle 4: Robust

### 5.1 Compatible (4.1.1–4.1.3)

#### 4.1.1 Parsing

| Requirement | Implementation |
|-------------|----------------|
| **Valid HTML** | Astro + React components → valid HTML5 |
| **Unique IDs** | All `id` unique per page |
| **Proper Nesting** | Components enforce correct nesting |

#### 4.1.2 Name, Role, Value

| Component | Name | Role | Value |
|-----------|------|------|-------|
| **Search Pill Segments** | "WHERE filter, currently [value]" | `combobox` | Selected value, `aria-expanded` for panel state |
| **Search Pill Search Button** | "Search tours" | `button` | — |
| **Search Pill Panels** | "[Segment] options" | `dialog` (mobile) / `listbox` (desktop) | `aria-modal="true"`, `aria-labelledby` |
| **Search Pill Category Filters** | "[Category] filter" | `button` (toggle) | `aria-pressed` |
| **Accordion** | "Description" | `region` (open) / `button` (closed) | `aria-expanded` |
| **Tabs** | "Highlights" | `tab` | `aria-selected` |
| **Gallery** | "Image 1 of 5" | `img` + `group` | `aria-live` counter |
| **Toast** | "Demo: Form submitted" | `status` | `aria-live="polite"` |
| **Demo Banner** | "Demo Notice..." | `status` | `aria-live="polite"` |
| **Mega Menu** | "Places to See" | `button` (trigger) / `menu` (panel) | `aria-expanded`, `aria-controls` |
| **Breadcrumb** | "Breadcrumb" | `navigation` | `aria-label` |
| **Anchor Nav** | "Overview" | `tab` | `aria-selected`, `aria-controls` |

#### 4.1.3 Status Messages

| Message | `aria-live` | Role |
|---------|-------------|------|
| **Demo Banner** | `polite` | `status` |
| **Form Errors** | `assertive` | `alert` |
| **Toast Success** | `polite` | `status` |
| **Toast Error** | `assertive` | `alert` |
| **Results Count Update** | `polite` | `status` |
| **Loading State** | `polite` | `status` + `aria-busy="true"` |

---

## 6. Component Accessibility Checklist

| Component | 1.1.1 | 1.3.1 | 1.4.3 | 2.1.1 | 2.4.3 | 2.4.7 | 2.5.5 | 3.2.1 | 3.3.2 | 4.1.2 | 4.1.3 |
|-----------|-------|-------|-------|-------|-------|-------|-------|-------|-------|-------|-------|
| **ButtonPrimary** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A |
| **ButtonSecondary** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A |
| **ButtonDisabled** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A |
| **ButtonGhost** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A |
| **InputText** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **SelectSegment** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **Textarea** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **NavTop** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **NavBottom** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **HeaderMobile** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **SearchPill** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | ✓ |
| **TourCard** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **FeatureCard** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **HeroHomepage** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A | ✓ | N/A |
| **ContactForm** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **Footer** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **Skeleton** | N/A | ✓ | ✓ | N/A | N/A | N/A | N/A | N/A | N/A | ✓ | N/A |
| **Toast** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | N/A | N/A | ✓ | ✓ |
| **ThemeToggle** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| **MegaMenu** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **Breadcrumb** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |
| **AnchorNavigation** | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | N/A |

---

## 7. Screen Reader Testing Scripts

### 7.1 NVDA / JAWS / VoiceOver

| Page | Test Flow |
|------|-----------|
| **Homepage** | 1. Skip link → 2. Nav/HeaderMobile (ThemeToggle, Mega Menu) → 3. Hero (heading, CTAs) → 4. Search Pill (WHERE→WHEN→WHAT→WHO→SEARCH, each opens panel) → 5. Discovery cards (articles) → 6. Trust signals → 7. Footer |
| **Explore** | 1. Skip → 2. Nav/HeaderMobile (ThemeToggle, Mega Menu) → 3. Breadcrumb → 4. Search Pill (segments with values) → 5. Category Filters (chips) → 6. Toolbar (count, sort) → 7. Tour grid (articles, headings, CTAs) → 8. Load More → 9. Footer |
| **Product Detail** | 1. Skip → 2. Nav/HeaderMobile (ThemeToggle, Mega Menu) → 3. Breadcrumb → 4. Gallery (region, counter) → 5. Title/Meta → 6. Anchor Nav (tabs) → 7. Sidebar/CTAs → 8. Related → 9. Footer |
| **Contact** | 1. Skip → 2. Nav/HeaderMobile (ThemeToggle, Mega Menu) → 3. Breadcrumb → 4. Demo Banner (status) → 5. Form (labels, errors) → 6. Submit → 7. Toast → 8. Contact Info → 9. FAQ (accordions) → 10. Footer |

### 7.2 Key Announcements to Verify

| Scenario | Expected Announcement |
|----------|----------------------|
| **Search Pill Segment Open (Mobile)** | "WHERE, combobox, collapsed, All locations. Panel opened. Dialog, WHERE options." |
| **Search Pill Segment Open (Desktop)** | "WHERE, combobox, collapsed, All locations. Popup opened. Listbox, 6 options." |
| **Search Pill Value Selected** | "WHERE, combobox, Ubud selected." |
| **Search Pill Search Button** | "Search tours, button." |
| **Category Filter Selected** | "Activities filter, button, pressed." |
| **Theme Toggle (Light Mode)** | "Switch to Dark Mode, switch, not pressed" |
| **Theme Toggle (Dark Mode)** | "Switch to Light Mode, switch, pressed" |
| **Theme Toggle Activated (Light→Dark)** | "Switched to Dark Mode" |
| **Theme Toggle Activated (Dark→Light)** | "Switched to Light Mode" |
| **Accordion Open** | "Description, expanded, [content]" |
| **Accordion Closed** | "Highlights, collapsed" |
| **Disabled Booking Button** | "Book This Tour, button, unavailable, Coming soon" |
| **Demo Banner** | "Demo Notice: This form has no submission mechanism in MVP..." |
| **Form Error** | "Error: Email, Enter a valid email address" |
| **Toast** | "Demo: Form submitted (no actual submission)..." |
| **Mega Menu Open** | "Places to See, button, expanded. Menu opened." |
| **Mega Menu Item** | "Cultural & Local Journeys, menuitem." |
| **Mega Menu Closed** | "Places to See, button, collapsed." |
| **Anchor Nav Tab** | "Overview, tab, selected." |
| **Anchor Nav Tab Switch** | "Experience Details, tab, selected. Panel opened." |
| **Breadcrumb Current** | "Home, Explore, Activities, Sunrise Trek, current page." |

---

## 8. Automated Testing Configuration

### 8.1 axe-core Rules (Minimum)

```javascript
// Recommended rules for CI
const axeConfig = {
  rules: {
    'color-contrast': { enabled: true },
    'keyboard': { enabled: true },
    'focus-order': { enabled: true },
    'aria-allowed-attr': { enabled: true },
    'aria-required-attr': { enabled: true },
    'label': { enabled: true },
    'button-name': { enabled: true },
    'link-name': { enabled: true },
    'image-alt': { enabled: true },
    'heading-order': { enabled: true },
    'landmark-one-main': { enabled: true },
    'region': { enabled: true },
    'skip-link': { enabled: true },
    'target-size': { enabled: true },
  }
};
```

### 8.2 CI Integration

| Stage | Tool |
|-------|------|
| **PR Check** | `axe-playwright` / `cypress-axe` |
| **Build** | `npm run test:a11y` |
| **Pre-deploy** | Full suite + manual spot check |

---

## 9. Accessibility Debt & Known Limitations

| Limitation | Component | Mitigation | Sprint Target |
|------------|-----------|------------|---------------|
| **Brand Secondary on White** | Color tokens | Restricted to dark backgrounds only. Documented. | Sprint 1 (design) |
| **Map View Toggle** | Explore toolbar | Disabled in MVP, tooltip "Coming soon" | Sprint 4+ |
| **Save/Profile Disabled** | NavBottom, Product Detail | `aria-disabled`, tooltip, removed from tab order | Sprint 1 (design) |
| **Multi-language** | All pages | `lang="en"` only. Future: i18n. | Post-MVP |
| **Dark Mode** | All pages | Implemented per Owner Directive (auto Bali-time + manual toggle) | Sprint 1 ✓ |

---

## 10. File References

- `docs/DESIGN_TOKENS.md` — Color contrast data, touch targets
- `docs/COMPONENT_SPECS.md` — Component accessibility specs
- `docs/RESPONSIVE_BEHAVIOR.md` — Reduced motion, high contrast, zoom
- `docs/PAGE_SPECS_HOMEPAGE.md` — Page-specific annotations
- `docs/PAGE_SPECS_EXPLORE.md` — Page-specific annotations
- `docs/PAGE_SPECS_PRODUCT_DETAIL.md` — Page-specific annotations
- `docs/PAGE_SPECS_CONTACT.md` — Page-specific annotations
- `D16` — WCAG 2.2 AA approved target
- `AD-12` — Touch targets, safe areas
- `WCAG 2.2` — https://www.w3.org/TR/WCAG22/

---

## 11. Outstanding Owner Decisions

| Decision | Impact | Status |
|----------|--------|--------|
| **Dark Mode Implementation** | Color tokens, contrast | **IMPLEMENTED — Sprint 1 Complete** |
| **Mega Menu Content Mapping** | Navigation structure, categories | **PENDING — PO to provide** |
| **Anchor Navigation Sections** | Product Detail page structure | **PENDING — PO to confirm** |
| **Multi-language Support** | `lang` attributes, content | **PENDING — Post-MVP** |
| **Accessibility Audit Vendor** | External audit before launch | **PENDING — Sprint 5** |
| **Screen Reader Testing Devices** | NVDA/JAWS/VoiceOver matrix | **PENDING — Sprint 5** |