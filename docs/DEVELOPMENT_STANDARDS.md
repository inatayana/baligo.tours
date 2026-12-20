# Development Standards — BaliGO Pre-Launch Website

> Sprint 0 planning document. Coding and workflow standards for the implementation phase.
> No implementation code created yet — standards specification only.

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

### Branching
- `main` = production (protected)
- `develop` = integration (protected)
- `feature/<ticket>-<short-description>` = feature work

### Pull Requests
- PR required for all changes to `main` and `develop`
- At least one approval before merge
- CI checks must pass (build, typecheck, lint)
- Squash merge on completion

### Commits
- Conventional Commits format (see `REPO_STRUCTURE.md`)
- Atomic commits: one logical change per commit
- No secrets, API keys, or credentials in commits

## 8. Testing Standards (Planned, Not Implemented)

- No test framework installed in Sprint 0
- Future: Vitest + Playwright or similar
- Manual QA checklist per sprint (see `ACCEPTANCE_CRITERIA.md`)

## 9. Decisions Requiring Confirmation

- [ ] Package manager: npm vs pnpm vs yarn
- [ ] Linter: ESLint + Prettier configuration
- [ ] Pre-commit hooks: Husky + lint-staged (recommended)
- [ ] Test framework selection (deferred to Sprint 1 or later)
- [ ] Whether to use path aliases (`@/components`, `@/lib`) or relative imports