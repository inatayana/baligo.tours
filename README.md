# BaliGO Digital Platform — Pre-Launch Website

> BaliGO — Destination & Hospitality. Pre-launch marketing website for Bali tours and experiences (`baligo.tours`).
> **Current status: implementation complete through Sprint 5; launch readiness package pending Owner decisions** (see `docs/LAUNCH_READINESS.md`).

## Quick Start

| Command | What it does |
|---|---|
| `npm ci` | Install exact locked dependencies |
| `npm run dev` | Local dev server (Astro) |
| `npm run build` | Production build → `astro build` → CSP hash injection (`scripts/update-csp-hashes.mjs`) → SEO audit gate (`scripts/audit-seo.mjs`); output in `dist/` |
| `npm run clean` | Remove regenerable build artifacts only — `dist/`, `.astro/`, `node_modules/.vite` (Vite dep cache). Preserves all source/content/deps; use `-- --dry-run` to preview. Regenerate via `npm run build` / `astro sync`; safe to run anytime no dev server is running |
| `npm run lint` | ESLint (CI step) |
| `npx tsc --noEmit` | TypeScript check |
| `npx astro sync` | Regenerate Astro types |

- **Runtime**: Node 24 (`.nvmrc`; same version used by CI and verified by all Sprint 4–5 build/browser QA evidence).
- **Hosting target**: Cloudflare Pages — build command `npm run build`, output directory `dist`, root `/` (dashboard configuration is an Owner action; see `docs/QA_CHECKLIST.md` production launch checklist).
- **Approved scope** (AD-1..AD-12): static-first Astro + React islands, Tailwind, PWA, English-first, 8-category taxonomy. No backend, auth, payments, or booking engine.

The sections below are the original Sprint 0 planning documentation, kept for history.

## 1. Project Overview

## 1. Project Overview

BaliGO is a digital platform for booking tours in Bali, Indonesia. This Sprint 0 deliverable covers the **pre-launch marketing website**: a static-first, public-facing site that introduces the brand, showcases tour destinations, captures leads, and prepares the foundation for the future booking engine.

This is **not** the booking platform. Booking, payments, user accounts, and admin dashboards are future scope and are explicitly excluded from this sprint.

## 2. Approved Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Framework | **Astro** (static site generator) | Static-first page generation, island architecture |
| UI components | **React** + TypeScript | Interactive islands (forms, menus, toggles) |
| Styling | **Tailwind CSS** + CSS Variables | Utility-first styling with design tokens |
| Hosting | **Cloudflare Pages** | Static hosting, edge delivery |
| Version control | **GitHub** | Source control, CI/CD |
| Language | **TypeScript** | Type safety across Astro + React |

### Explicitly excluded (future scope, not implemented now)

- Supabase (PostgreSQL, Auth, RLS, Edge Functions)
- Midtrans Snap / any payment processing
- User authentication / accounts
- Booking engine / reservation system

**PWA** is an approved product requirement (AD-11). Implementation details (service worker, offline, CSP, caching) remain pending.

## 3. Goals (Sprint 0)

- Define and approve the complete technical and product specification
- Establish repository structure, branching, and development standards
- Produce sitemap, wireframes, design system, and content matrix
- Define sprint breakdown, dependencies, and acceptance criteria
- Identify all missing information and assumptions for Product Owner sign-off

## 4. Non-Goals (Explicitly Out of Scope)

- No code implementation
- No dependency installation
- No database creation
- No booking or payment implementation
- No deployment
- No invention of business, legal, or pricing information

## 5. Deliverables

```
docs/
  ACCEPTANCE_CRITERIA.md
  BRAND_BUSINESS_ARCHITECTURE.md
  CONTENT_MATRIX.md
  DECISION_LOG.md
  DESIGN_SYSTEM.md
  DEVELOPMENT_STANDARDS.md
  MISSING_INFO_ASSUMPTIONS.md
  PPS.md
  PRD.md
  QA_CHECKLIST.md
  REPO_STRUCTURE.md
  SECURITY_STANDARDS.md
  SEO_STANDARDS.md
  SITEMAP.md
  SPRINT_PLAN.md
  TECHNICAL_ARCHITECTURE.md
  WIREFRAMES.md
README.md
AGENTS.md
```

## 6. Approval Workflow

1. Product Owner reviews this Sprint 0 documentation package
2. Product Owner approves or requests changes to unresolved decisions (see `docs/MISSING_INFO_ASSUMPTIONS.md`)
3. Upon explicit approval, Sprint 1 (Product & Design Readiness) may begin
4. **No approval, no coding.**