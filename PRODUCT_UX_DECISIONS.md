# Product UX Decisions — BaliGO.tours

> EXEC-09 reconciliation note (2026-12-27): historical MVP UX record reconciled under R-01/R-02. AD-20 governs platform scope and supersedes AD-9 (AD-9 historical MVP scope retained); AD-10 remains canonical with **eight** categories (Nature is a discovery/filter attribute, not a ninth category). Platform-target auth/accounts (AD-20/D25/D26) are not implemented or authorized for BUILD.

## PD-20: Saved / Trips / Profile in MVP Without Authentication

### User Need & Problem
**Need:** Users expect bottom navigation tabs (Saved, Trips, Profile) to be functional per AD-12 navigation structure.
**Problem (historical MVP):** No authentication in MVP (AD-9 — superseded by AD-20; platform target D25/D26 pending, not implemented) — these features require user accounts. AD-12 mandates: "Non-functional controls not represented as completed features."

### Recommended Behavior
**Disabled state with clear visual treatment:**
- Visual: Opacity 0.5, grayscale icons, muted label text
- Interaction: `aria-disabled="true"`, `tabindex="-1"` (removed from tab order)
- Tooltip: "Coming soon — requires account" on hover/focus
- Click handler: Prevent default, show toast: "This feature requires an account. Coming in a future release."
- Accessibility: Announced as "disabled, coming soon" via screen reader

### Alternatives Considered
| Alternative | Rejected Because |
|-------------|------------------|
| Hide tabs entirely | Violates AD-12 navigation structure (tabs must exist per AD-12) |
| Show login prompt on click | Misleading — no auth in MVP; would be fake functionality |
| Redirect to Contact page | Misleading — not a contact action |

### UX & Technical Implications
- **UX:** Users see the feature exists but understand it's coming; no false expectations
- **Technical:** Minimal — CSS opacity, `aria-disabled`, tooltip, click handler
- **Accessibility:** `aria-disabled="true"`, `tabindex="-1"`, tooltip announced by screen readers

### Testable Acceptance Criteria (Add to ACCEPTANCE_CRITERIA.md Sprint 3)
```
| S3-12 | Saved/Trips/Profile tabs non-functional state | Mobile viewport | Visit `/` | Tabs visible but muted; aria-disabled="true"; tooltip "Coming soon — requires account" on hover; click shows toast "This feature requires an account. Coming in a future release." |
```

### PO Approval Required: **YES** — Material UX decision affecting AD-12 compliance

---

## PD-21: Mobile Search Pill Behavior

### User Need & Problem
**Need:** Users need access to all 4 search fields (WHERE, WHEN, WHAT, WHO) on mobile without overwhelming the header.
**Problem:** WIREFRAMES §11 documents "Global Search Pill: single-line vs expanded on mobile" as unresolved. AD-12 requires all 4 fields accessible.

### Recommended Behavior
**Collapsed single-line with expand-on-tap:**
- **Default state:** Single line: `🔍 WHERE • WHEN • WHAT • WHO` (truncated, ellipsis)
- **Tap behavior:** Expands to full 4-field pill (vertical stack or horizontal scroll)
- **Collapse:** Auto-collapse on field blur or outside tap
- **Accessibility:** `aria-expanded`, `aria-controls`, focus management on expand/collapse
- **Desktop:** Always expanded inline (per AD-12)

### Alternatives Considered
| Alternative | Rejected Because |
|-------------|------------------|
| Always expanded (4 fields) | Consumes excessive header space on mobile |
| Single field with tabs | Adds complexity, hides other fields |
| Modal on tap | Disrupts flow, harder to dismiss |

### UX & Technical Implications
- **UX:** Space-efficient; progressive disclosure; all fields accessible
- **Technical:** React state for expanded/collapsed; `aria-expanded`, `aria-controls`; focus management
- **Accessibility:** `aria-expanded`, `aria-controls`, focus management on expand/collapse

### Testable Acceptance Criteria (Add to ACCEPTANCE_CRITERIA.md Sprint 3)
```
| S3-13 | Global Search Pill mobile collapsed/expanded | Mobile viewport | Visit `/` | Pill shows collapsed single-line; tap expands to 4 fields; tap outside collapses; focus managed |
```

### PO Approval Required: **YES** — Material UX decision affecting AD-12 compliance

---

## Search & Catalogue Interaction Without Live Booking Engine or Backend Search

### Current State
- **Client-side filtering only** (static build, no backend API)
- **All tours loaded at build** into Astro content collection
- **Filtering executed in browser** (React Island or vanilla JS)
- **No server-side search** in MVP
- **Performance:** ≤ 100 tours without pagination acceptable

### Placeholder-Driven Design During Sprint 1

#### Tour Cards (Sprint 1-3)
- **Data:** Placeholder images, titles, locations, durations, "Contact for pricing"
- **Content source:** `CONTENT_MATRIX.md` placeholder data
- **Implementation:** `TourCard.astro` with placeholder data; real content Sprint 4

#### Filter Bar (Sprint 3-4)
- **Chips:** All + 8 categories (single-select per Architect default; AD-10 canonical, EXEC-09 R-02)
- **Sort:** Price low→high, Duration, Name
- **Logic:** Client-side filter on static collection
- **Empty state:** "No tours match your criteria" + Clear filters

#### Search (Global Search Pill)
- **WHERE:** Substring match on location (case-insensitive)
- **WHEN:** Exact date match (future: range)
- **WHAT:** Category equality (AD-10); "All" = no filter
- **WHO:** Group size ≥ value
- **Combined:** AND logic across all active filters

### Placeholder-Driven Design Principles (Sprint 1-3)

| Principle | Implementation |
|-----------|----------------|
| **Clear placeholder messaging** | "Contact for pricing" (not fake prices); placeholder images with alt text |
| **Non-functional CTAs clearly distinct** | "Book This Tour" disabled, muted, `aria-disabled="true"`, tooltip |
| **Placeholder content clearly marked** | `CONTENT_MATRIX.md` status = PLACEHOLDER |
| **No fake data** | No fake reviews, ratings, availability, booking counts |
| **Progressive enhancement** | Core content works without JS; filters enhance |

### Search & Catalogue Without Backend

| Feature | MVP Implementation | Future Enhancement |
|---------|-------------------|-------------------|
| **Search** | Client-side substring match on location | Backend search API |
| **Filters** | Client-side category filter | Server-side facets |
| **Sort** | Client-side (Price, Duration, Name) | Server-side with DB indexes |
| **Pagination** | None (≤100 tours) | Cursor-based pagination |
| **Availability** | Not shown (placeholder) | Real-time availability API |
| **Booking** | Disabled "Contact for inquiry" | Real booking engine |

### User Journey: Search → Filter → Detail → Contact

```
Home → Search Pill (WHERE/WHEN/WHAT/WHO)
  → Tours Listing (filtered client-side)
    → Filter Chips (8 categories + All) + Sort
      → Tour Card → Tour Detail
        → "Book This Tour" (disabled) → "Contact for inquiry"
          → Contact Form (placeholder) → Toast "This is a demo"
```

---

## PD-22: Placeholder-Driven Design During Sprint 1

### Principles for Sprint 1 (Design Sprint)

| Principle | Implementation | Validation |
|-----------|----------------|------------|
| **Real structure, placeholder content** | Real components, placeholder data | Wireframes match PPS specs |
| **Real interactions, placeholder outcomes** | Real navigation, forms, filters; placeholder results | S3-1..S3-11 acceptance criteria |
| **Clear placeholder indicators** | "Contact for pricing", placeholder images, demo toasts | Visual inspection |
| **No fake data** | No fake reviews, ratings, availability | Visual inspection |
| **Accessibility from day one** | WCAG 2.2 AA from Sprint 1 | Axe + manual check |

### Sprint 1 Deliverables (UX-Focused)

| Deliverable | UX Focus | Acceptance |
|-------------|----------|------------|
| Brand messaging | Hero copy, tagline, voice | S1-1 |
| Eight categories | Category definitions, filter chips (AD-10 canonical; Nature secondary discovery attribute only) | S1-2 |
| Sitemap | Page hierarchy, AD-12 nav | S1-3 |
| Wireframes | All pages, AD-12 nav, mobile/desktop | S1-4 |
| User journeys | Search, discovery, inquiry | S1-5 |
| Content strategy | Owners, due dates, status | S1-6 |
| Design system | Colors, typography, components, a11y | S1-7 |
| AD-12 nav spec | Search Pill, bottom nav, top nav, safe areas, 44px | S1-8 |
| Accessibility target | WCAG 2.2 AA confirmed | S1-9 |

---

## UX Issues That Could Cause Confusion/Friction

| Issue | Severity | Mitigation |
|-------|----------|------------|
| Saved/Trips/Profile look functional but disabled | High | PD-20: Clear disabled state |
| Search Pill mobile truncated | Medium | PD-21: Expand-on-tap |
| "Contact for pricing" looks like real price | Medium | Clear "Contact for pricing" label |
| "Book This Tour" looks functional | High | Disabled, muted, tooltip |
| Contact form appears functional | Medium | Placeholder toast: "This is a demo" |
| No URL state for search/share | Medium | Defer M18 to Sprint 4 |
| No loading states | Low | Add skeleton loaders Sprint 3 |
| No offline indication | Medium | PWA offline fallback page |

---

## PO Approval Summary

| Decision | Required | Recommendation | Status |
|----------|----------|----------------|--------|
| PD-20: Saved/Trips/Profile disabled state | **YES** | Muted, `aria-disabled`, tooltip, toast | **Approved** |
| PD-21: Mobile Search Pill behavior | **YES** | Collapsed single-line, expand-on-tap | **Approved** |
| Filter chips: single-select | No | Architect default: single-select | Delegated |
| Price sorting: "Contact" = Infinity | No | Architect default | Delegated |
| Search Pill mobile: collapsed expand-on-tap | **YES** | Collapsed single-line, expand-on-tap | **Approved** |

---

**Product UX Decisions Complete.** PD-20 and PD-21 **Approved**. All other UX decisions delegated to Architect with documented defaults.