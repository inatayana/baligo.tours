# Mobile-First UX Review — BaliGO.tours

> EXEC-09 reconciliation note (2026-12-27): historical review reconciled under R-02 (AD-10 canonical eight categories; Nature is a discovery/filter attribute, not a ninth category). AD-20 supersedes AD-9 for platform target; platform features are not implemented or authorized for BUILD.

## 1. Mobile Navigation Clarity and Hierarchy

### Current State (Per WIREFRAMES.md, SITEMAP.md, PPS.md)

**Mobile Bottom Navigation (5 tabs):**
1. **Discover** → Home (`/`) — Active
2. **Explore** → Tours (`/tours`) — Active
3. **Saved** → `/saved` — Disabled ("Coming soon")
4. **Trips** → `/trips` — Disabled ("Coming soon")
5. **Profile** → `/profile` — Disabled ("Coming soon")

**Desktop Top Navigation:**
- Logo (home)
- Global Search Pill (inline, expanded)
- Primary links: Tours, About, Contact
- Secondary: Language (future, disabled), Login (future, disabled)

**Mobile Hamburger Menu (Fallback):**
- Tours, About, Contact, FAQ, Privacy, Terms

### Findings

| Aspect | Finding | Severity |
|--------|---------|----------|
| **Bottom nav discoverability** | 5 tabs visible, 3 disabled — users may not understand why 60% of nav is unavailable | Medium |
| **Saved/Trips/Profile** | Included per AD-12 but non-functional (no auth) — risk of "non-functional controls represented as completed" (AD-12 violation) | High |
| **Hamburger fallback** | Exists but hidden behind icon — accessibility fallback only | Low |
| **Desktop vs Mobile parity** | Desktop has top nav + search; mobile has bottom nav + search — consistent hierarchy | ✅ Good |
| **Safe areas** | CSS `env(safe-area-inset-bottom)` specified for bottom nav | ✅ Good |

**Recommendation:** Implement clear disabled state for Saved/Trips/Profile (muted, `aria-disabled`, tooltip "Coming soon — requires account"). See PD-20 recommendation.

---

## 2. Discoverability of Content

### Eight Categories (AD-10 — canonical, EXEC-09 R-02)
| Category | Filter Chip | Tour Detail Access |
|----------|-------------|-------------------|
| BaliGO Tours | Tours | ✅ |
| BaliGO Experiences | Experiences | ✅ |
| BaliGO Activities | Activities | ✅ |
| BaliGO Culinary | Culinary | ✅ |
| BaliGO Workshops & Classes | Workshops & Classes (internal slug `crafted` retained) | ✅ |
| BaliGO Retreats | Retreats | ✅ |
| BaliGO Mobility | Mobility | ✅ |
| BaliGO Hospitality | Hospitality | ✅ |

> Nature is a secondary discovery/filter attribute, not a customer-facing primary category (not a filter chip value).

### Discoverability Assessment

| Aspect | Finding | Severity |
|--------|---------|----------|
| **Category visibility** | All 8 category chips (+ All) visible in filter bar (WIREFRAMES §3; AD-10 canonical) | ✅ Good |
| **Tour card info** | Image, title, location, duration, price placeholder (WIREFRAMES §2.3) | ✅ Good |
| **Filter + Sort** | Chips + Sort dropdown (Price, Duration, Name) | ✅ Good |
| **Search integration** | Global Search Pill filters WHERE/WHEN/WHAT/WHO | ✅ Good |
| **No results handling** | Specified: "No tours match your criteria" + Clear filters | ✅ Good |

**Gap:** Price sorting with "Contact for pricing" items — needs deterministic sorting (Architect default: "Contact" = Infinity, sorted last).

---

## 3. Global Search Pill: WHERE, WHEN, WHAT, WHO

### Current Specification (PPS.md §4, §5; WIREFRAMES.md)

| Field | Type | Mobile Behavior |
|-------|------|-----------------|
| WHERE | Text/Autocomplete | Collapsed to icon/single-line |
| WHEN | Date/Range | Native date picker |
| WHAT | Select (8 categories + All) | Dropdown |
| WHO | Number Select (1-10+) | Stepper |

### Current Mobile Behavior (WIREFRAMES §2.2)
- Mobile: Search Pill collapsed to icon or single-line
- Desktop: Inline, expanded
- Tablet: Hybrid

### Issues Identified

| Issue | Severity | Recommendation |
|-------|----------|----------------|
| **Mobile collapsed state** | WIREFRAMES §11: "single-line vs expanded" unresolved | **PD-21**: Collapsed single-line with expand-on-tap (see PD-21 below) |
| **Progressive disclosure** | All 4 fields on mobile may overwhelm | Collapsed single-line with expand-on-tap |
| **Autocomplete for WHERE** | Not specified | Add autocomplete with debounce |
| **WHEN range vs single date** | "Date/Range" ambiguous | Single date for MVP; range future |
| **WHO stepper UX** | Native stepper on mobile | Native stepper with min/max |

---

## 4. Search Interaction & Progressive Disclosure

### Current Behavior (PPS.md §5, §7)
- **Client-side filtering** (static build, no backend)
- **AND logic** across all active filters
- **Partial filter behavior**: Empty fields = no filter on that dimension
- **URL/State sync**: Pending M18 (Search URL parameter convention)

### Issues

| Issue | Severity | Recommendation |
|-------|----------|----------------|
| **No URL/state sync** | M18 pending — no shareable links | Defer to Sprint 4 (M18 Sprint 3 end) |
| **No backend search** | Client-side only — ≤100 tours acceptable | Acceptable for MVP |
| **No results UX** | Specified but not validated | Add S3-12 acceptance criteria |
| **Partial filter persistence** | Not specified | Persist in sessionStorage |

---

## 5. Bottom Navigation: Discover, Explore, Saved, Trips, Profile

### Current State (PPS.md §4, WIREFRAMES.md)

| Tab | Route | MVP State | AD-12 Compliance |
|-----|-------|-----------|------------------|
| Discover | `/` | Active | ✅ |
| Explore | `/tours` | Active | ✅ |
| Saved | `/saved` | Disabled | ⚠️ Non-functional |
| Trips | `/trips` | Disabled | ⚠️ Non-functional |
| Profile | `/profile` | Disabled | ⚠️ Non-functional |

### Critical Issue: Non-functional Tabs

**AD-12 Requirement:** "Non-functional controls not represented as completed features"

| Issue | Severity | Recommendation |
|-------|----------|----------------|
| 3/5 tabs disabled | High | **PD-20**: Clear disabled state (muted, `aria-disabled`, tooltip "Coming soon — requires account") |
| No auth in MVP | High | Accept — tabs exist in structure but visually disabled |
| Accessibility | High | `aria-disabled="true"`, `tabindex="-1"`, tooltip on hover/focus |

---

## 6. Search, Filtering, Sorting, Product Card Usability

### Tour Card (WIREFRAMES §2.3, PPS §3 PPS-UI-005)
| Field | Display | Notes |
|-------|---------|-------|
| Image | 4:3, object-cover, placeholder | ✅ |
| Title | h3 | ✅ |
| Location | text-sm | ✅ |
| Duration | text-sm | ✅ |
| Price | text-lg font-bold (placeholder) | ⚠️ "Contact for pricing" |
| CTA | Link → Tour Detail | ✅ |

### Filter Bar (PPS §6.3, WIREFRAMES §3)
- **Chips**: All + 8 categories (single-select per Architect default; AD-10 canonical)
- **Sort**: Price low→high, high→low; Duration; Name
- **Mobile**: Horizontal scroll or stack vertically

### Issues
| Issue | Severity | Recommendation |
|-------|----------|----------------|
| Filter chips: single vs multi-select | WIREFRAMES §11: "TBD" | **Architect default: Single-select** (simpler) |
| Price sorting with "Contact for pricing" | Mixed string/numeric | **Architect default**: "Contact" = Infinity (last) |
| Sort dropdown on mobile | Space-constrained | Horizontal scroll or modal |

---

## 7. Touch Targets, Safe Areas, Readability, Keyboard, Accessibility

### Current Specs (DESIGN_SYSTEM.md, PPS.md §12, DEVELOPMENT_STANDARDS.md §5)

| Requirement | Spec | Status |
|-------------|------|--------|
| Touch targets | ≥ 44x44px | ✅ Specified (AD-12, DESIGN_SYSTEM §7) |
| Safe areas | CSS `env(safe-area-inset-*)` | ✅ Specified (PPS §10) |
| Focus visible | 2px solid primary, offset 2px | ✅ Specified (DESIGN_SYSTEM §7) |
| Contrast | 4.5:1 text, 3:1 UI | ✅ Specified (WCAG 2.2 AA) |
| Semantic HTML | header, nav, main, footer, section | ✅ Specified |
| Skip-to-content | First focusable element | ✅ Specified |
| Focus not obscured (WCAG 2.2) | 2.4.11/2.4.12 | ✅ Specified (PPS §12) |
| Target size (WCAG 2.2) | ≥ 24x24px (we use 44x44px) | ✅ Exceeds |

### Gaps
| Gap | Severity | Recommendation |
|-----|----------|----------------|
| Keyboard trap testing | Not specified | Add to Sprint 3 acceptance criteria |
| Focus order validation | Not specified | Add to Sprint 3 acceptance criteria |
| Screen reader testing | Not specified | Add to Sprint 5 accessibility audit |

---

## 8. Loading, Empty, Error, Disabled, Unavailable States

### Specified States (PPS.md §16)

| State | Context | Message/Action |
|-------|---------|----------------|
| Empty tours | Filter/Search | "No tours match your criteria" + Clear filters |
| No search results | Search | "No experiences found" + Broaden search |
| No saved items | Saved tab | "Nothing saved yet" + Explore tours |
| No trips | Trips tab | "No trips yet" + Plan a trip |
| 404 | Invalid route | "Page Not Found" + Return Home |
| Form validation | Contact form | Inline field errors |
| Offline | PWA | `/offline` fallback with cached tours |
| Form submit offline | Contact | Disabled, "Submit when online" |

### Missing States
| Missing State | Severity | Recommendation |
|---------------|----------|----------------|
| Loading skeleton for tour grid | Medium | Add skeleton loaders for tour cards |
| Image load error | Medium | Placeholder SVG with retry |
| Form submit success (placeholder) | Low | Toast: "Thank you! This is a demo — no message sent." |
| Network error toast | Medium | "Unable to submit. Please try later." |

---

## 9. User Journey Friction Analysis

### Core Journeys (PRD.md §4)

| Journey | Steps | Friction Points |
|---------|-------|-----------------|
| **Discover Experiences** | Home → Search Pill → Tours → Filter → Detail → Contact | Search Pill mobile collapsed state; no URL sync |
| **Browse by Category** | Home/Tours → Category Filter → Cards → Detail → Inquiry | Filter chips mobile horizontal scroll |
| **Plan Trip** | Saved → Trips → Profile | **All disabled** — high friction |
| **Learn About** | Home → About → Contact | Low |
| **Legal** | Footer → Privacy/Terms | Low |

### Key Friction Points

| Friction | Severity | Mitigation |
|----------|----------|------------|
| Saved/Trips/Profile disabled | High | PD-20: Clear disabled state + toast |
| Search Pill mobile collapsed | Medium | PD-21: Expand-on-tap |
| No URL state sync | Medium | Defer M18 to Sprint 4 |
| No backend search | Low | Client-side acceptable for ≤100 tours |
| Contact form placeholder | Low | Clear placeholder messaging |

---

## 10. Desktop Behavior & Responsive Adaptation

### Breakpoints (DESIGN_SYSTEM.md §6, PPS §10)
| Name | Min Width | Usage |
|------|-----------|-------|
| `sm` | 640px | Small phones landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |

### Responsive Rules (PPS §10)

| Component | Mobile (≤768px) | Tablet (769–1024px) | Desktop (>1024px) |
|-----------|-----------------|---------------------|-------------------|
| Header | Search Pill collapsed, no top nav | Search Pill expanded, top nav visible | Search Pill inline, top nav |
| Bottom Nav | Visible (fixed) | Hidden | Hidden |
| Hamburger | Visible (fallback) | Visible (fallback) | Hidden |
| Tour Grid | 1 column | 2 columns | 3 columns |
| Tour Detail | Single column | Two-col, right not sticky | Two-col, right sticky |
| Filter Bar | Horizontal scroll/stack | Horizontal | Inline |
| Touch Targets | ≥ 44x44px | ≥ 44x44px | ≥ 44x44px |

### Assessment
| Aspect | Finding | Severity |
|--------|---------|----------|
| Mobile-first approach | ✅ Mobile designed first | ✅ Good |
| Tablet hybrid | ✅ Hybrid defined | ✅ Good |
| Touch targets consistent | ✅ 44px all breakpoints | ✅ Good |
| Safe areas | ✅ CSS env() | ✅ Good |

---

## 10. UX Recommendations Summary

| Rec ID | Area | Recommendation | PO Approval |
|--------|------|----------------|-------------|
| **UX-01** | Bottom nav disabled tabs | Muted, `aria-disabled`, tooltip "Coming soon — requires account" | Yes (PD-20) |
| **UX-02** | Search Pill mobile | Collapsed single-line, expand-on-tap | Yes (PD-21) |
| **UX-03** | Filter chips | Single-select (Architect default) | No (TD-09) |
| **UX-04** | Price sorting | "Contact" = Infinity (last) | No (TD-09) |
| **UX-05** | Saved/Trips/Profile disabled | Muted, `aria-disabled`, tooltip, toast on click | Yes (PD-20) |
| **UX-06** | Search Pill mobile | Collapsed single-line, expand-on-tap | Yes (PD-21) |
| **UX-07** | Empty states | Add skeleton loaders, image error placeholders | No |
| **UX-08** | Form placeholder | Clear "demo" messaging, pre-fill from tour | No |
| **UX-09** | Offline fallback | Cached tour list + contact info | No (PPS §16) |
| **UX-10** | Focus management | Search Pill expand/collapse, form validation | No (WCAG 2.2) |

---

**Mobile-First UX Review Complete.** Key decisions PD-20 and PD-21 require PO approval. Architect defaults applied for technical UX decisions.