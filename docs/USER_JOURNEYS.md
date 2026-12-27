# User Journeys — BaliGO.tours

> Sprint 1 deliverable. Core user journeys for the BaliGO pre-launch website.

## 1. Journey Overview

| Journey ID | Name | Primary User | Entry Points | Primary Goal |
|------------|------|--------------|--------------|--------------|
| UJ-01 | Discover Experiences | First-time visitor, inspiration seeker | Home, Organic search, Social media | Discover and inquire about Bali experiences |
| UJ-02 | Browse by Category | Explorer, activity seeker | Home, Tours page, Navigation | Browse and filter experiences by category |
| UJ-03 | Plan & Save | Planner, repeat visitor | Saved tab, Profile, Tour detail | Save experiences, plan trips (future) |
| UJ-04 | Direct Inquiry | High-intent buyer | Tour detail, Contact page, Search | Submit inquiry for specific tour |
| UJ-05 | Learn & Trust | Skeptical visitor, researcher | About, FAQ, Legal, Footer | Build trust, verify credibility |

---

## 2. Journey Details

### UJ-01: Discover Experiences (Primary Journey)

**User:** First-time visitor, international tourist planning Bali trip
**Intent:** "I want to discover amazing Bali experiences and find something I'd love to do"

| Step | Screen | User Action | System Response | Pain Points |
|------|--------|-------------|-----------------|-------------|
| 1 | Home | Lands on homepage | Hero with tagline "Discover Bali Beyond the Ordinary", Search Pill visible, Featured tours (3 cards) | Hero subheading missing (M1) |
| 2 | Home | Uses Search Pill - types "Ubud" in WHERE | Autocomplete suggestions appear | No autocomplete yet (MVP) |
| 3 | Home | Selects "Cultural" in WHAT | Filter chips update on Explore page | — |
| 4 | Home | Taps "Explore Tours" CTA | Navigates to /tours with filters applied | — |
| 5 | Tours | Sees filtered results (Cultural category) | 8 category chips (+ All) + sort dropdown (AD-10 canonical; EXEC-09 R-02) | Filter chips horizontal scroll on mobile |
| 5 | Tours | Taps "Ubud Rice Terrace Tour" card | Navigates to tour detail | — |
| 6 | Tour Detail | Reads description, highlights, includes/excludes | Full detail view with sticky CTA | Price shows "Contact for pricing" |
| 7 | Tour Detail | Taps "Contact for inquiry" | Navigates to /contact with pre-filled subject | — |
| 8 | Contact | Fills form, submits | Toast: "Thank you! This is a demo — no message sent" | Placeholder only (D8) |

**Success Criteria:** User submits inquiry for at least one tour

---

### UJ-02: Browse by Category (Category Explorer)

**User:** Traveler with specific interest (culture, nature, food, etc.)
**Intent:** "I want to see all cultural experiences" or "Show me nature tours"

| Step | Screen | User Action | System Response |
|------|--------|-------------|-----------------|
| 1 | Home | Taps "Explore" in bottom nav | Navigates to /tours |
| 2 | Tours | Sees 8 category chips (All + 8 categories) | All visible, horizontal scroll on mobile |
| 3 | Tours | Taps "Culinary" chip | Results filter to Culinary category only |
| 4 | Tours | Taps sort dropdown, selects "Duration" | Results reorder by duration |
| 5 | Tours | Taps "Balinese Cooking Class" card | Navigates to tour detail |
| 6 | Tour Detail | Reads details, taps "Contact for inquiry" | Contact form pre-filled with tour reference |

**Acceptance:** User can filter by any of 8 categories and sort results

---

### UJ-03: Plan & Save (Future - Disabled in MVP)

**User:** Planner wanting to save tours for later
**Intent:** "I want to save tours I like and plan my trip"

| Step | Screen | User Action | System Response |
|------|--------|-------------|-----------------|
| 1 | Any | Taps "Saved" in bottom nav | Saved tab visible but muted |
| 2 | Saved | Taps "Explore Tours" CTA | Navigates to /tours |
| 3 | Any tour | Taps bookmark icon (future) | Toast: "Save feature requires account. Coming soon." |

**Current State:** All Saved/Trips/Profile actions show "Coming soon — requires account" toast (PD-20 approved)

---

### UJ-04: Direct Inquiry (High-Intent Buyer)

**User:** Knows what they want, ready to inquire
**Intent:** "I want to book this specific tour"

| Step | Screen | User Action | System Response |
|------|--------|-------------|-----------------|
| 1 | Tour Detail | Reads details, decides to inquire | "Book This Tour" disabled, "Contact for inquiry" visible |
| 2 | Tour Detail | Taps "Contact for inquiry" | Navigates to /contact with pre-filled subject/message |
| 2 | Contact | Form pre-filled with tour reference | Subject: "Inquiry: [Tour Title]", Message includes tour link |
| 3 | Contact | Fills Name, Email, Message | Validation: required fields, email format |
| 4 | Contact | Submits | Toast: "Thank you! This is a demo — no message sent" |

**Acceptance:** Form validates, shows placeholder success state

---

### UJ-05: Learn & Trust (Skeptical Visitor)

**User:** Researching BaliGO credibility before inquiring
**Intent:** "Is this legitimate? Who are they? What do others say?"

| Step | Screen | User Action | System Response |
|------|--------|-------------|-----------------|
| 1 | Home | Scrolls to "Why BaliGO" section | 3 value props: Authentic, Local, Responsible |
| 2 | Footer | Taps "About" | Navigates to /about |
| 3 | About | Reads story, mission, values | Company story, 3-4 value items |
| 4 | Footer | Taps "FAQ" | Navigates to /faq |
| 5 | FAQ | Reads 6-8 Q&A pairs | Accordion expand/collapse |
| 6 | Footer | Taps "Privacy" / "Terms" | Legal pages with PO-supplied content |
| 7 | Footer | Sees social icons (Instagram, WhatsApp) | Placeholder links (M11) |

**Acceptance:** User finds sufficient trust signals to proceed to inquiry

---

## 3. Cross-Journey Integration Points

| Touchpoint | Journeys | Consistency Requirement |
|------------|----------|-------------------------|
| **Global Search Pill** | UJ-01, UJ-02, UJ-04 | Same 4 fields (WHERE/WHEN/WHAT/WHO) on all pages |
| **Bottom Navigation** | All journeys | Persistent, 44px targets, safe areas |
| **Tour Card** | UJ-01, UJ-02, UJ-04 | Consistent fields: image, title, location, duration, price |
| **Tour Detail** | UJ-01, UJ-02, UJ-04 | Same layout: hero, details, CTAs, related tours |
| **Contact Form** | UJ-01, UJ-04, UJ-05 | Same fields, validation, placeholder behavior |
| **Bottom Nav** | All journeys | 5 tabs, 3 disabled with clear treatment |

---

## 4. User Segment Variations

| Segment | Primary Journey | Key Needs | UX Adaptation |
|---------|----------------|-----------|---------------|
| **First-time visitor** | UJ-01 (Discover) | Inspiration, trust, simplicity | Hero storytelling, featured tours, clear CTAs |
| **Knows destination** | UJ-02 (Browse) | Efficiency, filtering, comparison | Category chips, sort, filter persistence |
| **Planner** | UJ-03 (Plan) | Saving, organizing, sharing | Saved tab (disabled), trip planning (future) |
| **High-intent buyer** | UJ-04 (Inquiry) | Speed, clarity, confidence | Pre-filled forms, clear CTAs, trust signals |
| **Skeptic/Researcher** | UJ-05 (Trust) | Credibility, transparency, social proof | About, FAQ, Legal, social proof |

---

## 5. Edge Cases & Error States

| Scenario | Current Handling | Planned Enhancement |
|----------|------------------|---------------------|
| No tours match filter | "No tours match your criteria" + Clear filters | Suggest broadening filters |
| No search results | "No experiences found" + Broaden search | Suggest popular categories |
| Offline (PWA) | `/offline` fallback with cached tours | Background sync (future) |
| Form validation error | Inline field errors, focus first invalid | Real-time validation |
| Network error | Toast: "Unable to submit. Try again." | Retry with exponential backoff |
| Image load error | Placeholder SVG with retry button | Progressive image loading |
| Slow network | Skeleton loaders for tour grid | Progressive enhancement |

---

## 6. Traceability

| Journey | PRD Requirement | PPS Spec | Acceptance Criteria |
|---------|----------------|----------|---------------------|
| UJ-01 | PRD-UJ-01 | PPS-MOD-001, PPS-MOD-002, PPS-MOD-003, PPS-MOD-005 | S3-1, S3-2, S3-3, S4-2, S4-3, S3-10 |
| UJ-02 | PRD-UJ-02 | PPS-MOD-001, PPS-MOD-002 | S3-2, S4-2, S4-4 |
| UJ-03 | PRD-UJ-03 | PPS-UI-002 (Bottom Nav) | S3-2, S3-8 |
| UJ-04 | PRD-UJ-04 | PPS-MOD-003, PPS-MOD-005 | S3-10, S4-3 |
| UJ-05 | PRD-UJ-05 | PPS-MOD-004, PPS-MOD-006, PPS-MOD-007 | S1-1, S1-4, S3-9 |

---

**Document Status:** Sprint 1 deliverable — ready for PO review at Gate 3 (Wireframes & Journeys)
**Traceability:** PRD-UJ-01..05 → PPS-MOD-001..005 → ACCEPTANCE_CRITERIA S3-1..S3-13