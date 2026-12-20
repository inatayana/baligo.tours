# Missing Information & Assumptions — BaliGO Pre-Launch Website

> Sprint 0 planning document. Unresolved decisions, missing information, and assumptions requiring Product Owner input.
> No assumptions should be treated as fact until confirmed.

## 1. Missing Information (Requires Product Owner Input)

| # | Item | Why Needed | Blocker For | Requested From | Due Date | Status |
|---|------|-----------|-------------|----------------|----------|--------|
| M1 | Brand value proposition / tagline | Homepage hero copy — **AD-3 tagline "Discover Bali Beyond the Ordinary" is approved; remaining hero copy (value prop headline, subheading) pending** | Sprint 1 (Home) | Product Owner | Sprint 1 start | Open |
| M2 | Tour catalog (titles, descriptions, durations, locations, prices) | Tour listing + detail pages — **UI scaffolding uses clearly marked placeholders; does not block structural templates** | Sprint 4 | Product Owner | Sprint 3 end | Open |
| M3 | Contact details (address, email, phone/WhatsApp) | Contact page | Sprint 5 | Product Owner | Sprint 4 end | Open |
| M4 | FAQ questions and answers | FAQ page | Sprint 5 | Product Owner | Sprint 4 end | Open |
| M5 | Privacy Policy text | `/privacy` page | Sprint 5 | Product Owner (legal review) | Sprint 4 end | Open |
| M6 | Terms of Service text | `/terms` page | Sprint 5 | Product Owner (legal review) | Sprint 4 end | Open |
| M7 | Copyright text | Footer | Sprint 1 | Product Owner | Sprint 1 start | Open |
| M8 | Logo and brand assets | Design system, header/footer | Sprint 1 | Product Owner | Sprint 1 start | Open |
| M9 | Brand colors (final palette) | Design system CSS variables | Sprint 1 | Product Owner | Sprint 1 start | Open |
| M10 | Font selection | Typography system | Sprint 1 | Product Owner | Sprint 1 start | **Approved (D5 confirmed: System fonts)** |
| M11 | Social media handles/links | Footer social icons | Sprint 1 | Product Owner | Sprint 1 start | Open |
| M12 | Repository name / GitHub org | Repo setup — **blocks Git initialization only; Sprint 1 product/design work proceeds in parallel** | Git initialization | Product Owner / Tech Lead | Before Sprint 2 | Open |
| M13 | Legal registration per business model | Compliance/launch requirements | Launch | Product Owner (legal) | Pre-launch | Open |
| M14 | Trademark status | Brand protection | Launch | Product Owner (legal) | Pre-launch | Open |
| M15 | **Original definition requires source verification** | — | — | — | — | **Unresolved** |
| M16 | PWA icons and manifest metadata | PWA installability | Sprint 4 | Product Owner / Designer | Sprint 3 end | Open |
| M17 | Offline fallback content | PWA offline capability | Sprint 4 | Product Owner | Sprint 3 end | Open |
| M18 | Search URL parameter convention | Search URL/state synchronization | Sprint 4 | Architect | Sprint 3 end | Open |

*(Row M15: Original definition requires source verification. Not invented. Retained as unresolved.)*

## 2. Assumptions (To Be Validated)

| # | Assumption | Basis | Risk if Wrong | Validation Needed |
|---|-----------|-------|---------------|-------------------|
| A1 | Target audience is international tourists visiting Bali | Project name "BaliGO" | Content tone may be wrong | PO to confirm audience |
| A2 | Pricing will be "Contact for pricing" (not displayed) | Booking is future scope | Tour cards may need price display | **Approved (D9 confirmed)** |
| A3 | No user accounts or authentication in MVP | Approved scope excludes Supabase Auth (AD-9) | May need auth later | Confirmed by approved scope (AD-9) |
| A4 | No payment processing in MVP | Approved scope excludes Midtrans (AD-9) | "Book" CTAs are placeholders | Confirmed by approved scope (AD-9) |
| A5 | Content authored in Markdown (Astro collections) | Static-first architecture | May need CMS later | PO to confirm |
| A5b | Font source: System fonts (Sprint 0) | Architect default per D5 | Zero latency, no licensing | **Approved (D5 confirmed)** |
| A6 | Single-language (English) site | No i18n mentioned in scope | May need Bahasa Indonesia later | PO to confirm |
| A7 | 1-week sprints | Sprint plan | May need 2-week cadence | **Approved (D18)** |
| A8 | Cloudflare Pages is acceptable hosting | Approved tech direction | May need different host | Confirmed by approved stack (AD-7) |
| A9 | No analytics in MVP | Approved scope excludes Sentry/analytics (AD-9) | May need basic tracking later | Confirmed by approved scope (AD-9) |
| A10 | PWA is an approved product requirement; implementation details pending (CSP/caching/service worker TBD) | AD-11 | PWA install prompt not required on every browser/device; details pending | Approved |

## 3. Decisions Awaiting Approval

| # | Decision | Options | Recommended | PO Decision | Date |
|---|----------|---------|-------------|-------------|------|
| D1 | Package manager | npm / pnpm / yarn | npm | — | |
| D2 | Sprint duration | 1 week / 2 weeks | 1 week | **Approved (D18)** | |
| D3 | Linter setup | ESLint + Prettier / none | ESLint + Prettier | — | |
| D4 | Pre-commit hooks | Husky + lint-staged / none | Husky + lint-staged | — | |
| D5 | Font source | System fonts / Google Fonts | System fonts (Sprint 0) | **Approved (PO confirmed)** | |
| D6 | Dark mode | Included / deferred | Deferred | — | |
| D7 | Blog section | Included / deferred | Deferred | — | |
| D8 | Contact form endpoint | Real serverless / placeholder | Placeholder (Sprint 0) | — | |
| D9 | Price display on tours | Show price / "Contact for pricing" | "Contact for pricing" | **Approved (PO confirmed)** | |
| D10 | PWA implementation | Full PWA / none | PWA approved product requirement, details pending | — | |
| D11 | CSP implementation | Configured via Cloudflare _headers / none | Via Cloudflare Pages _headers (pending detail) | — | |
| D12 | Caching strategy | Implemented / none | Pending (caching details pending) | — | |
| D13 | SEO meta tags | All pages | Per-page `<title>`, description, OG (pending) | — | |
| D14 | Sitemap/robots.txt generation | Generated / none | Generate via astro build (pending) | — | |
| D15 | Accessibility audit tooling | Automated axe / manual | Manual + planned automation (pending) | — | |
| D19 | Hosting architecture comparison | Cloudflare Pages vs Cloudflare Workers | Pages baseline (AD-7) | — | |

## 4. Content Gaps Summary

The following content is **100% missing** and must be supplied before implementation can proceed past UI scaffolding:

1. **Brand copy** — value proposition, tagline (AD-3 approved), about story
2. **Tour content** — all tour descriptions, facts, pricing approach across eight categories (AD-10)
3. **Contact info** — address, email, phone
4. **FAQ** — 6-8 Q&A pairs
5. **Legal** — Privacy Policy, Terms of Service
6. **Brand assets** — logo, colors, fonts, images

## 5. Implementation Dependencies Clarification

- **M13, M14**: Legal registration and trademark status are launch/compliance requirements, not initial development blockers.
- **M16, M17**: PWA icons/manifest metadata and offline fallback content are PWA completion dependencies (Sprint 4).
- **M18**: Search URL parameter convention must be resolved before implementing search URL/state synchronization (Sprint 4).
- **Missing product copy (M1, M2, etc.)**: Does not block structural templates using clearly marked placeholders.

## 6. Open Questions for Product Owner

1. Is there an existing brand guideline or logo to use?
2. Should tour prices be displayed, or "Contact for pricing"?
3. Is the site English-only, or should Bahasa Indonesia be supported?
4. What is the target launch date?
5. Who is the primary content author/approver?
6. Is there a preferred GitHub organization for the repository?
7. Should we plan for a content migration from Markdown to a CMS in the future?

## 7. Risks from Missing Information

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Content delays block Sprint 4–5 | High | High | UI built with placeholders; content integrated in Sprint 5 |
| Brand changes require rework | Medium | Medium | Design system uses CSS variables for easy updates |
| Legal review delays launch | Medium | Low | Legal pages scheduled late (Sprint 5) to allow review time |

## 8. Sign-Off Required

The Product Owner must explicitly approve:

- [ ] This Sprint 0 documentation package
- [ ] The approved technology stack (no deviations)
- [ ] The scope exclusions (no booking, payments, auth, analytics)
- [ ] PWA implementation details pending (AD-11)
- [ ] The sprint plan and timeline
- [ ] The repository structure and standards
- [ ] All unresolved decisions listed above
- [ ] WCAG 2.2 AA approved as accessibility target (D16)
- [ ] BaliGO Curated Standard framework approved (D17)
- [ ] Sprint cadence: one week per sprint approved (D18)
- [ ] Hosting architecture comparison documented (D19)

**No approval, no coding. Sprint 1 begins only upon explicit Product Owner sign-off.**