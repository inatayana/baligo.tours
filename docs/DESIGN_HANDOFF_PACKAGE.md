# DESIGN_HANDOFF_PACKAGE.md — Design Handoff Package Index

> **SCOPE UPDATE (BGO-ARCH-01, 2026-12-26):** References to AD-9 exclusions/disabled booking flows are historical;
> **superseded by AD-13..AD-21** (AD-20). The full platform now includes active booking/payment/admin/e-voucher
> flows. Design tokens, brand, navigation, and accessibility specifications remain valid; see
> `docs/TECHNICAL_ARCHITECTURE.md` and `docs/PRODUCT_DATA_MODEL.md` for platform behavior.

> Sprint 1 Product & Design Readiness deliverable. Complete design specification package for visual mockup creation and Owner visual approval.

## Status

> **Status**: Sprint 1 — Design Specification Complete
> **Phase**: Product & Design Readiness
> **Authorization**: PO authorized Sprint 1 start (previous gate)
> **Next Gate**: **Visual Approval Gate** — Owner must explicitly approve concrete visual mockups (Figma/Sketch) before any UI coding begins
> **Application Coding**: UNAUTHORIZED until Visual Approval Gate passed
> **Deployment**: UNAUTHORIZED until Sprint 6 exit criteria met

---

## 1. Package Overview

This Design Handoff Package contains **10 specification documents** providing complete design direction for the 4 core pages of BaliGO.tours. All specifications reference approved Product Owner decisions (AD-1..AD-12, D5, D9, D16, D17, D18) and preserve pending decisions (GB-01, GB-02, M15) and missing information (M12, M15, contact details).

### 1.1 Core Pages Covered

| Page | Route | Specification Document |
|------|-------|------------------------|
| **Homepage** | `/` | `PAGE_SPECS_HOMEPAGE.md` |
| **Explore / Catalogue** | `/explore` | `PAGE_SPECS_EXPLORE.md` |
| **Product Detail** | `/tours/[slug]` | `PAGE_SPECS_PRODUCT_DETAIL.md` |
| **Contact / Inquiry** | `/contact` | `PAGE_SPECS_CONTACT.md` |

### 1.2 Cross-Cutting Specifications

| Specification | Document | Purpose |
|---------------|----------|---------|
| **Design Tokens** | `DESIGN_TOKENS.md` | Colors, typography, spacing, shadows, radii, breakpoints, touch targets, safe areas, motion |
| **Component Specs** | `COMPONENT_SPECS.md` | 17 reusable components with states, accessibility, responsive behavior |
| **Responsive Behavior** | `RESPONSIVE_BEHAVIOR.md` | Breakpoint system, container layout, fluid scaling, gestures, safe areas, reduced motion |
| **Accessibility Annotations** | `ACCESSIBILITY_ANNOTATIONS.md` | WCAG 2.2 AA compliance per criterion, component checklist, testing scripts |
| **Visual Review Package** | `VISUAL_REVIEW_PACKAGE.md` | ASCII mockups with revised CTA hierarchy (accepted UX direction) |

---

## 2. File Inventory

### 2.1 Specification Documents (Created This Session)

| File | Status | Lines | Key Content |
|------|--------|-------|-------------|
| `docs/DESIGN_TOKENS.md` | ✅ Complete | ~550 | 19 token categories, WCAG contrast verified, placeholders marked |
| `docs/COMPONENT_SPECS.md` | ✅ Complete | ~750 | 17 components, Search Pill state diagram, CTA hierarchy |
| `docs/PAGE_SPECS_HOMEPAGE.md` | ✅ Complete | ~500 | Hero LCP priority, Search Pill integration, Discovery 8 cards |
| `docs/PAGE_SPECS_EXPLORE.md` | ✅ Complete | ~550 | Search Pill sticky, TourCard grid, infinite scroll, active filters |
| `docs/PAGE_SPECS_PRODUCT_DETAIL.md` | ✅ Complete | ~650 | Two-column desktop, sticky CTA bar mobile, revised CTA hierarchy |
| `docs/PAGE_SPECS_CONTACT.md` | ✅ Complete | ~550 | Demo notice banner, demo form, placeholder contact info, FAQ |
| `docs/RESPONSIVE_BEHAVIOR.md` | ✅ Complete | ~500 | 7 breakpoints, fluid scaling, touch targets, safe areas, reduced motion |
| `docs/ACCESSIBILITY_ANNOTATIONS.md` | ✅ Complete | ~800 | WCAG 2.2 AA per criterion, component checklist, screen reader scripts |

### 2.2 Existing Documentation (Referenced)

| File | Purpose |
|------|---------|
| `docs/VISUAL_REVIEW_PACKAGE.md` | ASCII visual mockups with accepted CTA hierarchy revision |
| `docs/DESIGN_SYSTEM.md` | Design system overview (complements tokens) |
| `docs/WIREFRAMES.md` | 9 pages × 3 breakpoints wireframes |
| `docs/SITEMAP.md` | Page hierarchy with AD-12 navigation |
| `docs/CONTENT_MATRIX.md` | Content inventory with status/owners |
| `docs/USER_JOURNEYS.md` | 5 user journeys with traceability |
| `docs/VISUAL_DIRECTION.md` | Brand visual direction, approved palette |
| `docs/HERO_COPY_PROPOSALS.md` | Hero copy options (Option A recommended) |
| `docs/ACCEPTANCE_CRITERIA.md` | S0-S6 criteria including S3-11, S3-12, S3-13 |
| `SPRINT_1_READINESS.md` | Sprint 1 plan with gates, DoR/DoD |
| `docs/DECISION_LOG.md` | All decisions AD-1..AD-12, D16..D19, PD-20, PD-21 |
| `docs/MISSING_INFO_ASSUMPTIONS.md` | M1..M18 status, assumptions A1..A10 |

---

## 3. Design Decisions Summary

### 3.1 Approved & Applied Decisions

| Decision | Description | Applied In |
|----------|-------------|------------|
| **AD-1** | Master Brand: BaliGO | All specs |
| **AD-2** | Descriptor: Destination & Hospitality | All specs |
| **AD-3** | Tagline: Discover Bali Beyond the Ordinary | Homepage hero, SEO |
| **AD-4** | Domain: baligo.tours | SEO, canonical URLs |
| **AD-5** | Primary Language: English | `lang="en"`, content |
| **AD-6** | Stack: Astro + React + TypeScript + Tailwind | Implementation notes |
| **AD-7** | Hosting: Cloudflare Pages | Performance budgets |
| **AD-8** | Architecture: Static-first, islands | Component specs |
| **AD-9** | MVP Exclusions: No Supabase/Auth/Midtrans/Booking | Contact for pricing, disabled booking CTA, demo form |
| **AD-10** | 8 BaliGO Categories | Discovery, Search Pill WHAT, TourCard mapping |
| **AD-11** | PWA Approved | Service worker notes in tokens |
| **AD-12** | Mobile-first UX: Search Pill, Bottom Nav, 44px touch, safe areas | All specs |
| **D5** | System Fonts | Typography tokens |
| **D9** | Contact for Pricing | All price displays |
| **D16** | WCAG 2.2 AA | Accessibility annotations, contrast verification |
| **D17** | BaliGO Curated Standard | Trust signals, FAQ |
| **D18** | Sprint Cadence: 1 week | Sprint planning |
| **PD-20** | Saved/Trips/Profile Disabled | NavBottom, Product Detail save |
| **PD-21** | Search Pill Collapsed/Expanded | SearchPill component, page specs |

### 3.2 Key UX Decisions (This Package)

| Decision | Rationale | Reference |
|----------|-----------|-----------|
| **Contact for Inquiry = Primary CTA** | Only actionable conversion in MVP (AD-9) | `COMPONENT_SPECS.md`, `PAGE_SPECS_PRODUCT_DETAIL.md`, `VISUAL_REVIEW_PACKAGE.md` |
| **Book This Tour = Disabled + "Coming Soon"** | AD-9 exclusion, AD-12 non-functional controls | `COMPONENT_SPECS.md` (ButtonDisabled), `PAGE_SPECS_PRODUCT_DETAIL.md` |
| **Demo Contact Form** | No submission mechanism in MVP | `PAGE_SPECS_CONTACT.md`, `COMPONENT_SPECS.md` |
| **All Contact Details = [PLACEHOLDER]** | No fabricated business info | `DESIGN_TOKENS.md`, `PAGE_SPECS_CONTACT.md`, `PAGE_SPECS_PRODUCT_DETAIL.md` |
| **Hero Image = LCP Priority** | INP ≤ 200ms, no lazy-load on LCP | `PAGE_SPECS_HOMEPAGE.md`, `PAGE_SPECS_PRODUCT_DETAIL.md` |
| **Brand Secondary Restricted to Dark** | Fails WCAG AA on white (2.1:1) | `DESIGN_TOKENS.md`, `ACCESSIBILITY_ANNOTATIONS.md` |

---

## 4. Outstanding Owner Decisions Required

### 4.1 Visual Approval Gate Blockers (Must Resolve Before Mockup Creation)

| ID | Decision | Spec Impact | Status |
|----|----------|-------------|--------|
| **GB-01** | **Brand assets / placeholder authorization** — Hero images, category images, tour gallery images, OG images | `PAGE_SPECS_HOMEPAGE.md`, `PAGE_SPECS_EXPLORE.md`, `PAGE_SPECS_PRODUCT_DETAIL.md`, `DESIGN_TOKENS.md` | **PENDING — PO to authorize** |
| **GB-02** | **Hero subheading copy approval** — "Curated tours, authentic experiences, local connections" or alternative | `PAGE_SPECS_HOMEPAGE.md`, `HERO_COPY_PROPOSALS.md` | **PENDING — PO to approve** |

### 4.2 Content & Data Decisions (Required for Complete Mockups)

| ID | Decision | Spec Impact | Status |
|----|----------|-------------|--------|
| **M12** | GitHub org/repo name | Sprint 2 dependency only | **PENDING — Sprint 2** |
| **M15** | Original definition requires source verification | Documentation only | **UNRESOLVED — Non-blocker** |
| **Contact Email** | Verified business email | `DESIGN_TOKENS.md`, `PAGE_SPECS_CONTACT.md`, `PAGE_SPECS_PRODUCT_DETAIL.md` | **PENDING — PO to provide** |
| **Contact Phone** | Verified business phone | `DESIGN_TOKENS.md`, `PAGE_SPECS_CONTACT.md` | **PENDING — PO to provide** |
| **Contact Address** | Verified business address | `DESIGN_TOKENS.md`, `PAGE_SPECS_CONTACT.md` | **PENDING — PO to provide** |
| **Tourism License** | License number for footer | `DESIGN_TOKENS.md`, `PAGE_SPECS_CONTACT.md` | **PENDING — PO to provide** |
| **Social Handles** | Instagram, Facebook, etc. | `DESIGN_TOKENS.md`, `PAGE_SPECS_HOMEPAGE.md`, `PAGE_SPECS_CONTACT.md` | **PENDING — PO to provide** |
| **Location List** | WHERE segment options | `COMPONENT_SPECS.md`, `PAGE_SPECS_EXPLORE.md` | **PENDING — PO to provide** |
| **Category Data** | 8 BaliGO categories with slugs, descriptions | `COMPONENT_SPECS.md`, `PAGE_SPECS_HOMEPAGE.md`, `PAGE_SPECS_EXPLORE.md` | **PENDING — PO to provide** |
| **Tour Data** | Verified tour content (all fields) | `PAGE_SPECS_EXPLORE.md`, `PAGE_SPECS_PRODUCT_DETAIL.md` | **PENDING — PO to provide** |
| **Partner Email** | For FAQ partner question | `PAGE_SPECS_CONTACT.md` | **PENDING — PO to provide** |
| **Office Hours** | Verified business hours | `PAGE_SPECS_CONTACT.md` | **PENDING — PO to provide** |

### 4.3 Strategic Decisions (Post-MVP / Sprint 2+)

| ID | Decision | Status |
|----|----------|--------|
| **D19** | Hosting: Cloudflare Pages vs Workers comparison | **PENDING REVIEW — Sprint 2** |
| **Dark Mode** | Implementation decision | **PENDING — PO to decide** |
| **Multi-language** | Indonesian, Chinese, Japanese | **POST-MVP** |
| **PWA Strategy** | Service worker, caching, offline | **PENDING — Sprint 4** |

---

## 5. Verification Report

### 5.1 Specification Completeness

| Area | Complete | Verified |
|------|----------|----------|
| **Design Tokens** | ✅ | ✅ Contrast verified, placeholders marked |
| **Component Specs** | ✅ | ✅ 17 components, all states, accessibility |
| **Homepage Spec** | ✅ | ✅ Hero LCP, Search Pill, Discovery, Trust |
| **Explore Spec** | ✅ | ✅ Search Pill sticky, TourCard grid, infinite scroll |
| **Product Detail Spec** | ✅ | ✅ Two-column, sticky CTA, revised hierarchy |
| **Contact Spec** | ✅ | ✅ Demo form, placeholder info, FAQ |
| **Responsive Behavior** | ✅ | ✅ 7 breakpoints, fluid scaling, gestures |
| **Accessibility** | ✅ | ✅ WCAG 2.2 AA per criterion, component checklist |

### 5.2 Cross-Reference Consistency

| Check | Status |
|-------|--------|
| **Token References** | All specs reference `DESIGN_TOKENS.md` tokens |
| **Component References** | All specs reference `COMPONENT_SPECS.md` components |
| **Decision Traceability** | AD-1..AD-12, D5, D9, D16, D17, D18, PD-20, PD-21 cited |
| **Pending Decisions** | GB-01, GB-02, M12, M15, contact placeholders consistently marked |
| **WCAG Contrast** | Verified in `DESIGN_TOKENS.md` and `ACCESSIBILITY_ANNOTATIONS.md` |
| **Touch Targets** | 44px minimum (AD-12) enforced in all components |
| **Safe Areas** | `env(safe-area-inset-*)` applied in sticky elements |

### 5.3 Scope Compliance

| Constraint | Compliant | Evidence |
|------------|-----------|----------|
| **No Application Code** | ✅ | All deliverables are markdown specifications |
| **No Git Initialization** | ✅ | M12 unresolved, Sprint 2 dependency |
| **No Dependency Installation** | ✅ | Design specs only |
| **No Backend Services** | ✅ | Demo form, disabled booking, contact for pricing |
| **No Fabricated Info** | ✅ | All contact details = `[PLACEHOLDER]` |
| **AD-1..AD-12 Preserved** | ✅ | All decisions cited and applied |
| **Pending Decisions Marked** | ✅ | GB-01, GB-02, M12, M15, contact placeholders |
| **Proposals Not Approved** | ✅ | Dark mode, multi-language marked as pending |

---

## 6. Next Steps

### 6.1 Immediate (PO Action Required)

1. **Resolve GB-01**: Authorize brand assets / provide placeholder image strategy
2. **Resolve GB-02**: Approve hero subheading copy (Option A recommended)
3. **Provide Contact Details**: Verified email, phone, address, license, social handles
4. **Provide Content Data**: Location list, 8 categories, tour data, office hours, partner email

### 6.2 Sprint 1 Execution (Design Team)

1. **Create Visual Mockups** in Figma/Sketch using this package:
   - Homepage (desktop + mobile)
   - Explore (desktop + mobile)
   - Product Detail (desktop + mobile)
   - Contact (desktop + mobile)
2. **Apply Approved Assets** once GB-01 resolved
3. **Incorporate Approved Copy** once GB-02 resolved
4. **Use Real Data** for content-heavy mockups once PO provides

### 6.3 Visual Approval Gate

1. **Owner Reviews** concrete visual mockups (not ASCII)
2. **Owner Approves** visual baseline explicitly
3. **Only Then** → Sprint 2 Engineering Foundation authorized

### 6.4 Sprint 2+ (Post-Approval)

1. **Implement Tokens** as CSS custom properties + Tailwind config
2. **Build Components** per `COMPONENT_SPECS.md`
3. **Integrate Real Content** per `CONTENT_MATRIX.md`
4. **Automated Accessibility Testing** per `ACCESSIBILITY_ANNOTATIONS.md`

---

## 7. Document Control

| Property | Value |
|----------|-------|
| **Package Version** | 1.0 |
| **Created** | Sprint 1 — Product & Design Readiness |
| **Author** | Principal Architect (Agent) |
| **Reviewed By** | Product Owner (Pending) |
| **Approved By** | Product Owner (Pending — Visual Approval Gate) |
| **Classification** | Internal — Design Handoff |
| **Related Gates** | Sprint 0 Sign-off (Complete), Sprint 1 Start (Authorized), Visual Approval Gate (Pending) |

---

## 8. Quick Reference: File Map

```
docs/
├── DESIGN_HANDOFF_PACKAGE.md          ← THIS FILE (index)
├── DESIGN_TOKENS.md                   ← Colors, type, spacing, shadows, radii, breakpoints
├── COMPONENT_SPECS.md                 ← 17 components, states, Search Pill diagram
├── PAGE_SPECS_HOMEPAGE.md             ← Hero, Search Pill, Discovery, Trust
├── PAGE_SPECS_EXPLORE.md              ← Search Pill sticky, TourCard grid, infinite scroll
├── PAGE_SPECS_PRODUCT_DETAIL.md       ← Two-column, sticky CTA, revised hierarchy
├── PAGE_SPECS_CONTACT.md              ← Demo form, placeholder info, FAQ
├── RESPONSIVE_BEHAVIOR.md             ← 7 breakpoints, fluid scaling, gestures, safe areas
├── ACCESSIBILITY_ANNOTATIONS.md       ← WCAG 2.2 AA per criterion, testing scripts
├── VISUAL_REVIEW_PACKAGE.md           ← ASCII mockups (accepted CTA hierarchy)
├── VISUAL_DIRECTION.md                ← Brand direction, approved palette
├── DESIGN_SYSTEM.md                   ← Design system overview
├── WIREFRAMES.md                      ← 9 pages × 3 breakpoints
├── SITEMAP.md                         ← Page hierarchy
├── CONTENT_MATRIX.md                  ← Content inventory
├── USER_JOURNEYS.md                   ← 5 journeys with traceability
├── HERO_COPY_PROPOSALS.md             ← Hero copy options
├── ACCEPTANCE_CRITERIA.md             ← S0-S6 criteria
├── SPRINT_1_READINESS.md              ← Sprint 1 plan
├── DECISION_LOG.md                    ← All decisions
├── MISSING_INFO_ASSUMPTIONS.md        ← M1-M18, A1-A10
├── PRD.md                             ← Product requirements
├── PPS.md                             ← Platform specifications
├── AGENTS.md                          ← Project governance
└── README.md                          ← Root deliverables list
```

---

**END OF DESIGN HANDOFF PACKAGE**

> This package is complete for Sprint 1 Product & Design Readiness. Visual mockup creation can begin once GB-01 and GB-02 are resolved. No UI coding is authorized until the Owner explicitly approves the visual baseline at the Visual Approval Gate.