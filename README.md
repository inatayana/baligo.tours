# BaliGO Digital Platform — Pre-Launch Website

> BaliGO Tours — Pre-launch marketing website for Bali tour bookings.
> **Sprint 0 — Planning phase only. No code, no deployment.**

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