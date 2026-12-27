# Content Matrix — BaliGO Pre-Launch Website

> Sprint 1 deliverable. Content inventory by page, with status and owner.
> All content marked [PLACEHOLDER] must be supplied by the Product Owner before implementation.
>
> **Scope layers (EXEC-10-R1):** This content matrix describes the historical MVP Delivery Scope (static pre-launch website, AD-9 retained as historical record). It is not the Ecosystem Vision, Complete Platform Capability Scope (AD-20), Sprint-Level Implementation Scope (Sprint 3 — IN PROGRESS — NOT ACCEPTED), or Deferred capabilities. See `docs/ECOSYSTEM_ROADMAP.md` §2 for all five scope layers.

## 1. Content Status Legend

| Status | Meaning |
|--------|---------|
| `TBD` | To be determined / not yet written |
| `PLACEHOLDER` | Dummy text for layout only; must be replaced |
| `PROVIDED` | Content supplied and approved |
| `FUTURE` | Deferred to post-MVP |

---

## 2. Content by Page

### Home (`/`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Header | Logo | BaliGO mark | PLACEHOLDER | Product Owner | Sprint 1 start |
| Header | Global Search Pill — WHERE | Location input placeholder | PROVIDED | — | — |
| Header | Global Search Pill — WHEN | Date input placeholder | PROVIDED | — | — |
| Header | Global Search Pill — WHAT | Activity/category select placeholder | PROVIDED | — | — |
| Header | Global Search Pill — WHO | Traveler count select placeholder | PROVIDED | — | — |
| Header | Desktop Top Nav | Tours, About, Contact | PROVIDED | — | — |
| Header | Mobile Bottom Nav | Discover, Explore, Saved, Trips, Profile | PROVIDED (3 disabled) | — | — |
| Hero | Heading | **AD-3 approved tagline: "Discover Bali Beyond the Ordinary"** | PROVIDED | — | — |
| Hero | Subheading | Descriptive paragraph | TBD | Product Owner | Sprint 1 start |
| Hero | Primary CTA label | "Explore Tours" | PROVIDED | — | — |
| Hero | Secondary CTA label | "Contact Us" | PROVIDED | — | — |
| Featured Tours | Section heading | "Popular Tours" | PROVIDED | — | — |
| Featured Tours | Tour cards (3) | Title, location, duration, price | PLACEHOLDER | Product Owner | Sprint 1 end |
| Why BaliGO | 3 feature items | Icon, heading, description | TBD | Product Owner | Sprint 1 end |
| CTA | Heading + text | Final call-to-action | TBD | Product Owner | Sprint 1 end |
| Footer | Copyright text | Legal copyright line | TBD | Product Owner | Sprint 1 start |

---

### Tours Listing (`/tours`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Page header | Title | "Tours" | PROVIDED | — | — |
| Page header | Description | Intro paragraph | TBD | Product Owner | Sprint 1 end |
| Filter | Filter categories | **Eight AD-10 categories: Tours, Experiences, Activities, Culinary, Workshops & Classes, Retreats, Mobility, Hospitality** | PLACEHOLDER | Product Owner | Sprint 1 end |
| Filter | Sort options | Price, Duration, Name | PLACEHOLDER | Product Owner | Sprint 1 end |
| Tour grid | Tour cards | From Markdown collection | TBD | Product Owner | Sprint 4 |

---

### Tour Detail (`/tours/[slug]`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Hero | Tour title | From Markdown frontmatter | TBD | Product Owner | Sprint 4 |
| Hero | Location badge | From Markdown frontmatter | TBD | Product Owner | Sprint 4 |
| Details | Description | Rich text body | TBD | Product Owner | Sprint 4 |
| Details | Highlights | Bullet list | TBD | Product Owner | Sprint 4 |
| Details | Includes | Bullet list | TBD | Product Owner | Sprint 4 |
| Details | Excludes | Bullet list | TBD | Product Owner | Sprint 4 |
| Details | Key facts | Duration, group size, difficulty, price | TBD | Product Owner | Sprint 4 |
| CTA | Primary button label | "Book This Tour" (disabled state) | PLACEHOLDER | Product Owner | Sprint 4 |
| CTA | Secondary link | "Contact for inquiry" | PLACEHOLDER | Product Owner | Sprint 4 |
| Related | Section heading | "You might also like" | PLACEHOLDER | Product Owner | Sprint 4 |

---

### About (`/about`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Hero | Page title | "About BaliGO" | PROVIDED | — | — |
| Hero | Intro paragraph | TBD | Product Owner | Sprint 1 end |
| Our Story | Heading | TBD | Product Owner | Sprint 1 end |
| Our Story | Body text | TBD | Product Owner | Sprint 1 end |
| Values | 3-4 value items | Icon, heading, description | TBD | Product Owner | Sprint 1 end |

---

### Contact (`/contact`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Page header | Title | "Contact Us" | PROVIDED | — | — |
| Form | Field labels | Name, Email, Subject, Message | PROVIDED | — | — |
| Form | Submit button | "Send Inquiry" | PROVIDED | — | — |
| Form | Success message | Placeholder text | PLACEHOLDER | Product Owner | Sprint 5 |
| Contact Info | Address | TBD | Product Owner | Sprint 5 |
| Contact Info | Email | TBD | Product Owner | Sprint 5 |
| Contact Info | Phone/WhatsApp | TBD | Product Owner | Sprint 5 |

---

### FAQ (`/faq`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Page header | Title | "Frequently Asked Questions" | PROVIDED | — | — |
| Accordion | Q&A pairs | 6-8 questions + answers | TBD | Product Owner | Sprint 5 |

---

### Legal (`/privacy`, `/terms`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Privacy Policy | Full text | TBD | Product Owner (legal review) | Sprint 5 |
| Terms of Service | Full text | TBD | Product Owner (legal review) | Sprint 5 |

---

### 404 Page (`/404`)

| Section | Field | Content | Status | Owner | Due |
|---------|-------|---------|--------|-------|-----|
| Heading | "Page Not Found" | PROVIDED | — | — |
| Message | Short text | TBD | Product Owner | Sprint 5 |
| Button | "Return Home" | PROVIDED | — | — |

---

## 3. Content Sources

| Content Type | Source Format | Location | Notes |
|-------------|---------------|----------|-------|
| Tour descriptions | Markdown frontmatter + body | `src/content/tours/` | One file per tour; frontmatter includes category (AD-10) |
| Static page content | Astro frontmatter / inline | `src/pages/*.astro` | |
| Legal text | Plain text / Markdown | Provided by PO | Requires legal review |
| Images | External / asset folder | `src/assets/` | Placeholder images only |

---

## 4. Content Gaps (Require Product Owner Input)

- [ ] Brand value proposition and tagline (AD-3 tagline approved; hero subheading pending)
- [ ] Tour catalog across eight categories (AD-10): titles, descriptions, prices, durations, locations
- [ ] Company story / about text
- [ ] Contact details (address, email, phone)
- [ ] FAQ questions and answers
- [ ] Privacy Policy and Terms of Service text
- [ ] Copyright text
- [ ] Social media handles/links
- [ ] Logo and brand assets

---

## 5. Decisions Requiring Confirmation

- [ ] Whether pricing is displayed on tour pages or "Contact for pricing" — **Approved: "Contact for pricing" (D9)**
- [ ] Whether tour content is authored in Markdown (Sprint 0) or migrated to CMS later
- [ ] Whether a blog/news section is included in MVP — **Deferred to post-MVP**

### Ecosystem Alignment (EXEC-10)

BaliGO's content architecture is intended to support Bali as a multi-region destination ecosystem, including destination and geographic hierarchy, local places/culture/nature/heritage/community context, experience & service taxonomy, cross-category discovery, destination-led & experience-led journeys, local provider identity, editorial knowledge/storytelling, and sustainable/responsible tourism information where evidence exists (see `docs/ECOSYSTEM_CONTENT_AND_DISCOVERY.md`). The approved eight-category taxonomy (AD-10) is preserved; Nature is a discovery/filter attribute, not a ninth category (EXEC-09 R-02). All destination, culture, nature, heritage, and community content is TBD (M1–M6, M7–M11). Documenting future ecosystem content domains does not authorize their implementation. Sprint 3 remains IN PROGRESS — NOT ACCEPTED; Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.

---

## 6. Content Production Schedule

| Sprint | Content Deliverables | Owner |
|--------|---------------------|-------|
| Sprint 1 | M1, M7-M11, D5, D9 | PO |
| Sprint 2 | — | — |
| Sprint 3 | — | — |
| Sprint 4 | M2 (Tour catalog), M16, M17 | PO / Designer |
| Sprint 5 | M3, M4, M5, M6, M7 (final) | PO / Legal |
| Pre-launch | M13, M14 | PO (legal) |

---

## 7. Content Production Guidelines

### Tone & Voice
- **Tone:** Warm, knowledgeable, inspiring, trustworthy
- **Voice:** Authentic, welcoming, knowledgeable, responsible
- **Perspective:** "We" for BaliGO platform, "Our partners" for suppliers
- **Avoid:** Marketing hyperbole, fake urgency, fake scarcity

### Formatting Standards
- **Headings:** Sentence case
- **Buttons/CTAs:** Title case
- **Body text:** Sentence case
- **Dates:** "Month Day, Year" (e.g., "January 15, 2025")
- **Prices:** "Contact for pricing" (no fake prices)
- **Phone:** "+62 XXX XXXX XXXX" format
- **Addresses:** Multi-line, Indonesian format

### Placeholder Content Rules
| Element | Placeholder Format |
|---------|-------------------|
| Images | Colored box (category accent) + "Image placeholder" alt text |
| Text | `[Placeholder: description]` in light gray (`var(--color-text-muted)`) |
| Prices | "Contact for pricing" (never fake numbers) |
| Reviews/Ratings | Not shown in MVP |
| Availability | Not shown in MVP |
| Reviews/Ratings | Not shown in MVP |

---

**Document Status:** Sprint 1 deliverable — approved at Gate 1 (Brand & Content)
**Dependencies:** M1, M7-M11, D5, D9 required at Sprint 1 start
**Traceability:** PRD → PPS → CONTENT_MATRIX → WIREFRAMES → ACCEPTANCE_CRITERIA