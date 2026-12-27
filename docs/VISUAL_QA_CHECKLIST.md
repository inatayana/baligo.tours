# Visual QA Checklist — BaliGO.tours Local Preview

> EXEC-04 documentation deliverable. Documentation-only; manual QA record template for local preview inspection.
> Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**. CI PASS is not equivalent to Sprint acceptance or production readiness.

## 1. How to Use This Checklist

1. Follow `docs/LOCAL_PREVIEW_TESTING_GUIDE.md` to install dependencies, build, and start the local preview server (`npm run preview`, default `http://localhost:4321/`) from the validated recovery commit `8a5046b8db610931b1d70f2fb655b206ce93cb17`.
2. Complete the session metadata below.
3. Inspect each available route at each viewport listed in Section 4.
4. Use these status values for every item:
   - **PASS** — observed behavior matches the expected baseline/requirement.
   - **FAIL** — observed behavior does not match; record a defect in Section 13.
   - **NOT PRESENT** — element/page/feature is not implemented on this baseline.
   - **NOT TESTED** — not inspected in this session; state why.
   - **N/A** — not applicable to this baseline.
5. Do **not** modify source code, configs, dependencies, or content while testing. Record findings only; remediation requires a separate Owner-authorized task.

**Baseline scope reminder:** This repository baseline is a minimal static Astro scaffold with three generated pages. Most Sprint 3 items from `docs/QA_CHECKLIST.md` are **NOT PRESENT** and must not be reported as passing. Do not mark Sprint 3 accepted.

---

## 2. Session Metadata

| Field | Value |
|---|---|
| QA date | |
| Tester / Owner | |
| Repository / remote | `inatayana/baligo.tours` |
| Branch / checkout | Detached at `8a5046b8db610931b1d70f2fb655b206ce93cb17` (or updated `main` if recovery PR merged) |
| Git commit SHA verified | |
| Operating system / version | |
| Node.js version (`node --version`) | |
| npm version (`npm --version`) | |
| Browser(s) and version(s) | |
| DevTools device pixel ratio / zoom | |
| `npm ci` result | PASS / FAIL (exit code: ) |
| `npm run lint` result | PASS / FAIL (exit code: ) |
| `npx tsc --noEmit` result | PASS / FAIL (exit code: ) |
| `npm run build` result | PASS / FAIL (exit code: ) |
| `npm run preview` start result / URL | PASS / FAIL — URL: |
| Build/runtime notes | |

---

## 3. Current Baseline Availability (Do Not Assume Unimplemented Features Exist)

Verified from the baseline build output and local preview:

| Route or feature | Baseline status | Visual QA instruction |
|---|---|---|
| Homepage `/` | Available (`200`) | Inspect header, heading, tagline, footer, spacing, responsiveness |
| Tours listing `/tours/` | Available (`200`) | Inspect "Tours" heading, one "Sample Tour" card, grid behavior |
| Tour detail `/tours/sample-tour/` | Available (`200`) | Inspect heading `sample-tour` and "Tour details page." text |
| Sitemap index `/sitemap-index.xml` | Available (`200`) | Verify XML loads/references `/sitemap-0.xml` |
| Sitemap `/sitemap-0.xml` | Available (`200`) | Verify entries for `/`, `/tours/`, `/tours/sample-tour/` |
| Header link `/about` | Link present; page **NOT IMPLEMENTED** (`404`) | Record navigation failure/baseline gap; do not create the page |
| Header link `/contact` | Link present; page **NOT IMPLEMENTED** (`404`) | Record navigation failure/baseline gap; do not create the page |
| Global Search Pill (WHERE/WHEN/WHAT/WHO) | **NOT PRESENT** on rendered pages | Do not report as passing; mark NOT PRESENT |
| Mobile bottom navigation (Discover/Explore/Saved/Trips/Profile) | **NOT PRESENT** on rendered pages | Do not report as passing; mark NOT PRESENT |
| `/about`, `/contact`, custom `/404` page | **NOT IMPLEMENTED** | Mark NOT PRESENT; verify only that linked URLs return 404 |
| Contact form page/route | **NOT PRESENT** as a route | Do not test as an available page; record NOT PRESENT |
| `robots.txt` | **NOT GENERATED** in build output | Mark NOT PRESENT |
| PWA manifest / service worker / offline fallback | **NOT IMPLEMENTED** on baseline | Mark NOT PRESENT |
| Booking/payment/account features | **NOT IMPLEMENTED** on baseline | Mark NOT PRESENT; out of EXEC-04 scope |
| Image assets / `<img>` elements | **NONE** in current baseline pages | Verify no broken-image indicators; do not claim image optimization verified |

> The baseline currently renders a desktop header nav (`About`, `Tours`, `Contact`) that is hidden below Tailwind's `md` breakpoint (`hidden md:flex`). There is no mobile menu or bottom navigation rendered in the layout. Do not treat missing mobile nav as a visual regression of an implemented feature; record it as a Sprint 3 gap / NOT PRESENT.

---

## 4. Viewport and Browser Matrix

Test the available pages at these minimum sizes (use DevTools device toolbar or responsive mode). Record actual pixels used in the findings.

| ID | Class | Suggested viewport (width x height) | Required checks |
|---|---|---|---|
| VP-1 | Mobile small | `375 x 667` or `375 x 812` | Header layout, nav hidden, heading/paragraph wrapping, footer, horizontal overflow, touch targets |
| VP-2 | Mobile large | `428 x 926` | Same as VP-1; check spacing and wrapping |
| VP-3 | Tablet portrait | `768 x 1024` | Desktop nav appears at `md` breakpoint, tours grid changes to two columns, spacing |
| VP-4 | Small laptop / tablet landscape | `1024 x 768` | Content max-width centering, nav, grid, spacing |
| VP-5 | Desktop | `1280 x 800` | Layout alignment, whitespace, nav, card sizing |
| VP-6 | Large desktop | `1440 x 900` (optional `1920 x 1080`) | Content does not stretch awkwardly or clip |

**Pages to inspect:** `/`, `/tours/`, `/tours/sample-tour/`.

**Browser coverage:** run an initial pass in one modern desktop browser (Chrome or Edge with DevTools). Record other browsers if available; real-device iOS Safari/Android Chrome testing is **not verified** by this checklist and remains pending.

| Page | VP-1 | VP-2 | VP-3 | VP-4 | VP-5 | VP-6 |
|---|---|---|---|---|---|---|
| `/` | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| `/tours/` | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |
| `/tours/sample-tour/` | [ ] | [ ] | [ ] | [ ] | [ ] | [ ] |

---

## 5. Homepage Visual Rendering (`/`)

- [ ] **VQ-HOME-01** Page loads without blank content or error overlay.
- [ ] **VQ-HOME-02** Header renders with BaliGO brand link at left and nav area at right.
- [ ] **VQ-HOME-03** Main heading displays `BaliGO` in bold, centered, using brand color `#FA055F`.
- [ ] **VQ-HOME-04** Tagline displays "Discover Bali Beyond the Ordinary" centered below the heading with expected spacing.
- [ ] **VQ-HOME-05** Footer renders below main content, separated by a top border, with `© BaliGO — Destination & Hospitality` and the uppercase tagline line; verify no broken/mojibake characters (e.g., `©`, `—`).
- [ ] **VQ-HOME-06** Header, main content, and footer are vertically ordered with no overlap or clipping.
- [ ] **VQ-HOME-07** Page uses expected light background and readable dark text (no flash of unstyled content after load).
- [ ] **VQ-HOME-08** No unexpected elements are claimed as present: Search Pill and mobile bottom nav are **NOT PRESENT** on this baseline.

---

## 6. Navigation and Page Structure

- [ ] **VQ-NAV-01** Header logo link "BaliGO" is clickable and navigates to `/` (verify accessible name `BaliGO home` via DevTools accessibility inspection).
- [ ] **VQ-NAV-02** Header desktop nav shows `About`, `Tours`, `Contact` at `>= 768px` width.
- [ ] **VQ-NAV-03** Header nav is hidden below `768px` width (`hidden md:flex`); no broken layout remains when hidden.
- [ ] **VQ-NAV-04** `Tours` link navigates to `/tours/` and returns `200`.
- [ ] **VQ-NAV-05** `About` link points to `/about`; record **FAIL/baseline gap** because `/about` returns `404`.
- [ ] **VQ-NAV-06** `Contact` link points to `/contact`; record **FAIL/baseline gap** because `/contact` returns `404`.
- [ ] **VQ-NAV-07** Footer has no navigation links on the baseline; record if any appear or are expected by design.
- [ ] **VQ-NAV-08** Layout landmarks exist in markup: `<header>`, `<main>`, `<footer>` (inspect DevTools Elements).
- [ ] **VQ-NAV-09** Page structure is consistent across `/`, `/tours/`, and `/tours/sample-tour/` (same header/footer/layout).
- [ ] **VQ-NAV-10** No Search Pill, mobile bottom nav, or mobile menu is rendered; mark those Sprint 3 items **NOT PRESENT**.

---

## 7. Typography and Design-System Consistency

- [ ] **VQ-TYPE-01** Brand color `#FA055F` is used on the header BaliGO link and homepage heading; no unintended color drift.
- [ ] **VQ-TYPE-02** Heading hierarchy is logical: one `<h1>` per page; `/tours/` uses `<h1>Tours</h1>` and `<h2>Sample Tour</h2>`.
- [ ] **VQ-TYPE-03** Text uses consistent default Tailwind/system font stack; no unwanted font substitution or fallback glitch.
- [ ] **VQ-TYPE-04** Font sizes and weights are visually consistent: homepage heading `text-3xl font-bold`, tagline `text-lg`, body/card text readable.
- [ ] **VQ-TYPE-05** Gray secondary text (`text-gray-600`) is readable against white/light background; record any contrast concern with measured ratio.
- [ ] **VQ-TYPE-06** Link hover underline behavior is consistent for desktop nav links; header brand link has no unexpected decoration.
- [ ] **VQ-TYPE-07** Text does not truncate, wrap awkwardly, or overflow containers at any viewport in Section 4.
- [ ] **VQ-TYPE-08** Special characters (`©`, `—`, `&`) render correctly in header/footer/tagline.
- [ ] **VQ-TYPE-09** Design-system conformance beyond the current scaffold is **NOT VERIFIED**; record baseline gaps rather than assuming completed design-system implementation.

---

## 8. Layout, Spacing, and Alignment

- [ ] **VQ-LAY-01** Main sections use centered max-width container (`max-w-4xl mx-auto`) and consistent vertical padding (`py-8`).
- [ ] **VQ-LAY-02** Header uses horizontal padding (`px-6`), vertical padding (`py-4`), bottom border, and space-between alignment.
- [ ] **VQ-LAY-03** Footer uses centered text, vertical padding (`py-8`), horizontal padding (`px-6`), and top border.
- [ ] **VQ-LAY-04** Tours grid is one column on mobile and two columns at `768px` and wider (`grid-cols-1 md:grid-cols-2 gap-6`); card padding and shadow render as expected.
- [ ] **VQ-LAY-05** Sample Tour card has white background, rounded corners, and subtle shadow without clipping.
- [ ] **VQ-LAY-06** Tour detail page content is left-aligned within the centered container with expected spacing.
- [ ] **VQ-LAY-07** No content touches viewport edges without intended padding on small screens.
- [ ] **VQ-LAY-08** No unintended large empty gaps, overlapping elements, or layering issues.
- [ ] **VQ-LAY-09** Footer appears at the bottom of content without obscuring the main section at any viewport.
- [ ] **VQ-LAY-10** Browser zoom at 100% (and optionally 200%) does not cause clipping or unusable layout; record if issues occur.

---

## 9. Responsive Behavior and Horizontal Overflow

Run for every page and viewport in Section 4:

- [ ] **VQ-RESP-01** No horizontal scrollbar or horizontal overflow; in DevTools Console check `document.documentElement.scrollWidth <= window.innerWidth`.
- [ ] **VQ-RESP-02** Header brand and desktop nav do not collide at `768px` and above.
- [ ] **VQ-RESP-03** Header nav hides cleanly below `768px`; header remains balanced with only brand visible.
- [ ] **VQ-RESP-04** Homepage heading and tagline remain centered without awkward wrapping or overflow at `375px` and `428px`.
- [ ] **VQ-RESP-05** Tours grid switches from 1 column below `768px` to 2 columns at `>= 768px`; card content does not overflow.
- [ ] **VQ-RESP-06** Tour detail heading/text fit within container at all viewports.
- [ ] **VQ-RESP-07** Footer text remains centered and wraps cleanly on narrow viewports.
- [ ] **VQ-RESP-08** Safe-area inset handling (notches/home indicators) is **NOT PRESENT / NOT VERIFIED** on baseline; record NOT PRESENT rather than PASS.
- [ ] **VQ-RESP-09** Touch target minimum 44x44px is not guaranteed by baseline CSS; inspect interactive links and record measured sizes as findings (do not assume PASS).
- [ ] **VQ-RESP-10** Responsive behavior is visually checked at 640px as well if using Tailwind `sm` checks; record any gap between documented breakpoints.

---

## 10. Image Rendering and Content Visibility

- [ ] **VQ-IMG-01** Confirm current baseline pages contain no `<img>` elements or image assets; if none appear, mark image rendering N/A and note "no image assets on baseline".
- [ ] **VQ-IMG-02** No broken-image icons or missing-asset placeholders appear anywhere.
- [ ] **VQ-IMG-03** Background and CSS assets load correctly (styles visibly applied; no unstyled flash persisting).
- [ ] **VQ-IMG-04** All text content is visible and not covered by other elements at every viewport.
- [ ] **VQ-IMG-05** Tour card body and tour detail placeholder text are readable and complete.
- [ ] **VQ-IMG-06** If any image/favicon request appears in DevTools Network with 404, record it as an observation; do not invent assets to fix it.
- [ ] **VQ-IMG-07** Image optimization, responsive `srcset`, lazy-loading, and LCP image behavior are **NOT VERIFIED** on baseline because no images exist.

---

## 11. Buttons, Links, and Interactive UI Behavior

- [ ] **VQ-INT-01** Header brand link navigates to `/` and returns `200`.
- [ ] **VQ-INT-02** Header `Tours` link navigates to `/tours/` and returns `200`.
- [ ] **VQ-INT-03** Header `About` and `Contact` links navigate to `/about` and `/contact` and return `404`; record as baseline defects/gaps.
- [ ] **VQ-INT-04** Navigating from home to each linked page and using browser Back returns to previous page correctly.
- [ ] **VQ-INT-05** Hover states visibly change as expected: desktop nav links underline on hover; brand link remains legible.
- [ ] **VQ-INT-06** No non-functional button appears as a completed/working control on the three available pages (no search button, no form submit button, no booking CTA rendered at baseline).
- [ ] **VQ-INT-07** Contact form, Search Pill submit, filter bar, FAQ accordion, and mobile menu interactions are **NOT PRESENT / NOT TESTABLE** because those components are not rendered on the available baseline pages; record NOT PRESENT.
- [ ] **VQ-INT-08** No JavaScript-driven interactive controls are expected on baseline; verify clicking links has no unexpected JS errors.

---

## 12. Accessibility Basics

Manual inspection only; this is not a full WCAG 2.2 AA audit or certification.

- [ ] **VQ-A11Y-01** Keyboard `Tab` reaches all interactive links in logical order (brand, About/Tours/Contact when visible, footer if links exist).
- [ ] **VQ-A11Y-02** Focus indicator is visible on brand and nav links when tabbing; check both visible and hidden-below-`md` nav states.
- [ ] **VQ-A11Y-03** Focus order does not trap or skip visible links; test forward and reverse tabbing.
- [ ] **VQ-A11Y-04** Header brand link has accessible name via `aria-label="BaliGO home"`; verify in DevTools Accessibility pane.
- [ ] **VQ-A11Y-05** Links are distinguishable from surrounding text by more than color alone where applicable (underline on hover; inspect default state).
- [ ] **VQ-A11Y-06** Text contrast: check dark body/heading text and `text-gray-600` footer/card text against white/light backgrounds using DevTools contrast checker; record measured ratios and any failures below 4.5:1 normal text.
- [ ] **VQ-A11Y-07** Touch target inspection at mobile viewports: measure clickable boxes for brand and nav links; record dimensions and flag any below 44x44px as baseline findings (do not silently pass).
- [ ] **VQ-A11Y-08** Semantic landmarks `<header>`, `<main>`, `<footer>` exist and are recognized by accessibility tree.
- [ ] **VQ-A11Y-09** Heading structure is logical and contains one `<h1>` per page.
- [ ] **VQ-A11Y-10** Inspect document root for `lang` attribute and charset metadata; record actual baseline state without modifying template files.
- [ ] **VQ-A11Y-11** Text remains readable when zoomed to 200%; no content is clipped or lost.
- [ ] **VQ-A11Y-12** Reduced-motion preference: baseline has no animations requiring special handling; record N/A or observation if unexpected motion appears.
- [ ] **VQ-A11Y-13** Screen-reader pass on real assistive technology is **NOT VERIFIED** in this checklist; mark NOT TESTED unless separately performed.

---

## 13. Browser Console and Runtime Error Inspection

Open DevTools before loading each page, keep Console and Network panels visible, and hard-refresh:

- [ ] **VQ-CON-01** No uncaught JavaScript exceptions or red console errors on `/`.
- [ ] **VQ-CON-02** No uncaught JavaScript exceptions or red console errors on `/tours/`.
- [ ] **VQ-CON-03** No uncaught JavaScript exceptions or red console errors on `/tours/sample-tour/`.
- [ ] **VQ-CON-04** CSS and JS assets listed in Network load successfully (no 404 for `/_astro/*` assets).
- [ ] **VQ-CON-05** Record any 404 requests separately; `/about` and `/contact` are known baseline 404 routes when clicked.
- [ ] **VQ-CON-06** React hydration warnings/errors: record if present; baseline pages do not render React islands, so none are expected (mark observation if found).
- [ ] **VQ-CON-07** No mixed-content or CSP-blocked resource errors on local preview (note Cloudflare `_headers` CSP is not exercised by local preview).
- [ ] **VQ-CON-08** Save exact console/network error text and page/viewport in defect record if any failure occurs.

---

## 14. Sitemap and Page Availability

- [ ] **VQ-SEO-01** `/` returns `200` via direct URL and via header brand link.
- [ ] **VQ-SEO-02** `/tours/` returns `200` via direct URL and via header Tours link.
- [ ] **VQ-SEO-03** `/tours/sample-tour/` returns `200` via direct URL.
- [ ] **VQ-SEO-04** `/about` returns `404` (known baseline gap; page not implemented).
- [ ] **VQ-SEO-05** `/contact` returns `404` (known baseline gap; page not implemented).
- [ ] **VQ-SEO-06** `/sitemap-index.xml` returns `200` and references `https://baligo.tours/sitemap-0.xml`.
- [ ] **VQ-SEO-07** `/sitemap-0.xml` returns `200`, is well-formed XML, and lists `/`, `/tours/`, `/tours/sample-tour/`.
- [ ] **VQ-SEO-08** `/robots.txt` returns `404` or is absent; record as NOT PRESENT (not generated on baseline).
- [ ] **VQ-SEO-09** No `/about`, `/contact`, `/privacy`, `/terms`, `/faq`, or other unimplemented pages are claimed available.
- [ ] **VQ-SEO-10** Sitemap URLs use production domain `https://baligo.tours` because `astro.config.mjs` sets `site`; record that local preview serves the same path set but not production hosting behavior.

---

## 15. Defect and Observation Recording

Record every defect or baseline gap using this template. Keep **visual defects** (rendering, layout, typography, overflow, contrast, content visibility) separate from **build/runtime defects** (install/build failure, blank page, JS exception, missing asset/CSS, crash).

### Severity definitions (suggested)

| Severity | Meaning |
|---|---|
| **S1 — Blocker** | Site cannot build/start, page blank/crashed, or core route completely unusable |
| **S2 — High** | Major visible layout break, unreadable content, broken key navigation, severe overflow on a tested viewport |
| **S3 — Medium** | Noticeable visual/content/accessibility issue that does not block use, or baseline gap requiring Owner awareness |
| **S4 — Low** | Minor polish issue, spacing/typography inconsistency, or cosmetic observation |

### Defect record template

| Field | Entry |
|---|---|
| Defect ID | `VQ-YYYYMMDD-01` |
| Classification | Visual / Layout / Typography / Content / Navigation / Accessibility / Build-runtime / Baseline gap |
| Page / URL | e.g., `/tours/` |
| Viewport / Browser | e.g., `375 x 812`, Chrome version |
| Reproduction steps | 1. Open URL 2. Set viewport 3. Observe element |
| Expected behavior | What should appear/behave according to baseline or approved design |
| Actual behavior | What was actually observed |
| Severity | S1 / S2 / S3 / S4 |
| Evidence | Screenshot path/filename, console text, measured dimensions overflows, etc. |
| Notes / Owner decision needed | Do not propose code fixes in the QA record; recommend follow-up scope |

### Session summary

| Field | Value |
|---|---|
| Pages tested | |
| Viewports tested | |
| Total PASS | |
| Total FAIL | |
| Total NOT PRESENT / baseline gaps | |
| Total NOT TESTED | |
| Blockers (S1) | |
| Build/runtime status | PASS / FAIL — summary: |
| Visual QA recommendation | Ready for Owner review / Rework required |
| Owner decision requested | |

### Final QA sign-off reminder

- [ ] All findings recorded with page, viewport, steps, expected vs actual, severity, and evidence.
- [ ] Build/runtime results separated from visual findings.
- [ ] Unavailable/unverified features explicitly marked **NOT PRESENT** or **NOT TESTED**.
- [ ] No application code, config, dependency, or content changed during QA.
- [ ] Sprint 3 remains **NOT ACCEPTED**; CI PASS is not treated as Sprint acceptance or production readiness.
- [ ] Findings submitted for a later Owner-authorized remediation task.
