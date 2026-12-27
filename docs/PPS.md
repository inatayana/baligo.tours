# Product & Platform Specification — BaliGO Platform

> Sprint 0 planning document retained as the authoritative specification of product behavior and platform capabilities, reconciled under **EXEC-09** (2026-12-27, R-01..R-09).
> All specifications trace to PRD requirements and approved Product Owner decisions (original trace AD-1..AD-12, D16..D19; reconciled with AD-13..AD-21, D19 resolved, D20/D21/D25/D30/D34 recognized, and D1/D3/D4/M12/D5/D9 resolved per `docs/DECISION_LOG.md` §§11–12).
> **Scope note:** AD-20 is the governing platform scope and supersedes AD-9 (historical MVP scope retained). Platform-target capabilities are not implemented and Sprint 4–7 BUILD is NOT AUTHORIZED.

## 1. Product and Platform Overview

### Scope layers (EXEC-10-R1)

PPS distinguishes five scope layers, which must not be conflated:

| Layer | Definition | Status |
|-------|-----------|--------|
| **1. Ecosystem Vision / Long-Term Target** | Comprehensive Bali-rooted Destination, Tourism, Local Experiences, Hospitality & Community Ecosystem (Owner Strategic Mandate; `docs/ECOSYSTEM_VISION_AND_MANDATE.md`) | Strategic direction only — not implemented |
| **2. Complete Platform Capability Scope** | AD-20 governing scope — complete tourism discovery, booking, payment, administration, and e-voucher platform; supersedes AD-9 | Approved target; **not implemented, not provisioned**; Sprint 4–7 BUILD NOT AUTHORIZED |
| **3. MVP Delivery Scope (historical)** | Static pre-launch marketing website (AD-9 historical record; exclusions retained as historical) | Minimal scaffold on `main`; not the final product definition |
| **4. Sprint-Level Implementation Scope** | Sprint 3 Core UI & Navigation | **IN PROGRESS — NOT ACCEPTED** |
| **5. Deferred and Future Capabilities** | Ecosystem domains and platform capabilities not yet authorized (`docs/ECOSYSTEM_ROADMAP.md`) | Require separate Owner decisions, gates, and BUILD authorization |

**Product (Historical MVP)**: BaliGO Pre-Launch Marketing Website; **Platform Target (AD-20)**: complete tourism discovery, booking, payment, administration, and e-voucher platform
**Ecosystem Vision**: Comprehensive Bali-rooted Destination, Tourism, Local Experiences, Hospitality & Community Ecosystem (Owner Strategic Mandate; see `docs/ECOSYSTEM_VISION_AND_MANDATE.md`) — strategic direction only, not implemented
**Platform**: Static-first, islands architecture (Astro + React + TypeScript + Tailwind CSS); D21 records Astro Hybrid on Cloudflare Pages as approved direction (not implemented)
**Hosting Baseline**: Cloudflare Pages retained (AD-7; D19 resolved by EXEC-09 R-03)
**Domain**: baligo.tours (AD-4)
**Architecture**: Static-first public content/islands (AD-8); D21 Astro Hybrid direction recognized
**Primary Language**: English (AD-5)
**Historical MVP Exclusions (AD-9 — SUPERSEDED by AD-20)**: Supabase/Auth, Midtrans, booking engine, user auth
**PWA Status**: Approved product requirement (AD-11), implementation details pending  
**Accessibility**: WCAG 2.2 AA approved (D16)

### Ecosystem Alignment (EXEC-10)

BaliGO is envisioned as a comprehensive, Bali-rooted ecosystem connecting destinations, local knowledge, authentic experiences, hospitality offerings, local businesses, operators, artisans, guides, drivers, communities, and international travelers. The ecosystem domains, capability map, differentiation strategy, content/discovery architecture, phased roadmap, gap analysis, and traceability matrix are documented in `docs/ECOSYSTEM_*.md`. Documenting a future ecosystem capability does not authorize its implementation. Sprint 3 remains IN PROGRESS — NOT ACCEPTED; Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.

## 2. Information Architecture

### Site Map
```
Home (/)
├── Tours (/tours)
│   └── Tour Detail (/tours/[slug])
├── About (/about)
├── Contact (/contact)
├── FAQ (/faq)
├── Privacy Policy (/privacy)
├── Terms of Service (/terms)
└── 404 (/404)
```

### Content Hierarchy
- **Level 1**: Home, Tours, About, Contact, FAQ, Privacy, Terms
- **Level 2**: Tour Detail (dynamic, per slug)
- **Cross-cutting**: Global Search Pill, Footer, Mobile Bottom Nav, Desktop Top Nav

### Taxonomy
- **Categories (AD-10)**: 8 BaliGO-prefixed categories
  1. BaliGO Tours
  2. BaliGO Experiences
  3. BaliGO Activities
  4. BaliGO Culinary
  5. BaliGO Workshops & Classes
  6. BaliGO Retreats
  7. BaliGO Mobility
  8. BaliGO Hospitality
- **Tour Attributes**: title, slug, location, duration, price, featured, description, category, highlights, includes, excludes, group_size, difficulty, images

## 3. Page and Module Specifications

### PPS-MOD-001: Home Page (`/`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Global Search Pill + Desktop Top Nav (desktop); Search Pill only (mobile) |
| Hero | Static (Astro) | AD-3 tagline, subheading TBD, primary/secondary CTA |
| Featured Tours | TourCard (Astro) | 3 cards, grid (1/2/3 col), link to tour detail |
| Why BaliGO | Static (Astro) | 3 feature icons + heading + description |
| CTA | Static (Astro) | Heading + paragraph + primary CTA |
| Footer | Static (Astro) | Logo, nav, social (placeholders), copyright (M7) |

### PPS-MOD-002: Tours Listing (`/tours`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Same as Home |
| Page Header | Static (Astro) | Title "Tours", description TBD |
| Filter Bar | FilterBar (Astro + React Island) | Chips: All + 8 categories; Sort dropdown (Price, Duration, Name) |
| Tour Grid | TourCard (Astro) | Responsive grid, pagination/load more placeholder |
| Footer | Static (Astro) | Same as Home |

### PPS-MOD-003: Tour Detail (`/tours/[slug]`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Same as Home |
| Hero Image | Static (Astro) | Full-width, overlay: title + location badge |
| Tour Details | Static (Astro) | Two-col desktop: left (description, highlights, includes/excludes), right sticky (key facts, CTAs) |
| Key Facts | Static (Astro) | Duration, group size, difficulty, price placeholder |
| CTAs | Static (Astro) | Primary "Book This Tour" (disabled), Secondary "Contact for inquiry" |
| Related Tours | TourCard (Astro) | Horizontal scroll or 3-card grid |
| Footer | Static (Astro) | Same as Home |

### PPS-MOD-004: About (`/about`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Same as Home |
| Hero | Static (Astro) | "About BaliGO", intro TBD |
| Our Story | Static (Astro) | Heading + paragraph + image placeholder |
| Values | Static (Astro) | 3-4 items: icon + heading + description |
| Footer | Static (Astro) | Same as Home |

### PPS-MOD-005: Contact (`/contact`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Same as Home |
| Contact Form | ContactForm (Astro + React Island, `client:load`) | Fields: Name, Email, Subject, Message; Validation: required, email format; Submit: placeholder state; No endpoint, no storage |
| Contact Info | Static (Astro) | Address (M3), Email (M3), WhatsApp/Phone (M3), Map placeholder |
| Footer | Static (Astro) | Same as Home |

### PPS-MOD-006: FAQ (`/faq`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Same as Home |
| FAQ Accordion | FAQAccordion (Astro + React Island, `client:idle`) | 6-8 Q&A pairs, default collapsed |
| Footer | Static (Astro) | Same as Home |

### PPS-MOD-007: Legal Pages (`/privacy`, `/terms`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Same as Home |
| Content | Static (Astro) | Rich text (PO-supplied, legal review M5/M6) |
| Footer | Static (Astro) | Same as Home |

### PPS-MOD-008: 404 Page (`/404`)
| Section | Component | Behavior |
|---------|-----------|----------|
| Header | PPS-UI-001, PPS-UI-002, PPS-UI-003 | Same as Home |
| Error | Static (Astro) | "Page Not Found", message TBD, "Return Home" link |
| Footer | Static (Astro) | Same as Home |

## 4. Navigation and Interaction Behavior

### PPS-UI-001: Global Search Pill (AD-12)
| Property | Specification |
|----------|---------------|
| Fields | WHERE (location input), WHEN (date input), WHAT (category select), WHO (traveler count select) |
| WHAT Options | All + 8 AD-10 categories |
| WHO Range | 1–10+ travelers |
| Desktop | Inline, expanded |
| Mobile | Collapsed (icon or single-line) |
| Behavior | Client-side filtering (static build); URL params pending M18 |
| Accessibility | Labels, focus order, keyboard operable |

### PPS-UI-002: Mobile Bottom Navigation (AD-12)
| Tab | Label | Route | MVP State |
|-----|-------|-------|-----------|
| 1 | Discover | `/` | Active |
| 2 | Explore | `/tours` | Active |
| 3 | Saved | `/saved` | Disabled ("Coming soon") |
| 4 | Trips | `/trips` | Disabled ("Coming soon") |
| 5 | Profile | `/profile` | Disabled ("Coming soon") |
| **Touch Targets** | ≥ 44x44px | | |
| **Safe Areas** | CSS `env(safe-area-inset-bottom)` | | |
| **Visual** | Disabled tabs: muted, tooltip "Coming soon" | | |
| **Tech** | React Island, `client:idle`, fixed bottom | | |

### PPS-UI-003: Desktop Top Navigation (AD-12)
| Element | Specification |
|---------|---------------|
| Logo | Links to `/` |
| Search Pill | Inline, expanded (PPS-UI-001) |
| Primary Links | Tours (`/tours`), About (`/about`), Contact (`/contact`) |
| Secondary | Language selector (future, disabled), Login (future, disabled) |
| Behavior | Sticky on scroll (future enhancement) |

### PPS-UI-004: Mobile Hamburger Menu (Fallback)
| Element | Specification |
|---------|---------------|
| Trigger | Hamburger icon (React Island, `client:idle`) |
| Links | Tours, About, Contact, FAQ, Privacy, Terms |
| Use Case | When bottom nav not applicable / accessibility fallback |

### PPS-UI-005: Tour Card (Reusable)
| Field | Source | Display |
|-------|--------|---------|
| Image | Frontmatter | Aspect 4:3, object-cover, placeholder |
| Title | Frontmatter | h3 |
| Location | Frontmatter | text-sm |
| Duration | Frontmatter | text-sm |
| Price | Frontmatter | text-lg font-bold (placeholder) |
| CTA | Link | → Tour Detail |

### PPS-UI-006: Footer
| Section | Content |
|---------|---------|
| Logo | BaliGO mark |
| Nav | Secondary: FAQ, Privacy, Terms |
| Social | Placeholders (Instagram, WhatsApp — M11) |
| Copyright | M7 (TBD) |

## 5. Global Search Pill: WHERE, WHEN, WHAT, WHO

### Field Specifications

| Field | Type | Validation | Default | Mobile Behavior |
|-------|------|------------|---------|-----------------|
| WHERE | Text/Autocomplete | Optional | Empty | Single-line or icon |
| WHEN | Date/Range | Optional, future dates | Empty | Native date picker |
| WHAT | Select | Optional | "All" | Dropdown |
| WHO | Number Select | Optional, min 1, max 10+ | 1 | Stepper |

### Filter Semantics
- **WHERE**: Text match on location field (case-insensitive, partial)
- **WHEN**: Filter tours available on/within date range (future: availability API)
- **WHAT**: Exact category match (AD-10); "All" = no category filter
- **WHO**: Filter by max group size ≥ WHO value

### Partial Filter Behavior
- Any combination of fields active
- Empty fields = no filter on that dimension
- Results update client-side on each change (static build)
- Clear-all action resets all fields

### URL/State Synchronization
- **Pending M18**: Search URL parameter convention not yet defined
- Current: In-memory state only, no URL params
- Future: `?where=&when=&what=&who=` for shareable links

## 6. Product Catalogue and Eight Approved BaliGO Categories

### Category Definitions (AD-10 — canonical eight categories; Nature is a secondary discovery attribute, not a ninth category)

| Category | Description | Filter Chip Label |
|----------|-------------|-------------------|
| BaliGO Tours | Guided day trips and multi-day tours | Tours |
| BaliGO Experiences | Immersive cultural and local experiences | Experiences |
| BaliGO Activities | Adventure, sports, and outdoor activities | Activities |
| BaliGO Culinary | Food tours, cooking classes, dining | Culinary |
| BaliGO Workshops & Classes | Workshops, artisan visits, handmade goods | Workshops & Classes |
| BaliGO Retreats | Wellness, yoga, meditation retreats | Retreats |
| BaliGO Mobility | Transport, transfers, mobility services | Mobility |
| BaliGO Hospitality | Accommodation, stays, hospitality services | Hospitality |

### Content Model (Markdown Frontmatter)
```yaml
title: string
slug: string (kebab-case, unique)
location: string
duration: string (e.g., "Full day", "3 hours")
price: string (placeholder: "Contact for pricing" | numeric)
featured: boolean
description: string (markdown body)
category: enum [tours, experiences, activities, culinary, crafted, retreats, mobility, hospitality]
highlights: string[]
includes: string[]
excludes: string[]
group_size: string
difficulty: enum [easy, moderate, challenging]
images: string[] (paths)
```

> **AD-10 taxonomy note (EXEC-09 R-02):** `crafted` is the internal slug retained for the **Workshops & Classes** category; Nature is a secondary discovery/filter attribute, not a category value.

### Filter Bar Behavior
- **Chips**: All + 8 categories (single-select or multi-select TBD)
- **Sort**: Price low→high, high→low; Duration short→long, long→short; Name A→Z, Z→A
- **Results**: Client-side filter on static collection
- **Empty State**: "No tours match your filters"

## 7. Search and Filtering Behavior

### Client-Side Filtering (Static Build)
- All tours loaded at build into collection
- Filtering executed in browser (React Island or vanilla JS)
- No server-side search in MVP
- Performance: ≤ 100 tours without pagination acceptable

### Sorting
- Price: Requires numeric price field; "Contact for pricing" items sorted last
- Duration: Parse duration string to minutes
- Name: Alphabetical on title

### Search (Global Search Pill)
- WHERE: Substring match on location
- WHEN: Exact date match (future: range)
- WHAT: Category equality
- WHO: Group size ≥ value
- Combined: AND logic across all active filters

### No Results Handling
- Display: "No tours match your criteria"
- Action: Clear filters button
- Suggestion: "Try broadening your search"

## 8. Product Detail Page Specification

### Layout Structure (PPS-MOD-003)
| Breakpoint | Layout |
|------------|--------|
| Desktop (>1024px) | Two-column: left (content), right sticky (key facts + CTAs) |
| Tablet (769–1024px) | Two-column, right not sticky |
| Mobile (≤768px) | Single column, stacked |

### Content Sections
1. **Hero Image**: Full-width, overlay title + location badge
2. **Description**: Rich text from markdown body
3. **Highlights**: Bullet list (frontmatter)
4. **Includes / Excludes**: Two side-by-side lists
5. **Key Facts** (right column desktop):
   - Duration
   - Group size
   - Difficulty (easy/moderate/challenging)
   - Price (placeholder)
6. **CTAs**:
   - Primary: "Book This Tour" — disabled, `aria-disabled="true"`, visual distinct
   - Secondary: "Contact for inquiry" → `/contact` with pre-filled subject
7. **Related Tours**: 3 cards, horizontal scroll (mobile) / grid (desktop)

### Booking CTA Treatment (Historical MVP UI)
- **State**: Disabled placeholder (historical MVP; AD-20 platform target includes booking/payment flows via AD-15/AD-16, not implemented)
- **Visual**: Muted background, not-allowed cursor, "Coming soon" tooltip
- **Accessibility**: `aria-disabled="true"`, not in tab order or clearly announced
- **Rationale (historical)**: AD-9 excluded booking engine in the MVP; AD-12 non-functional controls not represented as completed. AD-9 is superseded by AD-20.

## 9. Content Model and Taxonomy

### Collections
- **Tours**: `src/content/tours/` (Markdown, AD-10 category field)
- **Future**: Blog (deferred), Pages (static frontmatter)

### Taxonomy Hierarchy
```
Root
├── Category (8 AD-10)
│   ├── Tour
│   │   ├── Attributes (duration, price, difficulty, etc.)
│   │   ├── Content (description, highlights, includes/excludes)
│   │   └── Media (images)
│   └── Related Tours (by category, location, or manual)
├── Static Pages
│   ├── About, Contact, FAQ, Privacy, Terms
└── System
    ├── 404, Search (client-side), PWA
```

### Content Status (CONTENT_MATRIX.md)
| Status | Meaning |
|--------|---------|
| TBD | To be determined / not yet written |
| PLACEHOLDER | Dummy text for layout only; must be replaced |
| PROVIDED | Content supplied and approved |
| FUTURE | Deferred to post-MVP |

## 10. Mobile-First and Responsive Behavior

### Breakpoints (Tailwind / DESIGN_SYSTEM.md)
| Name | Min Width | Usage |
|------|-----------|-------|
| `sm` | 640px | Small phones landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |

### Responsive Rules
| Component | Mobile (≤768px) | Tablet (769–1024px) | Desktop (>1024px) |
|-----------|-----------------|---------------------|-------------------|
| Header | Search Pill collapsed, no top nav | Search Pill expanded, top nav visible | Search Pill inline, top nav visible |
| Bottom Nav | Visible (fixed) | Hidden | Hidden |
| Hamburger | Visible (fallback) | Visible (fallback) | Hidden |
| Hero | Stacked, centered | Stacked | Side-by-side or stacked |
| Tour Grid | 1 column | 2 columns | 3 columns |
| Tour Detail | Single column stacked | Two-col, right not sticky | Two-col, right sticky |
| Filter Bar | Horizontal scroll or stack | Horizontal | Inline |
| Touch Targets | ≥ 44x44px all | ≥ 44x44px all | ≥ 44x44px all |
| Safe Areas | `env(safe-area-inset-*)` | `env(safe-area-inset-*)` | N/A |

### Container
- Max-width: 1280px (`max-w-7xl`)
- Centered, `px-4` mobile / `px-6` desktop

## 11. PWA Requirements (AD-11 Approved)

### Required Capabilities
| Capability | Specification | Status |
|------------|---------------|--------|
| Web App Manifest | `manifest.json` with BaliGO branding, icons, theme_color, display: standalone | Sprint 4 |
| App Icons | Multiple sizes (72x72 to 512x512), maskable, M16 pending | Sprint 4 |
| Installability | `beforeinstallprompt` handled; not forced | Sprint 4 |
| Service Worker | Workbox or custom; `navigator.serviceWorker.register()` | Sprint 4 |
| Essential Asset Caching | Static assets (CSS, JS, images, fonts) — Cache First | Sprint 4 |
| Page Caching | HTML — Network First with offline fallback | Sprint 4 |
| Offline Fallback | M17 content; `/offline` page with cached tours list | Sprint 4 |
| Update Handling | `skipWaiting`, `clients.claim`, update notification | Pending D12 |
| Mobile Compatibility | iOS Safari, Android Chrome, Samsung Internet | Sprint 4/6 |

### Install Prompt Behavior
- **Not required** on every browser/device (Rule 13, AD-12)
- Appears per browser heuristics (engagement, site criteria)
- Custom install button optional (future)

### Offline Behavior
- Cached pages render normally
- Uncached routes → `/offline` fallback page
- Fallback content: cached tour list, contact info, "You're offline" message
- Form submissions queued (future: background sync)

### Pending Implementation Details (D11, D12)
- CSP configuration for SW
- Caching strategy details (max-age, stale-while-revalidate)
- Update notification UX
- Browser-specific behavior (iOS Safari limitations)

## 12. Accessibility Requirements (WCAG 2.2 AA — D16 Approved)

### Keyboard Operation
- All interactive elements reachable via Tab
- Logical focus order (DOM order)
- Skip-to-content link as first focusable element
- Focus visible on all interactive elements (2px solid primary, offset 2px)
- No keyboard traps

### Focus Visibility
- Focus indicator: 2px solid `var(--color-primary)`, offset 2px
- Custom focus styles for all interactive components
- Focus not removed via `outline: none` without replacement

### Contrast
- Text: ≥ 4.5:1 (normal), ≥ 3:1 (large)
- UI Components: ≥ 3:1
- Focus indicators: ≥ 3:1 against adjacent

### Labels and Error Identification
- All form fields have associated `<label>` (explicit or implicit)
- Required fields marked (aria-required, visual indicator)
- Error messages linked via `aria-describedby`
- Error messages clear, specific, actionable
- Inline validation on blur/submit

### Semantic Structure
- Page: `<header>`, `<nav>`, `<main>`, `<footer>`
- Sections: `<section>` with `aria-labelledby`
- Articles: `<article>` for tour cards
- Headings: Hierarchical (h1 → h2 → h3)
- Lists: `<ul>`, `<ol>` for navigation, features, highlights
- Landmarks: `role="search"` on search pill, `role="navigation"` on navs

### WCAG 2.2 Specific Requirements
- **2.4.11 Focus Not Obscured (Minimum)**: Focus not fully hidden by sticky headers/footers
- **2.4.12 Focus Not Obscured (Enhanced)**: Same, enhanced
- **2.5.7 Dragging Movements**: Alternative for drag (N/A currently)
- **2.5.8 Target Size (Minimum)**: ≥ 24x24px (we use ≥ 44x44px per AD-12)
- **3.2.6 Consistent Help**: Help mechanisms consistent (future)
- **3.3.7 Redundant Entry**: Avoid re-entering info (N/A currently)
- **3.3.8 Accessible Authentication**: No cognitive tests (N/A, no auth in MVP)

### Touch Targets
- Minimum: 44x44px (AD-12)
- Spacing: ≥ 8px between adjacent targets
- All interactive: buttons, links, form fields, tabs, accordion triggers

### Mobile Safe Areas
- CSS `env(safe-area-inset-top/bottom/left/right)`
- Bottom nav padding: `env(safe-area-inset-bottom)`
- Content not obscured by notches/home indicators

## 13. SEO and Discoverability Requirements

### Per-Page Meta Tags
| Tag | Home | Tours | Tour Detail | Static Pages |
|-----|------|-------|-------------|--------------|
| `<title>` | Brand + tagline | "Tours \| BaliGO" | "{Tour Title} \| BaliGO" | "{Page Title} \| BaliGO" |
| `<meta description>` | TBD | TBD | First 160 chars of description | TBD |
| Open Graph | ✓ | ✓ | ✓ (tour image) | ✓ |
| Twitter Card | summary_large_image | summary_large_image | summary_large_image | summary |
| Canonical | ✓ | ✓ | ✓ | ✓ |
| `hreflang` | N/A (English only) | N/A | N/A | N/A |

### Structured Data (JSON-LD)
| Page | Schema Type | Fields |
|------|-------------|--------|
| Tour Detail | `Product` / `Tour` | name, description, image, offers (price), location, duration, aggregateRating (future) |
| Tours Listing | `ItemList` | itemListElement (Tour) |
| Organization | `Organization` | name, url, logo, sameAs (social) |

### Sitemap & Robots
- `sitemap.xml`: Generated via `@astrojs/sitemap` at build
- `robots.txt`: Allow all, disallow `/404`, `/offline`, sitemap reference
- Generated at `astro build` (Sprint 5)

### URL Conventions
- Lowercase, kebab-case
- No trailing slashes
- Tour slugs: `/tours/{slug}` from frontmatter
- Canonical: `https://baligo.tours{path}`

## 14. Contact and Inquiry Flow

### Contact Form (PPS-MOD-005)
| Field | Type | Validation | Required |
|-------|------|------------|----------|
| Name | Text | Min 2 chars | Yes |
| Email | Email | RFC 5322 format | Yes |
| Subject | Select | Predefined options | Yes |
| Message | Textarea | Min 10 chars, max 2000 | Yes |

### Form States
| State | Behavior |
|-------|----------|
| Initial | Empty fields, submit enabled |
| Validating | Submit disabled, spinner |
| Success (Placeholder) | Toast: "Thank you! This is a demo — no message sent." |
| Error (Validation) | Inline field errors, focus first invalid |
| Error (Network) | Toast: "Unable to submit. Please try later." (future) |

### Form Behavior (Historical MVP; Platform Target AD-18/AD-20)
> Historical MVP contact form is a non-functional placeholder; AD-18 records working inquiry CTAs/endpoint direction for the platform target, subject to D8/pending decisions and separate BUILD authorization. Not implemented.
- **No endpoint** (historical MVP; D8 pending; AD-18 direction noted)
- **No storage** (historical MVP AD-9, SECURITY_STANDARDS; platform target requires privacy/retention decisions D33/M5/M6)
- **No delivery** (no email, no CRM)
- **Placeholder only**: Success toast simulates submission
- **Pre-fill**: Tour detail "Contact for inquiry" → pre-fills Subject + Message with tour reference

### Data Handling (Future)
- Pending: endpoint, consent, retention, privacy policy alignment
- M5, M6 (Privacy/Terms) must address contact data

## 15. Integration Boundaries and External Dependencies

### Internal (Project)
| Dependency | Interface | Status |
|------------|-----------|--------|
| Design System | CSS variables, components | DESIGN_SYSTEM.md |
| Content Collections | `src/content/tours/` schema | CONTENT_MATRIX.md |
| CI/CD | GitHub Actions → Cloudflare Pages | Sprint 2 |

### External (Third-Party)
| Dependency | Purpose | Status |
|------------|---------|--------|
| Cloudflare Pages | Hosting, CSP, headers, previews | AD-7, Approved; D19 resolved Cloudflare Pages retained |
| Cloudflare Workers / Pages Functions | D19/D21 hosting/rendering implementation | Resolved direction only (Cloudflare Pages retained; Astro Hybrid on Cloudflare Pages per D21); adapter/Workers changes not implemented/authorized |
| GitHub | Git, CI/CD, Issues | Approved |
| Astro Framework | SSG, Islands, Assets | AD-6, Approved |
| React | Islands (forms, nav, accordion) | AD-6, Approved |
| Tailwind CSS | Styling, tokens | AD-6, v4 review Sprint 2 |

### Historical MVP Exclusions (AD-9 — Superseded by AD-20)
> Retained as historical MVP scope; under AD-20 these services are platform-target scope (D20/D25/D30/D34; not implemented/provisioned; pending gates/decisions apply).

| Service | Historical MVP Status |
|---------|-----------------------|
| Supabase (Auth, DB, Edge) | Historical AD-9 exclusion (superseded by AD-20/D20) |
| Midtrans / payment gateway | Historical AD-9 exclusion (superseded by AD-16/AD-20; D22 gateway pending) |
| Booking Engine | Historical AD-9 exclusion (superseded by AD-15/AD-20) |
| User Authentication | Historical AD-9 exclusion (superseded by AD-20/D25; D26 pending) |

### Future/Pending Platform Scope
| Service | Status |
|---------|--------|
| Sentry/Analytics | Platform target pending D31 |
| CMS/Admin | Platform admin under AD-20/D25; not implemented |

## 16. Empty, Error, Loading, and Offline States

### Empty States
| Context | Message | Action |
|---------|---------|--------|
| No tours (filter) | "No tours match your criteria" | Clear filters |
| No search results | "No experiences found for your search" | Broaden search |
| No saved items | "Nothing saved yet" | Explore tours |
| No trips planned | "No trips yet" | Plan a trip |

### Error States
| Context | Message | Recovery |
|---------|---------|----------|
| 404 Page | "Page Not Found" | Return Home link |
| Form validation | Inline field errors | Fix & resubmit |
| Form submit (future) | "Unable to submit. Try again." | Retry |
| Network offline | Offline fallback page | Wait for connection |
| Image load error | Placeholder SVG | Retry on reload |

### Loading States
| Context | Indicator |
|---------|-----------|
| Page transition | None (static, instant) |
| Form submit | Button spinner, disabled |
| Search/Filter | Instant (client-side) |
| PWA SW registration | Console log only |

### Offline States (PWA)
| Context | Behavior |
|---------|----------|
| Cached page | Normal render |
| Uncached navigation | `/offline` fallback |
| Offline fallback page | Cached tour list, contact info, "You're offline" |
| Form submit offline | Disabled, "Submit when online" (future: background sync) |

## 17. Platform Constraints and Historical MVP Limitations

> **Scope reconciliation (EXEC-09 R-01):** The constraints/limitations below describe the historical static MVP (AD-9). AD-20 is the governing platform target; Supabase/Auth/payment/admin/booking/e-voucher, Astro Hybrid (D21), and SSR/transactional routes are platform-target capabilities not yet implemented or authorized for BUILD. No CSP/deployment/PWA claim is verified beyond recorded evidence.

### Technical Constraints (Historical MVP)
| Constraint | Impact | Mitigation |
|------------|--------|------------|
| Static-only (Astro) | No server-side logic | Client-side filtering, placeholder forms |
| No database | No dynamic content | Markdown collections, placeholders |
| No auth | No personalized features | Saved/Trips/Profile disabled |
| No payments | No booking conversion | "Contact for inquiry" only |
| Cloudflare Pages limits | 25MB asset, 1000 files | Optimize images, lazy-load |
| iOS Safari PWA limits | No background sync, limited SW | Progressive enhancement |

### Historical MVP Limitations (AD-9 — Superseded by AD-20)
| Limitation (Historical MVP) | AD Reference | Platform Target / Resolution |
|------------|--------------|-------------------|
| No booking engine | AD-9 (superseded) | Platform target AD-15/AD-20; not implemented |
| No payments | AD-9 (superseded) | Platform target AD-16/AD-20; D22 pending; not implemented |
| No user accounts | AD-9 (superseded) | Platform target AD-20/D25; D26 pending; not implemented |
| No admin/CMS | Future scope (not AD-9) | Platform admin under AD-20/D25; not implemented |
| No analytics | Future scope (not AD-9) | Pending D31 |
| No SSR | Future scope (not AD-8) | D21 Astro Hybrid direction recognized; adapter/spike not performed |
| Saved/Trips/Profile non-functional | AD-12 | Requires auth/implementation; not implemented |
| Contact form placeholder | D8 | Platform target AD-18; D8 pending; not implemented |
| PWA details pending | AD-11 | Details pending; no installability/runtime claim |
| CSP/caching pending | D11/D12 | Pending; deployed headers not verified |
| Hosting comparison | D19 | **Resolved: Cloudflare Pages retained (EXEC-09 R-03)** |

### Content Limitations
- All copy TBD (M1–M6, M7–M11)
- Tour catalog M2 (8 categories × N tours)
- Images: placeholders only
- Legal: M5, M6 require legal review

## 18. Product → Offer / Variant → Booking Configuration → Booking → Confirmation → E-Voucher Architecture (Architecture Baseline)

**Status**: Architecture baseline for booking expansion. **NOT** an implemented booking engine. Reconciled under EXEC-09 R-01: AD-20 is the governing platform scope and supersedes AD-9; this architecture baseline is retained as platform architecture reference, not implementation authorization. Historical MVP limits under AD-9 (no booking engine, no payments, no auth) are retained only as historical scope record; platform target implementation remains NOT AUTHORIZED and not provisioned.

### Hierarchy
```
Product (Tour / Experience)
  → Offer / Variant
  → Booking Configuration (date, time slot, participants, eligibility, add-ons)
  → Booking (payment pending → paid)
  → Confirmation (payment confirmed; operational check-in)
  → Booking-Specific E-Voucher
```

### Offer structures (per Tripbylocals source audit reference)
| Offer | Fulfillment Mode | Matching BaliGO definition |
|-------|-----------------|---------------------------|
| Activity Only | `SELF_DRIVE` | Activity without transport; guest arranges own way |
| Activity + Private Transfer | `PRIVATE_TRANSFER` | Activity + vehicle class (pickup zone + vehicle class surcharge) |
| Activity + Tour / Combo | `SHARED_TRANSFER` / multi-variant | Activity + tour package / combo |

### Booking Configuration
- Date, time slot (capacity & cut-off), participant count (adults/kids/youth/infants per variant eligibility), eligibility rules (min age, max weight), add-ons (mode‑compatible).
- Pickup submission and confirmation states: pickup zone selection for transfer modes; TBA flow (hotel address `null` + `isTba: true`) until H-1.
- Offer-specific pricing and availability: per‑variant price tiers, blackout dates, promo rules, zone surcharge applied once by pricing engine.

### Booking lifecycle (reference semantics from Tripbylocals source audit)
- `AWAITING_PAYMENT` → (payment) `CONFIRMED` (paid) → `DRIVER_ASSIGNED` → `CHECKED_IN` → `COMPLETED` | `NO_SHOW` | `CANCELLED`.
- **Hold expiry**: default 10 minutes (`BOOKING_HOLD_MINUTES` override), capacity reserved while hold active; legacy rows without `expiresAt` treated as expired.
- **Cancellation/refund**: customer cancel requires PAID + CONFIRMED; atomic refund row + booking lifecycle CANCELLED + voucher CANCELLED.

### Confirmation vs. operational pickup confirmation
- **Booking confirmation** = payment settled (payment status PAID + lifecycle CONFIRMED).
- **Operational confirmation** = check-in (voucher redeemed + operational check-in).
- Meeting-point information: exact meeting point (name, lat/lng, maps URL) is released to the guest **after** booking confirmation; vendor/operator contact data is internal‑only and never exposed via public APIs.

### Vendor information protection & leakage prevention
- Vendor records (contracts, payouts, incidents, performance logs) are internal‑only; never returned by public APIs.
- Public APIs expose only guest‑facing product, variant, booking, and voucher data.

### Booking-Specific E-Voucher
- One voucher per booking (`bookingId` unique).
- QR encodes a **public verification URL** (not internal DB ids).
- Status transitions: ACTIVE → REDEEMED (check‑in) or CANCELLED (cancelled booking).
- Redemption authorization: staff (admin) only; voucher uniqueness enforced by booking relation.

### Historical booking and voucher consistency
- Bookings, payments, refunds, and vouchers are stored per booking; booking code unique; refunds tracked as refund rows with money trail.
- Cancellation cancels voucher; completed bookings redeem voucher at check‑in; no voucher for cancelled bookings.

**Cross-references**: `docs/TECHNICAL_ARCHITECTURE.md`, `docs/TITLE_ENGINEERING_STANDARD.md`, `docs/PRD.md`, `docs/DECISION_LOG.md` (AD‑9 exclusions). Source evidence: Tripbylocals targeted audit (`src/lib/pricing.ts`, `src/lib/bookingLifecycle.ts`, `src/lib/voucher.ts`, `src/lib/bookingService.ts`, `src/lib/customerLink.ts`, `src/lib/wishlistService.ts`, `src/app/api/booking/*`, `src/app/voucher/verify/[code]/page.tsx`).

## 19. Traceability to PRD Requirements and Acceptance Criteria

| PPS Spec | PRD Requirement | Acceptance Criteria |
|----------|-----------------|---------------------|
| PPS-UI-001 | PRD-FR-001 | S3-1, S3-2, S3-3 |
| PPS-UI-002 | PRD-FR-002 | S3-2, S3-5, S3-8 |
| PPS-UI-003 | PRD-FR-003 | S3-3 |
| PPS-MOD-001 | PRD-FR-008 | S1-4, S1-7 |
| PPS-MOD-002 | PRD-FR-004 | S4-2, S4-4 |
| PPS-MOD-003 | PRD-FR-005 | S4-3 |
| PPS-MOD-005 | PRD-FR-006 | S3-10 |
| PPS-PWA-001 | PRD-FR-007 | S4-7, S4-8, S4-9 |
| PPS-NFR-01..23 | PRD-NFR-01..23 | S5-5, S5-6, S5-7, S6-1, S6-2 |

### Requirement ID Mapping
- `PRD-FR-xxx` → Functional requirements in PRD
- `PRD-NFR-xxx` → Non-functional requirements in PRD
- `PPS-MOD-xxx` → Page/module specifications in PPS
- `PPS-UI-xxx` → Navigation/interaction specs in PPS
- `PPS-PWA-xxx` → PWA specifications in PPS

### Cross-Document References
- **PRD.md**: What and why (product requirements)
- **PPS.md**: How (product behavior, platform capabilities)
- **TECHNICAL_ARCHITECTURE.md**: Technical implementation
- **DEVELOPMENT_STANDARDS.md**: Engineering rules
- **SPRINT_PLAN.md**: Delivery sequence
- **ACCEPTANCE_CRITERIA.md**: Verifiable completion
- **QA_CHECKLIST.md**: Validation procedures

---

**Document Status**: Reconciled under EXEC-09 (2026-12-27) against Owner-approved R-01..R-09. Specifications align with AD-1..AD-21, D16..D19 resolved, D20/D21/D25/D30/D34 recognized, and pending items marked per `docs/DECISION_LOG.md` §11.3 (including D6–D8, D10–D15, D22–D35, M2–M6, M8–M11, M13–M18, M26, G3/G4).

**Governance**: Any conflict with approved Product Owner decisions must be escalated. Agents must consult PRD and PPS before proposing or implementing product features.