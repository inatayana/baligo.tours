# Product Requirements Document — BaliGO Pre-Launch Website

> **SUPERSEDED IN PART (BGO-ARCH-01, 2026-12-26):** This Sprint 0 PRD describes the historical pre-launch static
> website and the former AD-9 exclusions. The governing product scope is now the full platform per AD-13..AD-21
> (`docs/DECISION_LOG.md`). Where this document conflicts with AD-13..AD-21 or the consolidated platform documents
> (`docs/BOOKING_COMMERCE_ARCHITECTURE.md`, `docs/PRODUCT_DATA_MODEL.md`, `docs/BOOKING_STATE_MACHINE.md`,
> `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md`, `docs/SPRINT_PLAN.md`), those documents
> govern. Historical brand/taxonomy/UX/accessibility requirements remain valid.

> Sprint 0 planning document. Authoritative source for product requirements.
> All requirements trace to approved Product Owner decisions (AD-1..AD-12, D16..D19).

## 1. Product Vision and Positioning

**Vision**: BaliGO is a curated destination and hospitality platform connecting travelers with Bali's people, culture, places, and meaningful experiences.

**Positioning**: Destination-first, not merely activity-first. Curated experience network, not open marketplace in MVP. Local knowledge and storytelling as differentiation. Transparent supplier/operator identity and operational responsibility. Responsible cultural and nature-based tourism. One shared product/content architecture across all eight categories.

**Master Brand**: BaliGO (AD-1)  
**Descriptor**: Destination & Hospitality (AD-2)  
**Tagline**: Discover Bali Beyond the Ordinary (AD-3)  
**Domain**: baligo.tours (AD-4)  
**Primary Language**: English (AD-5)

**Approved Strategic Direction** (D17 Approved): BaliGO Curated Standard — internal quality and curation framework with six pillars: Authenticity, Quality & Experience, Safety & Responsibility, Local Connection, Transparency, Guest Satisfaction. Framework existence approved; detailed criteria, scoring thresholds, evidence requirements, minimum thresholds, reassessment cadence, and exception procedures require framework design and Product Owner approval. Not an external certification.

## 2. Product Objectives and Measurable Outcomes

| ID | Objective | Metric | Target |
|----|-----------|--------|--------|
| PRD-OBJ-01 | Launch the full platform to production (supersedes pre-launch website objective per AD-20) | Sprint 18 production launch of discovery + booking + payment + admin + e-voucher platform | Live at https://baligo.tours |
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

### Core User Journeys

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
| PRD-UN-04 | Submit inquiry/contact without authentication | P0 | Real inquiry endpoint + WhatsApp/email CTAs (AD-18; supersedes placeholder form) |
| PRD-UN-05 | Save experiences for later (future) | P1 | Saved tab (disabled MVP) |
| PRD-UN-06 | Plan multi-day itinerary (future) | P1 | Trips tab (disabled MVP) |
| PRD-UN-07 | Access offline cached content | P1 | PWA (AD-11) |

## 5. Business Requirements

> **Scope note (BGO-ARCH-01):** Rows marked **SUPERSEDED by AD-20** record the historical Sprint 0 MVP baseline and
> are no longer active instructions. Active requirements are AD-13..AD-21 plus the consolidated platform documents
> (`docs/BOOKING_COMMERCE_ARCHITECTURE.md`, `docs/PRODUCT_DATA_MODEL.md`, `docs/BOOKING_STATE_MACHINE.md`,
> `docs/PAYMENT_AND_REFUND_FLOW.md`, `docs/NOTIFICATION_AND_E_VOUCHER.md`, `docs/SPRINT_PLAN.md`,
> `docs/DECISION_LOG.md`): BaliGO is a tourism DMC/travel agent/marketplace (AD-13); real, verified, Owner-approved
> products only (AD-14); admin-verified booking workflow (AD-15); online payment gateway with server-verified
> status, reconciliation and refunds (AD-16); automatic tracked e-vouchers (AD-17); WhatsApp/email inquiries and
> reliable notifications (AD-18); SEO built-in with lifecycle-gated indexing (AD-19); single production launch with
> backend/DB/admin auth/booking/payments in scope (AD-20).

| ID | Requirement | Source | Priority |
|----|-------------|--------|----------|
| PRD-BR-01 | ~~No booking engine in MVP~~ **SUPERSEDED by AD-20** — booking engine in scope | AD-9 → AD-20 | Historical |
| PRD-BR-02 | ~~No payment processing (Midtrans)~~ **SUPERSEDED by AD-20** — payment gateway in scope | AD-9 → AD-16/AD-20 | Historical |
| PRD-BR-03 | ~~No user authentication/accounts~~ **SUPERSEDED by AD-20** — admin auth/RBAC in scope; guest checkout at launch, customer accounts optional (D26) | AD-9 → AD-20 | Historical |
| PRD-BR-04 | ~~No Supabase/Auth backend~~ **SUPERSEDED by AD-20** — Supabase Postgres/Auth/Storage recommended (D20) | AD-9 → AD-20 | Historical |
| PRD-BR-05 | Admin/CMS dashboard (now in scope per AD-20; historical "future scope") | AD-20 | P0 |
| PRD-BR-06 | Eight strategic BaliGO categories | AD-10 | P0 |
| PRD-BR-07 | PWA as approved product requirement (public content only; never cache private/transactional routes) | AD-11, D17 | P0 |
| PRD-BR-08 | WCAG 2.2 AA accessibility | D16 | P0 |
| PRD-BR-09 | One-week sprint cadence | D18 | P0 |
| PRD-BR-10 | Cloudflare Pages hosting baseline (Cloudflare retained; D19 resolved) | AD-7, D19 | P0 |
| PRD-BR-11 | ~~Contact form as non-functional placeholder~~ **SUPERSEDED by AD-18** — real inquiry persistence + delivery; no deceptive form | AD-9/D8 → AD-18 | Historical |
| PRD-BR-12 | ~~"Contact for pricing" default~~ **SUPERSEDED by AD-14/AD-16** — published bookable products show approved real prices (inquiry-only listings may flag contact-for-pricing) | D9 → AD-14/AD-16 | Historical |
| PRD-BR-13 | BaliGO Curated Standard framework | D17 | P1 |

## 6. Functional Requirements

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
- **CTAs**: Primary "Book This Tour" (disabled, placeholder), Secondary "Contact for inquiry"
- **Booking**: Disabled in MVP (AD-9)
- **Trace**: AD-9, AD-10, PPS-MOD-002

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

## 8. MVP Scope and Prioritization

### In Scope (Sprint 0–6)
- Documentation, architecture, planning (Sprint 0)
- Product & Design Readiness: brand, categories, sitemap, wireframes, design system (Sprint 1)
- Engineering Foundation: Git, Astro, CI/CD, design tokens (Sprint 2)
- Core UI & Navigation: Search Pill, bottom/top nav, safe areas, touch targets (Sprint 3)
- Product Catalogue: 8 categories, search/filter, tour detail, PWA SW, offline (Sprint 4)
- Content Integration: final copy, SEO, CSP, accessibility, performance (Sprint 5)
- Launch Readiness: cross-browser, mobile, DNS, deployment (Sprint 6)

### Out of Scope (Future)
- Booking engine / reservation system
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

| Exclusion | Reason | Future Consideration |
|-----------|--------|---------------------|
| Booking engine | AD-9 | Post-MVP |
| Payments (Midtrans) | AD-9 | Post-MVP |
| User accounts/auth | AD-9 | Post-MVP |
| Admin/CMS dashboard | Future scope (not AD-9) | Post-MVP |
| SSR beyond Astro static | Future scope (not AD-8) | Post-MVP |
| Analytics (Sentry/Plausible) | Future scope (not AD-9) | Post-MVP |
| Supplier portal | Not approved | Future |
| Multi-language | A6 pending | Future |
| PWA full features | Implementation pending (AD-11 approved) | Sprint 4+ |

## 10. User Stories

| ID | As a... | I want to... | So that... | Acceptance Criteria |
|----|---------|-------------|------------|---------------------|
| PRD-US-01 | Traveler | Search experiences by location, date, activity, travelers | Find relevant tours quickly | Search Pill renders with 4 fields; filters work client-side |
| PRD-US-02 | Traveler | Browse experiences by category | Discover experiences by interest | 9 category chips filter tour grid |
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
| PRD-AC-02 | AD-1..AD-12, D16..D19 correctly represented | S0 |
| PRD-AC-03 | Search Pill renders 4 fields on all pages | S3 |
| PRD-AC-04 | Bottom nav 5 tabs, 44px targets, safe areas | S3 |
| PRD-AC-05 | Top nav with logo, search, primary links | S3 |
| PRD-AC-06 | Contact Form placeholder renders with validation | S3 |
| PRD-AC-07 | 9 category filter chips on Tours page | S4 |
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
- M12 (Repo name/GitHub org) → Git initialization (Sprint 2)
- M2 (Tour catalog) → Sprint 4 content
- M3, M4, M5, M6 (Contact, FAQ, Legal) → Sprint 5 content
- M8, M9, M10, M11 (Brand assets) → Sprint 1 design
- M16 (PWA icons) → Sprint 4 PWA
- M17 (Offline content) → Sprint 4 PWA
- M18 (Search URL params) → Sprint 4 search sync
- D8 (Contact endpoint) → Contact form activation
- D11, D12 (CSP, Caching) → Sprint 4/5
- D19 (Hosting comparison) → Sprint 2 review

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
| AD-7 Hosting | PRD-BR-10, D19 |
| AD-8 Architecture | All NFRs, TECH_ARCH |
| AD-9 Exclusions | PRD-BR-01..04, 11, 12 |
| AD-10 Categories | PRD-FR-004, PRD-BR-06 |
| AD-11 PWA | PRD-FR-007, PRD-NFR-20,21 |
| AD-12 Navigation | PRD-FR-001,002,003, PRD-NFR-07,08 |
| D16 WCAG 2.2 AA | PRD-NFR-06, PRD-AC-09 |
| D17 Curated Standard | PRD-BR-13, positioning |
| D18 Sprint Cadence | PRD-BR-09, SPRINT_PLAN |
| D19 Hosting Comparison | PRD-BR-10, Sprint 2 task |