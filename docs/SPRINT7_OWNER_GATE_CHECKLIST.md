# Sprint 7 Owner Gate Checklist — Pre-BUILD-MODE Approval

> **Task ID**: `BGO-S7-OWNER-GATE-CHECKLIST-01`
> **Status**: FORMAL OWNER APPROVAL CHECKLIST — **OPEN / NO-GO**. Sprint 7 BUILD MODE is **NOT AUTHORIZED**.
> This document is planning governance in PLAN MODE — it does not approve any gate, provision anything, create
> accounts/credentials, or authorize implementation.
> **Repository**: `inatayana/baligo.tours` · **Branch**: `feature/sprint3-core-ui-navigation`
> **Baseline HEAD**: `fae708854667d80833d8265321ce1ec411ad57b1`
> **Authority**: Principal Architect & Engineering Orchestrator under `AGENTS.md` and the Owner-approved
> architecture baseline (`docs/DECISION_LOG.md` §4a; `docs/SPRINT7_PREBUILD_PACKAGE.md`).

## 1. Purpose & How to Use This Checklist

This checklist is the formal Owner gate record that must be completed **before Sprint 7 BUILD MODE** begins. Each
gate has a status of **OPEN / APPROVED / BLOCKED**, an Owner action requirement, an evidence/decision reference,
an approval date, gate dependencies, and a GO/NO-GO determination. Approval must be explicit and recorded; nothing
in this checklist is pre-approved, and **completion of this checklist does not itself authorize BUILD MODE**.

- **Status legend**: `OPEN` = not yet decided/provided; `APPROVED` = explicit Owner approval with recorded date and
  evidence; `BLOCKED` = cannot proceed until a stated precondition is resolved.
- **Approval date**: left as `—` (no date invented). Only an explicit Owner approval date may be recorded.
- **Operating mode now**: PLAN MODE / documentation only. No application code, dependencies, provisioning,
  account creation, credential handling, migrations, merge, or deployment has occurred.
- **Production**: Production provisioning is **excluded from Sprint 7** and requires separate Owner authorization.

## 2. Gate Summary & Overall Determination

| Gate | Name | Status | Owner action required | Evidence / decision reference | Approval date | Gate dependency | GO / NO-GO |
|------|------|--------|-----------------------|-------------------------------|---------------|-----------------|------------|
| **G1 / M31** | Infrastructure & Cost Approval | **OPEN** | Review/approve Supabase Pro Singapore + Cloudflare Pages staging plan and current cost estimates | `docs/DECISION_LOG.md` §4a (D20/D30), §5 M31; `docs/SPRINT7_PREBUILD_PACKAGE.md` §5 G-5, §16.3 | — | Independent Owner decision; required before any hosted staging provisioning/billing | **NO-GO** until APPROVED |
| **G2 / M26** | Initial Admin Identity & Roles | **OPEN** | Designate initial admin identities and least-privilege role assignments (staging test admin + production bootstrap owner designation) | `docs/DECISION_LOG.md` §4a (D25), §5 M26; `docs/ADMIN_OPERATIONS_WORKFLOW.md` §1; Pre-Build §9.3 | — | Independent Owner decision; Owner-designated identities required before creating real admin accounts | **NO-GO** until APPROVED |
| **G3** | Staging Access & Credential Plan | **OPEN** | Confirm required accounts/access, secure credential handover channel, and environment separation | `docs/SECURITY_STANDARDS.md` §7; Pre-Build §7, §5 G-7; `docs/TECHNICAL_ARCHITECTURE.md` §4.1 | — | Depends on G1 (billing/plan) for hosted staging; coordinates with G2 (staging test admin identity) | **NO-GO** until APPROVED |
| **G4** | BUILD MODE Authorization | **OPEN** | Explicit, separate written Owner authorization to begin Sprint 7 implementation | `AGENTS.md` §5 Sprint 7 Start gate; `docs/DECISION_LOG.md` §7 next gate; Pre-Build §20 | — | Depends on G1 + G2 + G3 and Owner acceptance of Pre-Build Package; **separate approval** — never automatic | **NO-GO** until APPROVED |

### Overall Determination (current)
**NO-GO.** All four gates are OPEN. **Sprint 7 BUILD MODE remains NOT AUTHORIZED.** The overall determination
becomes **GO** only when every gate is marked **APPROVED** with an Owner action, evidence/decision reference, and
approval date recorded. Approving any subset of gates does not authorize BUILD MODE; approving G4 does not approve
production provisioning.

## 3. Gate 1 — M31 Infrastructure & Cost Approval

**Status: OPEN — NOT APPROVED. Approval date: — (none).**

### 3.1 Scope subject to approval
| Item | Proposed baseline (not yet cost-approved) | Source |
|------|--------------------------------------------|--------|
| Database/Auth/Storage platform | Supabase PostgreSQL + Auth + Storage, **Singapore region** (`ap-southeast-1`) | D20, D25, D34 (Owner Approved); `docs/DECISION_LOG.md` §4a |
| Proposed Supabase plan | **Supabase Pro as the proposed plan** for PITR/backup capability | D20, D30 |
| Edge/hosting for staging | **Cloudflare Pages** staging project (protected, non-public) with Astro Hybrid support | D21, AD-7 |
| Backup/recovery capability | PITR via proposed plan; weekly encrypted logical export procedure (documented, not yet provisioned) | D30; recovery objectives RPO ≤15 min / RTO ≤4 h are **not achieved** until restore testing |
| Sprint 7 boundary | **Staging + local only**; **production provisioning excluded** and requires separate Owner authorization | `docs/SPRINT_PLAN.md` Sprint 7; Pre-Build §4.2 |

### 3.2 Estimated recurring and initial costs
- **No cost figures are approved or recorded in the repository.** Do not invent amounts, currencies, billing cycles,
  vendor quotations, or contract terms.
- Owner/Architect must obtain and record current written vendor estimates before approval, covering at minimum:
  - **Initial / one-time**: staging project setup, any plan upgrade/onboarding, domain/DNS changes if required
    (do not assume existing Cloudflare/DNS setup), tooling/CI usage if any.
  - **Recurring**: Supabase Pro monthly/annual cost for staging (and whether production will be a separate
    project/plan later — production excluded from this gate), Cloudflare Pages/Functions usage/plan cost for
    staging, storage/backup/PITR line items, email/payment/other provider costs **only if part of Sprint 7**
    (they are not — D22/D23 pending and out of Sprint 7 scope).
- **Cost record fields Owner/Architect must fill before approval** (no values pre-filled):

| Cost field | Value (Owner/Architect entry) | Source/quote date |
|------------|-------------------------------|-------------------|
| Supabase initial cost | — | — |
| Supabase recurring cost (staging project; plan term) | — | — |
| Cloudflare initial cost | — | — |
| Cloudflare recurring cost (staging) | — | — |
| Backup/PITR/storage incremental cost | — | — |
| Total initial / total recurring (with currency & billing owner) | — | — |
| Cost assumptions / exclusions (e.g., production excluded, providers out of scope) | — | — |

### 3.3 Owner action required
- [ ] Confirm Supabase Pro, Singapore region, and Cloudflare Pages staging plan is commercially acceptable.
- [ ] Review and record current estimated initial and recurring costs (Owner/Architect vendor quotes; do not invent).
- [ ] Confirm approval covers **staging only** and **does not** authorize production provisioning or deployment.
- [ ] Record explicit Owner approval decision (date + evidence reference in Owner approval record / separately
      authorized `docs/DECISION_LOG.md` update).

### 3.4 Gate decision
- **Status**: `OPEN` (set to `APPROVED` only on explicit Owner approval; `BLOCKED` if cost/plan unresolved).
- **Approval date**: —
- **Evidence / decision reference**: M31 (Open; NOT approved — `docs/DECISION_LOG.md` §5), D20/D30 Owner Approved
  architecture (does not approve M31), Pre-Build G-5.
- **Dependency**: Required before hosted staging provisioning or any billing commitment. No provisioning occurs
  while OPEN.
- **GO / NO-GO**: **NO-GO** for hosted staging provisioning and for overall BUILD MODE until APPROVED.

## 4. Gate 2 — M26 Initial Admin Identity & Roles

**Status: OPEN — NOT APPROVED. Approval date: — (none).**

### 4.1 Required Owner designations (do not invent)
| Item | Requirement | Owner entry (to be completed by Owner) |
|------|-------------|-----------------------------------------|
| Staging test admin identity | Named identity/email explicitly designated by Owner for Sprint 7 admin/MFA/RBAC validation only | — |
| Staging test admin role | Must be least-privilege role sufficient for Sprint 7 tests (not production broader access) | — |
| Production bootstrap owner (designation only) | Named Owner-designated initial production `OWNER` identity for later separate production bootstrap (not created in Sprint 7) | — |
| Initial admin register / role mapping | Starting list of admin identities (if any beyond the above) and assigned roles per RBAC matrix | — |
| Temporary credential handling plan | How staging test credentials will be delivered/rotated/revoked (secure channel, never repo/docs) | — |

### 4.2 RBAC least-privilege reference
Roles and boundaries are fixed by `docs/ADMIN_OPERATIONS_WORKFLOW.md` §1 and implemented in Sprint 7 as
`has_permission(action)` baseline (see Pre-Build §9.2):
- `OWNER` — final authority: publish/approve, refunds above threshold, settings, user management, audit read.
- `ADMIN` — operations manager: booking approve/reject/cancel, product edit/verify, availability, vouchers.
- `OPERATIONS` — daily booking/inventory ops: approve/reject bookings, availability, redeem vouchers, product edit/verify.
- `FINANCE` — payments/reconciliation/refunds within threshold; no product publish.
- `CONTENT` — product/FAQ/legal drafts and media; cannot verify operationally, approve/publish, or view PII/payments.
- `SUPPORT` — masked booking view, inquiries, resend voucher; no payment/refund/publish authority.
- No open admin registration; mandatory TOTP MFA for all roles; inactive admin denied immediately.
- Production admin accounts are **not created in Sprint 7**; only staging test admin (local-only synthetic user may
  be used locally per Pre-Build §9.3). Never invent identities, emails, or privileges.

### 4.3 Owner action required
- [ ] Provide named staging test admin identity/email and least-privilege role (M26).
- [ ] Provide/confirm production bootstrap `OWNER` designation for later (no production provisioning now).
- [ ] Confirm role assignments follow `docs/ADMIN_OPERATIONS_WORKFLOW.md` least privilege.
- [ ] Confirm secure credential delivery/rotation/revocation plan (see Gate 3).
- [ ] Record explicit Owner approval decision (date + evidence reference).

### 4.4 Gate decision
- **Status**: `OPEN` (set to `APPROVED` only on explicit Owner confirmation; `BLOCKED` if identities/roles absent).
- **Approval date**: —
- **Evidence / decision reference**: M26 (Open — admin identity/role designation gate, `docs/DECISION_LOG.md` §5),
  D25 Owner Approved (architecture only), Pre-Build §9.3.
- **Dependency**: Independent Owner decision; required before creating any real admin account or testing MFA/RBAC
  on staging.
- **GO / NO-GO**: **NO-GO** until APPROVED.

## 5. Gate 3 — Staging Access & Credential Plan

**Status: OPEN — NOT APPROVED. Approval date: — (none).**

### 5.1 Required accounts and access
| Resource | Environment | Access owner/need | Status |
|----------|-------------|-------------------|--------|
| Supabase staging project (Singapore) | Staging only | Owner/Architect account admin; implementation agent receives only scoped project URL/anon key/server key via secure channel as approved | Pending (requires G1) |
| Cloudflare staging Pages project + custom staging domain/preview | Staging only | Owner account admin; deployment access scoped to staging project | Pending (requires G1) |
| Cloudflare Access / staging protection (password/access policy) | Staging | Owner/Architect administers; test access issued separately | Pending |
| GitHub repository/CI secrets (if needed for staging checks) | CI/staging | Scoped repository secrets; no production credentials | Pending |
| Staging test admin identity (Auth) | Staging | Per Gate 2 designation | Pending (M26) |

### 5.2 Secure credential handover & environment separation rules
- Staging and production resources/keys are **completely separated**; **no production credentials** in local,
  staging, CI, repository, documentation, or chat.
- **No secrets in repository or documentation** (including this checklist); `.env.example` contains placeholders
  only; `.env.local`/environment files are untracked and gitignored.
- Credentials are delivered only through an Owner/Architect-approved **secure channel** (e.g., password manager or
  secret-sharing mechanism approved by Owner); never pasted into docs, commits, tickets, or conversation logs.
- Implementation agent reports which variables are required (names only) and receives values out-of-band from
  Owner/Architect; values are never printed in evidence/logs/screenshots.
- Rotation/revocation procedure must be documented in `SPRINT7_SETUP_GUIDE.md` (planned Sprint 7 deliverable under `docs/`, not yet created) during Sprint 7; staging test
  credentials rotated/revoked before later release.
- Staging is protected (Cloudflare Access/password), `noindex`, non-public, with no public preview/soft launch.
- Production provisioning, credentials, cutover, deployment remain **explicitly excluded** from Sprint 7.

### 5.3 Owner action required
- [ ] Confirm Owner/Architect account ownership for Supabase staging + Cloudflare staging project (after G1).
- [ ] Approve the secure credential handover channel and who holds admin vs scoped access.
- [ ] Confirm environment separation (staging vs production keys/projects) and no-secret-in-repo rule.
- [ ] Confirm staging protection method (Cloudflare Access/password) and access list.
- [ ] Record explicit Owner approval decision (date + evidence reference).

### 5.4 Gate decision
- **Status**: `OPEN` (set to `APPROVED` only when plan and secure handover are confirmed; `BLOCKED` if accounts/
  access cannot be provided — in that case Sprint 7 staging-dependent items remain blocked and must be reported).
- **Approval date**: —
- **Evidence / decision reference**: Pre-Build §5 G-7, §7; `docs/SECURITY_STANDARDS.md` §7; `docs/TECHNICAL_ARCHITECTURE.md` §4.1.
- **Dependency**: Hosted staging provisioning depends on G1; staging admin identity depends on G2.
- **GO / NO-GO**: **NO-GO** until APPROVED (or explicitly documented blocked fallback accepted by Owner).

## 6. Gate 4 — BUILD MODE Authorization

**Status: OPEN — NOT AUTHORIZED. Approval date: — (none).**

### 6.1 Requirements for approval
- [ ] Gate 1 (M31) **APPROVED** (infrastructure/cost plan).
- [ ] Gate 2 (M26) **APPROVED** (initial admin identity/role designation).
- [ ] Gate 3 **APPROVED** (staging access & credential plan, or approved local-only fallback with blocked staging
      criteria recorded and accepted by Owner).
- [ ] `docs/SPRINT7_PREBUILD_PACKAGE.md` accepted as Sprint 7 execution baseline (scope/exclusions, acceptance
      criteria, QA matrix, OpenCode protocol, pause/escalation rules).
- [ ] Owner records **explicit, separate BUILD MODE authorization** for sprint scope (local + protected staging
      only; production excluded) with date and evidence reference.

### 6.2 Separation rule
- BUILD MODE authorization is **separate** from M31 cost/plan approval and M26 identity approval. Completing or
  approving any gate, or filling this checklist, **never automatically authorizes BUILD MODE**.
- Conversely, BUILD MODE authorization does **not** authorize production provisioning, production credentials,
  production deployment, merge to `main`, public preview, or scope beyond Sprint 7.
- No implementation agent may begin Sprint 7 code/dependency/migration work until G4 is APPROVED.

### 6.3 Owner action required
- [ ] Record explicit Owner authorization text/reference and approval date for Sprint 7 BUILD MODE.
- [ ] Confirm scope is limited to approved Sprint 7 (`docs/SPRINT_PLAN.md`; `docs/SPRINT7_PREBUILD_PACKAGE.md`).
- [ ] Confirm production provisioning remains excluded and requires separate Owner authorization.

### 6.4 Gate decision
- **Status**: `OPEN` (set to `APPROVED` only on explicit separate Owner authorization with date + reference).
- **Approval date**: —
- **Evidence / decision reference**: `AGENTS.md` §5 (Sprint 7 Start gate); `docs/DECISION_LOG.md` §7 next gate;
  Pre-Build §5 G-4, §20.
- **Dependency**: Requires G1 + G2 + G3 APPROVED + Pre-Build acceptance.
- **GO / NO-GO**: **NO-GO — Sprint 7 BUILD MODE NOT AUTHORIZED.**

## 7. Owner Approval Record (to be completed only by Owner)

> No approval is recorded at this time. Do not fill on Owner's behalf; do not invent dates or evidence.

| Gate | Owner decision (APPROVED / BLOCKED / OPEN) | Approval date | Decision reference / evidence | Owner notes |
|------|---------------------------------------------|---------------|-------------------------------|-------------|
| G1 / M31 | — | — | — | — |
| G2 / M26 | — | — | — | — |
| G3 Staging access | — | — | — | — |
| G4 BUILD MODE | — | — | — | — |

**Overall Sprint 7 pre-BUILD-MODE determination:** **NO-GO** (updated only after all gates are APPROVED with
recorded evidence).

## 8. Constraints Reminder (PLAN MODE)

- Documentation changes only; **no application code, dependency changes, infrastructure provisioning, account
  creation, credential handling, migrations, merge, or deployment**.
- **No secrets or real admin identities** are stored in this document or repository.
- Production provisioning remains excluded from Sprint 7 and requires separate Owner authorization.
- Follow `AGENTS.md` and the approved architecture decisions in `docs/DECISION_LOG.md`; do not overwrite or
  reinterpret Owner decisions.
- BUILD MODE remains **NOT AUTHORIZED** until Gate 4 is explicitly approved by the Owner.

## 9. Cross-References

- `docs/DECISION_LOG.md` — D20/D21/D25/D30/D34 Owner Approved (§4a); pending decisions (§4b); M26/M31 Open (§5/§7)
- `docs/SPRINT7_PREBUILD_PACKAGE.md` — Sprint 7 gates (§5), environment/secrets (§7), bootstrap (§9.3), execution protocol (§17), authorization status (§20)
- `docs/SPRINT_PLAN.md` — Sprint 7 scope and roadmap gates
- `docs/TECHNICAL_ARCHITECTURE.md` — approved baseline vs pending decisions/gates/scope (§4.1)
- `docs/SECURITY_STANDARDS.md` — secrets, authentication, environment rules
- `docs/ADMIN_OPERATIONS_WORKFLOW.md` — RBAC roles and least privilege
- `docs/MISSING_INFO_ASSUMPTIONS.md` — M26/M31 status
- `AGENTS.md` — approval gates and prohibited actions
