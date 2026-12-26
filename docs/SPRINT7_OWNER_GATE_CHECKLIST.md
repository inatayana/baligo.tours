# Sprint 7 Owner Gate Checklist — Pre-BUILD-MODE Approval

> **Task ID**: `BGO-S7-OWNER-GATE-CHECKLIST-01` · **Resolution prep**: `BGO-S7-GATE-RESOLUTION-01`
> **Status**: FORMAL OWNER APPROVAL CHECKLIST — **OPEN / NO-GO**. Sprint 7 BUILD MODE is **NOT AUTHORIZED**.
> This document is planning governance in PLAN MODE — it does not approve any gate, provision anything, create
> accounts/credentials, or authorize implementation.
> **Repository**: `inatayana/baligo.tours` · **Branch**: `feature/sprint3-core-ui-navigation`
> **Baseline HEAD (original checklist)**: `fae708854667d80833d8265321ce1ec411ad57b1`; resolution prep based on
> `c7a4116cf7660c5688f3a45cdf73c866b0656470`.
> **Authority**: Principal Architect & Engineering Orchestrator under root `AGENTS.md` (note: the AGENTS governance
> file exists only at repository root; there is no AGENTS file under `docs/`) and the Owner-approved architecture
> baseline (`docs/DECISION_LOG.md` §4a; `docs/SPRINT7_PREBUILD_PACKAGE.md`).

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
| **G1 / M31** | Infrastructure & Cost Approval | **APPROVED — FREE-TIER-FIRST strategy**; **final service setup PENDING**; paid upgrades **NOT approved** | Confirm final Free Tier staging service setup (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free; target Rp0) before creating accounts; no billing/paid add-ons/automatic upgrade/payment method without separate explicit Owner approval | `docs/DECISION_LOG.md` §4a/§5 M31; `docs/SPRINT7_FREE_TIER_BASELINE.md` (BGO-S7-FREE-TIER-BASELINE-01); Pre-Build §5 G-5 | — (directive reference recorded; no calendar date recorded) | Strategy approved; final service setup PENDING and any paid upgrade require separate Owner approval; G3/G4 still required | **NO-GO for overall BUILD MODE/provisioning** until final service setup approved and G2+G3+G4 APPROVED; strategy GO |
| **G2 / M26** | Initial Admin Identity & Roles | **OPEN** — policy prepared; actual account identity **PENDING** | Designate initial admin identities and least-privilege role assignments; confirm `OWNER` as highest-authority role; explicit account identity designation; mandatory TOTP MFA; never invent emails/accounts | `docs/DECISION_LOG.md` §4a (D25), §5 M26; `docs/ADMIN_OPERATIONS_WORKFLOW.md` §1; Pre-Build §9.3 | — | Independent Owner decision; Owner-designated identities required before creating real admin accounts; actual identity PENDING | **NO-GO** until APPROVED and identity designated |
| **G3** | Staging Access & Credential Plan | **OPEN** — access prerequisites defined; actual access verification **PENDING** | Confirm required accounts/access (Free Tier staging), secure credential handoff channel (never request secrets in chat), and staging/production environment separation | `docs/SECURITY_STANDARDS.md` §7; Pre-Build §7, §5 G-7; `docs/TECHNICAL_ARCHITECTURE.md` §4.1 | — | Depends on final Free Tier service setup approval under G1; coordinates with G2 (staging test admin identity); no provisioning in PLAN MODE | **NO-GO** until APPROVED and access verified |
| **G4** | BUILD MODE Authorization | **OPEN** | Explicit, separate written Owner authorization to begin Sprint 7 implementation | `AGENTS.md` §5 Sprint 7 Start gate; `docs/DECISION_LOG.md` §7 next gate; Pre-Build §20 | — | Depends on final service setup approval + G2 + G3 and Owner acceptance of Pre-Build Package; **separate approval** — never automatic | **NO-GO** until APPROVED |

### Overall Determination (current)
**NO-GO.** G1 strategy is **APPROVED — FREE-TIER-FIRST**, but **final service setup is PENDING**, G2/M26 **OPEN**
(actual account identity **PENDING**), G3 **OPEN** (actual access verification **PENDING**), and G4 **OPEN**.
**Sprint 7 BUILD MODE remains NOT AUTHORIZED.** The overall determination becomes **GO** only when final service
setup is explicitly approved and every gate is marked **APPROVED** with an Owner action, evidence/decision
reference, and approval date recorded (or a date omission explicitly noted). Approving any subset of gates does not
authorize BUILD MODE; approving G4 does not approve production provisioning or any paid upgrade.

## 3. Gate 1 — M31 Infrastructure & Cost Approval (FREE-TIER-FIRST)

**Status: APPROVED — FREE-TIER-FIRST strategy only. Final service setup: PENDING (not approved). Paid upgrade:
NOT APPROVED. Approval date: — (Owner directive reference recorded; calendar date not recorded in repository).**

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
- **Approved strategy baseline cost / target**: **Rp0 (IDR 0; provider-free plan fees $0)** for the Sprint 7
  initial staging baseline — **Supabase Free (Singapore) + Cloudflare Pages Free + GitHub Free** — subject to
  provider Free Tier limits, published pricing changes, and quota/limit constraints documented in
  `docs/SPRINT7_FREE_TIER_BASELINE.md` §2. **Target Rp0** is the approved cost target for the initial baseline;
  it is not a claim of production-grade capability.
- **No paid cost figures, billing, paid add-ons, or automatic upgrades are approved.** Vendor-published paid
  reference prices (verify current official pages before any proposal; not commitments; taxes/fees may apply):
  Supabase Pro from $25/month, PITR add-on ~$100/month per 7 days retention, Cloudflare Workers Paid from
  $5/month per account, GitHub paid plans per GitHub pricing.
- **No payment method, billing account, overage consent, paid add-on, or automatic upgrade may be enabled without
  explicit Owner approval** through the upgrade process (`docs/SPRINT7_FREE_TIER_BASELINE.md` §6).

| Cost field | Free Tier baseline value (target Rp0) | Paid upgrade status |
|------------|----------------------------------------|---------------------|
| Supabase initial / recurring (staging) | Rp0 — Supabase Free ($0 plan fee, limits apply) | Not approved; trigger + Owner approval required |
| Cloudflare initial / recurring (staging) | Rp0 — Cloudflare Pages Free ($0 plan fee, limits apply) | Not approved (Workers Paid from $5/mo vendor ref.) |
| GitHub CI initial / recurring | Rp0 — GitHub Free included quota ($0 plan fee; public runners free; private repo $12 USD/mo included compute allowance) | Not approved; usage blocked at quota without payment method |
| Backup/PITR/storage incremental | Rp0 within Free limits; weekly encrypted logical export mandatory; no automatic backups/PITR | PITR/daily backups not on Free — paid upgrade requires Owner approval |
| Total initial / recurring | **Rp0 approved plan fees (target cost; Free Tier baseline)** | **No paid spend / no billing / no automatic upgrade approved** |
| Cost verification | Provider official pages reviewed in `docs/SPRINT7_FREE_TIER_BASELINE.md` §2; re-verify current limits/pricing at provisioning | Upgrade proposal must include current vendor quote |

### 3.3 Owner action required
- [x] **Owner directive recorded**: FREE-TIER-FIRST approved as Sprint 7 infrastructure cost strategy
      (BGO-S7-FREE-TIER-BASELINE-01); Supabase Pro is no longer the initial staging baseline proposal.
- [ ] **Explicitly approve final Free Tier staging service setup** (create Supabase Free staging project, Cloudflare
      Pages Free staging project, GitHub Free CI usage; target Rp0) before any account creation — **PENDING**
      (not approved).
- [ ] Confirm no billing/payment method/paid add-ons/automatic upgrade is authorized by this strategy approval;
      paid upgrades follow `docs/SPRINT7_FREE_TIER_BASELINE.md` §6 with explicit Owner approval.
- [ ] Record final service setup approval date + evidence reference.
- [ ] Confirm Sprint 7 approval covers **staging only** and does not authorize production provisioning/deployment.

### 3.4 Gate decision
- **Status**: **APPROVED — FREE-TIER-FIRST strategy** (strategy only). **Final Free Tier service setup: PENDING
  (not approved).** **Paid upgrades: NOT APPROVED.** **Target cost: Rp0; no billing/paid add-ons/automatic upgrade.**
- **Approval date**: — (Owner directive reference BGO-S7-FREE-TIER-BASELINE-01 recorded; calendar date not recorded
  in repository — do not invent).
- **Evidence / decision reference**: Owner directive FREE-TIER-FIRST (BGO-S7-FREE-TIER-BASELINE-01);
  `docs/SPRINT7_FREE_TIER_BASELINE.md`; `docs/DECISION_LOG.md` §4a/§5 M31 (strategy approved; final service setup
  PENDING; paid upgrade require Owner approval); D20/D30 Owner Approved architecture; Pre-Build G-5 updated.
- **Dependency**: Final Free staging service setup requires explicit Owner approval and coordinates with G3;
  any paid upgrade requires trigger evidence + upgrade proposal + explicit Owner approval; G2/G4 remain required.
- **GO / NO-GO**: **GO for FREE-TIER-FIRST strategy baseline**; **NO-GO for provisioning, paid upgrade, and
  overall Sprint 7 BUILD MODE** until final service setup approved and G2+G3+G4 APPROVED.

### 3.5 Final Service Setup Approval — PENDING

| Item | Value |
|------|-------|
| Baseline | **Supabase Free (Singapore) + Cloudflare Pages Free + GitHub Free** |
| Cost target | **Rp0** initial/recurring plan fees; **no billing, no paid add-ons, no automatic upgrade** |
| Final service setup approval | **PENDING** — not explicitly confirmed; no accounts/projects created; no provisioning performed |
| Separate from strategy | Strategy approval (BGO-S7-FREE-TIER-BASELINE-01) does **not** equal final setup approval |
| Required Owner action | Explicit written approval of final Free Tier staging setup (and later G3 access handoff) — recorded separately with reference/date |
| Blocked until approved | Supabase Free staging project, Cloudflare Pages Free staging project, staging credential issuance, staging deployment |

## 4. Gate 2 — M26 Initial Admin Identity & Roles

**Status: OPEN — policy prepared; actual account identity designation PENDING; NOT APPROVED. Approval date: — (none).**

### 4.1 Resolution requirements — Owner role & identity policy (prepared; not approval)
- **`OWNER` role is the highest-authority role in the BaliGO platform.** Only the Owner holds final authority for
  Owner-gate approvals, product approval/publication, admin user/role management, settings, audit-log access, and
  sensitive refund/production/upgrade authorization. No other role outranks `OWNER`.
- **Explicit account identity designation is required.** The Owner must explicitly designate each initial admin
  account identity (named identity/email) and its role out-of-band through an Owner-approved secure channel. The
  agent must never infer, guess, or invent an email address or identity.
- **Mandatory TOTP MFA** for all admin access (Supabase Auth; verified MFA assurance level required before any
  `/admin` route/API access). No open admin registration; no password-only access; no shared accounts.
- **Least-privilege access**: assign the minimum role required for the Sprint 7 validation task; production
  bootstrap `OWNER` is designation only for later separate production authorization — no production accounts are
  created in Sprint 7.
- **Actual account identity: PENDING.** The Owner has not yet designated the named admin identity/identities.
  No admin accounts, users, emails, or credentials have been created.
- **Never invent identities, emails, or privileges; never create accounts in PLAN MODE.**

### 4.2 Required Owner designations (do not invent)
| Item | Requirement | Owner entry (to be completed by Owner) | Status |
|------|-------------|-----------------------------------------|--------|
| Admin role definition | `OWNER` is the highest-authority role; all roles per `docs/ADMIN_OPERATIONS_WORKFLOW.md` §1 | Policy defined in §4.1 | **DEFINED (policy)** |
| Staging test admin identity | Named identity/email explicitly designated by Owner for Sprint 7 admin/MFA/RBAC validation only | — (not supplied) | **PENDING** |
| Staging test admin role | Least-privilege role sufficient for Sprint 7 tests (not production broader access) | — (not supplied) | **PENDING** |
| Production bootstrap owner (designation only) | Named Owner-designated initial production `OWNER` identity for later separate production bootstrap (not created in Sprint 7) | — (not supplied) | **PENDING** |
| Initial admin register / role mapping | Starting list of admin identities (if any beyond the above) and assigned roles per RBAC matrix | — (not supplied) | **PENDING** |
| Temporary credential handling plan | How staging test credentials will be delivered/rotated/revoked (secure channel, never repo/docs/chat) | — (not supplied) | **PENDING** |

### 4.3 RBAC least-privilege reference
Roles and boundaries are fixed by `docs/ADMIN_OPERATIONS_WORKFLOW.md` §1 and implemented in Sprint 7 as
`has_permission(action)` baseline (see Pre-Build §9.2):
- `OWNER` — **highest-authority role**: final authority for publish/approve, refunds above threshold, settings,
  user/role management, audit access, and Owner-gate approvals.
- `ADMIN` — operations manager: booking approve/reject/cancel, product edit/verify, availability, vouchers.
- `OPERATIONS` — daily booking/inventory ops: approve/reject bookings, availability, redeem vouchers, product edit/verify.
- `FINANCE` — payments/reconciliation/refunds within threshold; no product publish.
- `CONTENT` — product/FAQ/legal drafts and media; cannot verify operationally, approve/publish, or view PII/payments.
- `SUPPORT` — masked booking view, inquiries, resend voucher; no payment/refund/publish authority.
- No open admin registration; mandatory TOTP MFA for all roles; inactive admin denied immediately.
- Production admin accounts are **not created in Sprint 7**; only staging test admin (local-only synthetic user may
  be used locally per Pre-Build §9.3, not a real account). Never invent identities, emails, or privileges.

### 4.4 Owner action required
- [ ] Explicitly designate named staging test admin identity/email (via secure handoff, not in docs/chat) and
      least-privilege role (M26) — **PENDING**.
- [ ] Confirm `OWNER` role highest-authority boundaries (§4.1/§4.3).
- [ ] Confirm mandatory TOTP MFA requirement.
- [ ] Provide/confirm production bootstrap `OWNER` designation for later (designation only; no production
      provisioning/accounts now) — **PENDING**.
- [ ] Confirm role assignments follow `docs/ADMIN_OPERATIONS_WORKFLOW.md` least privilege.
- [ ] Confirm secure credential delivery/rotation/revocation plan (see Gate 3).
- [ ] Record explicit Owner approval decision (date + evidence reference).

### 4.5 Gate decision
- **Status**: `OPEN` — policy prepared; **actual account identity PENDING** (set to `APPROVED` only on explicit
  Owner confirmation of identities/roles; `BLOCKED` if identities/roles absent).
- **Approval date**: —
- **Evidence / decision reference**: M26 (Open — admin identity/role designation gate, `docs/DECISION_LOG.md` §5),
  D25 Owner Approved (Supabase Auth + TOTP MFA + RBAC + RLS), Pre-Build §9.3.
- **Dependency**: Independent Owner decision; required before creating any real admin account or testing MFA/RBAC
  on staging; staging access G3 coordinates with this identity.
- **GO / NO-GO**: **NO-GO** until APPROVED and named account identity designated; no accounts created while PENDING.

## 5. Gate 3 — Staging Access & Credential Plan

**Status: OPEN — access prerequisites defined; actual access verification PENDING; NOT APPROVED. Approval date: — (none).**

### 5.1 Access prerequisites (prepared; not provisioned/verified)
1. **G1 final Free Tier service setup approval** (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free;
   target Rp0) must be explicitly granted before any account/project creation.
2. **Owner/Architect account ownership** confirmed for Supabase staging organization/project, Cloudflare staging
   Pages project, and GitHub repository/CI secrets scope.
3. **G2/M26 staging test admin identity designated** by Owner (actual identity **PENDING**) with least-privilege role.
4. **Environment separation**: separate staging vs production projects/organizations/keys; no production credentials
   or data in staging/local/CI; production provisioning excluded from Sprint 7.
5. **Staging protection**: Cloudflare Access/password + `noindex`, non-public; no public preview/soft launch.
6. **Secure credential handoff channel** approved by Owner/Architect (e.g., password manager or secret-sharing
   mechanism); scope-determined credentials provided out-of-band only.
7. **No secrets in chat/docs/repo**: never request secrets in chat, never paste secrets in docs/commits/tickets/
   logs/evidence, never commit `.env`/credential files; `.env.example` placeholders only; `.env.local` gitignored.
8. **No infrastructure provisioning in PLAN MODE**: no accounts/projects/resources created until final setup
   approval, G3 approval, and G4 BUILD MODE authorization.

### 5.2 Required accounts and access (status PENDING)
| Resource | Environment | Access owner/need | Status |
|----------|-------------|-------------------|--------|
| Supabase staging project (Singapore, Free Tier) | Staging only | Owner/Architect account admin; implementation agent receives only scoped project URL/anon key/server key via approved secure handoff | **PENDING** — not created/verified; requires final service setup approval |
| Cloudflare staging Pages project (Free Tier) + staging domain/preview | Staging only | Owner account admin; deployment access scoped to staging project | **PENDING** — not created/verified; requires final service setup approval |
| Cloudflare Access / staging protection (password/access policy) | Staging | Owner/Architect administers; test access issued separately | **PENDING** — not configured/verified |
| GitHub repository/CI secrets (if needed for staging checks) | CI/staging | Scoped repository secrets; no production credentials | **PENDING** — not created/verified |
| Staging test admin identity (Auth) | Staging | Per Gate 2/M26 designation | **PENDING (M26)** — identity not designated |
| Environment separation verification | Staging vs production | Confirm separate projects/keys; no production credentials in staging/local/CI | **PENDING** — not verified (no environments exist) |

### 5.3 Secure credential handoff & environment separation rules
- Staging and production resources/keys are **completely separated**; **no production credentials** in local,
  staging, CI, repository, documentation, or chat.
- **Never request secrets in chat, commit secrets, or store secrets in documentation.** Credentials are delivered
  only through an Owner/Architect-approved **secure channel** (e.g., password manager or secret-sharing mechanism
  approved by Owner); never pasted into docs, commits, tickets, or conversation logs.
- Implementation agent reports which variables are required (names only) and receives values out-of-band from
  Owner/Architect; values are never printed in evidence/logs/screenshots.
- No credential handling occurs in PLAN MODE; **actual access verification is PENDING** — no accounts or projects
  have been created and no access has been granted or tested.
- Rotation/revocation procedure must be documented in `SPRINT7_SETUP_GUIDE.md` (planned Sprint 7 deliverable under
  `docs/`, not yet created) during Sprint 7; staging test credentials rotated/revoked before later release.
- Staging is protected (Cloudflare Access/password), `noindex`, non-public, with no public preview/soft launch.
- Production provisioning, credentials, cutover, deployment remain **explicitly excluded** from Sprint 7.
- **No infrastructure provisioning, account creation, or resource creation occurs in PLAN MODE.**

### 5.4 Owner action required
- [ ] Confirm Owner/Architect account ownership for Supabase Free staging + Cloudflare Pages Free staging project
      (after explicit final Free Tier service setup approval) — **PENDING**.
- [ ] Approve the secure credential handoff channel (not chat/docs) and who holds admin vs scoped access — **PENDING**.
- [ ] Confirm staging/production environment separation (separate projects/keys; no production credentials) — **PENDING**.
- [ ] Confirm staging protection method (Cloudflare Access/password) and access list — **PENDING**.
- [ ] Confirm actual access verification after provisioning (to be performed only post-approval in BUILD MODE) — **PENDING**.
- [ ] Record explicit Owner approval decision (date + evidence reference).

### 5.5 Gate decision
- **Status**: `OPEN` — access prerequisites/secure handoff rules defined; **actual access verification PENDING**
  (set to `APPROVED` only when plan and secure handover are confirmed and access verified; `BLOCKED` if accounts/
  access cannot be provided — in that case Sprint 7 staging-dependent items remain blocked and must be reported).
- **Approval date**: —
- **Evidence / decision reference**: Pre-Build §5 G-7, §7; `docs/SECURITY_STANDARDS.md` §7; `docs/TECHNICAL_ARCHITECTURE.md` §4.1.
- **Dependency**: Hosted staging provisioning depends on final Free Tier service setup approval (G1) and this G3 plan; staging admin identity depends on G2/M26. No paid plan may be purchased.
- **GO / NO-GO**: **NO-GO** until APPROVED and actual access verification complete (after authorized provisioning) or explicitly documented blocked fallback accepted by Owner.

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
| G1 / M31 | **APPROVED — FREE-TIER-FIRST strategy**; **final service setup PENDING**; paid upgrades **NOT approved** | — (directive ref. recorded; no calendar date recorded) | Owner directive BGO-S7-FREE-TIER-BASELINE-01; `docs/SPRINT7_FREE_TIER_BASELINE.md` | Baseline Supabase Free Singapore + Cloudflare Pages Free + GitHub Free; target Rp0; no billing/paid add-ons/automatic upgrade; final service setup needs explicit Owner approval (PENDING) |
| G2 / M26 | **OPEN** — policy prepared; actual account identity **PENDING** | — | — | Owner role highest authority; explicit identity designation + TOTP MFA required; never invent email/create accounts |
| G3 Staging access | **OPEN** — prerequisites defined; actual access verification **PENDING** | — | — | Free Tier staging accounts/access + secure handoff (never secrets in chat/repo) pending; env separation required; no provisioning |
| G4 BUILD MODE | **OPEN** | — | — | NOT AUTHORIZED; separate explicit Owner approval required |

**Overall Sprint 7 pre-BUILD-MODE determination:** **NO-GO** (G1 strategy approved; final service setup PENDING +
G2/G3/G4 OPEN — updated only when all approvals are explicitly recorded).

## 8. Constraints Reminder (PLAN MODE)

- Documentation changes only; **no application code, dependency changes, infrastructure provisioning, account
  creation, credential handling, migrations, merge, or deployment**.
- **No secrets or real admin identities** are stored in this document or repository; no secrets may be requested in
  chat or committed to Git; no accounts may be created.
- Production provisioning remains excluded from Sprint 7 and requires separate Owner authorization.
- Follow `AGENTS.md` and the approved architecture decisions in `docs/DECISION_LOG.md`; do not overwrite or
  reinterpret Owner decisions.
- **Never request secrets in chat, commit secrets, or provision infrastructure.**
- BUILD MODE remains **NOT AUTHORIZED** until Gate 4 is explicitly approved by the Owner.

## 9. Cross-References

- `docs/DECISION_LOG.md` — D20/D21/D25/D30/D34 Owner Approved (§4a); M31 FREE-TIER-FIRST strategy approved / final service setup PENDING (§5); pending decisions (§4b); M26 Open with identity PENDING
- `docs/SPRINT7_FREE_TIER_BASELINE.md` — Free Tier limits (target Rp0), backup/availability constraints, upgrade triggers and Owner-approval upgrade process; final setup approval PENDING
- `docs/SPRINT7_PREBUILD_PACKAGE.md` — Sprint 7 gates (§5), environment/secrets (§7), bootstrap (§9.3), execution protocol (§17), authorization status (§20)
- `docs/SPRINT_PLAN.md` — Sprint 7 scope and roadmap gates
- `docs/TECHNICAL_ARCHITECTURE.md` — approved baseline vs pending decisions/gates/scope (§4.1)
- `docs/SECURITY_STANDARDS.md` — secrets, authentication, environment rules
- `docs/ADMIN_OPERATIONS_WORKFLOW.md` — RBAC roles and least privilege
- `docs/MISSING_INFO_ASSUMPTIONS.md` — M26/M31 status
- `AGENTS.md` — approval gates and prohibited actions
