# Sitemap — BaliGO Pre-Launch Website

> Sprint 1 deliverable. Finalized page hierarchy and URL structure.

---

## 1. Page Inventory

| # | Page | URL | Type | Priority | Status (BGO-S5-CONTENT-SEO-03) |
|---|------|-----|------|----------|--------------------------------|
| 1 | Home | `/` | Static (Astro) | P0 | ✅ Built — Search Pill, featured tours, category links, CTA |
| 2 | Tours | `/tours/` | Static (Astro + Markdown collection) | P0 | ✅ Built — listing, filters, category links |
| 3 | Tour Detail | `/tours/[slug]/` | Static (Astro + Markdown) | P0 | ✅ Built — breadcrumb, JSON-LD, inquiry CTA |
| 4 | About | `/about/` | Static (Astro) | P1 | ✅ Built — approved facts only; final company story pending (M3/M13) |
| 5 | Contact | `/contact/` | Static (Astro + React island form) | P1 | ✅ Built |
| 6 | FAQ | `/faq/` | Static (Astro) | P1 | ✅ Placeholder shell, `noindex` — content pending (M4) |
| 7 | Privacy Policy | `/privacy/` | Static (Astro) | P1 | ✅ Placeholder shell, `noindex` — text pending (M5) |
| 8 | Terms of Service | `/terms/` | Static (Astro) | P1 | ✅ Placeholder shell, `noindex` — text pending (M6) |
| 9 | 404 Not Found | `/404` | Static (Astro) | P1 | ✅ Built — excluded from sitemap |
| 10 | Category landing | `/categories/[slug]/` | Static (Astro, data-driven) | P0 | ✅ **NEW (BGO-S5-CONTENT-SEO-03)** — emitted only for categories with ≥1 tour (3 currently); URL pattern pending PO review |

Category landing pages are generated from the approved AD-10 taxonomy (`src/content/categories.json`) and currently exist for `tours`, `culinary`, and `retreats` (the categories that have sample tours). The remaining five categories materialize automatically when tours are added to them — they are never built as empty pages.

---

## 2. Sitemap Hierarchy

```
Home (/)
├── Tours (/tours)
│   ├── Tour Detail (/tours/[slug])
│   └── Category landing (/categories/[slug]) — linked from tours, cards, breadcrumbs
├── About (/about)
├── Contact (/contact)
├── FAQ (/faq) — noindex placeholder
├── Privacy Policy (/privacy) — noindex placeholder
├── Terms of Service (/terms) — noindex placeholder
└── 404 (/404) — excluded from sitemap
```

---

## 3. Navigation Structure (Per AD-12)

### Global Search Pill (All Pages — Mobile & Desktop)
- WHERE (location input)
- WHEN (date input)
- WHAT (activity/category select — mapped to the eight approved AD-10 categories)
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
- **Trailing-slash directory format** (adopted at BGO-S5-CONTENT-SEO-03; supersedes the Sprint 1 "no trailing slashes" note): Astro `build.format: 'directory'` emits `/tours/`, `/tours/culinary-food-tour/`, etc. Canonical URLs, sitemap entries, and internal links all use this form consistently. Exception: `/404` (bare file, Astro special case).
- Tour slugs are the Markdown filenames (kebab-case); an optional frontmatter `slug` must match the filename or the build fails (validation in `getStaticPaths`)
- 404 page for undefined routes (`404.html`, served by Cloudflare Pages with a 404 status)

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

## 5. Internal Linking Strategy (implemented — BGO-S5-CONTENT-SEO-03)

- Home → Tours (featured tour cards + CTA), About (CTA), Category pages ("Browse by Category")
- Tours → Tour Detail (each card), Category pages ("Browse by Category" section)
- Tour Detail → Contact (inquiry CTA), Category page (breadcrumb + card category link), other tours (Related Tours)
- Category page → Tour Detail (cards), Tours (breadcrumb + CTA)
- Footer (all pages) → Home, Tours, About, Contact, FAQ, Privacy Policy, Terms of Service
- All pages → Home (logo)
- Verified on every build: `scripts/audit-seo.mjs` fails the build if any internal href/src does not resolve to a built file (291 references, 0 broken at BGO-S5-CONTENT-SEO-03)

---

## 6. Decisions Requiring Confirmation

- [ ] **Category landing-page URL pattern `/categories/[slug]/`** — implemented (BGO-S5-CONTENT-SEO-03); new URLs not present in the originally approved inventory — PO review pending
- [ ] Whether tour content lives in Markdown collection or a headless CMS (future: Supabase)
- [ ] Exact slug format for tour detail pages (kebab-case filename slugs implemented; final convention pending)
- [ ] Whether a blog section is included in MVP (deferred to post-launch)
- [ ] Saved/Trips/Profile navigation items: visual treatment for non-functional state
- [ ] Pre-launch indexing policy: site currently crawlable with sample content — confirm whether to noindex until launch

---

**Document Status:** Sprint 1 deliverable — approved at Gate 2 (Sitemap & Navigation)
**Dependencies:** AD-12 navigation spec, AD-10 categories
**Traceability:** PRD → PPS → SITEMAP → WIREFRAMES → ACCEPTANCE_CRITERIA