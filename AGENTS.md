# AGENTS.md — BaliGO Project Governance

> Root-level agent instruction file. Defines permanent project governance, roles, approval gates, and operational constraints.

## 1. Project Identity

- **Project Name**: BaliGO
- **Domain**: baligo.tours
- **Descriptor**: Destination & Hospitality
- **Tagline**: Discover Bali Beyond the Ordinary
- **Master Brand**: BaliGO (no MADE brand)
- **Approved Architecture**: Static-first, islands architecture (Astro + React + TypeScript + Tailwind CSS)
- **Hosting Baseline**: Cloudflare Pages (AD-7)
- **Primary Language**: English (AD-5)

## 2. Approved Product Owner Decisions (AD-1 through AD-12)

| ID | Decision | Approved Value |
|----|----------|----------------|
| AD-1 | Master Brand | BaliGO |
| AD-2 | Descriptor | Destination & Hospitality |
| AD-3 | Working Tagline | Discover Bali Beyond the Ordinary |
| AD-4 | Domain | baligo.tours |
| AD-5 | Primary Language | English |
| AD-6 | Technology Stack | Astro + React + TypeScript + Tailwind CSS |
| AD-7 | Hosting | Cloudflare Pages |
| AD-8 | Architecture | Static-first, islands architecture |
| AD-9 | MVP Exclusions | No Supabase/Auth, no Midtrans, no booking engine, no user authentication |
| AD-10 | Strategic Business Categories | Eight BaliGO-prefixed customer-facing categories: BaliGO Tours, BaliGO Experiences, BaliGO Activities, BaliGO Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality (Nature is a secondary discovery attribute, not a customer-facing primary category) |
| AD-11 | PWA | Approved product requirement |
| AD-12 | Mobile-first UX/Navigation | Global Search Pill, bottom nav, desktop top nav, safe areas, 44px touch targets |

## 3. Additional Approved Decisions

| ID | Decision | Status |
|----|----------|--------|
| D16 | WCAG 2.2 AA accessibility target | APPROVED |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED |
| D18 | Sprint cadence: one week per sprint | APPROVED |
| D19 | Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers | PENDING REVIEW |

## 4. Roles and Responsibilities

### Product Owner
- Owns product vision, scope, and prioritization
- Approves all AD decisions and sprint deliverables
- Provides missing information (M1–M18) and resolves pending decisions (D1–D19)
- Authorizes phase transitions (Sprint 0 → Sprint 1, documentation → application development)
- Reviews and approves strategic direction and quality frameworks

### Architect
- Maintains technical architecture documentation
- Ensures architecture decisions align with AD-1..AD-12
- Reviews technical implementation plans before Sprint 2+
- Documents architecture trade-offs and rationale
- Escalates scope or architecture conflicts to Product Owner

### Coding Agents
- Implement only authorized scope per active phase
- Follow approved architecture, design system, and development standards
- Do not invent business, legal, supplier, operational, or contact information
- Distinguish approved decisions, pending decisions, assumptions, and proposals in all outputs
- Require evidence-based reporting; no unsupported claims
- Run tests and independent verification before declaring work complete

## 5. Approval Gates

| Gate | Authority | Criteria |
|------|-----------|----------|
| Documentation Complete | Product Owner | All 19 docs exist, cross-references consistent, AD-1..AD-12 preserved |
| Sprint 0 Sign-off | Product Owner | Documentation package approved, unresolved decisions documented |
| Sprint 1 Start | Product Owner | Product & Design Readiness deliverables approved |
| Sprint 2 Start | Product Owner + Architect | Engineering Foundation specs approved, Git initialized |
| Application Development Start | Product Owner | Sprint 0 + Sprint 1 + Sprint 2 exit criteria met |
| Deployment | Product Owner + Architect | Sprint 6 exit criteria met, production deployment authorized |

## 6. Phase-Based Authorization

| Phase | Scope | Authorization |
|-------|-------|---------------|
| Sprint 0 | Documentation, architecture, planning | Documentation-only BUILD |
| Sprint 1 | Product & Design Readiness | Design, wireframes, content strategy |
| Sprint 2 | Engineering Foundation | Git, Astro scaffold, CI/CD, technical setup |
| Sprint 3 | Core UI & Navigation | Search Pill, navigation, safe areas, touch targets |
| Sprint 4 | Product Catalogue, Search & PWA | Tour catalogue, search, PWA service worker |
| Sprint 5 | Content, SEO, Security & QA | Content integration, CSP, accessibility, performance |
| Sprint 6 | Launch Readiness | Cross-browser testing, production deployment |

**Current Phase**: Sprint 5 — Content Integration, SEO, Security & QA (Sprint 4 closed at commit b8270ca)

## 7. Scope Control and Change Management

- No scope expansion without explicit Product Owner approval
- AD-1..AD-12 are immutable without Product Owner re-approval
- New decisions (D16+) require Product Owner approval and decision log entry
- Assumptions (A1..A10) remain assumptions until validated
- Missing information (M1..M18) must be resolved before blocking sprints
- Proposals (strategic direction, quality frameworks) must be clearly labelled as "PROPOSED — pending PO approval"

## 8. Documentation Standards

- H1 title + status blockquote (e.g., `> Sprint 0 planning document...`)
- Tables for structured data (decisions, missing info, content matrix)
- Backtick cross-references: `(see \`DESIGN_SYSTEM.md\`)`
- "Decisions Requiring Confirmation" section in each doc
- No invented legal, business, licensing, insurance, trademark, supplier, or operational facts
- Preserve all approved decisions AD-1..AD-12 exactly as specified
- Preserve all pending decisions (D1..D19) and missing info (M1..M18) with correct status

## 9. Technical Corrections (Rule 13)

- Use **INP ≤ 200ms** instead of FID as Core Web Vitals target
- Do **not** require an install prompt to appear on every browser or device
- Keep unresolved CSP, caching and PWA implementation details **explicitly pending**
- **WCAG 2.2 AA is the approved accessibility target** (D16)
- Do not blindly lazy-load the hero/LCP image; prioritize LCP asset appropriately

## 10. PWA Classification

- PWA is an approved product requirement (AD-11)
- Required capabilities: web app manifest, app icons, installability, service worker, essential asset/page caching, offline fallback, update handling, mobile compatibility
- Implementation details pending: service worker strategy, caching strategy, offline content, CSP, update handling, installation UX, browser-specific behavior
- Do not claim that every browser/device will display an install prompt

## 11. BaliGO Curated Standard (D17 — Approved)

Internal quality and curation framework with six pillars:

1. **Authenticity** — Genuine Balinese experiences, not staged tourism
2. **Quality & Experience** — Consistently high-quality guest experiences
3. **Safety & Responsibility** — Guest safety, environmental and cultural responsibility
4. **Local Connection** — Meaningful connection with local people and culture
5. **Transparency** — Clear supplier identity, pricing, and operational responsibility
6. **Guest Satisfaction** — Measured guest satisfaction and feedback integration

**Status**: Framework existence approved; detailed criteria, scoring thresholds, evidence requirements, minimum thresholds, reassessment cadence, and exception procedures require framework design and Product Owner approval. Not an external certification.

## 12. Prohibited Actions

- No application source code in documentation-only phases
- No Git initialization before M12 resolution (Sprint 2)
- No dependency installation without authorization
- No deployment or infrastructure changes
- No backend services, databases, authentication, payments, booking engines, or supplier portals
- No change to approved Product Owner decisions without explicit authorization
- No invented business, legal, supplier, operational, or contact information
- No marking Sprint 0 as approved or authorizing Sprint 1
- No silent conversion of proposals to approved decisions
- No representation of non-functional controls as completed features

## 13. PRD and PPS Consultation Requirement

- All agents must consult `docs/PRD.md` and `docs/PPS.md` before proposing or implementing any product feature
- Product requirements (`PRD-FR-xxx`, `PRD-NFR-xxx`) and platform specifications (`PPS-MOD-xxx`, `PPS-UI-xxx`, `PPS-PWA-xxx`) are authoritative
- Any conflict with approved Product Owner decisions (AD-1..AD-12, D16..D19) must be escalated rather than resolved by agent assumption
- Traceability IDs (`PRD-FR-xxx`, `PPS-MOD-xxx`, etc.) must be used in all implementation proposals

## 14. Verification Requirements

Before declaring any work complete:
- Re-read every modified file
- Verify all AD decisions remain consistent
- Verify cross-references, IDs, and section links
- Run available Markdown/link/documentation checks
- Evidence-based reporting only; no unsupported claims
- Independent verification of test results

## 15. Reporting Format

All agent outputs must include:
- Execution summary
- Exact files modified
- Changes made per file
- Decisions applied
- Unresolved items
- Validation and verification results
- Scope violations (if any)
- Updated readiness assessment