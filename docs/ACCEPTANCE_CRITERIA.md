# Acceptance Criteria — BaliGO Pre-Launch Website

> Sprint 0 planning document. Acceptance criteria per sprint and per feature.
> Planning only — no implementation.

## 1. Acceptance Criteria Format

Each criterion follows: **Given [context], When [action], Then [expected outcome].**

All criteria must be met for a sprint to be considered complete.

## 2. Sprint 0 — Discovery & Planning

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S0-1 | Documentation complete | All docs planned | PO reviews | All 19 documentation files exist (17 in `docs/` + `README.md` + `AGENTS.md`) |
| S0-2 | Tech stack approved | Architecture doc | PO reviews | Astro + React + TS + Tailwind + Cloudflare Pages confirmed |
| S0-3 | Scope locked | Sprint 0 plan | PO reviews | Booking, payments, auth, analytics explicitly excluded; PWA is approved requirement |
| S0-4 | Unresolved decisions documented | Missing info doc | PO reviews | Every TBD item has owner and due date |
| S0-5 | PRD and PPS complete | PRD.md and PPS.md exist | PO reviews | Product requirements and platform specification documented with traceability to AD-1..AD-12, D16..D19 |
| S0-6 | Approval obtained | Full package | PO signs off | Written approval received; Sprint 1 may begin |

## 3. Sprint 1 — Product & Design Readiness

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S1-1 | Brand messaging approved | Brand doc | PO reviews | AD-1, AD-2, AD-3, AD-4, AD-12 approved and documented |
| S1-2 | Product structure defined | Eight categories (AD-10) | PO reviews | BaliGO Tours, Experiences, Activities, Culinary, Workshops & Classes, Retreats, Mobility, Hospitality documented (Nature = proposed secondary discovery theme, not an approved primary category) |
| S1-3 | Sitemap approved | Sitemap doc | PO reviews | Page hierarchy matches AD-12 navigation structure |
| S1-4 | Wireframes approved | Wireframes doc | PO reviews | All page wireframes complete with AD-12 navigation |
| S1-5 | User journey mapped | Key flows | PO reviews | Search, tour discovery, inquiry flows documented |
| S1-6 | Content strategy approved | Content matrix | PO reviews | Content owners, due dates, status for all pages |
| S1-7 | Design system approved | Design system doc | PO reviews | Colors, typography, components, accessibility specs approved |
| S1-8 | AD-12 navigation spec approved | Navigation spec | PO reviews | Global Search Pill, bottom nav, desktop top nav, safe areas, 44px touch targets |
| S1-9 | Accessibility target confirmed | WCAG 2.2 AA approved (D16) | PO reviews | Target documented in SECURITY_STANDARDS.md and DEVELOPMENT_STANDARDS.md |

## 4. Sprint 2 — Engineering Foundation

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S2-1 | Git repository initialized | M12 resolved | `git init` | Repo exists with branch strategy, `.gitignore` |
| S2-2 | Astro project scaffolded | Clean repo | `npm create astro` | Project structure matches REPO_STRUCTURE.md |
| S2-3 | Build succeeds | Source code | `astro build` | `dist/` generated, zero build errors |
| S2-4 | Typecheck passes | TS files | `tsc --noEmit` | No type errors |
| S2-5 | CI/CD pipeline configured | GitHub repo | Push to feature branch | Cloudflare Pages preview deployment works |
| S2-6 | Design system integrated | CSS variables | `npm run dev` | Tokens from DESIGN_SYSTEM.md available in Tailwind |
| S2-7 | Content collections configured | `src/content/tours/` | `npm run dev` | Collection schema recognized |

## 5. Sprint 3 — Core UI & Navigation

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S3-1 | Global Search Pill renders | Home page | Visit `/` | WHERE, WHEN, WHAT, WHO fields visible on mobile and desktop |
| S3-2 | Mobile Bottom Navigation renders | Mobile viewport | Visit `/` | Discover, Explore, Saved, Trips, Profile tabs visible |
| S3-3 | Desktop Top Navigation renders | Desktop viewport | Visit `/` | Top nav with logo, search, primary links visible |
| S3-4 | iOS/Android safe areas handled | Mobile device | Visit `/` | Content not obscured by notches/home indicators |
| S3-5 | Touch targets ≥ 44px | All interactive elements | Inspect elements | Minimum 44x44px verified |
| S3-6 | Search flow unobstructed | Search pill | Interact with search | No modal/overlay blocks search input |
| S3-7 | Booking flow unobstructed | Tour detail CTA | Click "Book" | No non-functional controls appear as completed |
| S3-8 | Non-functional controls not represented | All UI | Visual inspection | Disabled/placeholder states clearly distinct |
| S3-9 | Header/Footer components work | Any page | Navigate | Consistent across all pages |
| S3-10 | Contact Form placeholder renders | Contact page | Visit `/contact` | Form fields (Name, Email, Subject, Message) visible; validation messages shown; submit shows placeholder state (no submission) |
| S3-11 | Saved/Trips/Profile tabs non-functional state | Mobile viewport | Visit `/` | Tabs visible but muted; aria-disabled="true"; tooltip "Coming soon — requires account" on hover; click shows toast "This feature requires an account. Coming in a future release." |
| S3-12 | Global Search Pill mobile collapsed/expanded | Mobile viewport | Visit `/` | Pill shows collapsed single-line; tap expands to 4 fields; tap outside collapses; focus managed |
| S3-13 | Responsive breakpoints | All pages | Resize viewport | Layout adapts at 640px, 768px, 1024px, 1280px |

## 6. Sprint 4 — Product Catalogue, Search & PWA

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S4-1 | Content collection configured | Astro config | `npm run dev` | `src/content/tours/` recognized with eight-category schema (AD-10 approved slugs only; `nature` excluded — PROPOSED) |
| S4-2 | Tour listing renders | `/tours` | Visit page | All tours from collection display as cards with filters |
| S4-3 | Tour detail renders | `/tours/[slug]` | Visit valid slug | Correct tour title, description, facts, CTA shown |
| S4-4 | Filter bar works | Tours listing | Select filters | Results update (client-side for static build) |
| S4-5 | Search functionality | Search pill | Enter query | Results filter (client-side for static build) |
| S4-6 | Invalid slug 404s | `/tours/nonexistent` | Visit page | 404 page displayed |
| S4-7 | PWA service worker registers | Production build | Visit site | SW registered, caches static assets |
| S4-8 | Offline fallback works | Offline mode | Visit cached page | Fallback content displayed |
| S4-9 | Web app manifest valid | Production build | Inspect manifest | BaliGO branding, icons, theme color correct |
| S4-10 | Install prompt behavior | Supported browser | Visit site | Prompt appears per browser heuristics (not forced on every device) |
| S4-11 | CSP headers configured | Cloudflare Pages | Deploy | CSP headers present in response |
| S4-12 | Caching strategy active | Production build | Inspect headers | Static assets cached, HTML not cached |

## 7. Sprint 5 — Content Integration, SEO, Security & QA

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S5-1 | All content finalized | PO supplies content | Build | No placeholder text remains |
| S5-2 | SEO meta tags per page | Any page | View source | `<title>`, `<meta description>`, Open Graph tags present |
| S5-3 | Sitemap generated | Build output | `astro build` | `sitemap.xml` in `dist/` |
| S5-4 | Robots.txt generated | Build output | `astro build` | `robots.txt` in `dist/` |
| S5-5 | Lighthouse performance | Production build | Lighthouse audit | LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms |
| S5-6 | Accessibility audit | Any page | Axe / manual check | WCAG 2.2 AA passed |
| S5-7 | Security audit | Build output | Inspect | No secrets, no user data, CSP active |
| S5-8 | Cross-browser prep | Test matrix | Document | Chrome, Safari, Firefox, Edge test plan ready |

## 8. Sprint 6 — Launch Readiness

| ID | Criterion | Given | When | Then |
|----|-----------|-------|------|------|
| S6-1 | Cross-browser testing | Production URL | Test Chrome, Safari, Firefox, Edge | No layout breakage |
| S6-2 | Mobile device testing | Production URL | Test iOS Safari, Android Chrome | Touch targets ≥44px, no horizontal scroll |
| S6-3 | Production deployment | `main` branch | Cloudflare Pages deploy | Site live at `https://baligo.tours` |
| S6-4 | DNS configured | Domain registrar | `baligo.tours` | Resolves to Cloudflare Pages |
| S6-5 | Launch sign-off | Full QA complete | PO signs off | Written approval for launch |
| S6-6 | Post-launch monitoring | Production | Verify | Analytics/error tracking (if approved) active |

## 9. Definition of Done (Per Sprint)

- All acceptance criteria met
- Code reviewed and merged to `develop`
- Build passes in CI
- Deployed preview accessible
- QA checklist signed off by developer
- PO review completed (for content-bearing sprints)

## 10. Decisions Requiring Confirmation

- [ ] Whether Lighthouse CI is enforced as a gate
- [ ] Whether accessibility testing uses automated tooling (axe) or manual only
- [ ] Exact Lighthouse score thresholds
- [ ] Whether cross-browser testing includes real devices or emulators only
- [ ] Proposed strategic direction: "BaliGO Curated Standard"