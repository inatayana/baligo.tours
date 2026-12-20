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