# Design System — BaliGO Pre-Launch Website

> Sprint 1 deliverable. Refined design tokens, CSS variables, and component specifications based on approved visual direction.
> Approved at Gate 4 (Design System Approval). Ready for implementation.

---

## 1. Design Principles

- **Authentic Bali** — Real experiences, local voices, genuine hospitality
- **Mobile-First** — Designed for mobile first, enhanced for larger screens
- **Accessible by Default** — WCAG 2.2 AA compliant from day one
- **Performance-First** — Optimized assets, lazy loading, minimal JS
- **Scalable Foundation** — CSS variables for easy theming and future rebranding

---

## 2. Color Palette (CSS Variables) — APPROVED

All colors exposed as CSS custom properties in `src/styles/global.css`:

```css
:root {
   /* Brand */
   --color-primary: #FA055F;        /* Raspberry Red — primary brand */
   --color-primary-hover: #C8044C;  /* Raspberry Red hover */
   --color-primary-light: #ccfbf1;  /* teal-100 */
   /* Secondary */
   --color-secondary: #d97706;      /* Amber accent (matches DESIGN_TOKENS) */
  --color-secondary-hover: #b45309; /* amber-700 */
  
  /* Neutral */
  --color-background: #ffffff;
  --color-surface: #f8fafc;        /* slate-50 */
  --color-text-primary: #0f172a;   /* slate-900 */
  --color-text-secondary: #475569; /* slate-600 */
  --color-text-muted: #94a3b8;     /* slate-400 */
  --color-border: #e2e8f0;         /* slate-200 */
  
  /* Semantic */
  --color-success: #16a34a;        /* green-600 */
  --color-warning: #d97706;        /* amber-600 */
  --color-error: #dc2626;          /* red-600 */
  --color-info: #0284c7;           /* sky-600 */
  
  /* Category Accents (AD-10 canonical eight categories; EXEC-09 R-02) */
  --color-category-tours: #0f766e;        /* teal-700 */
  --color-category-experiences: #d97706;  /* amber-600 */
  --color-category-activities: #0ea5e9;   /* sky-500 */
  --color-category-culinary: #f97316;     /* orange-500 */
  --color-category-crafted: #8b5cf6;      /* violet-500 — internal slug for Workshops & Classes */
  --color-category-retreats: #ec4899;     /* pink-500 */
  --color-category-mobility: #64748b;     /* slate-500 */
  --color-category-hospitality: #f59e0b;  /* amber-500 */
  /* Retained internal token only — Nature is a discovery/filter attribute, not a customer-facing category: */
  --color-category-nature: #22c55e;       /* green-500 */
  
   /* Typography */
   --font-heading: 'Sora', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
   --font-body: 'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  
  /* Spacing (Tailwind scale) */
  --spacing-1: 0.25rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-5: 1.25rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  --spacing-10: 2.5rem;
  --spacing-12: 3rem;
  --spacing-16: 4rem;
  --spacing-20: 5rem;
  
  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 300ms ease;
  
  /* Breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
  
  /* Z-index scale */
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal: 300;
  --z-tooltip: 400;
}
```

### Dark Mode (Future — Not Implemented in MVP)

CSS variable structure supports dark mode via `[data-theme="dark"]` override. Not activated in MVP.

---

## 2. Typography Scale — APPROVED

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

Line height: 1.5 for body, 1.25 for headings.

### Font Stack
| Role | Font Stack | Rationale |
|------|------------|-----------|
| **Display** | `'DM Sans', system-ui, sans-serif` | Modern, readable, good language support |
| **Body** | System UI stack (`system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`) | Performance, native feel, broad language support |

---

## 3. Component Specifications — APPROVED

### Button (Primary)
- Padding: `var(--spacing-3)` `var(--spacing-6)`
- Background: `var(--color-primary)`
- Text: white, font-weight 600
- Border radius: `var(--radius-md)`
- Hover: `var(--color-primary-hover)`
- Focus: `ring-2 ring-offset-2 ring-color-primary`
- Disabled: opacity 50%, cursor not-allowed

### Button (Secondary/Outline)
- Transparent background, `var(--color-primary)` border
- Text: `var(--color-primary)`
- Hover: background `var(--color-primary-light)`

### Button (Ghost)
- Transparent background, no border
- Text: `var(--color-text-primary)`
- Hover: background `var(--color-surface)`

### Button (Disabled)
- Opacity 50%, cursor not-allowed
- `aria-disabled="true"`

### Tour Card
- Border: `1px solid var(--color-border)`
- Border radius: `var(--radius-lg)`
- Shadow: `var(--shadow-sm)` on hover → `var(--shadow-md)`
- Image: aspect-ratio 4:3, object-cover
- Content: title (h3), location (text-sm), duration (text-sm), price (text-lg font-bold)

### Input (Form)
- Full width, padding `var(--spacing-3)`
- Border: `1px solid var(--color-border)`
- Border radius: `var(--radius-md)`
- Focus: `ring-2 ring-color-primary`, border transparent
- Error: border `var(--color-error)`
- Disabled: opacity 50%, cursor not-allowed

### Select / Dropdown
- Native select with custom styling
- Focus: `ring-2 ring-color-primary`
- Error: border `var(--color-error)`

### Chip / Filter Chip
- Padding: `var(--spacing-1)` `var(--spacing-3)`
- Border radius: `var(--radius-full)`
- Active: background `var(--color-category-*)`, white text
- Inactive: background `var(--color-surface)`, border `var(--color-border)`

### Accordion (FAQ)
- Border: `1px solid var(--color-border)`
- Border radius: `var(--radius-md)`
- Trigger: button with chevron icon
- Content: padded, animated height transition
- Accessibility: ARIA accordion pattern

### Modal / Toast
- Overlay: `rgba(0, 0, 0, 0.5)`
- Container: background `var(--color-background)`, radius `var(--radius-xl)`, shadow `var(--shadow-lg)`
- Focus trap, `aria-live="polite"` for toasts
- Close on ESC, backdrop click, close button

---

## 4. Navigation — APPROVED (AD-12)

### Global Search Pill (AD-12)
| Property | Specification |
|----------|---------------|
| Fields | WHERE (location), WHEN (date), WHAT (category), WHO (travelers) |
| Desktop | Inline, expanded, 4 fields visible |
| Mobile | Collapsed single-line, expand-on-tap (PD-21 approved) |
| WHAT Options | All + 8 AD-10 categories |
| WHO Range | 1–10+ travelers |
| Accessibility | Labels, focus order, keyboard operable |

### Mobile Bottom Navigation (AD-12)
| Tab | Label | Route | MVP State |
|-----|-------|-------|-----------|
| 1 | Discover | `/` | Active |
| 2 | Explore | `/tours` | Active |
| 3 | Saved | `/saved` | Disabled ("Coming soon") |
| 4 | Trips | `/trips` | Disabled ("Coming soon") |
| 5 | Profile | `/profile` | Disabled ("Coming soon") |

**Disabled State (PD-20 Approved):**
- Visual: Opacity 0.5, grayscale icons, muted label text
- Interaction: `aria-disabled="true"`, `tabindex="-1"`
- Tooltip: "Coming soon — requires account" on hover/focus
- Click: Prevent default, show toast: "This feature requires an account. Coming in a future release."

### Desktop Top Navigation
| Element | Specification |
|---------|---------------|
| Logo | Links to `/` |
| Search Pill | Inline, expanded (4 fields) |
| Primary Links | Tours, About, Contact |
| Secondary | Language selector (future, disabled), Login (future, disabled) |

### Mobile Hamburger Menu (Fallback)
- Trigger: Hamburger icon (React Island, `client:idle`)
- Links: Tours, About, Contact, FAQ, Privacy, Terms
- Use Case: When bottom nav not applicable / accessibility fallback

---

## 5. Spacing, Radius, Shadows, Transitions

### Spacing (Tailwind Scale)
| Token | Value |
|-------|-------|
| `--spacing-1` | 0.25rem |
| `--spacing-2` | 0.5rem |
| `--spacing-3` | 0.75rem |
| `--spacing-4` | 1rem |
| `--spacing-5` | 1.25rem |
| `--spacing-6` | 1.5rem |
| `--spacing-8` | 2rem |
| `--spacing-10` | 2.5rem |
| `--spacing-12` | 3rem |
| `--spacing-16` | 4rem |
| `--spacing-20` | 5rem |

### Border Radius
| Token | Value |
|-------|-------|
| `--radius-sm` | 0.25rem |
| `--radius-md` | 0.375rem |
| `--radius-lg` | 0.5rem |
| `--radius-xl` | 0.75rem |
| `--radius-full` | 9999px |

### Shadows
| Token | Value |
|-------|-------|
| `--shadow-sm` | 0 1px 2px 0 rgb(0 0 0 / 0.05) |
| `--shadow-md` | 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) |
| `--shadow-lg` | 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1) |

### Transitions
| Token | Value |
|-------|-------|
| `--transition-fast` | 150ms ease |
| `--transition-base` | 200ms ease |
| `--transition-slow` | 300ms ease |

---

## 6. Breakpoints & Container

### Breakpoints
| Name | Min Width | Usage |
|------|-----------|-------|
| `sm` | 640px | Small phones landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |

### Container
- Max-width: 1280px (`max-w-7xl`)
- Centered, `px-4` mobile / `px-6` desktop

---

## 7. Accessibility Specifications — WCAG 2.2 AA (D16 Approved)

| Requirement | Specification |
|-------------|---------------|
| Focus ring | `2px solid var(--color-primary)`, offset 2px |
| Contrast ratios | 4.5:1 minimum for text, 3:1 for UI components |
| Touch targets | Minimum 44x44px (exceeds WCAG 2.2 AA 24x24px) |
| Skip-to-content link | First focusable element |
| All images | `alt` attributes (empty for decorative) |
| Focus visible | 2px solid primary, offset 2px |
| Focus not obscured (2.4.11/12) | Sticky headers don't obscure focus |
| Target size (2.5.8) | ≥ 24x24px (we use ≥ 44x44px per AD-12) |
| Semantic HTML | header, nav, main, footer, section, article |
| ARIA landmarks | role="search", role="navigation", etc. |

---

## 8. Imagery & Icons

- Images: WebP preferred, JPEG fallback, lazy-loaded (`loading="lazy"`)
- Placeholder: colored box with aspect ratio, no real images in repo
- Icons: SVG inline, 24x24 base, stroke-based, `var(--color-text-secondary)`
- No icon library installed in Sprint 0 — inline SVGs only

---

## 9. Responsive Breakpoints (Tailwind)

| Name | Min Width | Usage |
|------|-----------|-------|
| `sm` | 640px | Small phones landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |

Container max-width: 1280px (`max-w-7xl`), centered, `px-4` mobile / `px-6` desktop.

---

## 10. Decisions Requiring Confirmation

- [ ] Final brand colors (current palette is placeholder) — **PO provides at Sprint 1 start**
- [ ] Font selection (system fonts vs Google Fonts — license/cost TBD) — **System fonts approved (D5)**
- [ ] Logo assets (to be provided by Product Owner) — **PO provides at Sprint 1 start**
- [ ] Whether dark mode is included in MVP (currently deferred) — **Deferred to post-MVP**

---

**Document Status:** Sprint 1 deliverable — approved at Gate 4 (Design System Approval)
**Dependencies:** M7-M11 (brand assets), D5 (confirmed), D9 (confirmed)
**Traceability:** PRD → PPS → VISUAL_DIRECTION → DESIGN_SYSTEM → WIREFRAMES → ACCEPTANCE_CRITERIA