# BaliGO — Repository Overview

> **Status (verified 2026-12-27):** documentation baseline + minimal Astro scaffold only. GitHub Actions CI is configured, but `main` CI is currently **failing**. No production deployment exists. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** **Sprint 7 BUILD MODE remains NOT AUTHORIZED.**
>
> Mandatory agent instructions: [`AGENTS.md`](AGENTS.md) · Detailed procedures: [`docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md`](docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md) · Verified audit: [`docs/GOVERNANCE_HARDENING_AUDIT.md`](docs/GOVERNANCE_HARDENING_AUDIT.md)

## 1. Project Overview

BaliGO is a Destination & Hospitality brand for `baligo.tours` (“Discover Bali Beyond the Ordinary”). This repository contains the project's planning/baseline documentation, governance controls, and an initial Astro/React/TypeScript/Tailwind scaffold.

The repository is **not** a completed booking platform, an accepted sprint deliverable, or a production-ready site. See the verified state in [Section 2](#2-repository-status-verified-2026-12-27) and the full evidence in [`docs/GOVERNANCE_HARDENING_AUDIT.md`](docs/GOVERNANCE_HARDENING_AUDIT.md).

## 2. Repository Status (Verified 2026-12-27)

| Item                       | Verified state                                                                                                                                                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Baseline                   | `main` at `6cd9fced52d59238ee170f4d98caf91cbea21779`; repository `inatayana/baligo.tours` (public, default `main`)                                                                                                   |
| Actual implementation      | Minimal scaffold: `/`, `/tours`, `/tours/sample-tour` only; Header links `/about` and `/contact` which do not exist; components not wired into pages/layouts; no `src/content/tours`; no PWA manifest/service worker |
| CI                         | `.github/workflows/ci.yml` exists; `main` run `50707209401` failed at `npm ci` (Astro `^6.0.0` vs `@astrojs/tailwind@6.0.2` peer range, Node 20); draft PR `#1` branch run `52044240492` passed but is unmerged      |
| Branch protection / review | No protected branches (`main` protection API 404; sampled branches `protected: false`); rulesets `[]`; no required checks/reviews; no CODEOWNERS                                                                     |
| Security controls          | Secret scanning, push protection, validity checks, and Dependabot security updates disabled; no `SECURITY.md` or Dependabot config                                                                                   |
| Environments / deployment  | Environments `0`; deployments `[]`; GitHub Pages API 404; no verified preview/staging/production deployment                                                                                                          |
| Sprint status              | **Sprint 3: IN PROGRESS — NOT ACCEPTED**; Sprint 4–6 not accepted; **Sprint 7 BUILD MODE: NOT AUTHORIZED** (G4 open; M26/G3 open; production excluded)                                                               |
| Governance documents       | `AGENTS.md`, `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md`, and `docs/GOVERNANCE_HARDENING_AUDIT.md` added by EXEC-05 (governance/docs only)                                                                    |

## 3. Technology Baseline

| Layer                | Approved baseline                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| Framework            | **Astro** (static-first, islands architecture; AD-6/AD-8)                                                     |
| UI components        | **React** + TypeScript for interactive islands                                                                |
| Styling              | **Tailwind CSS** + CSS variables/design tokens                                                                |
| Hosting              | **Cloudflare Pages** (AD-7)                                                                                   |
| Version control / CI | **GitHub** + GitHub Actions                                                                                   |
| Language             | **TypeScript** (English site, AD-5)                                                                           |
| Accessibility        | **WCAG 2.2 AA** target (D16)                                                                                  |
| PWA                  | Approved product requirement (AD-11); implementation details pending until separately authorized and verified |

The current scaffold's `package.json` (`astro ^6.0.0`, `@astrojs/tailwind ^6.0.2`, Tailwind 3.4) does not match the passing R3 branch fix (Astro `^5.18.2`, CI Node 24) and is the cause of the current `main` CI failure. Stack baseline/version reconciliation is pending Owner decision; see the audit.

## 4. Baseline, Target, and Actual Scope (Do Not Conflate)

| Layer                                                        | Position                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Locked `main` baseline**                                   | Describes a static pre-launch marketing website and records AD-9 exclusions: no Supabase/Auth, no Midtrans, no booking engine, no user authentication. It also contains stale conflicts documented in the audit (AD-10 nine/eight drift, Sprint 0/no-code/M12 claims, branch-protection claims). Do not silently rewrite locked documents.                                                                                                                                                                                                                                                            |
| **Recorded later Owner decisions (unmerged feature branch)** | `feature/sprint3-core-ui-navigation` (unmerged, unaccepted) records AD-13..AD-21 and **AD-20**, which supersedes AD-9 and sets full discovery/booking/payment/admin/e-voucher platform scope. It records D20/D21/D25/D30/D34 as Owner Approved (Supabase PostgreSQL Singapore, Astro Hybrid on Cloudflare Pages, Supabase Auth + TOTP MFA/RBAC/RLS, pg_cron/Edge Functions + recovery objectives, Supabase Storage public/private separation) and M31 FREE-TIER-FIRST strategy approved. These are **not yet reconciled into `main` locked baseline**; formal reconciliation requires Owner approval. |
| **Actual `main` implementation**                             | Minimal scaffold only. No Supabase, database, authentication, booking engine, payment, admin, e-voucher, search/filter wiring, catalogue content, or PWA implementation exists on `main`.                                                                                                                                                                                                                                                                                                                                                                                                             |

### Pending decisions and boundaries (do not assume)

- **Pending later decisions (recorded on unmerged feature branch):** D22 payment gateway, D23 transactional email, D24 WhatsApp automation, D26 customer accounts, D27 payment policy, D28 cancellation/refund/reschedule, D29 voucher/reminder, D31 analytics/monitoring, D32 business contact/sender identity, D33 data retention/privacy, D35 currency/tax.
- **M31 FREE-TIER-FIRST strategy:** approved as strategy only. Final Free Tier staging service setup and any paid upgrade remain pending explicit Owner approval; no paid plan/billing is approved. PITR/automatic backups are not available on Supabase Free; RPO/RTO objectives are not verified achievements.
- **Open gates:** M26 admin identity/role designation, G3 staging access, G4 Sprint 7 BUILD MODE (NOT AUTHORIZED). Production is excluded until separate launch authorization.
- **PWA:** approved requirement (manifest, icons, installability, service worker, caching, offline fallback, update handling), but implementation details are pending and no PWA capability exists on `main`; do not claim an install prompt is guaranteed on every browser/device.
- **Rule 13:** use **INP ≤ 200ms** (not FID), keep unresolved CSP/caching/PWA details pending, do not blindly lazy-load the hero/LCP image, and maintain WCAG 2.2 AA as the accessibility target.
- **BaliGO Curated Standard (D17):** internal quality framework (six pillars: Authenticity; Quality & Experience; Safety & Responsibility; Local Connection; Transparency; Guest Satisfaction). Framework existence approved; detailed criteria/scoring/evidence/thresholds/cadence/exceptions require framework design and Owner approval; not an external certification.

## 5. Governance and Key Documents

| Document                                                                                                                 | Purpose                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`AGENTS.md`](AGENTS.md)                                                                                                 | Root mandatory instructions: source hierarchy, roles, task authorization, preflight, scope lock, branch isolation, verification/evidence, stop-work, statuses, reporting, prohibitions            |
| [`docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md`](docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md)                   | Detailed Sections A–K: TAC template, roles/authority matrix, preflight, scope lock, stop-work, evidence ledger, status/acceptance model, reporting, GitHub enforcement roadmap, exceptions/review |
| [`docs/GOVERNANCE_HARDENING_AUDIT.md`](docs/GOVERNANCE_HARDENING_AUDIT.md)                                               | Verified repository/GitHub audit, findings register, risk matrix, control maturity, conflict inventory, unverified claims, remediation order, EXEC-05 evidence ledger                             |
| [`docs/PRD.md`](docs/PRD.md), [`docs/PPS.md`](docs/PPS.md)                                                               | Product requirements and platform specification (consult before proposing/implementing product features; cite traceability IDs)                                                                   |
| [`docs/DECISION_LOG.md`](docs/DECISION_LOG.md)                                                                           | Decision register (approved/superseded/pending) — subject to reconciliation caveats in the audit                                                                                                  |
| [`docs/ACCEPTANCE_CRITERIA.md`](docs/ACCEPTANCE_CRITERIA.md), [`docs/QA_CHECKLIST.md`](docs/QA_CHECKLIST.md)             | Baseline acceptance/QA criteria (contain stale/conflicting items flagged in audit; not evidence of acceptance)                                                                                    |
| [`docs/BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md`](docs/BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md) | Baseline lock and change-control record                                                                                                                                                           |

All files under `docs/` remain the project documentation set; locked baseline edits require Product Owner approval through change control. Do not treat unmerged branch documents (`exec/exec-04-*`, `feature/sprint3-core-ui-navigation`, `audit/*`) as part of the `main` baseline.

## 6. Available Scripts and Validation Limits

`package.json` on `main` defines `dev`, `build`, `preview`, `astro`, `lint`, `format`, and `prepare` scripts. However, `main` CI currently fails at `npm ci` due the Astro/Tailwind/Node baseline conflict; do not claim install/build/lint passes without running and recording exact-SHA evidence. No test framework, deployment command, or production verification exists on the main baseline.

## 7. Change Control

- No repository modification without an explicit **Task Authorization Contract** from the Product Owner or delegated authority; see `AGENTS.md` §6 and framework §§D–E.
- Only the Product Owner can approve decisions, gates, and sprint acceptance (`SPRINT ACCEPTED` / `SPRINT REJECTED`). Agents cannot self-accept, merge, change GitHub settings, or deploy without separate explicit authorization.
- **No approval, no implementation, no merge, no deployment.** Report evidence and unresolved items honestly; stop and escalate on conflicts.
