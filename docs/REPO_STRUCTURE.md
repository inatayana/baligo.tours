# Repository Structure — BaliGO Pre-Launch Website

> Sprint 0 planning document. Planned repository layout and folder organization.
> No code created yet — structure specification only.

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

| Branch | Purpose | Protection |
|--------|---------|------------|
| `main` | Production code, deployed to Cloudflare Pages | Protected, PR required |
| `develop` | Integration branch for sprint work | Protected, PR required |
| `feature/*` | Individual feature branches | Developer-owned |
| `release/*` | Release preparation | Protected |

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

## 8. Decisions Requiring Confirmation

- [ ] Repository name and GitHub organization (M12 — blocks **Git initialization only**; Sprint 1 product/design work proceeds in parallel)
- [ ] Whether to use a monorepo structure (currently single repo)
- [ ] Whether to include `pnpm-lock.yaml` / `yarn.lock` / `package-lock.json` preference (package manager TBD)
- [ ] Whether to use conventional commits or conventional commits + semantic release