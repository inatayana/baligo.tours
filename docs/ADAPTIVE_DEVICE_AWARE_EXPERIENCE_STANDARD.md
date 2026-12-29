# Adaptive & Device-Aware Experience Standard — BaliGO

> **Status:** Draft standard — standards definition only, NOT implementation authorization
> **Repository:** `inatayana/baligo.tours`
> **Branch:** `exec/exec-03-r12-adaptive-device-aware-standard-2026-12-29`
> **Date:** 2026-12-29
> **Owner:** Product Owner approval required before any implementation

## 1. Purpose and Scope

This document defines BaliGO's engineering and QA baseline for **Adaptive, Device-Aware, and Context-Aware user experiences**. It is a standards definition that guides future implementation, component design, testing strategy, accessibility, and performance validation.

This standard:

- Establishes mandatory baseline requirements for all BaliGO user interfaces.
- Defines requirements that apply only to particular components or features.
- Identifies future enhancements that require explicit implementation authorization.
- Does **not** authorize implementation of any part of this standard in the current sprint.
- Is compatible with BaliGO's existing Astro static-first/hybrid architecture (AD-6, AD-8).
- Does **not** mandate RESS or server-side device detection as the default approach.

Approved Product Owner Decisions (AD-1 through AD-12) remain in force and are preserved exactly as specified.

## 2. Principles

### 2.1 Responsive Layout vs. Adaptive Layout vs. Device/Context-Aware Behavior

| Approach | Definition | BaliGO Position |
|----------|-----------|-----------------|
| **Responsive layout** | Layout fluidly adjusts based on viewport size using CSS media queries and flexible units. | Default approach for all layouts. |
| **Adaptive layout** | Discrete layouts for predefined breakpoints, with component behavior changing at each tier. | Used where content-driven breakpoints require distinct layouts (e.g., bottom nav on mobile, top nav on desktop). |
| **Device/context-aware behavior** | Behavior adapts based on device capabilities, input method, orientation, network conditions, or user preferences detected at runtime. | Applied through progressive enhancement and browser capability detection where genuine capability constraints exist. |

### 2.2 Progressive Enhancement and Capability-Aware Design

- Core content and functionality must be available without JavaScript where the Astro static-first model allows.
- Enhanced behavior (interactive components, client-side hydration) is layered on top using React `client:` directives where already approved.
- Features must degrade gracefully when a capability is unavailable (e.g., no touch, no pointer, reduced motion, data saver).
- Device capability adaptation must be based on **genuine capability constraints**, not unreliable assumptions about device identity (user-agent sniffing is prohibited).

### 2.3 Mandatory vs. Component-Specific vs. Future Requirements

| Priority | Definition | Example |
|----------|-----------|---------|
| **Mandatory baseline** | Applies to all BaliGO pages and components. | 44×44px touch target target, keyboard navigation, WCAG 2.2 AA contrast. |
| **Component/feature-specific** | Applies only to particular components or features where relevant. | Bottom navigation on mobile only; Search Pill expansion on mobile only. |
| **Future enhancement** | Requires explicit implementation authorization before adoption. | Server-side device detection, network-adaptive payloads, camera/GPS/sensor features. |

## 3. Acceptance Criteria

### A. Layout and Viewport

| ID | Criterion | Priority | Test Method | Evidence Requirement |
|----|-----------|----------|-------------|---------------------|
| A1 | Mobile, tablet, and desktop layouts adapt appropriately at each breakpoint tier. | Mandatory | Playwright viewport testing at each tier | Screenshot + layout inspection per tier |
| A2 | Breakpoints are content-driven rather than based solely on device names. | Mandatory | Source inspection of Tailwind config/CSS media queries | Breakpoint definitions documented |
| A3 | Layout changes do not unintentionally lose user input or state. | Mandatory | Interaction testing across breakpoints | State preservation verified per transition |
| A4 | Portrait and landscape orientation remain usable. | Mandatory | Orientation emulation testing | No overlap/clipping in either orientation |
| A5 | Content reflows at 320 CSS px without unnecessary two-dimensional scrolling. | Mandatory (WCAG 2.2 AA 1.4.10) | Playwright at 320px width | Horizontal scroll absence verified |
| A6 | No unintended overflow, clipping, overlap, or truncation. | Mandatory | Visual + automated overflow detection | Overflow report per viewport |
| A7 | Essential functions remain visible and usable at all tiers. | Mandatory | Task-completion testing | Essential user flows pass per tier |
| A8 | Secondary information may collapse or reposition where appropriate. | Component-specific | Component-level inspection | Collapse/reposition behavior documented per component |

### B. Input and Interaction

| ID | Criterion | Priority | Test Method | Evidence Requirement |
|----|-----------|----------|-------------|---------------------|
| B1 | Primary touch targets aim for 44×44 CSS px or larger unless a documented design exception applies. | Mandatory | Playwright `boundingBox()` measurement | Measured dimensions per interactive element |
| B2 | Critical functionality must not depend exclusively on hover. | Mandatory | Keyboard + touch testing | No hover-only critical paths |
| B3 | Keyboard navigation supports logical Tab and Shift+Tab order. | Mandatory (WCAG 2.2 AA 2.1.1, 2.4.3) | Keyboard-only navigation testing | Tab order log per page |
| B4 | Interactive controls support appropriate Enter, Space, and Escape behavior. | Mandatory (WCAG 2.2 AA 2.1.1) | Keyboard interaction testing | Key mapping verified per control type |
| B5 | Focus remains visible and is not obscured by sticky UI. | Mandatory (WCAG 2.2 AA 2.4.7, 2.4.11) | Focus-visible testing with sticky headers/footers | Focus obstruction report |
| B6 | Touch and pointer interaction patterns are appropriate to their input capabilities. | Mandatory | Pointer/touch capability testing | Interaction pattern documented per input mode |

**Note:** 44×44 CSS px is BaliGO's ergonomic target, not the WCAG 2.2 AA minimum requirement (which is 24×24 CSS px for targeting). The 44×44 target is a BaliGO design-system choice for improved touch ergonomics on mobile.

### C. Navigation and Overlays

| ID | Criterion | Priority | Test Method | Evidence Requirement |
|----|-----------|----------|-------------|---------------------|
| C1 | Mobile navigation may use bottom navigation or drawer patterns when appropriate. | Component-specific | Component inspection + browser testing | Pattern documented per breakpoint |
| C2 | Desktop navigation may use top navigation or sidebar patterns. | Component-specific | Component inspection + browser testing | Pattern documented per breakpoint |
| C3 | Mobile overlays may use bottom sheets or full-screen dialogs. | Component-specific | Overlay interaction testing | Overlay behavior documented |
| C4 | Desktop overlays may use centered dialogs or side panels. | Component-specific | Overlay interaction testing | Overlay behavior documented |
| C5 | Overlay behavior must support keyboard operation, focus management, scrolling, and safe closure. | Mandatory (WCAG 2.2 AA) | Keyboard overlay testing | Focus trap + escape closure verified |
| C6 | Sticky UI must respect device safe-area insets. | Component-specific | Safe-area CSS inspection + device testing | `env(safe-area-inset-*)` usage documented |

### D. Accessibility and User Preferences

| ID | Criterion | Priority | Test Method | Evidence Requirement |
|----|-----------|----------|-------------|---------------------|
| D1 | Reduced-motion preference is respected for non-essential animation. | Mandatory (WCAG 2.2 AA) | `prefers-reduced-motion` testing | Animation behavior with preference on/off |
| D2 | Text enlargement up to 200% remains usable. | Mandatory (WCAG 2.2 AA 1.4.4) | Browser zoom / text-size testing | Layout usability at 200% |
| D3 | Layout and interaction support appropriate device input and orientation. | Mandatory | Cross-input testing | Input/orientation matrix results |
| D4 | No essential information or functionality is removed merely because a user has a particular device or preference. | Mandatory | Capability-based feature gating review | Feature availability matrix per capability |
| D5 | Accessibility testing includes automated checks and manual keyboard/interaction verification. | Mandatory | Automated axe/WAVE + manual keyboard | Combined accessibility report |

### E. Responsive Media and Capability-Aware Behavior

| ID | Criterion | Priority | Test Method | Evidence Requirement |
|----|-----------|----------|-------------|---------------------|
| E1 | Images use responsive delivery techniques such as `srcset` and appropriate sizing. | Mandatory | HTML/img source inspection + network inspection | `srcset`/`sizes` present on all images |
| E2 | Media payloads should be suitable for viewport and display density. | Mandatory | Network payload inspection per viewport | Image payload by breakpoint documented |
| E3 | Heavy or non-essential functionality may be reduced under slow network or data-saving conditions when reliable browser/platform signals exist. | Future enhancement | `Save-Data`/effectiveType testing (when implemented) | Not applicable until implemented |
| E4 | Camera, GPS, and sensor features require permission handling and a usable fallback when those capabilities are unavailable or denied. | Future enhancement | Feature detection + permission testing | Not applicable until implemented |
| E5 | Device capability adaptation must be based on genuine capability constraints, not unreliable assumptions about device identity. | Mandatory | User-agent sniffing prohibition review | No UA-based device gating in code |

### F. Performance and Stability

| ID | Criterion | Target | Measurement Context |
|----|-----------|--------|---------------------|
| F1 | CLS (Cumulative Layout Shift) | ≤ 0.1 | Lab + field, 75th percentile |
| F2 | LCP (Largest Contentful Paint) | ≤ 2.5 seconds | Lab + field, 75th percentile |
| F3 | INP (Interaction to Next Paint) | ≤ 200 milliseconds | Lab + field, 75th percentile |
| F4 | Core Web Vitals field targets evaluated at 75th percentile where field data exists. | 75th percentile | Field measurement (RUM) |
| F5 | Lab tests and field measurements must be reported separately. | N/A | Separate lab/field reports |
| F6 | Avoid excessive font, media, and JavaScript payloads. | Budget-defined | Bundle size audit per build |
| F7 | Key controls must not shift unexpectedly during loading. | N/A | Layout shift observation during load |
| F8 | Performance requirements must not be claimed as verified without appropriate measurement. | N/A | Measurement evidence required per claim |

**Reference:** [Core Web Vitals — web.dev](https://web.dev/vitals/), [WCAG 2.2 AA — W3C](https://www.w3.org/WAI/WCAG22/quickref/)

### G. QA Profiles

| Profile | Viewport / Condition | Purpose |
|---------|---------------------|---------|
| Compact mobile | 320–360 CSS px | Minimum reflow threshold (WCAG 1.4.10) |
| Standard mobile | 375–430 CSS px | Common mobile device widths |
| Mobile landscape | 375–430 CSS px, landscape | Orientation handling |
| Tablet portrait | 640–768 CSS px | Tablet breakpoint boundary |
| Tablet landscape | 640–768 CSS px, landscape | Tablet orientation handling |
| Desktop | 1280–1440 CSS px | Primary desktop breakpoint |
| Narrow desktop browser window | 768–1024 CSS px | Desktop in narrow window |
| Keyboard-only navigation | Any viewport | WCAG 2.1.1, 2.4.3 compliance |
| Reduced motion | Any viewport | `prefers-reduced-motion` compliance |
| Text enlargement | Any viewport, 200% | WCAG 1.4.4 compliance |
| Slow network profile | Slow 3G / `Save-Data` | Network-adaptive behavior |
| Low-end device performance profile | Constrained CPU/memory | INP/LCP on constrained devices |

### H. Evidence and Test Methodology

| Method | Role in Evidence | Limitations |
|--------|-----------------|-------------|
| Playwright or equivalent browser automation | Primary method for repeatable viewport, interaction, and regression testing | Emulation does not prove physical-device behavior |
| Responsive viewport and orientation testing | Validates layout adaptation across tiers | Emulated, not physical |
| Keyboard and interaction testing | Validates WCAG keyboard operability | Manual + automated |
| Visual regression testing | Detects unintended visual changes | Baseline-dependent |
| Automated accessibility testing | Catches common WCAG issues | Not comprehensive; manual needed |
| Manual accessibility verification | Validates keyboard focus, screen reader, contrast | Resource-intensive |
| Real-device browser testing | Validates physical iOS/Android behavior | **Required for safe-area, touch, and device-specific claims** |
| Performance lab testing | Measures LCP, INP, CLS in controlled environment | Lab ≠ field |
| Field Core Web Vitals measurement | Measures real-user experience at 75th percentile | Requires RUM deployment |

**Critical limitation:** Browser viewport emulation (e.g., Playwright device emulation, Chrome DevTools device mode) does **not** prove actual behavior on physical iOS or Android devices. Touch target dimensions, safe-area insets, hover behavior, and performance characteristics measured in emulation must be validated on physical devices before any device-specific claim is made.

Every acceptance criterion in Sections A–F must have a test method and evidence requirement appropriate to its nature, as specified in the tables above.

## 4. Architectural Position

- Compatible with BaliGO's Astro static-first/hybrid direction (AD-6, AD-8).
- Default approach: responsive CSS, adaptive components, progressive enhancement, browser capability detection.
- Server-side device-specific rendering may be considered **only** where a documented architectural or measured performance benefit justifies the additional complexity.
- RESS or server-side device detection is **not** the default approach.
- React client-side hydration (`client:load`, `client:idle`) used where already approved for interactivity.

## 5. Implementation Authorization Statement

**This standard does not authorize implementation.**

Adoption of any requirement in this standard—mandatory, component-specific, or future enhancement—requires separate Product Owner approval and implementation planning. This document is a standards definition only.

Priorities:
- **Mandatory baseline** requirements may be implemented as part of approved sprint scope when explicitly authorized.
- **Component-specific** requirements apply only when the relevant component is in scope.
- **Future enhancement** requirements (E3, E4) require explicit implementation authorization before any work begins.

## 6. Reference Standards

- [WCAG 2.2 AA — W3C Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)
- [Core Web Vitals — web.dev](https://web.dev/vitals/)
- [INP ≤ 200ms — Core Web Vitals target](https://web.dev/articles/inp)
- [Reflow 320 CSS px — WCAG 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow)
- [Target size 24×24 CSS px — WCAG 2.2 AA 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)

## 7. Document History

| Version | Date | Change | Author |
|---------|------|--------|--------|
| 0.1 | 2026-12-29 | Initial draft standard | Engineering |

---

*End of standard. No implementation is authorized by this document alone.*
