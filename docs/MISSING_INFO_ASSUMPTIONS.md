# Missing Information & Assumptions — BaliGO Platform

> Sprint 0 planning document retained as the unresolved-decisions/missing-information/assumptions register, reconciled under **EXEC-09** (2026-12-27, R-01..R-09).
> No assumptions should be treated as fact until confirmed. Resolved items are marked; historical Sprint 0 statuses are preserved where superseded.
> **Scope note:** AD-20 is the governing platform scope and supersedes AD-9 (historical MVP scope retained). Platform-target capabilities are not implemented and Sprint 4–7 BUILD is NOT AUTHORIZED. See `docs/DECISION_LOG.md` §11 for R-01..R-09 and §11.3 for pending platform decisions/gates.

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
| M10 | Font selection | Typography system | Sprint 1 | Product Owner | Sprint 1 start | **Superseded (D5): Owner-approved design tokens use Sora headings + Plus Jakarta Sans body** |
| M11 | Social media handles/links | Footer social icons | Sprint 1 | Product Owner | Sprint 1 start | Open |
| M12 | Repository name / GitHub org | Repo setup — historical Sprint 0 note: blocked Git initialization only | Git initialization | Product Owner / Tech Lead | Before Sprint 2 | **Resolved (EXEC-09 R-05): existing repository `inatayana/baligo.tours`; Git/GitHub initialized** |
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
| A2 | Pricing will be "Contact for pricing" (not displayed) | Historical MVP assumption (D9) | Tour cards may need price display | **Superseded (EXEC-09 R-05): D9 superseded by AD-14/AD-16 under AD-20 — bookable published products show approved real prices; inquiry-only listings may use contact-for-pricing if flagged; not implemented** |
| A3 | No user accounts or authentication in historical MVP | Historical AD-9 exclusion (superseded by AD-20) | Platform target under AD-20/D25 includes accounts/auth (D26 pending; not implemented) | **Historical (AD-9 superseded by AD-20)** |
| A4 | No payment processing in historical MVP | Historical AD-9 exclusion (superseded by AD-20) | Platform target under AD-20/AD-16 includes online payment (D22 pending; not implemented) | **Historical (AD-9 superseded by AD-20)** |
| A5 | Content authored in Markdown (Astro collections) | Static-first architecture | May need CMS later | PO to confirm (no `src/content/tours` on `main`; platform target adds Supabase-backed catalog direction D20) |
| A5b | Font source: System fonts (Sprint 0) | Architect default per D5 | Zero latency, no licensing | **Superseded (D5): Sora + Plus Jakarta Sans approved design tokens (EXEC-09 R-05)** |
| A6 | Single-language (English) site | No i18n mentioned in scope | May need Bahasa Indonesia later | PO to confirm |
| A7 | 1-week sprints | Sprint plan | May need 2-week cadence | **Approved (D18)** |
| A8 | Cloudflare Pages is acceptable hosting | Approved tech direction | May need different host | Confirmed by approved stack (AD-7), D19 resolved Cloudflare Pages retained; D21 Astro Hybrid direction recognized (not implemented) |
| A9 | No analytics in historical MVP | Historical AD-9 exclusion | May need basic tracking later | **Historical (AD-9 superseded by AD-20); D31 analytics/monitoring pending** |
| A10 | PWA is an approved product requirement; implementation details pending (CSP/caching/service worker TBD) | AD-11 | PWA install prompt not required on every browser/device; details pending | Approved |

## 3. Decisions Awaiting Approval (Reconciled)

| # | Decision | Options | Recommended | PO Decision / Status | Date |
|---|----------|---------|-------------|-------------|------|
| D1 | Package manager | npm / pnpm / yarn | npm | **Approved (EXEC-09 R-05): npm** | |
| D2 | Sprint duration | 1 week / 2 weeks | 1 week | **Approved (D18)** | |
| D3 | Linter setup | ESLint + Prettier / none | ESLint + Prettier | **Approved (EXEC-09 R-05): ESLint + Prettier** | |
| D4 | Pre-commit hooks | Husky + lint-staged / none | Husky + lint-staged | **Approved (EXEC-09 R-05): Husky + lint-staged; pre-commit hook activation requires separate implementation verification** | |
| D5 | Font source | System fonts / Google Fonts | System fonts (Sprint 0) | **SUPERSEDED: Sora + Plus Jakarta Sans approved design tokens (EXEC-09 R-05)** | |
| D6 | Dark mode | Included / deferred | Deferred | Open (pending) | |
| D7 | Blog section | Included / deferred | Deferred | Open (pending) | |
| D8 | Contact form endpoint | Real serverless / placeholder | Placeholder (Sprint 0) | Open (AD-18 platform direction noted; implementation not authorized) | |
| D9 | Price display on tours | Show price / "Contact for pricing" | "Contact for pricing" | **SUPERSEDED by AD-14/AD-16 under AD-20 (EXEC-09 R-05): bookable published products show approved real prices; not implemented** | |
| D10 | PWA implementation | Full PWA / none | PWA approved product requirement, details pending | Pending details (AD-11 approved; no installability/runtime claim) | |
| D11 | CSP implementation | Configured via Cloudflare _headers / none | Via Cloudflare Pages _headers (pending detail) | Pending (deployed CSP NOT VERIFIED) | |
| D12 | Caching strategy | Implemented / none | Pending (caching details pending) | Pending | |
| D13 | SEO meta tags | All pages | Per-page `<title>`, description, OG (pending) | Pending implementation | |
| D14 | Sitemap/robots.txt generation | Generated / none | Generate via astro build (pending) | Pending implementation | |
| D15 | Accessibility audit tooling | Automated axe / manual | Manual + planned automation (pending) | Pending | |
| D19 | Hosting architecture comparison | Cloudflare Pages vs Cloudflare Workers | Pages baseline (AD-7) | **RESOLVED (EXEC-09 R-03): Cloudflare Pages retained; Astro Hybrid direction per D21 recognized (not implemented/provisioned)** | |

### 3a. Later Platform Decisions, Strategy, and Gates Recognized (Not Resolved by Their Recording)

- **Owner-approved architecture/platform records (recognized, not implemented/provisioned):** AD-13..AD-21, D20 Supabase PostgreSQL Singapore (Free staging under FREE-TIER-FIRST), D21 Astro Hybrid on Cloudflare Pages, D25 Supabase Auth + mandatory TOTP MFA + RBAC + RLS, D30 pg_cron/Edge Functions + recovery objectives (PITR/RPO≤15m/RTO≤4h not achievable/verified on Free), D34 Supabase Storage public/private separation; M31 FREE-TIER-FIRST strategy approved (final Free Tier staging service setup and any paid upgrade pending explicit Owner approval; no billing approved).
- **Pending decisions (Open; do not implement by assumption):** D22 payment gateway, D23 transactional email, D24 WhatsApp automation, D26 customer accounts, D27 payment policy, D28 cancellation/refund/reschedule, D29 voucher/reminder, D31 analytics/monitoring, D32 business contact/sender identity, D33 data retention/privacy, D35 currency/tax.
- **Open gates:** M26 admin identity/role designation; G3 staging access; G4 Sprint 7 BUILD MODE **NOT AUTHORIZED**; production excluded until separate launch authorization.
- **Canonical toolchain (R-04):** Astro 5.18.2, Node 24, aligned lockfile (R3 recovery baseline; not merged to `main`). Tailwind v4 evaluation deferred.
- **Governance (R-09):** EXEC-05/07 framework approved in principle, subject to reconciliation/independent verification; documented governance ≠ implemented enforcement; GitHub protections/rulesets/security/environments/deployment controls and external Cloudflare/DNS verification require separate authorization.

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

## 6. Open Questions for Product Owner (Historical Sprint 0; Reconciled Where Marked)

1. Is there an existing brand guideline or logo to use?
2. Should tour prices be displayed, or "Contact for pricing"? — **Reconciled (R-05): D9 superseded by AD-14/AD-16 real pricing for bookable products under AD-20; not implemented**
3. Is the site English-only, or should Bahasa Indonesia be supported?
4. What is the target launch date?
5. Who is the primary content author/approver?
6. Is there a preferred GitHub organization for the repository? — **Resolved (R-05): existing repository `inatayana/baligo.tours`**
7. Should we plan for a content migration from Markdown to a CMS in the future? — **Platform direction (AD-20/D20) uses Supabase-backed admin-managed catalog; implementation not authorized**

## 7. Risks from Missing Information

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| Content delays block Sprint 4–5 | High | High | UI built with placeholders; content integrated in Sprint 5 |
| Brand changes require rework | Medium | Medium | Design system uses CSS variables for easy updates |
| Legal review delays launch | Medium | Low | Legal pages scheduled late (Sprint 5) to allow review time |

## 8. Sign-Off Required (Historical Sprint 0 Checklist — Reconciled)

The Product Owner must explicitly approve:

- [ ] This Sprint 0 documentation package (historical Sprint 0 closure recorded 2026-12-20)
- [ ] The approved technology stack (no deviations)
- [x] Historical scope exclusions (AD-9: no booking, payments, auth, analytics) — **superseded by AD-20 (platform target includes booking, payments, admin, e-voucher, auth); not implemented; BUILD not authorized**
- [ ] PWA implementation details pending (AD-11)
- [ ] The sprint plan and timeline
- [ ] The repository structure and standards (reconciled actual scaffold noted; M12 resolved)
- [ ] All unresolved decisions listed above (D1/D3/D4/M12/D5/D9/D19 resolved per EXEC-09 R-03/R-05; remaining pending items in §3/§3a)
- [x] WCAG 2.2 AA approved as accessibility target (D16) — verification pending
- [x] BaliGO Curated Standard framework approved (D17) — detailed framework design pending
- [x] Sprint cadence: one week per sprint approved (D18)
- [x] Hosting architecture comparison documented (D19) — **resolved: Cloudflare Pages retained; D21 Astro Hybrid direction recognized (not implemented/provisioned)**

**Historical gate note:** "No approval, no coding" described Sprint 0. The repository now has a minimal scaffold; Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**, Sprint 4–7 BUILD is **NOT AUTHORIZED**, and no platform implementation is authorized by EXEC-09.

## 9. Ecosystem Assumptions (EXEC-10 — Strategic Reference Only)

The following assumptions relate to the Owner Strategic Mandate (BaliGO as a destination, tourism, local experiences, hospitality & community ecosystem). They are recorded for traceability in `docs/ECOSYSTEM_*.md` and **must not be treated as fact or implemented by assumption.**

| # | Assumption | Basis | Risk if Wrong | Validation Needed |
|---|-----------|-------|---------------|-------------------|
| E1 | BaliGO can differentiate from international OTAs through destination knowledge, local supply, authenticity, culture, community, and sustainable development | Owner Strategic Mandate | Differentiation may not be achievable or verifiable | Owner validation; evidence required |
| E2 | Local providers, operators, artisans, guides, and communities will participate as verified suppliers | AD-14 Listing Integrity; D6 domain | No verified supplier network exists; participation unconfirmed | AD-14 catalog approval; Owner validation |
| E3 | Destination-led and experience-led journeys add value beyond flat product listings | Owner Strategic Mandate | Editorial/destination content may not resonate | Content TBD (M1–M6, M7–M11); Owner validation |
| E4 | Local economic participation and sustainable tourism are meaningful design considerations | D8 domain; Brand Business Architecture §6 | Impacts are not guaranteed; no sustainability claims made | No implementation; design consideration only |
| E5 | The ecosystem architecture can evolve incrementally from the static-first scaffold | AD-8 architecture; D21 Astro Hybrid direction | Future evolution (Supabase, Hybrid SSR, booking/payment) requires separate authorization | Separate Owner decision, gates, BUILD authorization |

**Ecosystem constraint:** None of assumptions E1–E5 is implemented, authorized, or decided. They require separate Owner decisions, gates (M26/G3/G4), and BUILD authorization before any implementation. Sprint 4–7 BUILD remains NOT AUTHORIZED.