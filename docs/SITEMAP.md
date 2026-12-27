# Sitemap — BaliGO Pre-Launch Website

> Sprint 1 deliverable. Finalized page hierarchy and URL structure.

> **Scope layers (EXEC-10-R1):** This sitemap describes the historical MVP Delivery Scope (static pre-launch website, AD-9 retained as historical record). It is not the Ecosystem Vision, Complete Platform Capability Scope (AD-20), Sprint-Level Implementation Scope (Sprint 3 — IN PROGRESS — NOT ACCEPTED), or Deferred capabilities. See `docs/ECOSYSTEM_ROADMAP.md` §2 for all five scope layers.

---

## 1. Page Inventory

| # | Page | URL | Type | Priority | Description |
|---|------|-----|------|----------|-------------|
| 1 | Home | `/` | Static (Astro) | P0 | Global Search Pill, featured tours, value props, CTA |
| 2 | Tours | `/tours` | Static (Astro + Markdown collection) | P0 | Tour listing, filters, grid of destination cards |
| 3 | Tour Detail | `/tours/[slug]` | Static (Astro + Markdown) | P0 | Individual tour page, details, booking CTA |
| 4 | About | `/about` | Static (Astro) | P1 | Company story, mission, team |
| 5 | Contact | `/contact` | Static (Astro + React island form) | P1 | Contact form, location, inquiry |
| 6 | FAQ | `/faq` | Static (Astro + React accordion) | P1 | Frequently asked questions |
| 7 | Privacy Policy | `/privacy` | Static (Astro) | P1 | Data privacy statement |
| 8 | Terms of Service | `/terms` | Static (Astro) | P1 | Terms and conditions |
| 9 | 404 Not Found | `/404` | Static (Astro) | P1 | Custom error page |

---

## 2. Sitemap Hierarchy

```
Home (/)
├── Tours (/tours)
│   └── Tour Detail (/tours/[slug])
├── About (/about)
├── Contact (/contact)
├── FAQ (/faq)
├── Privacy Policy (/privacy)
├── Terms of Service (/terms)
└── 404 (/404)
```

---

## 3. Navigation Structure (Per AD-12)

### Global Search Pill (All Pages — Mobile & Desktop)
- WHERE (location input)
- WHEN (date input)
- WHAT (activity/category select — mapped to eight AD-10 categories; Nature is a discovery/filter attribute, not a ninth category; EXEC-09 R-02)
- WHO (traveler count select)

### Mobile Bottom Navigation (Mobile Only)
- Discover — Home / featured content
- Explore — Tours listing
- Saved — Saved tours (future: requires auth)
- Trips — Trip planner (future: requires auth)
- Profile — User profile (future: requires auth)

> **Note**: Saved, Trips, Profile are non-functional in MVP (no auth). They are included in the navigation structure per AD-12 but must not be represented as completed features. Visual state clearly indicates "coming soon" / disabled.

### Desktop Top Navigation (Desktop Only)
- Logo (links to Home)
- Global Search Pill (inline)
- Primary links: Tours, About, Contact
- Secondary actions: Language (future), Login (future, disabled)

### Mobile Navigation (Hamburger Menu — Fallback)
- Hamburger menu (React island, `client:idle`)
- Contains: Tours, About, Contact, FAQ, Privacy, Terms
- Used when bottom navigation not applicable or as accessibility fallback

---

## 4. URL Conventions

- Lowercase, kebab-case
- No trailing slashes
- Tour slugs derived from tour title (e.g., `/tours/ubud-rice-terrace-tour`)
- 404 page for undefined routes

---

## 4. Page Templates

| Page | Template Source | Data Source |
|------|----------------|-------------|
| Home | `src/pages/index.astro` | Frontmatter + static content |
| Tours listing | `src/pages/tours.astro` | `src/content/tours/` collection |
| Tour detail | `src/pages/tours/[slug].astro` | `src/content/tours/[slug].md` |
| About | `src/pages/about.astro` | Static content |
| Contact | `src/pages/contact.astro` | Static + React form island |
| FAQ | `src/pages/faq.astro` | Static + React accordion island |
| Legal pages | `src/pages/*.astro` | Static content |

---

## 5. Internal Linking Strategy

- Home → Tours (featured cards)
- Tours → Tour Detail (each card)
- Tour Detail → Contact ("Book inquiry" CTA)
- Footer → all legal + FAQ pages
- All pages → Home (logo)

---

## 6. Decisions Requiring Confirmation

- [ ] Whether tour content lives in Markdown collection or a headless CMS (future: Supabase)
- [ ] Exact slug format for tour detail pages
- [ ] Whether a blog section is included in MVP (deferred to post-launch)
- [ ] Saved/Trips/Profile navigation items: visual treatment for non-functional state

### Ecosystem Alignment (EXEC-10)

BaliGO's information architecture is intended to support Bali as a multi-region destination ecosystem, not merely a collection of tour product listings (see `docs/ECOSYSTEM_CONTENT_AND_DISCOVERY.md`). The destination hierarchy (region → place → cultural/nature/heritage site → experience → provider) is documented as a long-term target; **no destination content or hierarchy is implemented on `main`**. The approved eight-category taxonomy (AD-10) is preserved; Nature is a discovery/filter attribute, not a ninth category (EXEC-09 R-02). Documenting a future destination architecture does not authorize its implementation. Sprint 3 remains IN PROGRESS — NOT ACCEPTED; Sprint 4–7 BUILD MODE remains NOT AUTHORIZED.

---

**Document Status:** Sprint 1 deliverable — approved at Gate 2 (Sitemap & Navigation)
**Dependencies:** AD-12 navigation spec, AD-10 categories
**Traceability:** PRD → PPS → SITEMAP → WIREFRAMES → ACCEPTANCE_CRITERIA