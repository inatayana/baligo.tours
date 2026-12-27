# PAGE_SPECS_CONTACT.md — Contact / Inquiry Design Specification

> Sprint 1 Product & Design Readiness deliverable. Detailed page specification for visual mockup creation.

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Route**: `/contact`
> **Dependencies**: `docs/DESIGN_TOKENS.md`, `docs/COMPONENT_SPECS.md`, `docs/VISUAL_REVIEW_PACKAGE.md`, `docs/PAGE_SPECS_PRODUCT_DETAIL.md`
> **Next Gate**: Visual Approval Gate — Owner must approve concrete visual mockups before coding
> **Critical**: Form is DEMO — no submission mechanism in MVP. All contact details are [PLACEHOLDER].

---

## 1. Page Overview

| Property | Value |
|----------|-------|
| **Page Name** | Contact / Inquiry |
| **Route** | `/contact` (also `/contact?tours=slug1,slug2` for prefilled context) |
| **Purpose** | General inquiries + tour-specific inquiries (from Product Detail CTA) |
| **Entry Points** | NavTop "Contact Us", Product Detail "Contact for Inquiry", Footer links, direct URL |
| **Key Features** | Demo notice banner, Contact form (demo), Contact info cards (placeholders), FAQ accordion |
| **Conversion** | Form submit → Demo success toast (no actual submission) |

---

## 2. Page Structure (Desktop ≥1024px)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ NAV TOP (sticky)                                                            │
│  BaliGO                                    Tours  Experiences  Contact Us  │
├─────────────────────────────────────────────────────────────────────────────┤
│ BREADCRUMB                                                                  │
│  Home / Contact                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ DEMO NOTICE BANNER (sticky top, below nav)                                  │
│  ⚠️ Demo Notice: This form has no submission mechanism in MVP. Inquiries   │
│  will not be sent. Contact details are placeholders.                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────┐  ┌────────────────────────┐   │
│ │ CONTACT FORM (flex: 1, max-width: 600px) │  │ CONTACT INFO           │   │
│ │                                          │  │ (flex: 0 0 320px)      │   │
│ │  ⚠️ Demo Notice (inline repeat)          │  │                        │   │
│ │                                          │  │  Get in Touch          │   │
│ │  Name *                                  │  │  We'd love to hear     │   │
│ │  [________________________]              │  │  from you.             │   │
│ │                                          │  │                        │   │
│ │  Email *                                 │  │  📧 Email              │   │
│ │  [________________________]              │  │  [PLACEHOLDER:         │   │
│ │                                          │  │   inquiry@baligo.tours] │   │
│ │  Tour Interest                           │  │                        │   │
│ │  [Select tour... ▼]                      │  │  📞 Phone              │   │
│ │                                          │  │  [PLACEHOLDER:         │   │
│ │  Message *                               │  │   +62 361 XXX XXXX]    │   │
│ │  [________________________]              │  │                        │   │
│ │  [________________________]              │  │  📍 Address            │   │
│ │  [________________________]              │  │  [PLACEHOLDER:         │   │
│ │  [________________________]              │  │   Bali, Indonesia]     │   │
│ │                                          │  │                        │   │
│ │  [Send Inquiry (Demo)] ← Primary full    │  │  🏢 Office Hours       │   │
│ │                                          │  │  Mon-Fri: 9AM-6PM WIB  │   │
│ │  Demo: Form submitted (no actual         │  │  Sat: 9AM-1PM WIB      │   │
│ │  submission). In production, this        │  │  Sun: Closed           │   │
│ │  would send to inquiry@baligo.tours      │  │                        │   │
│ └──────────────────────────────────────────┘  └────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────────┤
│ FAQ SECTION                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────┐   │
│  │ ▼ How do I book a tour?                                              │   │
│  │   Currently, booking is not available in MVP. Use "Contact for      │   │
│  │   Inquiry" on any tour page to express interest.                    │   │
│  ├──────────────────────────────────────────────────────────────────────┤   │
│  │ ▼ What is the BaliGO Curated Standard?                              │   │
│  │   Our internal quality framework ensuring authenticity, safety,     │   │
│  │   and guest satisfaction. Learn more →                              │   │
│  ├──────────────────────────────────────────────────────────────────────┤   │
│  │ ▼ How can I become a BaliGO partner?                                │   │
│  │   Contact us at [PLACEHOLDER: partners@baligo.tours] for partner    │   │
│  │   inquiries.                                                        │   │
│  └──────────────────────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────────────────────┤
│ FOOTER                                                                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Page Structure (Tablet 768–1023px)

```
┌─────────────────────────────────────────────────────┐
│ NAV TOP (sticky) — condensed                        │
├─────────────────────────────────────────────────────┤
│ BREADCRUMB                                          │
├─────────────────────────────────────────────────────┤
│ DEMO NOTICE BANNER                                  │
├─────────────────────────────────────────────────────┤
│ CONTACT FORM (full width, max-width: 600px, centered)│
│  ⚠️ Demo Notice                                     │
│  Name * [____________]                              │
│  Email * [____________]                             │
│  Tour Interest [Select... ▼]                        │
│  Message * [____________] ×4                        │
│  [Send Inquiry (Demo)]                              │
│  Demo success toast                                 │
├─────────────────────────────────────────────────────┤
│ CONTACT INFO (2-column grid)                        │
│  📧 Email          📞 Phone                         │
│  📍 Address        🏢 Hours                         │
├─────────────────────────────────────────────────────┤
│ FAQ (Accordion)                                     │
├─────────────────────────────────────────────────────┤
│ FOOTER                                              │
└─────────────────────────────────────────────────────┘
```

---

## 4. Page Structure (Mobile ≤767px)

```
┌─────────────────────┐
│ HEADER MOBILE       │
│  BaliGO      🔍     │
├─────────────────────┤
│ DEMO NOTICE BANNER (sticky, below header)           │
│  ⚠️ Demo: No submission. Placeholders only.        │
├─────────────────────┤
│ CONTACT FORM                                         │
│  ⚠️ Demo Notice                                     │
│  Name * [____________]                              │
│  Email * [____________]                             │
│  Tour Interest [Select... ▼]                        │
│  Message * [____________]                           │
│  [____________]                                     │
│  [____________]                                     │
│  [Send Inquiry (Demo)]  ← full width                │
│  Toast: "Demo: Form submitted (no actual..."        │
├─────────────────────┤
│ CONTACT INFO (stacked cards)                        │
│  ┌─────────────────────────────────────────────┐   │
│  │ 📧 Email                                    │   │
│  │ [PLACEHOLDER: inquiry@baligo.tours]        │   │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │ 📞 Phone                                    │   │
│  │ [PLACEHOLDER: +62 361 XXX XXXX]            │   │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │ 📍 Address                                  │   │
│  │ [PLACEHOLDER: Bali, Indonesia]             │   │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │ 🏢 Office Hours                             │   │
│  │ Mon-Fri 9-6, Sat 9-1, Sun Closed (WIB)     │   │
│  └─────────────────────────────────────────────┘   │
├─────────────────────┤
│ FAQ (Accordion)                                     │
│  ▼ How do I book a tour?                            │
│  ▼ What is BaliGO Curated Standard?                 │
│  ▼ How can I become a partner?                      │
├─────────────────────┤
│ FOOTER                                              │
├─────────────────────┤
│ NAV BOTTOM (fixed)                                │
│  🏠  🔍  💔  🗺️  👤                              │
└─────────────────────┘
```

---

## 5. Section Specifications

### 5.1 Demo Notice Banner

| Property | Specification |
|----------|---------------|
| **Component** | Custom `DemoNotice` |
| **Position** | `position: sticky`, `top: 64px` (desktop) / `top: 56px` (mobile), `z-index: var(--z-sticky) - 1` |
| **Layout** | `display: flex`, `align-items: center`, `gap: var(--space-3)`, `padding: var(--space-3) var(--space-4)`, `background: var(--color-warning-bg)`, `border: 1px solid var(--color-warning)`, `border-radius: var(--radius-md)`, `margin: var(--space-4) var(--space-container-x)` |
| **Icon** | `⚠️` `--icon-md` (24px) |
| **Text** | `font: var(--text-body-sm)`, `color: var(--color-text-primary)` — **"Demo Notice: This form has no submission mechanism in MVP. Inquiries will not be sent. Contact details are placeholders."** |
| **Dismissible** | No — persistent reminder. `role="status"`, `aria-live="polite"` |
| **Mobile** | Full width, `margin: 0`, `border-radius: 0`, `border-left: none`, `border-right: none` |
| **Accessibility** | Announced on page load. High contrast (warning bg/text). |

### 5.2 Contact Form (Demo)

| Property | Specification |
|----------|---------------|
| **Component** | `ContactForm` (see `COMPONENT_SPECS.md` Section 7.1) |
| **Layout** | `max-width: 600px`, centered, `padding: var(--space-6) var(--space-4)` |
| **Inline Demo Notice** | Repeat banner notice at form top (smaller: `var(--text-caption)`) |
| **Fields** | |
| | 1. **Name** — `InputText`, `required`, `autocomplete="name"` |
| | 2. **Email** — `InputText`, `type="email"`, `required`, `autocomplete="email"` |
| | 3. **Tour Interest** — `SelectSegment`, `optional`, options: "General Inquiry" + tour titles from URL param `?tours=` or all tours |
| | 4. **Message** — `Textarea`, `required`, `minlength="20"`, `maxlength="2000"`, counter |
| **Submit Button** | `ButtonPrimary` full-width — **"Send Inquiry (Demo)"** |
| **Loading State** | Button: `loading` spinner, `disabled` |
| **Success (Demo)** | `Toast` variant `success` — **"Demo: Form submitted (no actual submission). In production, this would send to [PLACEHOLDER: inquiry@baligo.tours]"** |
| **Error** | Inline per field: `aria-invalid="true"`, `aria-describedby="field-error"`, `Toast` variant `error` for submit errors |
| **Prefill from Product Detail** | URL `?tours=sunrise-trek-mount-batur` → Tour Interest = "Sunrise Trek Mount Batur", Message prefill: "I'm interested in the Sunrise Trek Mount Batur tour. Please provide more details." |
| **Accessibility** | All labels `<label for="id">`. Required: `aria-required="true"`. Error: `aria-invalid`, `aria-describedby`. Demo notice: `aria-live="polite"`. |

### 5.3 Contact Info Cards

| Property | Specification |
|----------|---------------|
| **Component** | Custom `ContactInfoCard` |
| **Desktop** | Sidebar, `flex: 0 0 320px`, `padding: var(--space-5)`, `background: var(--color-surface-secondary)`, `border-radius: var(--radius-lg)`, `height: fit-content`, `position: sticky`, `top: 64px + demo-banner-height` |
| **Tablet/Mobile** | Stacked cards, full width, `gap: var(--space-3)` |
| **Card Structure** | `display: flex`, `align-items: flex-start`, `gap: var(--space-3)`, `padding: var(--space-4)`, `background: var(--color-surface-primary)`, `border: 1px solid var(--color-border-subtle)`, `border-radius: var(--radius-md)` |
| **Icon** | `--icon-lg` (32px), `color: var(--color-brand-primary)`, `flex-shrink: 0` |
| **Content** | `font: var(--text-body-sm)`, `color: var(--color-text-secondary)` |
| **Labels** | Bold: `font-weight: 600`, `color: var(--color-text-primary)` |
| **Values** | All `[PLACEHOLDER: ...]` — **PO to provide verified details** |
| **Links** | Email: `mailto:` (placeholder). Phone: `tel:` (placeholder). |
| **Accessibility** | Icons `aria-hidden="true"`. Links have accessible names. |

### 5.4 FAQ Accordion

| Property | Specification |
|----------|---------------|
| **Component** | Custom `FAQAccordion` using `<details>`/`<summary>` |
| **Layout** | `max-width: 800px`, `margin: var(--space-8) auto`, `padding: 0 var(--space-4)` |
| **Items** | 1. **How do I book a tour?** — Answer references MVP booking exclusion. 2. **What is the BaliGO Curated Standard?** — Links to `/about#curated-standard` (D17). 3. **How can I become a BaliGO partner?** — References `[PLACEHOLDER: partners@baligo.tours]`. |
| **Summary** | `font: var(--text-body)`, `font-weight: 500`, `color: var(--color-text-primary)`, `padding: var(--space-3) 0`, `cursor: pointer`, `list-style: none`, `::marker { display: none }`, `::-webkit-details-marker { display: none }` |
| **Icon** | Chevron right (closed) / down (open) — `--icon-sm`, `color: var(--color-text-secondary)`, `transition: transform var(--transition-fast)` |
| **Content** | `font: var(--text-body-sm)`, `color: var(--color-text-secondary)`, `padding-top: var(--space-2)`, `padding-bottom: var(--space-3)`, `border-bottom: 1px solid var(--color-border-subtle)` (except last) |
| **Accessibility** | Native `<details>` — keyboard operable, `aria-expanded` auto. Focus visible on summary. |

### 5.5 Breadcrumb Section (Detailed)

| Property | Specification |
|----------|---------------|
| **Component** | `Breadcrumb` (see `COMPONENT_SPECS.md` Section 3.8) |
| **Placement** | Below NavTop, above Demo Notice Banner (desktop/tablet). Below HeaderMobile (mobile). |
| **Hierarchy** | Home > Contact |
| **Height** | 48px |
| **Background** | `var(--color-surface-secondary)` |
| **Font** | `var(--breadcrumb-font-size)`, `var(--breadcrumb-font-weight)` |
| **Separator** | `/` with `var(--breadcrumb-gap)` spacing |
| **Current Page** | `aria-current="page"`, `font-weight: 600`, not a link |
| **Mobile Truncation** | Not needed (only 2 items) |
| **ARIA** | `<nav aria-label="Breadcrumb">` with `<ol>` |
| **Structured Data** | `BreadcrumbList` (JSON-LD): Home → Contact |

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

---

## 6. Responsive Behavior

| Breakpoint | Layout | Demo Banner | Form | Contact Info | FAQ |
|------------|--------|-------------|------|--------------|-----|
| Mobile (≤767px) | Single column | Sticky below header | Full width, stacked | Stacked cards | Accordion |
| Tablet (768–1023px) | Form centered + info grid | Sticky below nav | Centered, max 600px | 2-col grid | Accordion |
| Desktop (≥1024px) | Two-column (form + sidebar) | Sticky below nav | Left column, max 600px | Right sticky sidebar | Below both |

---

## 7. Accessibility Annotations (WCAG 2.2 AA)

| Criterion | Implementation |
|-----------|----------------|
| **1.1.1 Non-text Content** | Icons: `aria-hidden="true"` + text labels. Demo banner icon: decorative. |
| **1.3.1 Info & Relationships** | `<main>`, `<form>`, `<fieldset>` for form groups, `<aside>` for contact info, `<section>` for FAQ. Headings: h1 (page), h2 (sections), h3 (FAQ questions). |
| **1.4.3 Contrast** | Demo banner: warning colors meet 4.5:1. Form labels/inputs 4.5:1. Placeholders 3:1 (acceptable). Focus rings 3:1+. |
| **1.4.4 Resize Text** | Fluid type, no overflow at 200% zoom. Form stays usable. |
| **2.1.1 Keyboard** | Form: tab order logical. FAQ: Enter/Space toggles. Demo banner: not focusable (status). |
| **2.1.2 No Keyboard Trap** | No traps. |
| **2.4.3 Focus Order** | Skip link → Breadcrumb → Demo banner → Form fields → Submit → Contact info → FAQ → Footer. |
| **2.4.7 Focus Visible** | All form controls: 3px brand primary ring. FAQ summary: focus ring. |
| **2.5.5 Target Size** | Form inputs: 48px height. Buttons: 48px. FAQ summary: full-width tap target. |
| **3.2.2 On Input** | No auto-submit. Tour Interest select: no auto-action. |
| **3.3.1 Error Identification** | Inline errors with `aria-invalid`, `aria-describedby`. Required fields announced. |
| **3.3.2 Labels** | All inputs have explicit `<label for="id">`. Tour Interest: `<label>` + `select`. |
| **3.3.3 Error Suggestion** | Email: "Enter a valid email". Message: "Message must be at least 20 characters". |
| **4.1.3 Status Messages** | Demo banner: `aria-live="polite"`. Toast: `aria-live="polite"`. Form errors: `aria-live="assertive"`. |

---

## 8. Content Placeholders (Require PO)

| Placeholder | Location | Status |
|-------------|----------|--------|
| `[PLACEHOLDER: inquiry@baligo.tours]` | Demo banner, form success toast, contact info email | **PENDING — PO to provide** |
| `[PLACEHOLDER: +62 361 XXX XXXX]` | Contact info phone | **PENDING — PO to provide** |
| `[PLACEHOLDER: Bali, Indonesia]` | Contact info address | **PENDING — PO to provide** |
| `[PLACEHOLDER: partners@baligo.tours]` | FAQ partner question | **PENDING — PO to provide** |
| `[PLACEHOLDER: office hours]` | Contact info hours | **PENDING — PO to provide** |
| `[PLACEHOLDER: tourism license]` | Footer (if shown) | **PENDING — PO to provide** |

---

## 9. Analytics Events

| Event | Trigger | Properties |
|-------|---------|------------|
| `contact_page_view` | Page load | `entry_point: "nav\|product_detail\|footer\|direct"`, `prefill_tour: "slug\|null"` |
| `contact_form_field_focus` | Field focus | `field: "name\|email\|tour_interest\|message"` |
| `contact_form_field_blur` | Field blur (validation) | `field`, `valid: boolean`, `error_type: "required\|email\|minlength\|null"` |
| `contact_form_submit` | Submit clicked | `fields_filled: count`, `tour_interest: "slug\|general\|null"` |
| `contact_form_submit_success` | Demo success toast shown | `tour_interest`, `demo: true` |
| `contact_info_click` | Email/phone link clicked | `type: "email\|phone\|address"` |
| `faq_opened` | FAQ item opened | `question: "booking\|curated_standard\|partner"` |

---

## 10. SEO & Meta

| Property | Value |
|----------|-------|
| **Title** | `Contact Us — BaliGO` |
| **Description** | `Get in touch with BaliGO for tour inquiries, partnerships, or general questions. Demo form — no submission in MVP.` |
| **Canonical** | `https://baligo.tours/contact` |
| **Robots** | `index, follow` |
| **Structured Data** | `ContactPage` (JSON-LD), `Organization` with `[PLACEHOLDER]` contact info |

---

## 11. Performance Budgets

| Metric | Budget |
|--------|--------|
| **LCP** | ≤ 2.5s (form heading) |
| **INP** | ≤ 200ms (form interactions, FAQ toggles) |
| **CLS** | ≤ 0.1 (demo banner sticky, form layout stable) |
| **Total JS** | ≤ 30KB (gz) — form validation, FAQ, toast |

---

## 12. File References

- `docs/DESIGN_TOKENS.md` — Tokens (warning colors, placeholder content tokens)
- `docs/COMPONENT_SPECS.md` — ContactForm, InputText, SelectSegment, Textarea, ButtonPrimary, Toast
- `docs/VISUAL_REVIEW_PACKAGE.md` — Visual mockup (ASCII)
- `docs/PAGE_SPECS_PRODUCT_DETAIL.md` — Product Detail (entry point, prefill)
- `AD-9` — MVP exclusions (no booking, contact for pricing)
- `D9` — Contact for pricing
- `D16` — WCAG 2.2 AA
- `D17` — BaliGO Curated Standard (FAQ link)

---

## 13. Outstanding Owner Decisions

| Decision | Spec Section | Status |
|----------|--------------|--------|
| Verified business email | 5.1, 5.2, 5.3, 8 | **PENDING — PO to provide** |
| Verified business phone | 5.3, 8 | **PENDING — PO to provide** |
| Verified business address | 5.3, 8 | **PENDING — PO to provide** |
| Office hours | 5.3, 8 | **PENDING — PO to provide** |
| Partner email | 5.4, 8 | **PENDING — PO to provide** |
| Tourism license | Footer, 8 | **PENDING — PO to provide** |
| Demo notice wording | 5.1, 5.2 | **Current: "Demo Notice: This form has no submission mechanism in MVP. Inquiries will not be sent. Contact details are placeholders."** |
| Mega Menu content mapping | 5.6 | **PENDING — PO to provide** |
| Breadcrumb hierarchy | 5.5 | **PENDING — PO to confirm** |