# BaliGO Visual Mockups — Sprint 1 Design Review

> Standalone HTML/CSS mockups for Owner visual review. **Not production code.** Application coding remains unauthorized until Visual Approval Gate passed.

## Quick Start

### Option 1: Open Directly (Simplest)
Double-click any `.html` file to open in your default browser:
- `index.html` — Homepage
- `explore.html` — Explore / Catalogue
- `product-detail.html` — Product Detail (Tour)
- `contact.html` — Contact / Inquiry

### Option 2: Local Server (Recommended for Full Functionality)
Some features (ES modules, fetch, etc.) work better with a local server:

```bash
# From the mockups directory
npx serve .
# or
python -m http.server 8000
# or
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## What to Review

### 1. Homepage (`index.html`)
- **Hero Section**: LCP-priority background image, headline, subheadline (Option A copy), dual CTAs
- **Search Pill**: Desktop (always expanded, sticky), Mobile (collapsed pill → bottom sheet)
- **Discovery Categories**: 8 feature cards in responsive grid (4/2/1 columns)
- **Trust Signals**: Rating, Curated Standard, Sustainability
- **Navigation**: Top nav with Mega Menu (Places to See / Things to Do / Trip Inspiration), Bottom nav (mobile, 3 items disabled per PD-20)
- **Theme Toggle**: Bali-time auto-switch (Light 06:00–17:59, Dark 18:00–05:59 WITA) with manual override

### 2. Explore / Catalogue (`explore.html`)
- **Search Pill**: Sticky, prepopulated from URL params
- **Results Toolbar**: Count, Sort select, Map toggle (disabled, "Coming soon")
- **Tour Grid**: 12 tour cards (3/2/1 columns), infinite scroll (desktop), Load More (mobile)
- **Active Filters**: Desktop inline, Mobile sticky bar with chips
- **Empty State**: Ready (no tours found scenario)
- **Breadcrumb**: Home / Explore
- **Navigation**: Mega Menu (desktop), Theme Toggle

### 3. Product Detail (`product-detail.html`)
- **Gallery**: 5 images with keyboard/swipe navigation, thumbnails
- **Anchor Navigation**: Sticky tabs (Overview, Experience Details, What's Included, What to Expect, Location)
- **Content Sections**: Overview, Experience Details, What's Included, What to Expect, Location (scroll-based navigation)
- **CTA Hierarchy** (Critical):
  - ✅ **Primary**: "Contact for Inquiry" — prominent, sticky
  - ❌ **Disabled**: "Book This Tour (Coming soon)" — muted, `aria-disabled`, tooltip
- **Sidebar** (Desktop) / **Sticky Bottom Bar** (Mobile): Key facts, CTAs, Share/Save (Save disabled)
- **Related Tours**: Horizontal scroll with snap points
- **Breadcrumb**: Home / Explore / Nature / Sunrise Trek Mount Batur
- **Navigation**: Mega Menu (desktop), Theme Toggle

### 4. Contact / Inquiry (`contact.html`)
- **Demo Notice Banner**: Sticky, persistent, `aria-live="polite"`
- **Contact Form**: Name, Email, Tour Interest (prefilled from URL), Message with counter
- **Form Validation**: Real-time, accessible errors with `aria-describedby`
- **Demo Submit**: Shows success toast but **no actual submission**
- **Contact Info Sidebar**: All `[PLACEHOLDER]` data
- **FAQ**: Accordion with booking, Curated Standard, partner questions
- **Breadcrumb**: Home / Contact
- **Navigation**: Mega Menu (desktop), Theme Toggle

## Responsive Testing

| Breakpoint | Width | Test Focus |
|------------|-------|------------|
| Mobile Small | 375px | iPhone SE — Search Pill collapsed, bottom nav, sticky CTA bar |
| Mobile Large | 428px | iPhone 15 Pro Max — same as above |
| Tablet Portrait | 768px | iPad — Search Pill 2×2 grid, 2-col grids, condensed top nav |
| Tablet Landscape | 1024px | iPad landscape — desktop-like but touch |
| Desktop | 1280px | Standard laptop — 3-col grids, sticky sidebar, horizontal Search Pill |
| Large Desktop | 1440px | Standard desktop — max-width containers |
| Ultra-wide | 1920px | Wide monitor — centered max-width |

**Chrome DevTools Device Toolbar** (Cmd+Shift+M / Ctrl+Shift+M) recommended for testing.

## Key Interactions to Verify

### Mega Menu (Desktop)
- [ ] Click "Places to See" → mega menu opens with Nature/Culture/Activities content
- [ ] Click "Things to Do" → mega menu switches to Culinary/Crafted/Retreats content
- [ ] Click "Trip Inspiration" → mega menu switches to Mobility/Hospitality/Tours content
- [ ] Click outside → mega menu closes
- [ ] Press Escape → mega menu closes
- [ ] Keyboard: Tab through menu items, Enter/Space opens mega menu, arrow keys navigate
- [ ] Mobile: Mega menu hidden, replaced by compact header

### Theme Toggle
- [ ] Light mode (06:00–17:59 WITA): Moon icon, light surfaces, dark text
- [ ] Dark mode (18:00–05:59 WITA): Sun icon, dark surfaces (#171717), light text (#FFFFFF)
- [ ] Manual override: Click toggle switches mode, saves to localStorage
- [ ] Auto-switch: Theme updates at 18:00 and 06:00 WITA without reload
- [ ] Touch target: ≥44×44px
- [ ] WCAG 2.2 AA: Focus visible, contrast maintained in both modes

### Anchor Navigation (Product Detail)
- [ ] Sticky bar appears after scrolling past hero
- [ ] Click tab → smooth scroll to section with offset for sticky elements
- [ ] Active tab highlighted (brand primary)
- [ ] Keyboard: Tab through tabs, Enter/Space activates, arrow keys navigate
- [ ] Mobile: Horizontal scroll with snap points
- [ ] Does not obscure section headings (Focus Not Obscured AA)

### Search Pill (AD-12, PD-21)
- [ ] Mobile: Tap pill → bottom sheet expands with spring animation
- [ ] Mobile: Swipe down / backdrop tap / Escape → closes, focus returns
- [ ] Mobile: Segment changes → filter chips appear in sticky bar
- [ ] Desktop: Always expanded, sticky at `top: 64px`
- [ ] Tablet: 2×2 grid layout
- [ ] Keyboard: Tab through segments, Enter/Space opens select, arrows navigate

### CTA Hierarchy (Product Detail)
- [ ] "Contact for Inquiry" is visually primary (brand primary button)
- [ ] "Book This Tour" is visibly disabled (muted, not in tab order)
- [ ] Disabled button shows tooltip "Coming soon — booking engine launching soon" on hover/focus
- [ ] Mobile: Both CTAs in sticky bottom bar with safe-area padding

### Contact Form (Demo)
- [ ] Demo notice banner visible and announced on load
- [ ] Inline demo notice in form
- [ ] Validation: required fields, email format, message min-length
- [ ] Submit button shows loading spinner
- [ ] Success toast: "Demo: Form submitted (no actual submission)..."
- [ ] No network request made (check Network tab)

### Accessibility (WCAG 2.2 AA)
- [ ] Tab order logical on all pages
- [ ] Focus visible: 3px brand primary ring on all interactive elements
- [ ] Skip link works (Tab first thing)
- [ ] Search Pill: `aria-expanded`, `aria-controls`, focus trap in sheet
- [ ] Disabled buttons: `aria-disabled="true"`, `tabindex="-1"`
- [ ] Form errors: `aria-invalid`, `aria-describedby`, announced
- [ ] Images: descriptive alt text (hero, tour cards, gallery)
- [ ] Color contrast: 4.5:1 minimum (brand secondary only on dark)
- [ ] Touch targets: ≥44px (buttons 48px, bottom nav 56px)
- [ ] Reduced motion: animations disabled via media query

## Placeholder Content (Require PO)

| Placeholder | Pages | Status |
|-------------|-------|--------|
| Hero background image | Homepage | **GB-01 — PENDING** |
| Hero subheadline copy | Homepage | **GB-02 — PENDING (Option A used)** |
| Category/tour images | All pages | **GB-01 — PENDING** |
| Verified contact email | Contact, Product Detail, Footer | **PENDING** |
| Verified contact phone | Contact, Footer | **PENDING** |
| Verified business address | Contact, Footer | **PENDING** |
| Tourism license | Footer | **PENDING** |
| Social media handles | Footer, Hero | **PENDING** |
| Location list (WHERE) | Search Pill | **PENDING** |
| 9 Category data | Discovery, Search Pill WHAT | **PENDING** |
| Tour data (all fields) | Explore, Product Detail | **PENDING** |
| Partner email | Contact FAQ | **PENDING** |
| Office hours | Contact | **PENDING** |

## Known Limitations

1. **No Production Backend** — Forms don't submit, no real data, no auth
2. **Placeholder Images** — Using Unsplash URLs; replace with approved assets (GB-01)
3. **No PWA Features** — Service worker, offline, install prompt not implemented
4. **No i18n** — English only (AD-5); multi-language post-MVP
5. **Dark Mode Implemented** — Bali-time auto-switch with manual override (Owner Directive)
6. **Map View Disabled** — Explore toolbar map button disabled per AD-9
7. **Saved/Trips/Profile Disabled** — Bottom nav items 3-5 disabled per PD-20
8. **No Real Search/Filter Logic** — UI only; would connect to CMS/API in Sprint 3+
9. **No Analytics Implementation** — Events documented but not wired
10. **Mega Menu Content** — Uses placeholder data; real category data pending PO

## Browser Support

Tested in:
- Chrome 120+ (recommended for DevTools)
- Firefox 120+
- Safari 17+ (mobile Safari for touch testing)
- Edge 120+

## File Structure

```
mockups/
├── tokens.css          # Shared design tokens (colors, type, spacing, components)
├── index.html          # Homepage
├── explore.html        # Explore / Catalogue
├── product-detail.html # Product Detail
├── contact.html        # Contact / Inquiry
├── screenshots.js      # Screenshot generation script (Playwright)
├── screenshots/        # Generated screenshots for review
│   ├── index-desktop-light.png
│   ├── index-desktop-dark.png
│   ├── index-mobile-light.png
│   ├── index-mobile-dark.png
│   ├── explore-desktop-light.png
│   ├── explore-desktop-dark.png
│   ├── explore-mobile-light.png
│   ├── explore-mobile-dark.png
│   ├── product-detail-desktop-light.png
│   ├── product-detail-desktop-dark.png
│   ├── product-detail-mobile-light.png
│   ├── product-detail-mobile-dark.png
│   ├── contact-desktop-light.png
│   ├── contact-desktop-dark.png
│   ├── contact-mobile-light.png
│   ├── contact-mobile-dark.png
│   └── mega-menu-open.png
├── README.md           # This file
└── COMPLETION_REPORT.md # Delivery report with revision details
```

### Generating Screenshots

```bash
# From the mockups directory
npm install playwright
npx playwright install chromium
node screenshots.js
```

Screenshots are generated at 2× device scale factor for crisp review.

## Visual Approval Gate

**These mockups are for Owner visual review only.**

1. Owner reviews all 4 pages at desktop + mobile breakpoints (live or via screenshots)
2. Owner confirms:
   - Visual design matches brand direction
   - CTA hierarchy is correct (Contact primary, Book disabled)
   - Placeholder content clearly identified
   - Demo form clearly labeled
   - Mega Menu, Theme Toggle, Anchor Navigation work correctly
3. Owner provides **explicit written approval** to proceed to Sprint 2
4. **Only then** → Application coding authorized

## Support

For questions about the mockups or design specifications, reference:
- `../docs/DESIGN_HANDOFF_PACKAGE.md` — Complete specification index
- `../docs/DESIGN_TOKENS.md` — Token definitions
- `../docs/COMPONENT_SPECS.md` — Component behavior
- `../docs/ACCESSIBILITY_ANNOTATIONS.md` — WCAG 2.2 AA requirements