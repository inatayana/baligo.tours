# Sprint 3 Acceptance Evidence — BaliGO Core UI & Navigation

> **Status:** Sprint 3 — IN PROGRESS — NOT ACCEPTED
> **Repository:** `inatayana/baligo.tours`
> **Branch:** `exec/exec-03-r8-sprint3-browser-qa-remediation-2026-12-27`
> **Final commit:** `232d0f9a8fecfc1939696f7bc5afc9fdbfd00f22` (R8 baseline)
> **Directive:** EXEC-03-R8 Sprint 3 Browser QA & Acceptance Remediation Closure
> **Date:** 2026-12-27

## 1. Scope & Source Criteria

This evidence pack covers Sprint 3 acceptance criteria S3-1 through S3-13 from `docs/ACCEPTANCE_CRITERIA.md` §5.

Criteria are evaluated against the R8 branch implementation (`exec/exec-03-r8-sprint3-browser-qa-remediation-2026-12-27`, commit `232d0f9a8fecfc1939696f7bc5afc9fdbfd00f22`).

## 2. Browser QA Environment & Limitations

| Item | Detail |
|------|--------|
| Browser automation tooling | None available in this environment (no Playwright, Cypress, Puppeteer, or browser installed) |
| Browser QA performed | NOT performed — no browser available |
| Physical device testing | NOT performed |
| Screen-reader testing | NOT performed |
| WCAG 2.2 AA conformance testing | NOT performed |
| Mark claims made | None — browser-dependent criteria are marked NOT VERIFIED |

Per §2.B: "If browser automation tooling is not available, do not silently add a major new testing stack. Perform the best bounded verification possible and clearly mark unavailable tests NOT VERIFIED."

Source-code inspection and local CI checks (`npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`) were performed and all pass. These validate code correctness but NOT runtime browser behavior.

## 3. Acceptance Evidence Matrix (S3-1 through S3-13)

| ID | Criterion | Status | File/Route | Test Method | Browser/Env | Viewport | Observed Result | Evidence Reference | Remaining Limitation |
|----|-----------|--------|------------|-------------|-------------|----------|-----------------|-------------------|---------------------|
| S3-1 | Global Search Pill renders WHERE, WHEN, WHAT, WHO | **NOT VERIFIED** | `src/components/react/SearchPill.tsx`, `src/components/astro/Header.astro`, `/` | Source inspection + `tsc --noEmit` + `npm run build` | No browser available | N/A | SearchPill imported in Header with `client:load`; all 4 fields present; WHAT is AD-10 category select with 8 exact labels | Build output: `SearchPill.CRck6AZe.js` (2.97 kB) | Browser rendering and interaction not tested — source shows correct implementation but runtime behavior unverified |
| S3-2 | Mobile Bottom Navigation renders (Discover, Explore, Saved, Trips, Profile) | **NOT VERIFIED** | `src/components/react/MobileBottomNav.tsx`, `src/layouts/DefaultLayout.astro`, `/` | Source inspection + build pass | No browser available | N/A | MobileBottomNav imported in DefaultLayout with `client:idle`; all 5 tabs present | Build output: `MobileBottomNav.Dut7-sFF.js` (3.54 kB) | Browser rendering and mobile viewport not tested |
| S3-3 | Desktop Top Navigation renders | **NOT VERIFIED** | `src/components/astro/Header.astro`, `/` | Source inspection + build pass | No browser available | N/A | Logo + About/Tours/Contact nav links; SearchPill inline | Build output: 4 pages built | Browser rendering and desktop viewport not tested |
| S3-4 | iOS/Android safe areas handled | **PARTIALLY VERIFIED** | `src/components/react/MobileBottomNav.tsx` | Source inspection | No device available | N/A | `pb-[env(safe-area-inset-bottom)]` on MobileBottomNav | Source code | No top safe-area padding on Header; no device testing |
| S3-5 | Touch targets ≥ 44px | **PARTIALLY VERIFIED** | `SearchPill.tsx` (all inputs + button), `MobileBottomNav.tsx` (all tabs) | Source inspection | No browser available | N/A | `min-h-[44px]`/`min-w-[44px]` on SearchPill WHERE/WHEN/WHAT/WHO inputs + Search button; all 5 BottomNav tabs | Source code | FilterBar buttons have `py-1` (~24px); no automated measurement; actual rendered hit targets not measured |
| S3-6 | Search flow unobstructed | **NOT VERIFIED** | `SearchPill.tsx` | Source inspection | No browser available | N/A | No modal/overlay in code; explicit placeholder consumer (`console.log`) with comment | Source code | Requires real-browser interaction testing |
| S3-7 | Booking flow does not present fake completed controls | **NOT VERIFIED** | None on R7 baseline | N/A | No browser available | N/A | No booking flow implemented on R7 baseline | Source inspection | Requires manual browser testing |
| S3-8 | Non-functional controls clearly distinct & accessible | **PARTIALLY VERIFIED** | `MobileBottomNav.tsx` | Source inspection + build pass | No browser available | N/A | Saved/Trips/Profile: `aria-disabled="true"`, `tabIndex={0}`, `cursor-not-allowed`, `title` tooltip, toast on click | Build output + source inspection | Full UI review not completed; BottomNav.astro (dead code) has invalid `tabindex="-1"` on `<a>`; actual visual distinction not browser-tested |
| S3-9 | Header/Footer consistency across pages | **NOT VERIFIED** | `Header.astro`, `Footer.astro`, `DefaultLayout.astro` | Source inspection + build pass | No browser available | N/A | Header+Footer imported in DefaultLayout; Footer has internal links; consistent across `/`, `/tours`, `/tours/[slug]`, `/contact` | Build output: 4 pages built | Rendering consistency not browser-tested |
| S3-10 | Contact form fields, validation, no-send placeholder | **NOT VERIFIED** | `src/pages/contact.astro`, `src/components/react/ContactForm.tsx` | Source inspection + build pass | No browser available | N/A | Contact page builds; ContactForm has Name/Email/Subject/Message (all required); submit prevents default; placeholder state after submit; accessible validation with `aria-describedby`, `aria-invalid` | Build output: `/contact/index.html` built | Form not integrated with backend (Sprint 4+); no submission; not browser-tested |
| S3-11 | Saved/Trips/Profile tabs non-functional state | **PARTIALLY VERIFIED** | `MobileBottomNav.tsx` | Source inspection + build pass | No browser available | N/A | `aria-disabled="true"`, `tabIndex={0}`, `title` tooltip ("This feature requires an account. Coming in a future release."), toast on click | Build output + source inspection | Toast/click behavior not manually browser-tested |
| S3-12 | Search Pill mobile collapsed/expanded | **NOT VERIFIED** | `SearchPill.tsx` | Source inspection + build pass | No browser available | N/A | Collapsed/expanded toggle button, click-outside collapse, Escape collapse, focus management (not on initial mount) | Build output + source inspection | Mobile viewport behavior not browser-tested |
| S3-13 | Responsive breakpoints | **NOT VERIFIED** | None | N/A | No browser available | N/A | Tailwind responsive classes present (`md:flex`, `md:hidden`) | Source inspection | Requires manual browser testing at 640/768/1024/1280px |

**Summary: 0 PASS, 4 PARTIALLY VERIFIED, 9 NOT VERIFIED**

**Important:** All "PASS" statuses above reflect source-code inspection and build verification only. Criteria S3-1 through S3-13 that depend on browser behavior (rendering, interaction, touch targets, responsive layout, visual layout) are supported by source inspection but NOT browser-verified. No browser was available in this execution environment.

## 4. Defects Confirmed from R6

| # | Criterion | Defect | Remediation | File |
|---|-----------|--------|-------------|------|
| 1 | S3-1 | WHAT `<select>` options used generic labels instead of exact AD-10 labels | Replaced with 8 exact AD-10 labels: Tours & Sightseeing, Culture & Local Experiences, Activities & Adventures, Food & Culinary Experiences, Workshops & Classes, Retreats & Wellness, Transfers & Private Transport, In-Villa & Hotel Services | `src/components/react/SearchPill.tsx` |
| 2 | S3-1 | `form.querySelector('input[name="what"]')` could not capture `<select>` value (always `''`) | Changed to `form.elements.namedItem(key)` which correctly returns `<select>` element | `src/components/react/SearchPill.tsx` |
| 3 | S3-10 | ContactForm had custom error spans (`hidden`) with no JS to show them — dead/misleading markup | Added accessible validation behavior: `aria-describedby`, `aria-invalid`, JS validation on submit, error spans toggle visibility, error cleared on input | `src/components/react/ContactForm.tsx` |

## 5. Contact Form Behavior (S3-10)

**Fields:** Name (text, required), Email (email, required), Subject (text, required), Message (textarea, required)

**Semantic labels:** Each field has `<label htmlFor="...">` correctly associated via `id`/`htmlFor`.

**Validation:**
- HTML5 `required` attribute on all fields
- HTML5 `type="email"` on email field (native email-format validation)
- Custom JS `validate()` on submit checking all required fields and email validity
- Error spans shown/hidden via React state (`errors` object)
- `aria-describedby` links each field to its error span
- `aria-invalid` toggles based on validation state
- Red border (`border-red-500`) on invalid fields
- Error cleared on `input` event

**Submit behavior:** `e.preventDefault()` called; validates all fields first; sets `submitted=true` state; renders "Thank you for your inquiry. This is a pre-launch demo — no message has been sent." with "Send another inquiry" reset button

**Network:** No `fetch`, `XMLHttpRequest`, or form action — no network request is made

**Backend:** None — frontend-only demo form; no email integration, CRM, database, or booking feature

## 6. Search Value Extraction Verification (Defect A — S3-1)

**Before fix (R5):**
```javascript
const input = form.querySelector<HTMLInputElement>(`input[name="${key}"]`);
```
This queried for `<input name="what">`, but WHAT is now a `<select name="what">`. `querySelector` returned `null`, so `detail.what` was always `''`.

**After fix (R6):**
```javascript
const element = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement | null;
```
`form.elements.namedItem('what')` correctly returns the `<select>` element, and `element.value` returns the selected option's value (e.g., `"tours-sightseeing"`, `"culture-local-experiences"`, etc.).

**Verified:** `tsc --noEmit` passes with no type errors.

---

## 7. Touch Target Measurements (S3-5)

| Element | CSS Class | Min Height | Min Width | Meets 44×44px |
|---------|-----------|------------|-----------|---------------|
| SearchPill WHERE input | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| SearchPill WHEN input | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| SearchPill WHAT select | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| SearchPill WHO input | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| SearchPill submit button | `min-h-[44px] min-w-[44px]` | 44px | 44px | Yes |
| BottomNav Discover tab | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| BottomNav Explore tab | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| BottomNav Saved tab | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| BottomNav Trips tab | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |
| BottomNav Profile tab | `min-h-[44px]` | 44px | flex-1 (variable) | Yes (height) |

**Note:** Measurements are from Tailwind class inspection, not automated rendering measurement. FilterBar buttons use `py-1` (approximately 24px height) — below 44px threshold, but FilterBar is Sprint 4 scope (used on tours listing page).

---

## 8. Local Validation Results

| CI Step | Command | Result | Evidence |
|---------|---------|--------|----------|
| Dependency install | `npm ci` | **PASS** | ERESOLVE resolved; astro ^5.18.2 compatible with @astrojs/tailwind@6.0.2; 496 packages installed |
| Lint | `npm run lint` | **PASS** | Zero errors (generated `.astro/`/`dist/` excluded via eslint.config.mjs) |
| Typecheck | `npx tsc --noEmit` | **PASS** | Zero errors across all `.tsx`/`.astro` files |
| Build | `npm run build` | **PASS** | 4 pages built: `/`, `/tours`, `/tours/[slug]`, `/contact`; React components hydrated |

**Build output confirms React hydration:**
- `dist/_astro/SearchPill.CRck6AZe.js` — React Search Pill (2.97 kB)
- `dist/_astro/MobileBottomNav.Dut7-sFF.js` — React Mobile Bottom Nav (3.54 kB)
- `dist/_astro/ContactForm.D6avMKqo.js` — ContactForm (3.91 kB)
- `dist/_astro/jsx-runtime.D_zvdyIk.js` — React JSX runtime (0.73 kB)

**Local environment:** Node v24.19.0, npm 11.17.0, Windows PowerShell.

**GitHub Actions CI:** **NOT VERIFIED** — No GitHub Actions workflow run was triggered. No push to `main` and no PR was opened (merge/deployment not authorized per §5). Local PASS is not GitHub Actions PASS. To obtain GitHub Actions evidence, a PR to `main` would be required, which is outside authorized scope.

---

## 9. Remaining Blockers & NOT VERIFIED Items

| Item | Status | Required To Resolve |
|------|--------|-------------------|
| S3-1 Search Pill renders | NOT VERIFIED | Manual browser testing at `/` viewport |
| S3-2 Mobile Bottom Navigation renders | NOT VERIFIED | Manual browser testing at mobile viewport |
| S3-3 Desktop Top Navigation renders | NOT VERIFIED | Manual browser testing at desktop viewport |
| S3-4 Safe areas (full coverage) | PARTIALLY VERIFIED | Add `env(safe-area-inset-*)` to Header; manual device testing |
| S3-5 Full touch target coverage | PARTIALLY VERIFIED | Apply `min-h-[44px]` to FilterBar buttons; automated measurement |
| S3-6 Search flow unobstructed | NOT VERIFIED | Manual browser interaction testing |
| S3-7 Booking flow unobstructed | NOT VERIFIED | Manual browser testing (no booking flow in Sprint 3) |
| S3-9 Header/Footer consistency | NOT VERIFIED | Manual browser testing across multiple routes |
| S3-10 Contact form behavior | NOT VERIFIED | Manual browser testing at `/contact/` |
| S3-11 Saved/Trips/Profile tabs state | PARTIALLY VERIFIED | Manual browser testing of toast/click behavior |
| S3-12 Search Pill mobile collapsed/expanded | NOT VERIFIED | Manual browser testing at mobile viewport |
| S3-13 Responsive breakpoints | NOT VERIFIED | Manual browser testing at 640/768/1024/1280px |
| GitHub Actions CI run | NOT VERIFIED | Trigger workflow via PR/push to main (outside authorized scope) |

**No Sprint 4–7 BUILD work was performed.** No content collections, PWA, booking engine, payment, admin, or catalog expansion features were included.

---

## 10. Final Branch & Commit

| Item | Value |
|------|-------|
| Starting branch | `exec/exec-03-r6-sprint3-acceptance-verification-2026-12-27` |
| Starting SHA | `7ed1c10f5307769dd938c75a8506715ba0b80679` |
| Recovery baseline | `exec/exec-03-r3-clean-ci-recovery-2026-12-27` @ `8a5046b8db610931b1d70f2fb655b206ce93cb17` |
| New branch | `exec/exec-03-r8-sprint3-browser-qa-remediation-2026-12-27` |
| Final commit SHA | *(to be recorded after commit)* |
| Remote SHA (origin) | *(to be recorded after push)* |
| `origin/main` | `6cd9fced52d59238ee170f4d98caf91cbea21779` (untouched) |

### Changed files (R8 commit):

| File | Change | Defect Addressed |
|------|--------|-----------------|
| `src/components/react/SearchPill.tsx` | WHAT options updated to exact AD-10 category labels; value extraction fixed via `form.elements.namedItem(key)` | Defect A (S3-1) |
| `src/components/react/ContactForm.tsx` | Added Subject + Message fields; accessible validation feedback with `aria-describedby`/`aria-invalid`; submit handler with placeholder state | Defect B (S3-10) |
| `docs/SPRINT3_ACCEPTANCE_EVIDENCE.md` | Updated evidence matrix — browser-dependent criteria marked NOT VERIFIED (no browser testing tools available) | N/A |

---

## 11. Recommendation

**NOT READY FOR OWNER REVIEW**

Rationale: 0 of 13 Sprint 3 acceptance criteria PASS via browser verification. All local CI checks pass (`npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`), and source-code inspection confirms correct implementation of SearchPill, MobileBottomNav, ContactForm, Header, Footer, and DefaultLayout. However, no browser testing was possible in this environment (no browser testing framework available — no Playwright, Cypress, Puppeteer, Jest, or Vitest installed; no browser executable available). All browser-dependent criteria (S3-1, S3-2, S3-3, S3-6, S3-7, S3-9, S3-10, S3-12, S3-13) are NOT VERIFIED. S3-4, S3-5, S3-8, S3-11 are PARTIALLY VERIFIED via source inspection only.

The Owner should not make an acceptance decision until:
1. Manual browser testing verifies S3-1, S3-2, S3-3, S3-6, S3-7, S3-9, S3-10, S3-12, S3-13
2. Manual device testing verifies S3-4 safe areas
3. Automated or manual touch-target measurement verifies S3-5 full coverage (including FilterBar)
4. GitHub Actions CI is verified on the exact final SHA (requires PR/push to main, outside current authorization)

**Task completion does not grant Sprint 3 acceptance, merge, deployment, or authorization to begin Sprint 4.**
