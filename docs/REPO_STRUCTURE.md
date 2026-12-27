# Repository Structure — BaliGO Platform

> Sprint 0 planning document retained as the planned repository layout and folder organization, reconciled under **EXEC-09** (2026-12-27, R-04/R-05/R-08/R-09).
> **Reconciled status:** A minimal Astro scaffold now exists on `main` (not the full planned tree; `/`, `/tours`, `/tours/sample-tour` only; no `src/content/tours`, no PWA manifest/service worker). The actual repository differs from the planned layout below; this document remains the planning reference, not evidence of conformance. Package manager: **npm** (D1 approved; `package-lock.json`), repository `inatayana/baligo.tours`. Toolchain baseline per R-04: Astro 5.18.2, Node 24, aligned lockfile (R3 recovery baseline, not yet merged to `main`).

## 1. Root Directory

```
baligo.tours/
├── .github/
│   └── workflows/          # CI/CD workflows (Cloudflare Pages deployment)
├── astro.config.mjs        # Astro configuration
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── postcss.config.mjs      # PostCSS configuration
├── .gitignore              # Git ignore rules
├── .env.example            # Example environment variables (no secrets)
├── README.md               # Project documentation
├── AGENTS.md               # Agent instructions
├── PRD.md                  # Product Requirements Document
├── PPS.md                  # Product & Platform Specification
└── src/                    # Source code
```

## 2. `src/` Directory

```
src/
├── pages/                  # Astro pages (file-based routing)
│   ├── index.astro         # Home
│   ├── tours.astro         # Tours listing
│   ├── tours/[slug].astro  # Tour detail (dynamic route)
│   ├── about.astro
│   ├── contact.astro
│   ├── faq.astro
│   ├── privacy.astro
│   ├── terms.astro
│   └── 404.astro
├── layouts/                # Shared page layouts
│   ├── BaseLayout.astro    # Root wrapper (html, head, body)
│   └── DefaultLayout.astro # Header + footer wrapper
├── components/             # Reusable components
│   ├── astro/              # Pure Astro components
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── TourCard.astro
│   │   ├── CTAButton.astro
│   │   ├── Section.astro
│   │   ├── SearchPill.astro
│   │   └── BottomNav.astro
│   └── react/              # React islands (interactive only)
│       ├── MobileMenu.tsx
│       ├── ContactForm.tsx
│       ├── FAQAccordion.tsx
│       ├── FilterBar.tsx
│       └── SearchPill.tsx
├── content/                # Content collections (Markdown/MDX)
│   └── tours/              # Tour content files
│       ├── config.ts       # Collection schema (includes category: AD-10 eight categories)
│       └── [slug].md       # Individual tour pages
├── assets/                 # Static assets
│   ├── images/             # Placeholder images
│   ├── icons/              # Inline SVG icons
│   └── fonts/              # Font files (future: Google Fonts import)
├── styles/                 # Global styles
│   └── global.css          # CSS variables + base styles
├── scripts/                # Build-time utilities
│   └── sitemap.js          # Sitemap generation (if needed)
└── lib/                    # Utility functions
    └── utils.ts            # Shared helpers (slugify, date formatting, etc.)
```

## 3. Configuration Files

| File | Purpose |
|------|---------|
| `astro.config.mjs` | Astro build config, integrations (React, Tailwind), adapter |
| `package.json` | Scripts: `dev`, `build`, `preview`, `astro` |
| `tsconfig.json` | TypeScript strict mode, path aliases |
| `tailwind.config.js` | Theme extension with design tokens |
| `postcss.config.mjs` | PostCSS plugins (Tailwind, autoprefixer) |
| `.env.example` | Template for environment variables (committed without values) |

## 4. npm Scripts (Planned)

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  }
}
```

## 5. Branch Strategy

> **Enforcement status (EXEC-09 R-08/R-09):** The Protection column records the **target/intended policy**. Verified GitHub state (2026-12-27): **no protected branches** (`main` protection API 404; sampled branches `protected: false`), rulesets `[]`, no required checks/reviews. Configuring protections requires separate Owner authorization; do not treat these protections as active. `main` is the production baseline target; `develop` currently trails `main` by 1 commit (`f86530c`) and its disposition requires separate Owner authorization. PR #1 remains unmerged pending separate merge authorization. No agent merge/delete/history-rewrite/settings change is authorized.

| Branch | Purpose | Target Protection (Not Currently Configured) |
|--------|---------|------------|
| `main` | Production code, deployed to Cloudflare Pages | Intended: Protected, PR required — **currently NOT configured; deployment NOT VERIFIED** |
| `develop` | Integration branch for sprint work | Intended: Protected, PR required — **currently NOT configured; exists at `f86530c`** |
| `feature/*` | Individual feature branches | Developer-owned; task/branch branches retained/inactive pending separate disposition |
| `release/*` | Release preparation | Intended: Protected — **not configured** |

## 6. Commit Convention

Conventional Commits format:

```
<type>(<scope>): <description>

[optional body]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
- `feat(home): add hero section layout`
- `docs(sitemap): update tour page URLs`
- `chore(deps): add astro react integration`

## 7. Environment Variables

| Variable | Purpose | Required | Example |
|----------|---------|----------|---------|
| `PUBLIC_SITE_URL` | Canonical site URL | Yes | `https://baligo.tours` |
| `CONTACT_FORM_ENDPOINT` | Form submission endpoint (future) | No | `https://api.example.com/contact` |

No secrets stored in frontend. `.env` is gitignored; `.env.example` is committed.

## 8. Decisions Requiring Confirmation (Reconciled)

- [x] Repository name and GitHub organization — **M12 resolved (EXEC-09 R-05): existing repository `inatayana/baligo.tours`; Git initialized** (historical "blocks Git initialization only" wording preserved as history)
- [ ] Whether to use a monorepo structure (currently single repo)
- [x] Package manager / lockfile preference — **D1 approved (EXEC-09 R-05): npm (`package-lock.json`)**; aligned lockfile baseline per R-04 (R3 recovery baseline, not merged to `main`)
- [ ] Whether to use conventional commits or conventional commits + semantic release
- [x] Toolchain/runtime baseline — **R-04: Astro 5.18.2, Node 24, aligned lockfile** (R3 recovery baseline); Tailwind v4 evaluation deferred
- [x] Branch protection/rulesets — **not configured**; target policy above requires separate Owner-authorized GitHub settings task (R-09)