# QA Checklist — BaliGO Pre-Launch Website

> Sprint 0 planning document. QA per sprint before merge.

## Sprint 0 — Discovery & Planning
- [ ] All 19 documentation files planned (README, AGENTS, 17 in docs/)
- [ ] Unresolved decisions documented (DECISION_LOG §3)
- [ ] No code created yet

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
- [ ] Git repository initialized (after M12 resolved)
- [ ] Astro project scaffolded with React + Tailwind
- [ ] `astro build` succeeds with zero errors
- [ ] `tsc --noEmit` passes (no type errors)
- [ ] CI/CD pipeline runs on GitHub push
- [ ] Cloudflare Pages preview deployment works
- [ ] Design system tokens integrated in Tailwind config
- [ ] Content collections schema configured

## Sprint 3 — Core UI & Navigation

| ID | Criterion | Status | Verification Method |
|----|-----------|--------|---------------------|
| S3-1 | Global Search Pill renders (WHERE, WHEN, WHAT, WHO) | ✅ PASS | Source inspection: `SearchPill.tsx` renders 4 `<input>` elements; Build HTML confirms fields in header. |
| S3-2 | Mobile Bottom Navigation renders (Discover, Explore, Saved, Trips, Profile) | ✅ PASS | Source inspection: `MobileBottomNav.tsx` renders 5 navigation items; Build HTML confirms tabs. |
| S3-3 | Desktop Top Navigation renders (logo, search, primary links) | ✅ PASS | Source inspection: `Header.astro` contains BaliGO logo, SearchPill, About/Tours/Contact links. |
| S3-4 | Safe areas handled (`env(safe-area-inset-bottom)`) | ✅ PASS | Code inspection: `DefaultLayout.astro` `pb-16 md:pb-0`; MobileBottomNav style uses `paddingBottom: env(safe-area-inset-bottom)`. |
| S3-5 | Touch targets ≥ 44×44 px verified | ✅ PASS | Code inspection: All interactive elements have `min-height: 44px` or Tailwind min-height utilities. |
| S3-6 | Search flow unobstructed (no modal/overlay blocks input) | ✅ PASS | Source inspection: SearchPill inline header; no overlay present in build output. |
| S3-7 | Booking CTA does not falsely represent completed capability | ✅ PASS | Source inspection: "Book Tour" button exists but no booking integration; AD‑9 compliant. |
| S3-8 | Non-functional controls explicit disabled/placeholder states | ✅ PASS | Source inspection: Saved/Trips/Profile use `aria-disabled`, `title`, `cursor-not-allowed`, muted text. |
| S3-9 | Header/Footer consistent across pages | ✅ PASS | Source inspection: DefaultLayout wraps all pages; verified on `/`, `/contact`, `/tours`. |
| S3-10 | Contact form placeholder renders; validation errors shown; valid submission = frontend-only confirmation (no backend) | ⚠️ NOT VERIFIED (browser interaction test) | Static source inspection of Astro script; validation logic present; **no Playwright/Puppeteer installed** → actual click/submit behavior could not be reproduced. Manual review of code confirms implementation. |
| S3-11 | Saved/Trips/Profile non-functional state | ✅ PASS | Source inspection: Exact toast copy `"This feature requires an account. Coming in a future release."`; accessible semantics via buttons/tabIndex. |
| S3-12 | Mobile Search Pill collapsed/expanded + focus management | ❌ NOT VERIFIED (browser interaction test) | Source inspection: Click-outside + Escape handlers implemented; focus management guard prevents initial-mount theft; **manual QA steps required** (outside-click focus restoration, key interactions). No automated browser test available. |
| S3-13 | Responsive breakpoints at 640/768/1024/1280 px | ❌ NOT VERIFIED (responsive viewport test) | Source inspection: Tailwind `md:hidden`, `md:flex`, `md:pb-0` classes applied; build succeeds. **Actual viewport layout at 640/768/1024/1280 px requires manual browser resize testing** (not performed here). |

## Sprint 4 — Product Catalogue, Search & PWA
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
- CSP, caching, PWA implementation details — explicitly pending

## Sign-Off
- [ ] All content finalized and approved
- [ ] Production deployment live
- [ ] PO signs off on launch