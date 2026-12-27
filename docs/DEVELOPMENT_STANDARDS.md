# Development Standards — BaliGO Platform

> Sprint 0 planning document retained as coding and workflow standards, reconciled under **EXEC-09** (2026-12-27, R-04/R-05/R-07/R-08).
> A minimal Astro scaffold now exists on `main` (not the full platform). AD-20 governs platform scope and supersedes AD-9; Sprint 3 remains IN PROGRESS — NOT ACCEPTED and Sprint 4–7 BUILD is NOT AUTHORIZED. Toolchain baseline: Astro 5.18.2, Node 24, aligned lockfile (R3 recovery baseline; not merged to `main`).

## 1. Language Standards

### TypeScript
- `strict: true` in `tsconfig.json`
- All `.tsx` React components fully typed
- No `any` types without justification (comment required)
- Interface over type for object shapes (team preference)
- Explicit return types on exported functions

### Astro
- TypeScript frontmatter on all `.astro` pages using `AstroGlobProps` / `CollectionEntry`
- Frontmatter interfaces defined inline or in `src/lib/`
- Use Astro `<Image />` component for all images (optimization)

### Tailwind CSS
- Utility-first, no custom CSS files except `src/styles/global.css` for CSS variables
- Arbitrary values avoided; use design tokens via CSS variables where possible
- Responsive modifiers follow mobile-first: `sm:`, `md:`, `lg:`, `xl:`
- No inline `style` attributes

## 2. Component Standards

### Astro Components (`.astro`)
- Stateless, server-rendered by default
- Props typed via TypeScript interface
- Slot-based composition for content projection

### React Islands (`.tsx`)
- Used only for interactivity: mobile menu, forms, accordions
- Hydration directives: `client:idle` (non-critical), `client:visible` (below fold), `client:load` (critical)
- No React Router — Astro handles navigation
- Functional components with hooks only where needed
- Props typed with TypeScript interfaces

### Shared Component Rules
- Single responsibility per component
- PascalCase file names: `TourCard.astro`, `ContactForm.tsx`
- kebab-case for page files: `index.astro`, `tour-detail.astro`

## 3. Styling Standards

- All brand colors via CSS variables (`--color-*`)
- Spacing via Tailwind scale mapped to CSS variables
- No magic numbers for padding/margin/width
- Focus-visible styles on all interactive elements
- Contrast ratio 4.5:1 minimum for text
- Responsive design: mobile-first breakpoints

## 4. Content Standards

- Tour content in Markdown with frontmatter schema
- Frontmatter fields: `title`, `slug`, `location`, `duration`, `price`, `featured`, `description`
- All images have descriptive `alt` text (empty string for decorative)
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<article>`
- Skip-to-content link as first focusable element

## 5. Accessibility Standards (WCAG 2.2 AA Target — D16 Approved)

- **Approved target: WCAG 2.2 AA conformance (D16)**
- Keyboard navigable: all interactive elements reachable via Tab
- Visible focus indicators on all interactive elements
- ARIA labels where native HTML insufficient
- Form fields have associated `<label>` elements
- Error messages associated with inputs via `aria-describedby`
- Language attribute set on `<html>`
- Focus visibility, error identification, and WCAG 2.2 specific requirements implemented

## 6. Performance Standards

- **LCP < 2.5s, CLS < 0.1, INP ≤ 200ms** (Core Web Vitals target; INP replaces FID).
- **Do not blindly lazy-load the hero/LCP image. Prioritize the LCP asset appropriately (e.g., `fetchpriority="high"`, preload).**
- Lazy-load non-critical below-the-fold images (`loading="lazy"`).
- No render-blocking resources above fold
- CSS and JS minified in production build
- Total page weight < 500KB gzipped (initial load)

> **Documentation Debt**: Previous versions of this document and `TECHNICAL_ARCHITECTURE.md` referenced FID < 100ms as a Core Web Vitals target. Per Rule 13 (Technical Corrections), the approved target is **INP ≤ 200ms**. This FID reference is preserved as documentation debt for a future approved update.

## 7. Git & Workflow Standards

> **Enforcement status (EXEC-09 R-08/R-09):** The controls below are the **target/intended workflow standard**. GitHub currently has **no branch protection/ruleset/required reviews/required checks** (`main` protection API 404; rulesets `[]`; sampled branches `protected: false`), and security controls are absent/disabled. Configuring protections requires a separate Owner-authorized GitHub settings task; do not describe them as active until configured and verified.

### Branching
- `main` = production baseline target (protection **not configured**; requires separate authorization)
- `develop` = existing integration branch (`f86530c`, 1 commit behind `main`; disposition pending separate Owner authorization; not aligned/deleted by EXEC-09)
- Task branches (`exec/<task>-<date>`, feature branches) created from an exact authorized SHA; short-lived preferred
- Current stale branches remain retained/inactive; no branch deletion, merge, or history rewrite without separate Owner authorization

### Pull Requests
- PR target requirement: PR + at least one approval before merge to `main`/`develop` (currently **not enforced**; PR #1 remains open draft/unmerged pending separate merge authorization)
- CI checks target: build, typecheck, lint; `main` CI currently fails at `npm ci`; R3 baseline (Astro 5.18.2, Node 24, aligned lockfile) selected but unmerged
- Squash merge target on completion (repository currently allows merge/squash/rebase; auto-merge disabled)

### Commits
- Conventional Commits format (see `REPO_STRUCTURE.md`)
- Atomic commits: one logical change per commit
- No secrets, API keys, or credentials in commits

## 8. Testing Standards (Planned, Not Implemented)

- No test framework is configured on `main`
- Future: Vitest + Playwright or similar; selection remains pending (not approved by EXEC-09)
- Manual QA checklist per sprint (see `ACCEPTANCE_CRITERIA.md` / `QA_CHECKLIST.md`) with classified evidence; manual QA does not equal independent verification or Owner acceptance
- CI result, merge, deployment, manual QA, accessibility, and Owner acceptance are separate evidence dimensions

## 9. Decisions Requiring Confirmation (Reconciled)

- [x] Package manager: **npm** (D1 approved, EXEC-09 R-05; `package-lock.json` exists)
- [x] Linter: **ESLint + Prettier** (D3 approved, EXEC-09 R-05; configs exist)
- [x] Pre-commit hooks: **Husky + lint-staged** (D4 approved, EXEC-09 R-05); **pre-commit hook activation requires separate implementation verification** — no tracked `.husky/pre-commit` file was found on `main`, R3, or feature branch
- [ ] Test framework selection (deferred/pending)
- [ ] Whether to use path aliases (`@/components`, `@/lib`) or relative imports (pending)
- [x] Toolchain/runtime: **Astro 5.18.2, Node 24, aligned lockfile** (R3 baseline adopted, R-04); Tailwind v4 evaluation deferred; application dependencies/CI not modified by EXEC-09
- [x] Hosting/architecture direction: Cloudflare Pages retained (D19 resolved), D21 Astro Hybrid direction recognized (not implemented/authorized)