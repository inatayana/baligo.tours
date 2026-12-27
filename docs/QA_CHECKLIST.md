# QA Checklist — BaliGO Platform

> Sprint 0 planning document retained as QA checklist per sprint, reconciled under **EXEC-09** (2026-12-27, R-01/R-02/R-06/R-07).
> **Status reconciliation:** Sprint 0 items below are historical planning records, not current verified state. A minimal Astro scaffold now exists on `main`; `feature/sprint3-core-ui-navigation` is unmerged/unaccepted; Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**; Sprint 4–7 BUILD is **NOT AUTHORIZED**. AD-20 governs platform scope and supersedes AD-9.
> **Evidence rule:** Checked/unchecked items must reflect classified evidence. Code review, CI (Tool-reported by run ID/SHA), merge, deployment, manual QA, accessibility validation, and Owner acceptance are separate and not conflated. Unverified items (PWA installability/runtime, deployed CSP, caching, manual accessibility, real-device testing, preview/production deployment) remain explicitly NOT VERIFIED. No item is implied by branch/PR existence.

## Sprint 0 — Discovery & Planning (Historical Record)
- [ ] All 19 documentation files planned (README, AGENTS, 17 in docs/)
- [ ] Unresolved decisions documented (DECISION_LOG §3)
- [ ] Historical: "No code created yet" — describes Sprint 0 planning state only; repository now contains a minimal Astro scaffold (not the full platform)

## Sprint 1 — Product & Design Readiness
- [ ] Brand messaging approved (AD-1, AD-2, AD-3, AD-4)
- [ ] Eight strategic categories documented (AD-10)
- [ ] Sitemap approved with AD-12 navigation
- [ ] Wireframes complete for all pages
- [ ] User journey maps for search, discovery, inquiry
- [ ] Content matrix complete with owners/due dates
- [ ] Design system approved (colors, typography, components)
- [ ] AD-12 navigation spec approved (Search Pill, bottom nav, top nav, safe areas, 44px targets)
- [ ] Accessibility target confirmed (WCAG 2.2 AA approved)

## Sprint 2 — Engineering Foundation
- [x] Git repository initialized — M12 **resolved**: existing repository `inatayana/baligo.tours` (EXEC-09 R-05)
- [ ] Astro project scaffolded with React + Tailwind (minimal scaffold exists on `main`; full conformance NOT VERIFIED)
- [ ] `astro build` succeeds with zero errors (`main` CI currently fails at `npm ci`; R3 branch CI success is Tool-reported and unmerged)
- [ ] `tsc --noEmit` passes (no type errors) — NOT VERIFIED on `main`
- [ ] CI/CD pipeline runs on GitHub push (workflow exists; `main` CI failing; branch CI Tool-reported)
- [ ] Cloudflare Pages preview deployment works — NOT VERIFIED (no verified deployment; external Cloudflare/DNS not audited)
- [ ] Design system tokens integrated in Tailwind config
- [ ] Content collections schema configured (no `src/content/tours` on `main`)
- [x] Toolchain baseline selected: Astro 5.18.2, Node 24, aligned lockfile (R3 recovery baseline, EXEC-09 R-04); not merged to `main`

## Sprint 3 — Core UI & Navigation (**IN PROGRESS — NOT ACCEPTED**)
> Current state: Sprint 3 work exists on unmerged `feature/sprint3-core-ui-navigation`; acceptance is **NOT** granted. All items below remain NOT VERIFIED/UNACCEPTED unless separately evidenced and Owner-accepted.
- [ ] Global Search Pill renders (WHERE, WHEN, WHAT, WHO)
- [ ] Mobile Bottom Navigation renders (Discover, Explore, Saved, Trips, Profile)
- [ ] Desktop Top Navigation renders
- [ ] iOS/Android safe areas handled (CSS env())
- [ ] All touch targets ≥ 44x44px verified
- [ ] Search flow unobstructed (no modal blocks input)
- [ ] Booking flow unobstructed (no fake completed controls)
- [ ] Non-functional controls clearly distinct from functional
- [ ] Header/Footer consistent across pages
- [ ] Responsive breakpoints at 640px, 768px, 1024px, 1280px

## Sprint 4 — Product Catalogue, Search & PWA (NOT AUTHORIZED / NOT ACCEPTED)
> AD-10 canonical: **eight** categories (Nature is a discovery/filter attribute, not a ninth). Under AD-20 the platform target adds booking/payment/admin/e-voucher capabilities (not implemented; Sprint 4–7 BUILD NOT AUTHORIZED).
- [ ] Tour content collection configured (eight categories)
- [ ] Tour listing renders with filters
- [ ] Tour detail renders correct content per slug
- [ ] Filter bar works (client-side)
- [ ] Search functionality works (client-side)
- [ ] Invalid slug returns 404
- [ ] PWA service worker registers
- [ ] Offline fallback works
- [ ] Web app manifest valid (BaliGO branding)
- [ ] Install prompt appears per browser heuristics (not forced)
- [ ] CSP headers configured via Cloudflare Pages
- [ ] Caching strategy active (static assets cached)

## Sprint 5 — Content Integration, SEO, Security & QA
- [ ] All placeholder content replaced with final copy
- [ ] SEO meta tags on every page (title, description, OG)
- [ ] Sitemap.xml generated
- [ ] Robots.txt generated
- [ ] Lighthouse: LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms
- [ ] Accessibility: WCAG 2.2 AA passed
- [ ] Security: no secrets, no user data, CSP active
- [ ] Cross-browser test plan documented (Chrome, Safari, Firefox, Edge)

## Sprint 6 — Launch Readiness
- [ ] Cross-browser testing passed (Chrome, Safari, Firefox, Edge)
- [ ] Mobile testing passed (iOS Safari, Android Chrome)
- [ ] Touch targets ≥ 44px on real devices
- [ ] No horizontal scroll on mobile
- [ ] Production deployment live at `https://baligo.tours`
- [ ] DNS configured for `baligo.tours`
- [ ] Launch sign-off (PO written approval)
- [ ] Post-launch monitoring verified

## Install Prompt Rule
- An install prompt does NOT appear on every browser or device. (Rule 13)

## PWA Classification
- PWA is an approved product requirement (AD-11)
- Implementation details pending: service worker strategy, caching, offline content, CSP, update handling, installation UX, browser-specific behavior

## Decisions Pending
- CSP, caching, PWA implementation details — explicitly pending (Rule 13: implementation details remain pending; no deployed CSP/service-worker runtime/installability claim)
- Later platform decisions D22, D23, D24, D26–D29, D31–D33, D35; M26 admin identity/role; G3 staging access; G4 Sprint 7 BUILD MODE NOT AUTHORIZED; M31 final Free Tier staging service setup pending — see `docs/DECISION_LOG.md` §11.3

## Sign-Off (Owner-Only; Not Granted)
- [ ] All content finalized and approved
- [ ] Production deployment live — **NOT VERIFIED**
- [ ] Independent verification and QA evidence recorded (manual QA, accessibility, real-device, deployment) — **NOT VERIFIED**
- [ ] PO signs off on launch / `SPRINT ACCEPTED` — **PO/Product Owner sole authority**; no agent may self-accept. Current: Sprint 3 IN PROGRESS — NOT ACCEPTED; Sprint 4–6 not accepted; Sprint 7 BUILD NOT AUTHORIZED.