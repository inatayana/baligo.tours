# Brand Business Architecture — BaliGO Pre-Launch Website

> Sprint 0 planning document. Brand architecture, positioning, and visual identity for BaliGO.

## 1. Brand Positioning
- Master brand: **BaliGO** (no other master brand; MADE not introduced).
- Descriptor: **Destination & Hospitality**.
- Working tagline: **Discover Bali Beyond the Ordinary**.

## 2. Purpose

### Scope layers (EXEC-10-R1)

This document records the historical brand architecture. Five scope layers apply and must not be conflated:

| Layer | Definition | Status |
|-------|-----------|--------|
| **1. Ecosystem Vision / Long-Term Target** | Comprehensive Bali-rooted Destination, Tourism, Local Experiences, Hospitality & Community Ecosystem (Owner Strategic Mandate; `docs/ECOSYSTEM_VISION_AND_MANDATE.md`) | Strategic direction only — not implemented |
| **2. Complete Platform Capability Scope** | AD-20 governing scope — complete tourism discovery, booking, payment, administration, and e-voucher platform; supersedes AD-9 | Approved target; **not implemented, not provisioned**; Sprint 4–7 BUILD NOT AUTHORIZED |
| **3. MVP Delivery Scope (historical)** | Static pre-launch marketing website (AD-9 historical record) | Minimal scaffold on `main`; not the final product definition |
| **4. Sprint-Level Implementation Scope** | Sprint 3 Core UI & Navigation | **IN PROGRESS — NOT ACCEPTED** |
| **5. Deferred and Future Capabilities** | Ecosystem domains and platform capabilities not yet authorized (`docs/ECOSYSTEM_ROADMAP.md`) | Require separate Owner decisions, gates, and BUILD authorization |

Pre-launch marketing website for Bali tour destinations and hospitality experiences (historical MVP scope, AD-9 retained as historical record). BaliGO is envisioned as a comprehensive, Bali-rooted **Destination, Tourism, Local Experiences, Hospitality & Community Ecosystem** (Owner Strategic Mandate, documented in `docs/ECOSYSTEM_VISION_AND_MANDATE.md`), not merely a tour booking website or conventional marketplace.

The ecosystem scope (AD-20 governing scope, superseding AD-9) is not implemented and Sprint 4–7 BUILD is NOT AUTHORIZED. Booking, payments, user accounts, and admin dashboards remain future scope; documenting them as platform target does not authorize implementation.

## 3. Approved Product Owner Decisions (AD-1 through AD-12)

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
| AD-10 | Strategic Business Categories | Eight BaliGO-prefixed categories: BaliGO Tours, BaliGO Experiences, BaliGO Activities, BaliGO Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality |
| AD-11 | PWA | Approved product requirement (service worker / offline implementation details pending) |
| AD-12 | Mobile-first UX / Navigation | Global Search Pill (WHERE, WHEN, WHAT, WHO); bottom navigation (Discover, Explore, Saved, Trips, Profile); desktop top navigation; iOS/Android safe areas; minimum 44px touch targets; unobstructed search and booking flows; non-functional controls not represented as completed features |

## 4. Additional Approved Decisions

| ID | Decision | Status |
|----|----------|--------|
| D16 | WCAG 2.2 AA accessibility target | APPROVED |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED |
| D18 | Sprint cadence: one week per sprint | APPROVED |
| D19 | Hosting architecture comparison: Cloudflare Pages vs Cloudflare Workers | PENDING REVIEW |

## 5. BaliGO Curated Standard (D17 — Approved)

Internal quality and curation framework with six pillars:

1. **Authenticity** — Genuine Balinese experiences, not staged tourism
2. **Quality & Experience** — Consistently high-quality guest experiences
3. **Safety & Responsibility** — Guest safety, environmental and cultural responsibility
4. **Local Connection** — Meaningful connection with local people and culture
5. **Transparency** — Clear supplier identity, pricing, and operational responsibility
6. **Guest Satisfaction** — Measured guest satisfaction and feedback integration

**Status**: Framework existence approved; detailed criteria, scoring thresholds, evidence requirements, minimum thresholds, reassessment cadence, and exception procedures require framework design and Product Owner approval. Not an external certification.

## 6. Proposed Strategic Direction (Pending PO Approval)

> **The following is a PROPOSED strategic direction, clearly labelled as proposed pending PO approval.**

**BaliGO is a curated destination and hospitality platform connecting travelers with Bali's people, culture, places and meaningful experiences.**

Strategic principles:
- Destination-first, not merely activity-first.
- Curated experience network, not open marketplace in MVP.
- Local knowledge and storytelling as differentiation.
- Transparent supplier/operator identity and operational responsibility.
- Responsible cultural and community tourism.
- One shared product/content architecture across all eight categories.

Proposed internal concept:
"BaliGO Curated Standard" — an internal product curation and quality framework, not an official certification.

Do not invent supplier verification, safety certification, community benefit, local revenue distribution, exclusive access, or operational guarantees. Do not introduce new approved brand claims or change the approved tagline.

## 7. Visual Identity (Pending)
- Colors via CSS variables (`--color-*`) in `src/styles/global.css` — design tokens from DESIGN_SYSTEM.md (placeholder teal/amber/slate palette).
- Logo assets (M8) and brand colors (M9) pending Product Owner supply.
- Typography (M10) pending.
- Social media handles (M11) pending.
- Brand colors final palette (M9) pending.
- Copyright line (M7) pending.

## 8. Scope & Non-Goals
- No code implementation, no dependency installation, no database creation, no booking or payment implementation, no deployment, no invention of business, legal, licensing, insurance, trademark, supplier, or operational facts.
- Booking, payments, user accounts, admin dashboards, server-side rendering beyond Astro static output, Supabase/Auth, Midtrans Snap, analytics (Sentry/Plausible), CMS migration — all future scope.

## 9. Cross-References
- DESIGN_SYSTEM.md (§2 color palette, typography, components)
- DEVELOPMENT_STANDARDS.md (§1-6 standards)
- SITEMAP.md (§5 page templates, §6 internal linking)
- SPRINT_PLAN.md (§1-11 sprints, dependencies)
- ACCEPTANCE_CRITERIA.md (§2-9 acceptance criteria)
- REPO_STRUCTURE.md (§1 root layout, §7 commit convention)

## 10. Approval Workflow
1. Product Owner reviews this Brand Architecture doc.
2. Product Owner approves or requests changes to unresolved decisions (see DECISION_LOG.md Section 2).
3. Upon explicit approval, Sprint 1 (Product & Design Readiness) may begin.
4. **No approval, no coding.**
