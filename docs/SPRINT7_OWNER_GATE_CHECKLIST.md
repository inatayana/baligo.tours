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

- **Status legend**: `OPEN` = not yet decided/provided; `APPROVED` = explicit Owner approval with recorded
  evidence/decision reference and approval date (or an explicit note that the calendar date was not recorded in the
  repository — never invent dates); `BLOCKED` = cannot proceed until a stated precondition is resolved.
- **Approval date**: recorded only when explicitly supplied by Owner; where an Owner directive exists without a
  recorded calendar date (e.g., G1 FREE-TIER-FIRST strategy), the date is marked
  `— (no calendar date recorded)` rather than invented.
- **Operating mode now**: PLAN MODE / documentation only. No application code, dependencies, provisioning,
  account creation, credential handling, migrations, merge, or deployment has occurred.
- **Production**: Production provisioning is **excluded from Sprint 7** and requires separate Owner authorization.

## 2. Gate Summary & Overall Determination

| Gate | Name | Status | Owner action required | Evidence / decision reference | Approval date | Gate dependency | GO / NO-GO |
|------|------|--------|-----------------------|-------------------------------|---------------|-----------------|------------|
| **G1 / M31** | Infrastructure & Cost Approval | **APPROVED — FREE-TIER-FIRST strategy**; final service setup **OPEN**; paid upgrades **NOT approved** | Confirm final Free Tier staging service setup before creating accounts; no paid plan/payment method/billing without separate explicit Owner approval | `docs/DECISION_LOG.md` §4a/§5 M31; `docs/SPRINT7_FREE_TIER_BASELINE.md` (BGO-S7-FREE-TIER-BASELINE-01); Pre-Build §5 G-5 | — (directive reference recorded; no calendar date recorded) | Strategy approved; final service setup and any paid upgrade require separate Owner approval; G3/G4 still required | **NO-GO for overall BUILD MODE/provisioning** until final service setup approved and G2+G3+G4 APPROVED; strategy GO |
| **G2 / M26** | Initial Admin Identity & Roles | **OPEN** | Designate initial admin identities and least-privilege role assignments (staging test admin + production bootstrap owner designation) | `docs/DECISION_LOG.md` §4a (D25), §5 M26; `docs/ADMIN_OPERATIONS_WORKFLOW.md` §1; Pre-Build §9.3 | — | Independent Owner decision; Owner-designated identities required before creating real admin accounts | **NO-GO** until APPROVED |
| **G3** | Staging Access & Credential Plan | **OPEN** | Confirm required accounts/access (Free Tier staging), secure credential handover channel, and environment separation | `docs/SECURITY_STANDARDS.md` §7; Pre-Build §7, §5 G-7; `docs/TECHNICAL_ARCHITECTURE.md` §4.1 | — | Depends on final Free Tier service setup approval under G1; coordinates with G2 (staging test admin identity) | **NO-GO** until APPROVED |
| **G4** | BUILD MODE Authorization | **OPEN** | Explicit, separate written Owner authorization to begin Sprint 7 implementation | `AGENTS.md` §5 Sprint 7 Start gate; `docs/DECISION_LOG.md` §7 next gate; Pre-Build §20 | — | Depends on final service setup approval + G2 + G3 and Owner acceptance of Pre-Build Package; **separate approval** — never automatic | **NO-GO** until APPROVED |

### Overall Determination (current)
**NO-GO.** G1 strategy is **APPROVED — FREE-TIER-FIRST**, but final Free Tier service setup approval remains
**OPEN**, G2/M26 **OPEN**, G3 **OPEN**, and G4 **OPEN**. **Sprint 7 BUILD MODE remains NOT AUTHORIZED.** The
overall determination becomes **GO** only when final service setup is approved and every gate is marked
**APPROVED** with an Owner action, evidence/decision reference, and approval date recorded (or a date omission
explicitly noted). Approving any subset of gates does not authorize BUILD MODE; approving G4 does not approve
production provisioning or any paid upgrade.

## 3. Gate 1 — M31 Infrastructure & Cost Approval (FREE-TIER-FIRST)

**Status: APPROVED — FREE-TIER-FIRST strategy only. Final service setup: OPEN. Paid upgrade: NOT APPROVED.
Approval date: — (Owner directive reference recorded; calendar date not recorded in repository).**

### 3.1 Scope subject to approval
| Item | Approved Sprint 7 baseline | Source |
|------|----------------------------|--------|
| Database/Auth/Storage platform | **Supabase PostgreSQL + Auth + Storage, Singapore region**, initial staging on **Supabase Free** (2 active projects max, 500 MB DB, 1 GB storage, 5 GB egress, pauses after 1 week inactivity, no automatic backups/PITR) | D20/D25/D34 Owner Approved; FREE-TIER-FIRST strategy (BGO-S7-FREE-TIER-BASELINE-01); `docs/SPRINT7_FREE_TIER_BASELINE.md` §2.1 |
| Edge/hosting for staging | **Cloudflare Pages Free** static + Functions SSR baseline (500 builds/month, 1 concurrent build, 20,000 files, 25 MiB/file; Pages Functions share Workers Free 100,000 requests/day, 10 ms CPU/invocation) | D21/AD-7; `docs/SPRINT7_FREE_TIER_BASELINE.md` §2.2 |
| Source control / CI | **GitHub Free** + included Actions quota (public standard runners free; private repos $12 USD/month included compute; 500 MB artifacts; 10 GB cache/repo; usage blocked at quota without payment method) | `docs/SPRINT7_FREE_TIER_BASELINE.md` §2.3 |
| Backup/recovery capability | **Free Tier has NO automatic backups and NO PITR.** Weekly encrypted logical export is mandatory baseline; RPO ≤15 min / RTO ≤4 h are **not achieved and not guaranteed** on Free; PITR/daily backups require a paid upgrade with explicit Owner approval | D30; `docs/SPRINT7_FREE_TIER_BASELINE.md` §2.1, §3 |
| Paid upgrade | Supabase Pro/PITR, Cloudflare Workers Paid, GitHub paid plans/add-ons: **NOT approved**; allowed only when documented upgrade triggers occur, followed by proposal and explicit written Owner approval before any billing | `docs/SPRINT7_FREE_TIER_BASELINE.md` §5, §6 |
| Sprint 7 boundary | **Local + protected staging only**; **final service setup requires Owner approval**; **production provisioning excluded** and requires separate Owner authorization | `docs/SPRINT_PLAN.md` Sprint 7; Pre-Build §4.2 |

### 3.2 Estimated recurring and initial costs
- **Approved strategy baseline cost**: **$0 plan fees** for Supabase Free (Singapore), Cloudflare Pages Free, and
  GitHub Free/included CI quota — subject to provider Free Tier limits, published pricing changes, and
  quota/limit constraints documented in `docs/SPRINT7_FREE_TIER_BASELINE.md` §2.
- **No paid cost figures are approved.** Vendor-published paid reference prices (verify current official pages
  before any proposal; not commitments; taxes/fees may apply): Supabase Pro from $25/month, PITR add-on ~$100/month
  per 7 days retention, Cloudflare Workers Paid from $5/month per account, GitHub paid plans per GitHub pricing.
- **No payment method, billing account, overage consent, or paid add-on may be added without explicit Owner
  approval** through the upgrade process (`docs/SPRINT7_FREE_TIER_BASELINE.md` §6).

| Cost field | Free Tier baseline value | Paid upgrade status |
|------------|--------------------------|---------------------|
| Supabase initial / recurring (staging) | $0 plan fee — Supabase Free (limits apply) | Not approved; trigger + Owner approval required |
| Cloudflare initial / recurring (staging) | $0 plan fee — Cloudflare Pages Free (limits apply) | Not approved (Workers Paid from $5/mo vendor ref.) |
| GitHub CI initial / recurring | $0 plan fee — Free included quota (public runners free; private repo $12 USD/mo compute allowance) | Not approved; usage blocked at quota without payment method |
| Backup/PITR/storage incremental | $0 within Free limits; weekly encrypted logical export mandatory; no automatic backups/PITR | PITR/daily backups not on Free — paid upgrade requires Owner approval |
| Total initial / recurring | **$0 approved plan fees (Free Tier baseline)** | **No paid spend approved** |
| Cost verification | Provider official pages reviewed in `docs/SPRINT7_FREE_TIER_BASELINE.md` §2; re-verify current limits/pricing at provisioning | Upgrade proposal must include current vendor quote |

### 3.3 Owner action required
- [x] **Owner directive recorded**: FREE-TIER-FIRST approved as Sprint 7 infrastructure cost strategy
      (BGO-S7-FREE-TIER-BASELINE-01); Supabase Pro is no longer the initial staging baseline proposal.
- [ ] **Explicitly approve final Free Tier staging service setup** (create Supabase Free staging project and
      Cloudflare Pages Free staging project) before any account creation — **OPEN**.
- [ ] Confirm no payment method/billing/paid upgrade is authorized by this strategy approval; paid upgrades follow
      `docs/SPRINT7_FREE_TIER_BASELINE.md` §6 with explicit Owner approval.
- [ ] Record final service setup approval date + evidence reference.
- [ ] Confirm Sprint 7 approval covers **staging only** and does not authorize production provisioning/deployment.

### 3.4 Gate decision
- **Status**: **APPROVED — FREE-TIER-FIRST strategy** (strategy only). **Final Free Tier service setup: OPEN.**
  **Paid upgrades: NOT APPROVED.**
- **Approval date**: — (Owner directive reference BGO-S7-FREE-TIER-BASELINE-01 recorded; calendar date not recorded
  in repository — do not invent).
- **Evidence / decision reference**: Owner directive FREE-TIER-FIRST (BGO-S7-FREE-TIER-BASELINE-01);
  `docs/SPRINT7_FREE_TIER_BASELINE.md`; `docs/DECISION_LOG.md` §4a/§5 M31 (strategy approved; service setup/paid
  upgrade require Owner approval); D20/D30 Owner Approved architecture; Pre-Build G-5 updated.
- **Dependency**: Final Free staging service setup requires explicit Owner approval and coordinates with G3;
  any paid upgrade requires trigger evidence + upgrade proposal + explicit Owner approval; G2/G4 remain required.
- **GO / NO-GO**: **GO for FREE-TIER-FIRST strategy baseline**; **NO-GO for provisioning, paid upgrade, and
  overall Sprint 7 BUILD MODE** until final service setup approved and G2+G3+G4 APPROVED.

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
| Supabase staging project (Singapore, Free Tier) | Staging only | Owner/Architect account admin; implementation agent receives only scoped project URL/anon key/server key via secure channel as approved | Pending (requires final Free Tier service setup approval) |
| Cloudflare staging Pages project (Free Tier) + staging domain/preview | Staging only | Owner account admin; deployment access scoped to staging project | Pending (requires final Free Tier service setup approval) |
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
- [ ] Confirm Owner/Architect account ownership for Supabase Free staging + Cloudflare Pages Free staging project (after final service setup approval).
- [ ] Approve the secure credential handover channel and who holds admin vs scoped access.
- [ ] Confirm environment separation (staging vs production keys/projects) and no-secret-in-repo rule.
- [ ] Confirm staging protection method (Cloudflare Access/password) and access list.
- [ ] Record explicit Owner approval decision (date + evidence reference).

### 5.4 Gate decision
- **Status**: `OPEN` (set to `APPROVED` only when plan and secure handover are confirmed; `BLOCKED` if accounts/
  access cannot be provided — in that case Sprint 7 staging-dependent items remain blocked and must be reported).
- **Approval date**: —
- **Evidence / decision reference**: Pre-Build §5 G-7, §7; `docs/SECURITY_STANDARDS.md` §7; `docs/TECHNICAL_ARCHITECTURE.md` §4.1.
- **Dependency**: Hosted staging provisioning depends on final Free Tier service setup approval (G1) and this G3 plan; staging admin identity depends on G2. No paid plan may be purchased.
- **GO / NO-GO**: **NO-GO** until APPROVED (or explicitly documented blocked fallback accepted by Owner).

## 6. Gate 4 — BUILD MODE Authorization

**Status: OPEN — NOT AUTHORIZED. Approval date: — (none).**

### 6.1 Requirements for approval
- [ ] Gate 1 (M31 FREE-TIER-FIRST strategy **APPROVED**; final Free Tier staging service setup explicitly
      **APPROVED**; any paid upgrade separately approved through the upgrade process if needed).
- [ ] Gate 2 (M26) **APPROVED** (initial admin identity/role designation).
- [ ] Gate 3 **APPROVED** (staging access & credential plan, or approved local-only fallback with blocked staging
      criteria recorded and accepted by Owner).
- [ ] `docs/SPRINT7_PREBUILD_PACKAGE.md` accepted as Sprint 7 execution baseline (scope/exclusions, acceptance
      criteria, QA matrix, OpenCode protocol, pause/escalation rules).
- [ ] Owner records **explicit, separate BUILD MODE authorization** for sprint scope (local + protected staging
      only; production excluded) with date and evidence reference.

### 6.2 Separation rule
- BUILD MODE authorization is **separate** from M31 strategy/service setup approval, any paid upgrade approval, and
  M26 identity approval. Completing or approving any gate, or filling this checklist, **never automatically
  authorizes BUILD MODE**.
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
- **Dependency**: Requires final G1 Free Tier service setup approval + G2 + G3 APPROVED + Pre-Build acceptance.
- **GO / NO-GO**: **NO-GO — Sprint 7 BUILD MODE NOT AUTHORIZED.**

## 7. Owner Approval Record (to be completed only by Owner)

> Only the Owner-approved FREE-TIER-FIRST strategy directive is recorded; all other approvals remain open. Do not
> fill on Owner's behalf; do not invent dates or evidence.

| Gate | Owner decision (APPROVED / BLOCKED / OPEN) | Approval date | Decision reference / evidence | Owner notes |
|------|---------------------------------------------|---------------|-------------------------------|-------------|
| G1 / M31 | **APPROVED — FREE-TIER-FIRST strategy**; final Free Tier service setup **OPEN**; paid upgrades **NOT approved** | — (directive ref. recorded; no calendar date recorded) | Owner directive BGO-S7-FREE-TIER-BASELINE-01; `docs/SPRINT7_FREE_TIER_BASELINE.md` | Supabase Pro/PITR not approved; no billing/payment method; final service setup needs explicit Owner approval |
| G2 / M26 | **OPEN** | — | — | Owner must designate admin identities/roles; none invented |
| G3 Staging access | **OPEN** | — | — | Free Tier staging accounts/access + secure handover pending |
| G4 BUILD MODE | **OPEN** | — | — | NOT AUTHORIZED; separate explicit Owner approval required |

**Overall Sprint 7 pre-BUILD-MODE determination:** **NO-GO** (G1 strategy approved; final service setup + G2/G3/G4
OPEN — updated only when all approvals are explicitly recorded).

## 8. Constraints Reminder (PLAN MODE)

- Documentation changes only; **no application code, dependency changes, infrastructure provisioning, account
  creation, credential handling, migrations, merge, or deployment**.
- **No secrets or real admin identities** are stored in this document or repository.
- Production provisioning remains excluded from Sprint 7 and requires separate Owner authorization.
- Follow `AGENTS.md` and the approved architecture decisions in `docs/DECISION_LOG.md`; do not overwrite or
  reinterpret Owner decisions.
- BUILD MODE remains **NOT AUTHORIZED** until Gate 4 is explicitly approved by the Owner.

## 9. Cross-References

- `docs/DECISION_LOG.md` — D20/D21/D25/D30/D34 Owner Approved (§4a); M31 FREE-TIER-FIRST strategy approved (§5); pending decisions (§4b); M26 Open
- `docs/SPRINT7_FREE_TIER_BASELINE.md` — Free Tier limits, backup/availability constraints, upgrade triggers and Owner-approval upgrade process
- `docs/SPRINT7_PREBUILD_PACKAGE.md` — Sprint 7 gates (§5), environment/secrets (§7), bootstrap (§9.3), execution protocol (§17), authorization status (§20)
- `docs/SPRINT_PLAN.md` — Sprint 7 scope and roadmap gates
- `docs/TECHNICAL_ARCHITECTURE.md` — approved baseline vs pending decisions/gates/scope (§4.1)
- `docs/SECURITY_STANDARDS.md` — secrets, authentication, environment rules
- `docs/ADMIN_OPERATIONS_WORKFLOW.md` — RBAC roles and least privilege
- `docs/MISSING_INFO_ASSUMPTIONS.md` — M26/M31 status
- `AGENTS.md` — approval gates and prohibited actions
