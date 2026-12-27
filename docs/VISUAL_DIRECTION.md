# Visual Direction — BaliGO.tours

> Sprint 1 deliverable. Approved visual direction for Owner approval before coding.
> Part of Visual Approval Package (Gate: No coding without Owner approval).

---

## 1. Brand Visual Direction

### Brand Personality
| Attribute | Description |
|-----------|-------------|
| **Personality** | Authentic, welcoming, knowledgeable, responsible |
| **Tone** | Warm, knowledgeable, inspiring, trustworthy |
| **Values** | Authenticity, Local Connection, Responsibility, Quality |

### Mood References (Approved for Inspiration)
| Reference | Approved Elements | Do Not Copy |
|-----------|-------------------|-------------|
| Airbnb Experiences | Clean cards, trust signals, host photos | Exact layout, specific UI patterns |
| Culture Trip | Storytelling, local photography | Exact color palette, typography |
| National Geographic Travel | Imagery quality, storytelling depth | Editorial layout, serif fonts |
| Bali Tourism Board | Local authenticity, color palette | Government aesthetic, official tone |

**Core Direction:** "Authentic Bali through local eyes" — not a generic travel site, but a curated platform where every tour tells a story through local voices.

---

## 2. Color Palette (Semantic Roles)

### Primary Colors
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Primary** | `#0F766E` | `--color-primary` | Primary CTAs, active states, primary brand |
| **Primary Hover** | `#115E59` | `--color-primary-hover` | Hover states |
| **Primary Light** | `#CCFBF1` | `--color-primary-light` | Background accents, badges |

### Secondary Colors
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Secondary** | `#D97706` | `--color-secondary` | Accent CTAs, highlights, secondary actions |
| **Secondary Hover** | `#B45309` | `--color-secondary-hover` | Hover states |

### Neutral Colors
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Background** | `#FFFFFF` | `--color-background` | Page backgrounds |
| **Surface** | `#F8FAFC` | `--color-surface` | Card backgrounds, elevated surfaces |
| **Text Primary** | `#0F172A` | `--color-text-primary` | Primary text, headings |
| **Text Secondary** | `#475569` | `--color-text-secondary` | Body text, descriptions |
| **Text Muted** | `#94A3B8` | `--color-text-muted` | Placeholders, captions, disabled text |
| **Border** | `#E2E8F0` | `--color-border` | Borders, dividers, input borders |

### Semantic Colors
| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Success** | `#16A34A` | `--color-success` | Success states, confirmations |
| **Warning** | `#D97706` | `--color-warning` | Warnings, pending states |
| **Error** | `#DC2626` | `--color-error` | Errors, destructive actions |
| **Info** | `#0284C7` | `--color-info` | Informational messages |

### Category Accent Colors (AD-10 Categories)
| Category | Accent Color | Usage |
|----------|--------------|-------|
| BaliGO Tours | `#0F766E` (Primary) | Filter chip, card accent |
| BaliGO Experiences | `#D97706` (Secondary) | Filter chip, card accent |
| BaliGO Activities | `#0EA5E9` (Sky) | Filter chip, card accent |
| BaliGO Culinary | `#F97316` (Orange) | Filter chip, card accent |
| BaliGO Workshops & Classes | `#8B5CF6` (Violet) | Filter chip, card accent |
| BaliGO Retreats | `#EC4899` (Pink) | Filter chip, card accent |
| BaliGO Mobility | `#64748B` (Slate) | Filter chip, card accent |
| BaliGO Hospitality | `#F59E0B` (Amber) | Filter chip, card accent |

---

## 3. Typography & Hierarchy

### Font Stack
> Reconciled under EXEC-09 R-05: D5 superseded; Owner-approved design tokens use Sora headings + Plus Jakarta Sans body (authoritative: `DESIGN_TOKENS.md` / `DESIGN_SYSTEM.md`).

| Role | Font Stack | Rationale |
|------|------------|-----------|
| **Display** | `'Sora', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Owner-approved heading token (D5 superseded) |
| **Body** | `'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Owner-approved body token (D5 superseded) |

### Type Scale
| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `--text-display` | 3rem (48px) | 700 | 1.1 | Hero headlines |
| `--text-h1` | 2.25rem (36px) | 700 | 1.2 | Page titles |
| `--text-h2` | 1.875rem (30px) | 600 | 1.3 | Section headings |
| `--text-h3` | 1.5rem (24px) | 600 | 1.4 | Subsection headings |
| `--text-lg` | 1.125rem (18px) | 400 | 1.5 | Body large, lead paragraphs |
| `--text-base` | 1rem (16px) | 400 | 1.5 | Body default |
| `--text-sm` | 0.875rem (14px) | 400 | 1.5 | Captions, labels, form hints |
| `--text-xs` | 0.75rem (12px) | 400 | 1.5 | Fine print, legal |

### Hierarchy Rules
- **h1**: Page title only (one per page)
- **h2**: Major section headings
- **h3**: Subsection headings
- **Body**: Default for all paragraph text
- **Captions**: Metadata, timestamps, prices

---

## 4. Imagery & Photography Direction

### Style Guidelines
| Aspect | Direction |
|--------|-----------|
| **Authenticity** | Real people, real places, real moments — no stock photo clichés |
| **Perspective** | Eye-level, human-scale — viewer feels present |
| **Lighting** | Natural, golden hour preferred; avoid harsh midday |
| **Composition** | Rule of thirds, negative space for text overlay |
| **Color** | Natural saturation; avoid oversaturated "tourist" look |
| **People** | Local guides, artisans, travelers in authentic moments |
| **Places** | Iconic + hidden gems; avoid only postcard views |

### Technical Specifications
| Aspect | Specification |
|--------|---------------|
| **Format** | WebP (primary), JPEG fallback |
| **Aspect Ratios** | Hero: 16:9; Tour cards: 4:3; Thumbnails: 1:1 |
| **Optimization** | Astro `<Image />` with Sharp; multiple widths (400w, 800w, 1200w) |
| **Lazy Loading** | `loading="lazy"` for below-fold; `fetchpriority="high"` for hero |
| **Placeholders** | Blurhash/LQIP; colored boxes with aspect ratio for layout stability |

### Sourcing Guidelines
| Source | Priority | Notes |
|--------|----------|-------|
| Supplier-provided | High | Must meet quality bar |
| Professional local photographers | High | Contracted per region |
| User-generated (verified) | Medium | With explicit permission |
| Stock (last resort) | Low | Only for generic backgrounds |

---

## 5. Homepage Structure & Section Order

### Section Order (Mobile → Desktop)
| Order | Section | Mobile | Desktop |
|-------|---------|--------|---------|
| 1 | Header | Logo + Search Pill (collapsed) | Logo + Search Pill (inline) + Top Nav |
| 2 | Hero | Tagline + Subheading + CTAs | Tagline + Subheading + CTAs |
| 3 | Featured Tours | 1-col grid (3 cards) | 3-col grid (3 cards) |
| 4 | Why BaliGO | 3 stacked cards | 3-col grid |
| 5 | CTA Section | Stacked | Side-by-side or centered |
| 6 | Footer | Full width | Full width |

### Hero Section
| Element | Mobile | Desktop |
|---------|--------|---------|
| **Heading** | "Discover Bali Beyond the Ordinary" (AD-3) | Same |
| **Subheading** | TBD (M1) — 1-2 sentences | Same |
| **Primary CTA** | "Explore Tours" → `/tours` | Same |
| **Secondary CTA** | "Contact Us" → `/contact` | Same |
| **Background** | Hero image (placeholder) | Hero image (placeholder) |

### Featured Tours (3 Cards)
| Field | Display |
|-------|---------|
| Image | 4:3, object-cover, placeholder |
| Category Badge | Category accent color |
| Title | h3, truncate at 2 lines |
| Location | text-sm, text-secondary |
| Duration | text-sm, text-secondary |
| Price | text-lg, font-bold, "Contact for pricing" |
| CTA | "View Details" → Tour Detail |

---

## 6. Explore / Catalogue Page (`/tours`)

### Layout Structure
| Section | Mobile | Desktop |
|---------|--------|---------|
| Header | Search Pill (collapsed) + Bottom Nav | Search Pill (inline) + Top Nav |
| Page Header | Title "Tours" + description | Title "Tours" + description |
| Filter Bar | Horizontal scroll chips + Sort dropdown | Inline chips + Sort dropdown |
| Tour Grid | 1 column | 3 columns |
| Pagination | "Load more" button | "Load more" button |
| Footer | Standard | Standard |

### Filter Bar
| Element | Specification |
|---------|---------------|
| **Chips** | All + 8 categories (single-select, horizontal scroll mobile) |
| **Sort Dropdown** | Price (low→high, high→low), Duration (short→long), Name (A-Z) |
| **Active State** | Category color background, white text |
| **Mobile** | Horizontal scroll with snap points |

### Tour Grid
| Breakpoint | Columns | Gap |
|------------|---------|-----|
| Mobile (≤768px) | 1 | 16px |
| Tablet (769-1024px) | 2 | 24px |
| Desktop (>1024px) | 3 | 24px |

---

## 7. Product Detail Page (`/tours/[slug]`)

### Layout by Breakpoint
| Breakpoint | Layout |
|------------|--------|
| Desktop (>1024px) | Two-column: left (content), right sticky (key facts + CTAs) |
| Tablet (769-1024px) | Two-column, right not sticky |
| Mobile (≤768px) | Single column, stacked |

### Content Sections (Order)
1. **Hero Image** — Full-width, overlay title + location badge
2. **Description** — Rich text from markdown body
3. **Highlights** — Bullet list (frontmatter)
4. **Includes / Excludes** — Two side-by-side lists
5. **Key Facts** (right column desktop) — Duration, Group size, Difficulty, Price
6. **CTAs** — Primary "Book This Tour" (disabled), Secondary "Contact for inquiry"
7. **Related Tours** — 3 cards, horizontal scroll (mobile) / grid (desktop)

### CTA Treatment (MVP)
| CTA | State | Visual | Accessibility |
|-----|-------|--------|---------------|
| "Book This Tour" | Disabled | Muted bg, not-allowed cursor, "Coming soon" tooltip | `aria-disabled="true"` |
| "Contact for inquiry" | Active | Primary style | Links to `/contact` with pre-fill |

---

## 8. Contact / Inquiry Page (`/contact`)

### Form Fields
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
| Error (Network) | Toast: "Unable to submit. Please try later." |

### Pre-fill from Tour Detail
- **Subject**: "Inquiry: [Tour Title]"
- **Message**: Pre-filled with tour reference link

---

## 8. Responsive Behavior & Breakpoints

| Breakpoint | Min Width | Key Changes |
|------------|-----------|-------------|
| **Mobile** | ≤768px | Bottom nav visible, Search Pill collapsed, 1-col grids, hamburger fallback |
| **Tablet** | 769–1024px | Bottom nav hidden, Search Pill expanded, 2-col grids, top nav visible |
| **Desktop** | >1024px | Bottom nav hidden, Search Pill inline, 3-col grids, top nav + secondary actions |

### Container
- **Max-width**: 1280px (`max-w-7xl`)
- **Padding**: `px-4` mobile / `px-6` desktop
- **Centering**: `mx-auto`

---

## 9. Component Library (Core Components)

| Component | Variants | States | Accessibility |
|-----------|----------|--------|---------------|
| **Button** | Primary, Secondary, Ghost, Disabled | Default, Hover, Focus, Active, Disabled | Focus ring, aria-disabled |
| **Tour Card** | Featured, Standard, Related | Default, Hover, Focus | Focus ring, alt text |
| **Input** | Text, Email, Select, Textarea | Default, Focus, Error, Disabled | Labels, aria-describedby |
| **Select/Dropdown** | Native, Custom | Open, Closed, Focus | ARIA combobox |
| **Chip/Chip Group** | Filter, Category | Default, Active, Hover, Disabled | Role=button, aria-pressed |
| **Accordion** | FAQ, Collapsible | Closed, Open, Focus | ARIA accordion pattern |
| **Modal/Toast** | Success, Error, Info | Enter, Exit, Dismiss | Focus trap, aria-live |
| **Bottom Nav** | 5 tabs (3 disabled) | Active, Disabled, Focus | `aria-disabled`, tabindex |

---

## 9. Content & Placeholder Strategy

### Real vs Placeholder Content

| Content Type | Sprint 1 | Sprint 4 | Sprint 5 |
|--------------|----------|----------|----------|
| **Brand Copy** | M1 TBD, AD-3 approved | Final | Final |
| **Tour Catalog** | Placeholders | Real content (M2) | Final |
| **Brand Assets** | M7-M11 placeholders | M8, M9 final | Final |
| **Contact Info** | Placeholder | M3 final | Final |
| **FAQ** | Placeholder | M4 final | Final |
| **Legal** | Placeholder | M5, M6 final | Final |
| **Images** | Placeholders (colored boxes) | Real (supplier) | Optimized |

### Placeholder Indicators
| Element | Visual Indicator |
|---------|------------------|
| Images | Colored box (category accent) + "Image placeholder" alt |
| Text | `[Placeholder: description]` in light gray |
| Prices | "Contact for pricing" (not fake numbers) |
| Reviews/Ratings | Not shown in MVP |
| Availability | Not shown in MVP |

---

## 10. Accessibility & Responsive Requirements

### WCAG 2.2 AA Compliance (D16 Approved)
| Criterion | Implementation |
|-----------|----------------|
| **1.1.1 Non-text Content** | All images have alt text; decorative = empty alt |
| **1.3.1 Info & Relationships** | Semantic HTML, proper heading hierarchy |
| **1.4.3 Contrast** | 4.5:1 text, 3:1 UI components |
| **2.1.1 Keyboard** | All interactive elements keyboard accessible |
| **2.4.3 Focus Order** | Logical DOM order, visible focus |
| **2.4.7 Focus Visible** | 2px solid primary, offset 2px |
| **2.4.11/12 Focus Not Obscured** | Sticky headers don't obscure focus |
| **2.5.8 Target Size** | 44x44px minimum (exceeds 24x24px) |
| **3.2.6 Consistent Help** | Help mechanisms consistent |
| **3.3.7 Redundant Entry** | Avoid re-entry (N/A in MVP) |

### Responsive Requirements
| Requirement | Specification |
|-------------|---------------|
| **Breakpoints** | 640, 768, 1024, 1280px |
| **Touch Targets** | ≥ 44x44px all breakpoints |
| **Safe Areas** | `env(safe-area-inset-*)` for bottom nav, header |
| **Orientation** | Portrait primary, landscape functional |
| **Zoom** | Up to 200% without horizontal scroll |

---

## 10. Content & Placeholder Strategy

### Content Status (from CONTENT_MATRIX.md)
| Page | Section | Status | Owner |
|------|---------|--------|-------|
| Home Hero | Heading (AD-3 approved) | PROVIDED | — |
| Home Hero | Subheading | TBD | PO |
| Home Hero | CTA labels | TBD | PO |
| Featured Tours | 3 tour cards | PLACEHOLDER | PO |
| Why BaliGO | 3 feature items | TBD | PO |
| Footer | Copyright | TBD | PO |
| Tours Filter | 8 category chips (+ All; AD-10 canonical, EXEC-09 R-02) | PLACEHOLDER | PO |
| Tour Detail | All fields | TBD | PO |
| About | Story, mission, values | TBD | PO |
| Contact Form | Labels, button | PROVIDED | — |
| Contact Info | Address, email, phone | TBD | PO |
| FAQ | 6-8 Q&A pairs | TBD | PO |
| Legal | Privacy, Terms | TBD | PO (legal) |

---

## 11. Traceability & Approval Gates

| Gate | Deliverable | Criteria | Authority |
|------|-------------|----------|-----------|
| **Gate 1** | Brand & Content | M1, M7-M11 provided; D5, D9 confirmed | PO |
| **Gate 2** | Sitemap & Navigation | Sitemap matches AD-12; AD-12 spec complete | PO + Architect |
| **Gate 3** | Wireframes & Journeys | All 9 pages, 3 breakpoints, 3 journeys | PO |
| **Gate 4** | Design System | Colors, typography, components, a11y specs | PO + Architect |
| **Gate 5** | Sprint 1 Exit | All deliverables approved | PO |

---

**Document Status:** Sprint 1 deliverable — ready for PO review at Gate 1 (Brand & Content)
**Dependencies:** M1, M7-M11, D5, D9 required at Sprint 1 start
**Traceability:** PRD → PPS → VISUAL_DIRECTION → WIREFRAMES → ACCEPTANCE_CRITERIA