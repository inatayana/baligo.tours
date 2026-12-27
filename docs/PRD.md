# Product Requirements Document — BaliGO Platform

> Sprint 0 planning document retained as the authoritative source for product requirements, reconciled under **EXEC-09** (2026-12-27, R-01..R-09).
> All requirements trace to approved Product Owner decisions; original trace was AD-1..AD-12, D16..D19, now including Owner-approved platform decisions AD-13..AD-21, D19 resolved, D20/D21/D25/D30/D34 recognized, and D1/D3/D4/M12/D5/D9 resolved per `docs/DECISION_LOG.md` §§1a, 2, 11/12.
> **Scope layers (EXEC-10-R1):** BaliGO is documented consistently across five scope layers:
>
> 1. **Ecosystem Vision / Long-Term Target:** Comprehensive Bali-rooted Destination, Tourism, Local Experiences, Hospitality & Community Ecosystem (Owner Strategic Mandate; `docs/ECOSYSTEM_VISION_AND_MANDATE.md`). Strategic direction only — not implemented.
> 2. **Complete Platform Capability Scope:** AD-20 governing scope — complete tourism discovery, booking, payment, administration, and e-voucher platform. Supersedes AD-9 (retained as historical MVP scope). Not implemented, not provisioned; Sprint 4–7 BUILD NOT AUTHORIZED.
> 3. **MVP Delivery Scope (historical):** Static pre-launch marketing website (AD-9 historical record). Requirements below describe this former static website delivery scope only.
> 4. **Sprint-Level Implementation Scope:** Sprint 3 Core UI & Navigation (**IN PROGRESS — NOT ACCEPTED**).
> 5. **Deferred and Future Capabilities:** Ecosystem domains and platform capabilities not yet authorized (see `docs/ECOSYSTEM_ROADMAP.md`). Require separate Owner decisions, gates, and BUILD authorization.
>
> These layers must not be conflated. Historical MVP/scaffold content is preserved where useful but is not the final product definition.

## 1. Product Vision and Positioning

**Vision**: BaliGO is a curated destination and hospitality platform connecting travelers with Bali's people, culture, places, and meaningful experiences.

**Positioning**: Destination-first, not merely activity-first. Curated experience network, not open marketplace in MVP. Local knowledge and storytelling as differentiation. Transparent supplier/operator identity and operational responsibility. Responsible cultural and nature-based tourism. One shared product/content architecture across all eight categories.

**Master Brand**: BaliGO (AD-1)  
**Descriptor**: Destination & Hospitality (AD-2)  
**Tagline**: Discover Bali Beyond the Ordinary (AD-3)  
**Domain**: baligo.tours (AD-4)  
**Primary Language**: English (AD-5)

**Approved Strategic Direction** (D17 Approved): BaliGO Curated Standard — internal quality and curation framework with six pillars: Authenticity, Quality & Experience, Safety & Responsibility, Local Connection, Transparency, Guest Satisfaction. Framework existence approved; detailed criteria, scoring thresholds, evidence requirements, minimum thresholds, reassessment cadence, and exception procedures require framework design and Product Owner approval. Not an external certification.

### Ecosystem Alignment (EXEC-10)

BaliGO is envisioned as a comprehensive, Bali-rooted **Destination, Tourism, Local Experiences, Hospitality & Community Ecosystem** (Owner Strategic Mandate, documented in `docs/ECOSYSTEM_VISION_AND_MANDATE.md`), not merely a tour booking website or conventional marketplace. This PRD records the historical MVP requirements and platform-target scope separately under the five scope layers above. The ecosystem vision, domain & capability map, differentiation strategy, content/discovery architecture, phased roadmap, gap analysis, and traceability matrix are documented in `docs/ECOSYSTEM_*.md`. Documenting a future ecosystem capability does not authorize its implementation.

## 2. Product Objectives and Measurable Outcomes

> **Scope note (EXEC-10-R1A):** The objectives below describe the **historical MVP delivery scope** (static pre-launch marketing website, AD-9 retained as historical record). They are **not** BaliGO's long-term ecosystem objectives and do not represent current sprint authorization. PRD-OBJ-01, PRD-OBJ-02, PRD-OBJ-03, PRD-OBJ-04, PRD-OBJ-05, and PRD-OBJ-06 are historical MVP delivery metrics; Sprint 4–7 BUILD remains NOT AUTHORIZED and Sprint 3 remains IN PROGRESS — NOT ACCEPTED.

| ID | Objective | Metric | Target |
|----|-----------|--------|--------|
| PRD-OBJ-01 | Launch pre-launch marketing website **(historical MVP delivery objective)** | Sprint 6 deployment to baligo.tours | Live at https://baligo.tours (historical Sprint 6 target) |
| PRD-OBJ-02 | Core Web Vitals performance | LCP, CLS, INP | LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms |
| PRD-OBJ-03 | Accessibility compliance | WCAG 2.2 AA audit | Pass (D16 Approved) |
| PRD-OBJ-04 | PWA installability | Lighthouse PWA score | ≥ 90 (AD-11 Approved) |
| PRD-OBJ-05 | Cross-browser compatibility | Chrome, Safari, Firefox, Edge | No layout breakage |
| PRD-OBJ-06 | Mobile usability | Touch targets, safe areas | ≥ 44px, no horizontal scroll (AD-12) |

## 3. Target Audiences and User Segments

| Segment | Description | Primary Needs |
|---------|-------------|---------------|
| International Tourists | Visitors planning Bali trips | Discover authentic experiences, book inquiries |
| Experience Seekers | Travelers seeking cultural immersion | Curated activities, local connection |
| Planners | Users organizing itineraries | Search/filter, saved items, trip planning |
| Local Partners | Balinese operators/suppliers | Transparent representation, inquiry leads |

**Assumption A1**: Target audience is international tourists visiting Bali (pending PO validation).

## 4. User Needs, Use Cases, and Journeys

### Historical MVP User Journeys

> **Scope note (EXEC-10-R1A):** The static website journeys below describe the **historical MVP delivery scope** (AD-9 retained as historical record). They do **not** define the complete future journeys of travelers, local providers, operators, artisans, guides, communities, or other ecosystem participants. Ecosystem-level journeys are documented separately in `docs/ECOSYSTEM_CONTENT_AND_DISCOVERY.md` and `docs/ECOSYSTEM_PRODUCT_ARCHITECTURE.md`. Sprint 4–7 BUILD remains NOT AUTHORIZED.

| Journey ID | Name | Steps | Entry Points |
|------------|------|-------|--------------|
| PRD-UJ-01 | Discover Experiences | Home → Search Pill (WHERE/WHEN/WHAT/WHO) → Tours Listing → Filter → Tour Detail → Contact Inquiry | Home, Search, Direct Links |
| PRD-UJ-02 | Browse by Category | Home/Tours → Category Filter (8 AD-10 categories) → Tour Cards → Detail → Inquiry | Home, Tours, Nav |
| PRD-UJ-03 | Plan Trip | Saved → Trips → Profile (future auth) | Bottom Nav (Saved, Trips, Profile) |
| PRD-UJ-04 | Learn About BaliGO | Home → About → Contact | Nav, Footer |
| PRD-UJ-05 | Legal Compliance | Footer → Privacy/Terms | All Pages |

### Key User Needs

| Need ID | Need | Priority | Status |
|---------|------|----------|--------|
| PRD-UN-01 | Search experiences by location, date, activity, travelers | P0 | AD-12 Search Pill |
| PRD-UN-02 | Browse curated categories with transparent supplier info | P0 | AD-10, D17 |
| PRD-UN-03 | View detailed tour info (description, highlights, facts, price) | P0 | Sprint 4 |
| PRD-UN-04 | Submit inquiry/contact without authentication | P0 | Contact Form (placeholder) |
| PRD-UN-05 | Save experiences for later (future) | P1 | Saved tab (disabled MVP) |
| PRD-UN-06 | Plan multi-day itinerary (future) | P1 | Trips tab (disabled MVP) |
| PRD-UN-07 | Access offline cached content | P1 | PWA (AD-11) |

## 5. Business Requirements

> **Historical MVP scope note (EXEC-09 R-01):** Requirements sourced to AD-9 (PRD-BR-01..04, 11, 12) describe the historical MVP delivery scope and are superseded for platform target by AD-20/AD-13..AD-21 (booking/admin/payment/auth/e-voucher; not implemented). D8/D9 remain/profile accurately as noted; no platform implementation is authorized.

| ID | Requirement | Source | Priority |
|----|-------------|--------|----------|
| PRD-BR-01 | No booking engine in MVP | AD-9 | P0 |
| PRD-BR-02 | No payment processing (Midtrans) | AD-9 | P0 |
| PRD-BR-03 | No user authentication/accounts | AD-9 | P0 |
| PRD-BR-04 | No Supabase/Auth backend | AD-9 | P0 |
| PRD-BR-05 | No admin/CMS dashboard | Future scope (not AD-9) | P1 |
| PRD-BR-06 | Eight strategic BaliGO categories | AD-10 | P0 |
| PRD-BR-07 | PWA as approved product requirement | AD-11, D17 | P0 |
| PRD-BR-08 | WCAG 2.2 AA accessibility | D16 | P0 |
| PRD-BR-09 | One-week sprint cadence | D18 | P0 |
| PRD-BR-10 | Cloudflare Pages hosting baseline; Astro Hybrid direction (D21) recorded but not implemented | AD-7, D19 resolved, D21 | P0 |
| PRD-BR-11 | Contact form as non-functional placeholder (historical MVP; AD-18 records working-inquiry platform direction) | AD-9 (superseded), D8 | P0 |
| PRD-BR-12 | "Contact for pricing" historical MVP default; D9 superseded by AD-14/AD-16 real pricing for bookable products | D9 (superseded) | P0 |
| PRD-BR-13 | BaliGO Curated Standard framework | D17 | P1 |

## 6. Functional Requirements

> **Historical MVP scope note:** Requirements below describe the Sprint 0-era static pre-launch website specification. Platform-target booking/payment/auth/admin/e-voucher flows are governed by AD-20/AD-13..AD-21 (not implemented; Sprint 4–7 BUILD NOT AUTHORIZED).

### PRD-FR-001: Global Search Pill
- **Description**: Four-field search (WHERE, WHEN, WHAT, WHO) on all pages
- **WHERE**: Location input (text/autocomplete)
- **WHEN**: Date input (single/range)
- **WHAT**: Activity/category select (8 AD-10 categories + "All")
- **WHO**: Traveler count select (1-10+)
- **Behavior**: Client-side filtering for static build; URL params pending M18
- **Trace**: AD-12, PPS-UI-001

### PRD-FR-002: Mobile Bottom Navigation
- **Tabs**: Discover (Home), Explore (Tours), Saved (disabled), Trips (disabled), Profile (disabled)
- **Visual**: Disabled tabs clearly marked "Coming soon", non-functional
- **Touch Targets**: ≥ 44x44px
- **Safe Areas**: CSS env() for iOS/Android notches
- **Trace**: AD-12, PPS-UI-002

### PRD-FR-003: Desktop Top Navigation
- **Elements**: Logo (home), Global Search Pill (inline), Primary links (Tours, About, Contact), Secondary (Language future, Login future disabled)
- **Trace**: AD-12, PPS-UI-003

### PRD-FR-004: Tour Catalogue & Filtering
- **Categories**: 8 AD-10 categories (BaliGO Tours, Experiences, Activities, Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality)
- **Filter Chips**: All + 8 categories
- **Sort**: Price (low/high), Duration, Name
- **Display**: Tour cards with image, title, location, duration, price placeholder
- **Trace**: AD-10, PPS-MOD-001

### PRD-FR-005: Tour Detail Page
- **Content**: Title, location, description, highlights, includes/excludes, key facts (duration, group size, difficulty, price), related tours
- **CTAs (Historical MVP UI)**: Primary "Book This Tour" (disabled, placeholder), Secondary "Contact for inquiry". Platform target (AD-20/AD-15/AD-16) includes bookable paid products; not implemented.
- **Booking**: Disabled in historical MVP (AD-9 — superseded by AD-20)
- **Trace**: AD-9 (historical), AD-10, AD-20, PPS-MOD-002

### PRD-FR-006: Contact Form (Placeholder)
- **Fields**: Name, Email, Subject, Message
- **Validation**: Client-side only (required, email format)
- **Submission**: Non-functional placeholder; no endpoint, no storage, no delivery
- **Trace**: AD-9, D8, PPS-MOD-003

### PRD-FR-007: PWA Capabilities
- **Manifest**: BaliGO branding, icons (M16), theme color
- **Service Worker**: Registration, caching strategy (D12 pending)
- **Offline**: Fallback content (M17 pending)
- **Install Prompt**: Per browser heuristics, not forced
- **Update Handling**: Pending D12
- **Trace**: AD-11, PPS-PWA-001

### PRD-FR-008: Content Pages
- **Home**: Hero (tagline AD-3), featured tours, why BaliGO, CTA
- **About**: Story, mission, values (3-4 items)
- **FAQ**: Accordion Q&A (6-8 pairs)
- **Legal**: Privacy, Terms (PO-supplied content)
- **404**: Friendly message, return home link
- **Trace**: CONTENT_MATRIX.md, PPS-MOD-004

## 7. Non-Functional Requirements

| ID | Category | Requirement | Target | Trace |
|----|----------|-------------|--------|-------|
| PRD-NFR-01 | Performance | LCP | ≤ 2.5s | D13 |
| PRD-NFR-02 | Performance | CLS | ≤ 0.1 | D13 |
| PRD-NFR-03 | Performance | INP | ≤ 200ms | D13, Rule 13 |
| PRD-NFR-04 | Performance | Page weight (initial) | < 500KB gzipped | TECH_ARCH |
| PRD-NFR-05 | Performance | Build time | < 2 minutes | TECH_ARCH |
| PRD-NFR-06 | Accessibility | WCAG 2.2 AA | Pass | D16 |
| PRD-NFR-07 | Accessibility | Touch targets | ≥ 44x44px | AD-12 |
| PRD-NFR-08 | Accessibility | Safe areas | iOS/Android | AD-12 |
| PRD-NFR-09 | Accessibility | Focus visibility | All interactive | WCAG 2.2 |
| PRD-NFR-10 | Accessibility | Semantic HTML | header, nav, main, footer, section | DEV_STANDARDS |
| PRD-NFR-11 | Accessibility | Contrast ratio | ≥ 4.5:1 text | DEV_STANDARDS |
| PRD-NFR-12 | Reliability | Build success | Zero errors | ACCEPTANCE |
| PRD-NFR-13 | Reliability | TypeScript strict | No errors | ACCEPTANCE |
| PRD-NFR-14 | SEO | Meta tags per page | title, description, OG | SEO_STANDARDS |
| PRD-NFR-15 | SEO | Sitemap.xml | Generated | SEO_STANDARDS |
| PRD-NFR-16 | SEO | Robots.txt | Generated | SEO_STANDARDS |
| PRD-NFR-17 | Security | No secrets in code | Enforced | SECURITY |
| PRD-NFR-18 | Security | No user data stored | Static only | SECURITY |
| PRD-NFR-19 | Security | CSP headers | Via Cloudflare _headers | SECURITY, D11 |
| PRD-NFR-20 | PWA | Installability | Manifest + SW | AD-11 |
| PRD-NFR-21 | PWA | Offline fallback | M17 content | AD-11 |
| PRD-NFR-22 | Compatibility | Chrome, Safari, Firefox, Edge | No breakage | ACCEPTANCE |
| PRD-NFR-23 | Compatibility | iOS Safari, Android Chrome | Touch targets, no scroll | ACCEPTANCE |

## 8. Historical MVP Scope and Prioritization

> **Scope reconciliation (EXEC-09 R-01):** This section records the Sprint 0-era static pre-launch website scope (AD-9). AD-20 is the governing platform scope and supersedes AD-9; platform-target booking/payment/auth/admin/e-voucher capabilities are not implemented and Sprint 4–7 BUILD is NOT AUTHORIZED. Business/legal decisions D22/D26/D27/D28/D33/D35 remain pending.

### In Scope (Historical Sprint 0–6 MVP)
- Documentation, architecture, planning (Sprint 0)
- Product & Design Readiness: brand, categories, sitemap, wireframes, design system (Sprint 1)
- Engineering Foundation: Git, Astro, CI/CD, design tokens (Sprint 2)
- Core UI & Navigation: Search Pill, bottom/top nav, safe areas, touch targets (Sprint 3)
- Product Catalogue: 8 categories, search/filter, tour detail, PWA SW, offline (Sprint 4)
- Content Integration: final copy, SEO, CSP, accessibility, performance (Sprint 5)
- Launch Readiness: cross-browser, mobile, DNS, deployment (Sprint 6)

### Out of Scope (Historical MVP — Platform Target under AD-20)
- Booking engine / reservation system (platform target under AD-15/AD-20; not implemented)
- Payment processing (Midtrans)
- User authentication / accounts (Supabase Auth)
- Admin / CMS dashboard
- Supplier portal
- Analytics (Sentry/Plausible)
- Server-side rendering beyond Astro static
- Multi-language (Bahasa Indonesia)
- Dark mode
- Blog section
- CMS migration from Markdown

## 9. Explicit Exclusions and Future Capabilities

> **Historical MVP scope table reconciled (EXEC-09 R-01):** AD-9 is superseded by AD-20. Booking, payments, accounts/auth, Supabase backend, admin/CMS, and transactional e-voucher capabilities are in the **platform target** scope recorded by AD-13..AD-21/D20+ (not implemented; Sprint 4–7 BUILD NOT AUTHORIZED). AD-9 rows below are retained as historical MVP scope.

| Exclusion (Historical MVP) | Reason | Future Consideration / Platform Target |
|-----------|--------|---------------------|
| Booking engine | Historical AD-9 (superseded by AD-20/AD-15) | Platform target; not implemented |
| Payments (Midtrans) | Historical AD-9 (superseded by AD-20/AD-16; D22 gateway pending) | Platform target; not implemented |
| User accounts/auth | Historical AD-9 (superseded by AD-20/D25; D26 pending) | Platform target; not implemented |
| Admin/CMS dashboard | Future scope (not AD-9) / platform admin under AD-20/D25 | Platform target; not implemented |
| SSR beyond Astro static | Historical static MVP (D21 Astro Hybrid direction recognized) | Platform direction; adapter/spike not performed |
| Analytics (Sentry/Plausible) | Future scope (not AD-9; D31 pending) | Platform target pending decision |
| Supplier portal | Not approved | Future |
| Multi-language | A6 pending | Future |
| PWA full features | Implementation pending (AD-11 approved) | Details pending; not verified |

## 10. User Stories

| ID | As a... | I want to... | So that... | Acceptance Criteria |
|----|---------|-------------|------------|---------------------|
| PRD-US-01 | Traveler | Search experiences by location, date, activity, travelers | Find relevant tours quickly | Search Pill renders with 4 fields; filters work client-side |
| PRD-US-02 | Traveler | Browse experiences by category | Discover experiences by interest | 8 category chips (plus All) filter tour grid |
| PRD-US-03 | Traveler | View detailed tour information | Make informed decision | Tour detail shows all fields, CTAs visible |
| PRD-US-04 | Traveler | Submit inquiry for a tour | Get more info or book | Contact form validates, shows placeholder state |
| PRD-US-05 | Mobile user | Navigate with bottom tabs | Access key sections easily | 5 tabs, 44px targets, safe areas |
| PRD-US-06 | Desktop user | Navigate with top bar | Access sections efficiently | Logo, search, primary links |
| PRD-US-07 | Traveler | Save experiences for later | Plan trip | Saved tab visible (disabled, "coming soon") |
| PRD-US-08 | Traveler | Access content offline | View cached pages | PWA SW caches assets, offline fallback |
| PRD-US-09 | User with disabilities | Navigate and understand content | Equal access | WCAG 2.2 AA passed |
| PRD-US-10 | Traveler | Find contact info | Reach BaliGO | Contact page with form, address, phone |

## 11. Acceptance Criteria

Refer to ACCEPTANCE_CRITERIA.md for sprint-level criteria. Key product-level criteria:

| ID | Criterion | Sprint |
|----|-----------|--------|
| PRD-AC-01 | All 19 docs exist, cross-references consistent | S0 |
| PRD-AC-02 | Approved decisions correctly represented (AD-1..AD-21, D16..D19 resolved, D20+ recognized; EXEC-09 reconciliation) | S0 |
| PRD-AC-03 | Search Pill renders 4 fields on all pages | S3 |
| PRD-AC-04 | Bottom nav 5 tabs, 44px targets, safe areas | S3 |
| PRD-AC-05 | Top nav with logo, search, primary links | S3 |
| PRD-AC-06 | Contact Form placeholder renders with validation | S3 |
| PRD-AC-07 | 8 category filter chips (plus All) on Tours page | S4 |
| PRD-AC-08 | Tour detail shows all fields, disabled booking CTA | S4 |
| PRD-AC-09 | PWA SW registers, caches assets, offline fallback | S4 |
| PRD-AC-10 | WCAG 2.2 AA audit passes | S5 |
| PRD-AC-11 | LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms | S5 |
| PRD-AC-12 | CSP headers active, no secrets, no user data | S5 |
| PRD-AC-13 | Cross-browser (4) and mobile (2) testing pass | S6 |
| PRD-AC-14 | Production deployment at baligo.tours | S6 |

## 12. Product Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load (LCP) | ≤ 2.5s | Lighthouse |
| Layout Stability (CLS) | ≤ 0.1 | Lighthouse |
| Interactivity (INP) | ≤ 200ms | Lighthouse |
| Accessibility Score | WCAG 2.2 AA | axe + manual |
| PWA Score | ≥ 90 | Lighthouse |
| Cross-browser Pass Rate | 100% | Manual testing |
| Mobile Usability | No horizontal scroll, ≥ 44px targets | Device testing |
| Deployment Success | Zero errors | CI/CD pipeline |

## 13. Dependencies, Assumptions, and Unresolved Questions

### Dependencies
- M12 (Repo name/GitHub org) — **resolved: existing repository `inatayana/baligo.tours`** → Git initialization already occurred
- M2 (Tour catalog) → Sprint 4 content
- M3, M4, M5, M6 (Contact, FAQ, Legal) → Sprint 5 content
- M8, M9, M10, M11 (Brand assets) → Sprint 1 design
- M16 (PWA icons) → Sprint 4 PWA
- M17 (Offline content) → Sprint 4 PWA
- M18 (Search URL params) → Sprint 4 search sync
- D8 (Contact endpoint) → Contact form activation
- D11, D12 (CSP, Caching) → Sprint 4/5
- D19 (Hosting comparison) — **resolved: Cloudflare Pages retained; Astro Hybrid direction D21 recorded (not implemented)**

### Assumptions (A1–A10)
See MISSING_INFO_ASSUMPTIONS.md §2. Key: A7 1-week sprints → Approved (D18); A10 PWA approved (AD-11).

### Unresolved Questions
1. Existing brand guideline/logo?
2. Tour prices displayed or "Contact for pricing"?
3. English-only or Bahasa Indonesia?
4. Target launch date?
5. Primary content author/approver?
6. Preferred GitHub organization?
7. CMS migration from Markdown?
8. WCAG 2.2 AA detailed audit tooling?
9. Proposed strategic direction: BaliGO Curated Standard?

## 14. Traceability to Approved Decisions

| Decision | Requirements Impacted |
|----------|----------------------|
| AD-1 Master Brand | All branding, PRD-FR-001..008 |
| AD-2 Descriptor | Positioning, PRD-BR-06 |
| AD-3 Tagline | Hero copy, PRD-FR-008 |
| AD-4 Domain | Deployment target, PRD-OBJ-01 |
| AD-5 Language | PRD-UN-01..10, content |
| AD-6 Tech Stack | All implementation |
| AD-7 Hosting | PRD-BR-10, D19 resolved (Cloudflare Pages retained) |
| AD-8 Architecture | All NFRs, TECH_ARCH (public static-first; D21 Astro Hybrid direction recorded) |
| AD-9 Exclusions | **Historical MVP scope only — superseded by AD-20**; PRD-BR-01..04, 11, 12 retained as historical records |
| AD-10 Categories | PRD-FR-004, PRD-BR-06 (eight categories; Nature discovery attribute only) |
| AD-11 PWA | PRD-FR-007, PRD-NFR-20,21 |
| AD-12 Navigation | PRD-FR-001,002,003, PRD-NFR-07,08 |
| AD-13..AD-21 Platform | Governing platform target per AD-20 (supersedes AD-9); not implemented; no Sprint 4–7 BUILD authorization |
| D16 WCAG 2.2 AA | PRD-NFR-06, PRD-AC-09 |
| D17 Curated Standard | PRD-BR-13, positioning |
| D18 Sprint Cadence | PRD-BR-09, SPRINT_PLAN |
| D19 Hosting Comparison | **Resolved** — Cloudflare Pages retained; D21 Astro Hybrid direction recognized (EXEC-09 R-03) |
| D20/D21/D25/D30/D34 | Recorded Owner-approved architecture decisions recognized (DECISION_LOG §2a); not implemented/provisioned |