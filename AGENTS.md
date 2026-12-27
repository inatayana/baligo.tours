# AGENTS.md — BaliGO Project Governance

> Root mandatory instruction file for every agent and human contributor. Read this before acting.
> Detailed procedures, templates, and control definitions: `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md`.
> Verified governance findings and conflict register: `docs/GOVERNANCE_HARDENING_AUDIT.md`.
> This file and the framework do not approve any sprint, merge, deployment, GitHub setting change, or product feature. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** **Sprint 7 BUILD MODE remains NOT AUTHORIZED.**
> **EXEC-09 Owner-approved reconciliation (R-01..R-09, 2026-12-27):** recorded in `docs/DECISION_LOG.md` §11. **AD-20 is the governing platform scope and supersedes AD-9** (AD-9 retained as historical MVP scope record; platform target is not implemented and full-platform BUILD is not authorized). **AD-10 is canonical: eight categories** (Nature is a discovery/filter attribute). **D19 resolved:** Cloudflare Pages retained; **D21 Astro Hybrid direction** recorded (not implemented/provisioned). **Canonical toolchain baseline:** Astro 5.18.2, Node 24, aligned lockfile (R3 recovery baseline); Tailwind v4 evaluation deferred. **Decision register:** D1 npm, D3 ESLint + Prettier, D4 Husky + lint-staged (hook activation requires separate implementation verification), M12 resolved (existing repo `inatayana/baligo.tours`), D5 superseded (Sora + Plus Jakarta Sans), D9 superseded (AD-14/AD-16 real pricing). **PR #1 remains unmerged pending separate merge authorization.** Owner approved the EXEC-05/07 governance framework **in principle** subject to independent verification; documented governance is not implemented enforcement — GitHub protections/rulesets/security/environments/deployment controls and external Cloudflare/DNS verification require separate authorization and are not claimed active. EXEC-09 reconciliation exists on its dedicated branch until separately merged; the `main` locked baseline remains at `6cd9fce` with stale conflicts preserved until merge.

## 1. Authority and Source Hierarchy

When sources conflict, apply this order and escalate if the conflict is material:

1. Explicit current Product Owner authorization for the task and recorded Owner-approved decisions/gates.
2. Approved decisions in `docs/DECISION_LOG.md` and recorded Owner decision records, preserving explicit supersession and pending status. A decision may be superseded only by an explicit Owner-approved decision or recorded Owner authorization; agents MUST NOT infer supersession.
3. Locked baseline documents (`docs/PRD.md`, `docs/PPS.md`, architecture, design, security, SEO, accessibility, acceptance, QA, sprint, and standards docs) where consistent with later explicit Owner decisions.
4. This `AGENTS.md` and the execution framework.
5. The authorized Task Authorization Contract (TAC).
6. Existing repository implementation—evidence of what exists, never proof of approval or acceptance.
7. Assumptions, proposals, agent reports, and unmerged branch content—never authoritative unless explicitly approved.

- Agents MUST NOT resolve a material conflict between a locked baseline and a later Owner decision by assumption or by silently rewriting the locked document. Stop and escalate.
- Agents MUST preserve pending decisions and escalate material conflicts. Never infer that an Owner decision has been superseded.
- Before proposing or implementing any product feature, consult `docs/PRD.md` and `docs/PPS.md` and cite applicable traceability IDs (`PRD-FR-xxx`, `PRD-NFR-xxx`, `PRD-BR-xxx`, `PPS-MOD-xxx`, `PPS-UI-xxx`, `PPS-PWA-xxx`, etc.).
- Do not treat unmerged branch code or reports as approved, verified, merged, or accepted.

## 2. Project Identity

- **Project Name**: BaliGO
- **Domain**: baligo.tours
- **Descriptor**: Destination & Hospitality
- **Tagline**: Discover Bali Beyond the Ordinary
- **Master Brand**: BaliGO (no MADE brand)
- **Approved Stack (AD-6)**: Astro + React + TypeScript + Tailwind CSS
- **Hosting Baseline (AD-7)**: Cloudflare Pages
- **Primary Language (AD-5)**: English
- **Accessibility Target (D16)**: WCAG 2.2 AA
- **PWA (AD-11)**: Approved product requirement; implementation details pending unless separately verified

## 3. Verified Current State (2026-12-27 Snapshot)

These facts come from read-only Git/GitHub/file inspection recorded in `docs/GOVERNANCE_HARDENING_AUDIT.md`. Re-verify during preflight; do not assume documentation claims are current.

- `main` baseline: `6cd9fced52d59238ee170f4d98caf91cbea21779`; repository `inatayana/baligo.tours` is public with default branch `main`.
- Actual `main` implementation is a **minimal Astro scaffold**, not the documented product: only `/`, `/tours`, and `/tours/sample-tour` routes exist; missing `about`/`contact`/`faq`/legal/404 routes. Component source exists for Astro and React components, but only `Header` and `Footer` are imported and rendered through `DefaultLayout` on actual routes; other components are not present on routes and component behavior is not tested. No `src/content/tours`; no PWA manifest or service worker.
- `main` CI is **failing** (run `50707209401`, `npm ci` ERESOLVE: Astro `^6.0.0` vs `@astrojs/tailwind@6.0.2` peer range, Node 20). Draft PR `#1` has a successful branch CI run `52044240492` but is unmerged and its body is stale.
- GitHub branch protection: **none** (`main` protection API returns 404 "Branch not protected"; sampled branches `protected: false`); rulesets `[]`; no required checks/reviews; secret scanning/push protection/Dependabot updates disabled; no CODEOWNERS, Dependabot config, or `SECURITY.md`; environments `0`; deployments `[]`; Pages API 404.
- GitHub records no deployments or environments and its Pages API returns 404 (no GitHub Pages configuration). No independently verified staging preview or production deployment exists. Cloudflare Pages configuration and external DNS were not audited; absence of GitHub deployment/Pages records is not proof that external deployment or DNS does not exist. No real-device, screen-reader, PWA installability, or production-readiness verification exists on the main baseline.
- **Sprint 3: IN PROGRESS — NOT ACCEPTED.** Sprint 4–6 work is not accepted; Sprint 7 BUILD MODE is **NOT AUTHORIZED** (G4 open; M26/G3 open; production excluded).
- `feature/sprint3-core-ui-navigation` (`8a87e83`, 25 commits ahead) is unmerged and unaccepted; it contains later Owner decision records and Sprint 3–6-era implementation/reports. Coding Agents must not merge, deploy, or treat it as accepted. Any merge requires separate explicit authorization and the Owner or an explicitly designated repository maintainer under §5; any deployment requires separate explicit deployment authorization and applicable production approval gates.
- Documentation conflicts recorded in audit §7 were reconciled under **EXEC-09 R-01..R-09** (see `docs/DECISION_LOG.md` §11 and the reconciled docs on the EXEC-09 branch): AD-10 eight-category taxonomy drift corrected; stale Sprint 0/no-code/M12/Git statements reconciled as historical; AD-20 recorded as governing platform scope superseding AD-9 (AD-9 historical); D19 resolved; R3 toolchain baseline (Astro 5.18.2, Node 24, aligned lockfile) recorded; branch-protection claims corrected to verified unenforced state; acceptance/QA drift reconciled with evidence dimensions separated and unverified items preserved. `main` locked baseline retains historical/stale text until the EXEC-09 branch is merged through separate authorization; agents must follow the reconciled records where they are present and escalate any material conflict. No sprint is accepted by documentation reconciliation.

## 4. Approved Decisions and Reconciliation Notice

### Approved AD-1 through AD-12

| ID    | Decision                      | Approved Value                                                                                                                                                                                                                                                                                   |
| ----- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| AD-1  | Master Brand                  | BaliGO                                                                                                                                                                                                                                                                                           |
| AD-2  | Descriptor                    | Destination & Hospitality                                                                                                                                                                                                                                                                        |
| AD-3  | Working Tagline               | Discover Bali Beyond the Ordinary                                                                                                                                                                                                                                                                |
| AD-4  | Domain                        | baligo.tours                                                                                                                                                                                                                                                                                     |
| AD-5  | Primary Language              | English                                                                                                                                                                                                                                                                                          |
| AD-6  | Technology Stack              | Astro + React + TypeScript + Tailwind CSS                                                                                                                                                                                                                                                        |
| AD-7  | Hosting                       | Cloudflare Pages                                                                                                                                                                                                                                                                                 |
| AD-8  | Architecture                  | Static-first, islands architecture                                                                                                                                                                                                                                                               |
| AD-9  | MVP Exclusions                | Historical locked-main value: no Supabase/Auth, Midtrans, booking engine, or user authentication. **SUPERSEDED by AD-20** (EXEC-09 R-01; Owner-approved). Retained as historical MVP scope record only; AD-20 is governing platform scope (not implemented; no Sprint 4–7 BUILD authorization). |
| AD-10 | Strategic Business Categories | **Eight** BaliGO-prefixed customer-facing categories (canonical, EXEC-09 R-02): BaliGO Tours, BaliGO Experiences, BaliGO Activities, BaliGO Culinary, BaliGO Workshops & Classes, BaliGO Retreats, BaliGO Mobility, BaliGO Hospitality. Nature is a secondary discovery/filter attribute, not a customer-facing primary category. |
| AD-11 | PWA                           | Approved product requirement (install prompt not guaranteed on every browser/device; implementation details pending until verified)                                                                                                                                                              |
| AD-12 | Mobile-first UX/Navigation    | Global Search Pill (WHERE, WHEN, WHAT, WHO); bottom nav (Discover, Explore, Saved, Trips, Profile); desktop top nav; safe areas; minimum 44px touch targets; unobstructed search/booking flows; non-functional controls not represented as completed                                             |

### Additional Decisions

| ID  | Decision                                              | Status                                                                                                                                                                   |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D16 | WCAG 2.2 AA accessibility target                      | APPROVED (verification pending)                                                                                                                                          |
| D17 | BaliGO Curated Standard as internal quality framework | APPROVED (framework existence; detailed criteria/scoring/thresholds require framework design and Owner approval; not external certification)                            |
| D18 | Sprint cadence: one week per sprint                   | APPROVED                                                                                                                                                                 |
| D19 | Hosting architecture: Cloudflare Pages vs Workers     | **RESOLVED (EXEC-09 R-03):** Cloudflare Pages retained as hosting target; D21 Astro Hybrid direction on Cloudflare Pages recognized (not implemented/provisioned; adapters/Workers changes/architecture spikes outside directive) |

### Platform Owner Decisions (AD-13..AD-21 and D20/D21/D25/D30/D34/M31) — Reconciled

Recorded from the BGO-ARCH-01 Owner directive (2026-12-26) and recognized in the reconciled baseline under EXEC-09 R-01/R-03 (see `docs/DECISION_LOG.md` §§1a, 2a, 11):

- **AD-13..AD-21** Owner-approved: commercial model (DMC/travel agent/marketplace), listing integrity, admin-managed booking/inventory, online payment/commerce, confirmation/e-voucher, WhatsApp/email communication, SEO/discovery, full-platform scope/single launch, documentation consolidation. **AD-20 is the governing platform scope and supersedes AD-9** (no interim preview or placeholder commercial launch).
- **D20, D21, D25, D30, D34** Owner-approved architecture/operations direction: Supabase PostgreSQL (Singapore; Free initial staging under FREE-TIER-FIRST), Astro Hybrid on Cloudflare Pages, Supabase Auth + mandatory TOTP MFA + RBAC + RLS, pg_cron/Edge Functions + recovery objectives (PITR/weekly encrypted export/RPO≤15m/RTO≤4h **not verified achievements and not achievable on Supabase Free**), Supabase Storage public/private separation. **Not implemented or provisioned.**
- **M31 FREE-TIER-FIRST strategy** approved (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free/CI quota; target IDR 0). Final Free Tier staging service setup and any paid upgrade remain pending explicit Owner approval; no paid plan or billing is approved.
- **Legacy register resolutions (R-05):** D1 npm; D3 ESLint + Prettier; D4 Husky + lint-staged (pre-commit hook activation requires separate implementation verification; no tracked `.husky/pre-commit` found on `main`, R3, or feature branch); M12 resolved (existing repository `inatayana/baligo.tours`); D5 superseded (Sora + Plus Jakarta Sans); D9 superseded (AD-14/AD-16 real pricing for bookable products; not implemented). Supersession recognized only as Owner-approved records, never inferred from branch content.
- **Pending decisions (do not implement by assumption):** D22 payment gateway, D23 transactional email, D24 WhatsApp automation, D26 customer accounts, D27 payment policy, D28 cancellation/refund/reschedule, D29 voucher/reminder, D31 analytics/monitoring, D32 business contact/sender identity, D33 data retention/privacy, D35 currency/tax; legacy D6/D7/D8/D10–D15/M13/M14/M16–M18 pending.
- **Open gates:** M26 admin identity/role designation; G3 staging access; G4 Sprint 7 BUILD MODE **NOT AUTHORIZED**. Production excluded until separate launch authorization.
- **Canonical toolchain baseline (R-04):** Astro 5.18.2, Node 24, aligned `package-lock.json` (R3 recovery baseline); current `main` scaffold still records Astro `^6.0.0`/Node 20 and `main` CI fails at `npm ci`; Tailwind v4 evaluation deferred; no dependency/CI change in EXEC-09.
- **Governance adoption (R-09):** EXEC-05/07 framework approved **in principle** by Owner, subject to reconciliation and independent verification conditions from EXEC-08-R1. Documented governance ≠ implemented enforcement; GitHub protections/rulesets/security features/environments/deployment controls and external Cloudflare/DNS verification require separate authorization and are not claimed active.

**Baseline reconciliation rule (updated under EXEC-09):** `main` locked documents retain historical/stale statements until the reconciled EXEC-09 branch is separately merged. Agents must follow Owner-approved EXEC-09 resolutions R-01..R-09 and the conflict register in `docs/GOVERNANCE_HARDENING_AUDIT.md`, preserve historical records and supersession annotations, never silently rewrite locked baselines, and escalate any remaining material contradiction. Reconciliation does not accept any sprint or authorize merge/deployment/BUILD.

## 5. Roles and Authority Boundaries

- **Product Owner (Owner)** — highest authority. Owns vision/scope/priorities, approves decisions and gates, resolves missing information, designates admin identities, authorizes budgets/paid services, and is the **sole authority** to mark a sprint/phase `SPRINT ACCEPTED` or `SPRINT REJECTED`.
- **Architect** — maintains technical architecture, evaluates feasibility/risk/traceability, reviews technical plans and deliverables, records trade-offs, escalates conflicts. Cannot approve product scope/billing/final acceptance.
- **Coding Agent (Implementer)** — executes only the authorized task scope, follows standards, runs authorized checks, produces evidence ledger/report. Cannot expand scope, edit locked baselines, self-accept, merge into `main`/`develop` or other shared integration branches, force-push, rewrite shared Git history, delete shared or task branches, or change repository protection, rulesets, security settings, secrets, or environments. Deploy, PR actions, dependency installs, and CI changes require separate explicit TAC authorization where applicable.
- **Verifier / Reviewer** — independently checks changes/evidence. Cannot self-implement and self-certify acceptance; final acceptance remains Owner-only.
- **Repository Maintainer / GitHub Admin** — Owner or explicitly designated repository maintainer. Applies repository protection, rulesets, security settings, secrets, environments, and other GitHub settings only through a separately authorized procedure.

Hard boundaries: Coding Agents MUST NOT merge into `main`, `develop`, or other shared integration branches; force-push; rewrite shared Git history; delete shared or task branches; or change repository protection, rulesets, security settings, secrets, or environments, even when a general TAC permits repository writes. These actions are reserved to the Product Owner or an explicitly designated repository maintainer through separately authorized procedures. Coding Agents also MUST NOT deploy or open/modify PRs unless the task explicitly authorizes that exact action; only Owner + Architect jointly authorize production deployment after launch gates.

## 6. Mandatory Authorization, Preflight, Scope Lock, and Branch Isolation

**No repo modification without a Task Authorization Contract (TAC).** Read-only questions do not authorize edits, branches, commits, or external changes.

Every repo-modifying task MUST record: task ID/title; requester/authority and evidence; date; authorization level (`READ ONLY`, `PLAN ONLY`, `DOCS/GOVERNANCE ONLY`, `BUILD`, `RELEASE`); exact baseline SHA; task branch; goal/deliverables; in-scope paths/actions; exclusions; allowed Git/external actions (commit, push, PR, merge, settings, deploy, dependency install—all default **not authorized**); acceptance criteria; verification required; stop conditions; pending decisions; reporting requirements.

Before the first edit:

1. Run/record `git status --short --branch`, `git rev-parse HEAD`, `git log -5 --oneline --decorate`; verify branch/HEAD match the TAC baseline; preserve unrelated untracked/modified files (never clean/reset/stash/discard user work).
2. Read this file, the framework, `docs/PRD.md`, `docs/PPS.md`, `docs/DECISION_LOG.md`, applicable baseline/audit documents; identify conflicts/pending decisions.
3. For GitHub-affecting tasks, verify actual GitHub state read-only; do not trust stale doc claims.
4. Create/verify a dedicated branch from the exact baseline; verify ancestry (`git merge-base`); never commit to `main`/`develop`; never force-push/rewrite history.
5. Lock scope: allowed write paths/actions only; minimal change; no opportunistic unrelated fixes; stage only authorized paths.
6. Any scope change requires a recorded Change Request approved by the authorizing authority **before** the change.

Detailed templates/procedures: framework §§D–E.

## 7. Verification and Evidence

Classify every material claim as **Directly verified**, **Tool-reported**, **Agent-reported**, **Inferred**, or **Not verified**. Do not upgrade agent-reported/local claims to verified without independent evidence.

Before declaring a task complete:

- Re-read every modified file; inspect final diff and changed-file list against scope lock; run `git diff --check`.
- Run authorized applicable lint/typecheck/build/tests and local Markdown link/cross-reference checks for changed docs; record failures/unavailable checks honestly.
- Verify exact SHA/run ID for CI claims; never cite a branch run as `main` proof.
- Verify approved-decision consistency (AD-10 eight categories; no silent changes to locked decisions).
- Include an evidence ledger (claim/criterion, class, source/command/URL, SHA/environment, result, verifier/date, limitations).
- Obtain independent verification where required; otherwise state self-verification limitation.

**Local PASS, CI PASS, task completion, merge, acceptance, and deployment are distinct states.** CI success does not mean sprint acceptance or production readiness.

## 8. Stop-Work and Escalation

Stop editing and escalate when: baseline/branch mismatch or unexpected user changes; scope creep; conflict with approved/locked decisions; pending decision/gate/missing info; required check fails outside authorized scope; verification cannot be performed; secrets/PII encountered; destructive/irreversible action needed; remote divergence/environment failure; material false claim found; repeated tool failure risks data; or asked to self-accept/self-approve.

On stop-work: leave safe inspectable worktree; record branch/SHA, attempts/changes, exact trigger/evidence, options/consequences/recommendation, and minimum decision needed; mark `BLOCKED` or `ESCALATED`; do not start adjacent/next tasks.

## 9. Status and Acceptance States

Canonical lifecycle: `PLANNED` → `AUTHORIZED` → `IN PROGRESS` → `IMPLEMENTATION COMPLETE` → `VERIFIED` → `READY FOR ACCEPTANCE` → `SPRINT ACCEPTED` or `SPRINT REJECTED`. Allowed side states: `BLOCKED`, `ESCALATED`, `CANCELLED`, `SUPERSEDED`.

- Task-level handoff may say `TASK COMPLETE` only for the authorized task scope with required evidence/reporting. It does not imply sprint acceptance, merge, or deployment.
- Verification status (`NOT VERIFIED` / `PARTIALLY VERIFIED` / `VERIFIED` / `VERIFICATION FAILED`), review status, sprint acceptance, and deployment status MUST be reported separately.
- Only the Product Owner can mark `SPRINT ACCEPTED` or `SPRINT REJECTED`, recorded with date, scope, exact SHA/evidence, criteria results, and conditions/exceptions.
- Acceptance requires classified evidence, resolved blockers or explicit Owner disposition, and recorded Owner sign-off. No agent may self-accept.

Detailed model and record template: framework §H.

## 10. Reporting Contract

All agent outputs MUST include:

1. Execution summary and explicit outcome (`TASK COMPLETE` / `TASK NOT COMPLETE` / `BLOCKED` / `ESCALATED`).
2. TAC summary (authority, baseline, branch, scope/exclusions, allowed actions).
3. Exact files created/modified/deleted and per-file changes; confirm forbidden paths untouched.
4. Decisions applied and conflicts/pending decisions encountered.
5. Branch, baseline SHA, final SHA, push/PR/compare status (state explicitly if PR/merge not done).
6. Evidence ledger with classifications and limitations.
7. Validation/verification commands and results.
8. Unresolved items and Owner decisions required.
9. Scope violations/deviations (state "None" explicitly if none).
10. Status/readiness assessment without conflating implementation, verification, acceptance, and deployment.
11. Next actions only if explicitly authorized; never start them automatically.

## 11. Standing Standards and Prohibitions

- **Documentation**: H1 title + status blockquote; tables for structured data; backtick cross-references; "Decisions Requiring Confirmation" section; no invented legal/business/licensing/insurance/trademark/supplier/operational/contact facts; preserve approved decisions and pending items with correct status; do not edit locked baselines without Owner approval.
- **Technical Corrections (Rule 13)**: use **INP ≤ 200ms** instead of FID as Core Web Vitals target; do not require an install prompt on every browser/device; keep unresolved CSP/caching/PWA implementation details explicitly pending; WCAG 2.2 AA approved (D16); do not blindly lazy-load the hero/LCP image—prioritize LCP asset appropriately (non-critical below-fold images may lazy-load).
- **PWA**: AD-11 approved requirement: manifest, icons, installability, service worker, essential caching, offline fallback, update handling, mobile compatibility. Implementation details pending until separately authorized/verified; never claim install prompt guaranteed.
- **BaliGO Curated Standard (D17)**: internal quality framework with six pillars—Authenticity; Quality & Experience; Safety & Responsibility; Local Connection; Transparency; Guest Satisfaction. Framework existence approved; detailed criteria/scoring/evidence/thresholds/cadence/exceptions require framework design and Owner approval; not an external certification.
- **Prohibited**: application source/implementation outside authorized scope; editing locked baseline/approved decisions without authorization; dependency installs without authorization; deployment/infrastructure/settings/secret changes unauthorized; backend/auth/payment/booking implementation without authorization and required gates; invented facts; representing non-functional controls as completed features; converting proposals/assumptions into approved decisions; marking sprints accepted without Owner record; claiming tests/CI/verification/deployment not actually performed and evidenced.
- **Secrets/PII**: never commit or request secrets/credentials/personal data; use approved secure channels only when separately authorized; report leaks immediately via stop-work.

---

_End of root governance file. For detailed procedures, templates, evidence ledger, status transitions, and GitHub enforcement roadmap, read `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md`._
