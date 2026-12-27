# Agent Governance and Execution Framework — BaliGO

> EXEC-05 deliverable (2026-12-27); governance consistency remediation F-01..F-08 applied under EXEC-07 (2026-12-27), self-verified pending independent Owner-side audit. Normative execution framework for all human and AI agents working on BaliGO.
> Root `AGENTS.md` is the concise mandatory instruction file; this document defines the detailed procedures.
> Governance and documentation only. This framework does not approve any sprint, merge, deployment, GitHub setting change, or product feature. Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**, and Sprint 7 BUILD MODE remains **NOT AUTHORIZED** unless separately and explicitly approved by the Product Owner.

## Contents

- [A. Purpose, Scope, and Normative Language](#a-purpose-scope-and-normative-language)
- [B. Authority, Source Hierarchy, and Decision Classification](#b-authority-source-hierarchy-and-decision-classification)
- [C. Roles, Authority, and Separation of Duties](#c-roles-authority-and-separation-of-duties)
- [D. Mandatory Task Authorization Contract](#d-mandatory-task-authorization-contract)
- [E. Preflight, Scope Lock, and Branch Isolation](#e-preflight-scope-lock-and-branch-isolation)
- [F. Execution Discipline, Stop-Work, and Escalation](#f-execution-discipline-stop-work-and-escalation)
- [G. Verification, Evidence, and the Evidence Ledger](#g-verification-evidence-and-the-evidence-ledger)
- [H. Status and Acceptance Model](#h-status-and-acceptance-model)
- [I. Reporting and Handoff Contract](#i-reporting-and-handoff-contract)
- [J. GitHub Enforcement Roadmap](#j-github-enforcement-roadmap)
- [K. Exceptions, Review Cadence, and Continuous Improvement](#k-exceptions-review-cadence-and-continuous-improvement)

---

## A. Purpose, Scope, and Normative Language

### A.1 Purpose

This framework establishes minimum controls so that every change to the BaliGO repository is:

1. explicitly authorized by the correct authority;
2. based on a known commit and an isolated branch;
3. limited to a locked, reviewable scope;
4. verified with classified evidence rather than unsupported claims;
5. stopped and escalated when authority, scope, or facts are unclear; and
6. reported with an honest distinction between implementation, verification, sprint acceptance, and deployment.

It responds directly to the governance gaps recorded in `docs/GOVERNANCE_HARDENING_AUDIT.md` (EXEC-05). It does not replace the `docs/PRD.md` or `docs/PPS.md`; all product work remains traceable to those documents and the approved Product Owner decisions.

### A.2 Scope and Applicability

This framework applies to:

- every human or AI coding agent that edits repository files, commits, pushes, opens a pull request, changes CI, changes GitHub settings, or deploys;
- every task performed on `main`, `develop`, feature branches, execution branches, audit branches, or forks of BaliGO;
- read-only audits and reports when they are used as evidence for decisions.

This framework does not itself authorize any repository change. Authorization comes only from the Product Owner or an explicitly delegated authority through the Task Authorization Contract in Section D.

### A.3 Normative Language

- **MUST / MUST NOT** — mandatory control. A deviation is a scope or governance violation and must be reported.
- **SHOULD** — expected practice. A deviation requires a recorded reason and escalation where it affects safety, scope, or evidence.
- **MAY** — permitted only when within the authorized task scope.

### A.4 Relationship to Other Documents

| Document | Role |
|-----------|------|
| `AGENTS.md` | Concise root instruction file; mandatory entry point for agents. |
| `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md` | Detailed execution procedures, templates, and control definitions (this document). |
| `docs/GOVERNANCE_HARDENING_AUDIT.md` | Evidence-based audit of current repository/GitHub governance and baseline conflicts. |
| `docs/PRD.md`, `docs/PPS.md` | Authoritative product requirements and platform behavior; consultation mandatory before proposing product features. |
| `docs/DECISION_LOG.md` | Decision register; source of approved, superseded, and pending decisions, subject to the reconciliation caveats in the audit. |
| Locked baseline documents | `PRD`, `PPS`, `TECHNICAL_ARCHITECTURE`, design system/tokens, wireframes, component/content/acceptance/QA/sprint/standards documents listed in the baseline lock record. They must not be silently rewritten. |
| Explicit Product Owner task authorization | Current authority for a specific task; recorded in the task report and, where applicable, the decision/acceptance record. |

---

## B. Authority, Source Hierarchy, and Decision Classification

### B.1 Source Hierarchy

When instructions conflict, apply the following order and stop to escalate if the conflict is material:

1. **Explicit current Product Owner authorization for the task**, including recorded Owner-approved decisions and gate approvals that post-date the locked baseline.
2. **Approved decisions** in `docs/DECISION_LOG.md` and recorded Owner decision records (AD-* / D-*), preserving explicit supersession markers and pending status. A decision may be superseded only by an explicit Owner-approved decision or recorded Owner authorization that expressly identifies the superseded decision. Agents MUST NOT infer supersession, MUST preserve pending decisions, and MUST escalate material conflicts.
3. **Locked baseline documents** (product, platform, architecture, design, security, SEO, accessibility, acceptance, QA, sprint plan) to the extent they do not conflict with a later explicit Owner decision.
4. **Root `AGENTS.md`** and this framework.
5. **The authorized Task Authorization Contract** for the current task.
6. **Existing repository implementation** (code, configuration, CI) — evidence of what exists, never proof of approval or acceptance.
7. **Assumptions, proposals, agent reports, and unmerged branch content** — never authoritative unless explicitly approved.

If an agent cannot determine which source governs, or if a locked baseline conflicts with a later Owner decision without a recorded reconciliation, the agent MUST stop and escalate. An agent MUST NOT resolve a governance conflict by assumption or by silently editing a locked baseline.

### B.2 Traceability to Product Requirements

Governance documents do not create product requirements. Before proposing or implementing any product feature, an agent MUST consult `docs/PRD.md` and `docs/PPS.md` and cite applicable IDs (`PRD-FR-xxx`, `PRD-NFR-xxx`, `PRD-BR-xxx`, `PPS-MOD-xxx`, `PPS-UI-xxx`, `PPS-PWA-xxx`, etc.) in the proposal or task report. Any conflict with approved decisions (AD-1..AD-12, D16..D19, and recorded later Owner decisions where applicable) MUST be escalated rather than resolved by assumption.

### B.3 Separate Governance Layers (Do Not Conflate)

Every status report MUST keep these four layers distinct:

| Layer | Meaning | Current BaliGO examples (as of 2026-12-27) | Authoritative source | What it does NOT prove |
|-------|---------|--------------------------------------------|----------------------|------------------------|
| **Approved / pending decisions** | What the Owner has decided, superseded, or left open | AD-1..AD-12 (AD-10 = eight categories), D16..D18 approved; D19 pending on `main` (unmerged feature branch records "Cloudflare retained (recommended), Owner acknowledgment requested"—not final without an Owner record); later AD-13..AD-21 and D20/D21/D25/D30/D34 recorded on the unmerged feature branch; D22/D23/D24/D26–D29/D31–D33/D35 pending; M26/G3/G4 open | `docs/DECISION_LOG.md` and recorded Owner directives, with audit caveats | That anything has been implemented, merged, verified, or accepted |
| **Technology baseline** | Approved stack and hosting/orientation | Astro + React + TypeScript + Tailwind CSS (AD-6); Cloudflare Pages baseline (AD-7); static-first islands baseline (AD-8); PWA requirement (AD-11); WCAG 2.2 AA (D16) | Locked baseline + approved decisions | That the current repository uses a coherent or working version set, or that the target architecture is reconciled |
| **Target architecture** | Designed future/complete system described by product and architecture documents | `main` baseline describes a static pre-launch marketing site with AD-9 exclusions; unmerged feature branch records full-platform target under AD-20 (Supabase PostgreSQL/Auth/Storage, Astro Hybrid on Cloudflare Pages, booking/payment/admin/e-voucher), with paid/PITR recovery not achieved on Free and production gates open | PRD/PPS/TECHNICAL_ARCHITECTURE and related design docs; conflict register in audit | That the target is implemented, provisioned, or authorized for build/deployment |
| **Actual implementation** | What exists in the repository and on GitHub at a specific commit | `main` at `6cd9fce` contains documentation plus a minimal Astro scaffold (3 routes; component source exists, but only `Header` and `Footer` are imported and rendered through `DefaultLayout` on actual routes; other components are not present on routes and behavior is untested; no PWA/SW/manifest, no `about`/`contact`/`faq`/legal/404 routes) and failing main CI; `feature/sprint3-core-ui-navigation` is 25 commits ahead and unmerged/unaccepted; GitHub records no deployments or environments and its Pages API returns 404, while Cloudflare Pages configuration and external DNS are not verified | Git tree, commit SHAs, CI runs, GitHub API | That a feature is approved, accepted, deployed, or production-ready |

### B.4 Current Baseline Reconciliation Notice

The audit records material contradictions on `main` and between `main` and `feature/sprint3-core-ui-navigation`, including:

- AD-10 taxonomy drift (eight vs nine categories) across locked documents;
- stale Sprint 0 / "no code" / "M12 open" / "Git not initialized" statements;
- documented branch-protection claims contradicted by verified GitHub settings (no protected branches, no rulesets);
- static MVP exclusions on `main` versus later recorded Owner full-platform decisions on the unmerged feature branch;
- unmerged branch status claims versus unchecked/unverified QA items.

These conflicts are documented in `docs/GOVERNANCE_HARDENING_AUDIT.md` and require Product Owner decisions. Until reconciled, agents MUST treat the audit as the conflict register, MUST NOT silently rewrite locked baseline documents, and MUST NOT use the feature branch's implementation as evidence of acceptance.

---

## C. Roles, Authority, and Separation of Duties

### C.1 Roles

| Role | Authority | Must NOT do without separate explicit authorization |
|------|-----------|------------------------------------------------------|
| **Product Owner (Owner)** | Highest authority. Owns product vision, scope, priority, decisions, risk acceptance, budgets/paid services, and sprint/phase acceptance. Designates admin identities and authorizes production. | Delegate final acceptance of a sprint to an agent; bypass legal/business facts with invented data; treat an agent claim as acceptance. |
| **Architect** | Maintains technical architecture; evaluates feasibility, risk, and traceability; reviews technical plans and deliverables; records trade-offs and recommendations; escalates conflicts. | Approve product scope, business policy, paid billing, or final sprint acceptance on behalf of the Owner. |
| **Coding Agent (Implementer)** | Executes only the authorized Task Authorization Contract; writes scoped changes; runs authorized checks; produces evidence ledger and report. | Expand scope; change locked baselines; merge into `main`/`develop` or other shared integration branches; force-push; rewrite shared Git history; delete shared or task branches; change repository protection, rulesets, security settings, secrets, or environments; self-accept a sprint; fabricate facts or verification. Create/modify PRs, deploy, install dependencies, or alter CI only with separate explicit TAC authorization for that exact action. |
| **Verifier / Reviewer** | Independently checks changes against the contract and acceptance criteria; validates evidence classification; records findings. May be a separate agent, a human reviewer, or an independent checkout/CI run. | Implement the same change and then self-certify acceptance as the only verifier; mark sprint accepted. |
| **Repository Maintainer / GitHub Admin** | Owner or explicitly designated repository maintainer. Applies authorized repository protection, rulesets, security settings, secrets, environments, and integrations only through a separately authorized procedure. | Change protection/security settings or deploy without a separately authorized task and Owner approval. |
| **Release Authority** | Product Owner + Architect jointly authorize production deployment after launch gates. | Treat CI success, local preview, or merged code as deployment authorization. |

### C.2 Action Authority Matrix

| Action | Product Owner | Architect | Coding Agent | Verifier | Separate explicit authorization required? |
|--------|---------------|-----------|--------------|----------|-------------------------------------------|
| Record/change an AD or D decision | Approve | Recommend | Propose/record only if instructed | Review | Yes for new/changed decisions |
| Approve a Task Authorization Contract | Authorize | Co-authorize technical scope where delegated | Execute | — | Yes for task start |
| Edit repository files in task scope | May | May | Only within locked scope | No edits unless tasked | Yes via TAC |
| Commit on dedicated task branch | May | May | Only if TAC permits commit | No | Yes via TAC |
| Push task branch | May | May | Only if TAC permits push | No | Yes via TAC |
| Open/modify/close a pull request | Approve | Review | Only if TAC explicitly permits | Review | Yes, explicit PR permission |
| Merge to `main`/`develop` or any other shared integration branch | Approve; Owner or designated maintainer executes | Review | **No — absolute** | No | Yes — separate merge authorization; Coding Agent prohibited |
| Change CI workflows, dependencies, or lockfiles | Approve | Review | Only if TAC explicitly includes | Verify | Yes |
| Change GitHub protections/rulesets/security settings/secrets/environments | Approve; Owner or designated maintainer executes | Review | **No — absolute** | Verify | Yes — separate settings procedure; Coding Agent prohibited |
| Deploy preview/staging/production | Approve (production with Architect) | Production co-authority | **No** unless explicit deployment task | Verify | Yes, separate deployment authorization |
| Accept/reject a sprint | **Sole authority** | Advise | **No** | Provide evidence | Owner record required |
| Delete shared/task branches; force-push; rewrite shared Git history | Approve; Owner or designated maintainer executes | Review | **No — absolute** | — | Yes — separate procedure; Coding Agent prohibited |

**Absolute Coding Agent prohibitions:** Regardless of a TAC that generally authorizes repository writes, commits, or pushes, a Coding Agent MUST NOT merge into `main`, `develop`, or any other shared integration branch; force-push; rewrite shared Git history; delete shared or task branches; or change repository protection, rulesets, security settings, secrets, or environments. These actions are reserved to the Product Owner or an explicitly designated repository maintainer and require a separately authorized procedure.

### C.3 Separation of Duties

- The implementer MUST NOT be the sole authority for acceptance. A coding agent's "complete" report is an implementation result, not sprint acceptance.
- Independent verification SHOULD use a fresh checkout, exact commit SHA, CI run, or separate reviewer. Where the same agent re-runs checks, the report MUST state that it is self-verification and what independence is missing.
- The Product Owner may accept a sprint only after a recorded acceptance review with the evidence ledger attached.

---

## D. Mandatory Task Authorization Contract

### D.1 Core Rule

No agent may modify repository files, commit, push, open a pull request, alter CI/dependencies, change GitHub settings, or deploy without an explicit Task Authorization Contract (TAC). Read-only questions and analysis do not require a write TAC, but MUST NOT create edits, commits, branches, or external changes.

If a request is ambiguous, missing authority, conflicts with approved decisions, requests a prohibited action, or cannot be verified, the agent MUST default to read-only analysis, ask for clarification, or stop and escalate. Silence is not authorization.

### D.2 Required Contract Fields

Every repo-modifying task MUST record the following in the task plan/report (a concise filled contract is acceptable for small tasks):

| Field | Requirement |
|-------|-------------|
| `Task ID / title` | Unique, traceable label (e.g., `EXEC-05`, `BGO-S7-...`). |
| `Requester / authority` | Product Owner or explicitly delegated authority; evidence of authorization (message/directive/decision record). |
| `Date` | Authorization/execution date. |
| `Authorization level` | `READ ONLY`, `PLAN ONLY`, `DOCS/GOVERNANCE ONLY`, `BUILD`, or `RELEASE` (most restrictive applicable; default is read-only). |
| `Baseline` | Exact repository, branch, and 40-character commit SHA. |
| `Task branch` | Dedicated branch name and whether creating/pushing it is authorized. |
| `Goal / deliverables` | Concrete, reviewable outputs. |
| `In scope` | Explicit allowed paths, files, commands, and actions. |
| `Out of scope / exclusions` | Explicitly forbidden files, actions, environments, and outcomes. |
| `Allowed Git/external actions` | Whether commit, push, PR creation/modification, settings changes, deployment, or dependency installation are authorized. Absent permission = not authorized. A TAC never authorizes a Coding Agent to merge into shared integration branches, force-push, rewrite shared history, delete shared/task branches, or change repository protection/rulesets/security settings/secrets/environments (see §C.2). |
| `Acceptance criteria` | Measurable criteria for this task (not automatic sprint acceptance). |
| `Verification required` | Commands, checks, independent verification, and evidence classification required. |
| `Stop conditions` | Task-specific triggers in addition to Section F. |
| `Owner decisions / pending inputs` | Decisions needed before or during work; must not be assumed. |
| `Reporting requirements` | Required final report format and acceptance-state declaration. |

### D.3 Authorization Levels

- **`READ ONLY`** — inspect files, Git, GitHub, and docs; no writes or external mutations.
- **`PLAN ONLY`** — produce plans/proposals; no implementation.
- **`DOCS/GOVERNANCE ONLY`** — edit only authorized documentation/governance files; no application source, dependency, lockfile, CI workflow, or settings changes.
- **`BUILD`** — implement authorized product/technical scope after all gates and decisions for that scope are approved.
- **`RELEASE`** — separately authorized deployment/production action after launch gates.

An agent MUST NOT upgrade its own authorization level based on an ambiguous phrase such as "finish the sprint" or "make it ready" if that would cross into merge, deployment, settings, paid services, or sprint acceptance.

### D.4 Contract Rejection and Deferral

An agent MUST reject or defer a task when:

- the baseline SHA is unknown or the working tree contains unexplained changes;
- the request requires a prohibited action or conflicts with an approved/locked decision;
- the requested paths/actions are not identified for a write task;
- the task depends on a pending decision, missing information, gate, or unverified assumption;
- the agent cannot run required verification or cannot access a required system;
- the task would require self-acceptance or self-approval reserved for the Owner.

The response MUST state what is missing, what read-only work was done, and the minimum decision/authorization needed to proceed.

---

## E. Preflight, Scope Lock, and Branch Isolation

### E.1 Preflight Checklist

Before the first edit, the agent MUST:

1. Run and record:
   - `git status --short --branch`
   - `git rev-parse HEAD`
   - `git branch --show-current`
   - `git log -5 --oneline --decorate`
   - remote/branch state if push or PR is authorized (`git ls-remote`, `gh` read-only API as applicable).
2. Compare `HEAD` and current branch to the TAC baseline. If different, STOP.
3. Identify and preserve pre-existing untracked/modified files. Never discard, stash, overwrite, or clean user work unless the TAC explicitly authorizes and the Owner confirms.
4. Read `AGENTS.md`, this framework, `docs/PRD.md`, `docs/PPS.md`, `docs/DECISION_LOG.md`, the acceptance criteria, relevant architecture/security/design docs, and the audit conflict register for applicable conflicts.
5. Verify applicable decisions, gates, pending items, and missing information. Do not assume pending decisions.
6. For GitHub-affecting tasks, check current actual GitHub state (read-only) and record it with evidence classification. Do not rely on stale documentation claims.
7. Confirm tools/runtime available and required checks runnable within authorization.
8. Create the task branch from the exact baseline if branch creation is authorized and a new branch is required. Verify ancestry and name.
9. Write down the TAC and scope-lock allowlist before editing.

### E.2 Scope Lock

Once the TAC is recorded, the agent MUST create a path/action allowlist and treat it as locked. Example:

- **Allowed writes:** explicitly listed files/directories.
- **Forbidden unless explicitly added by approved change control:** all other repository files, generated artifacts, lockfiles, CI workflows, source code, GitHub settings, secrets, branches, PRs, deployments.

Rules:

- Make the smallest coherent change needed for the task.
- Do not opportunistically fix unrelated defects discovered during the task; record them as findings/backlog items for Owner prioritization.
- Do not reformat or rewrite unrelated files.
- Do not modify locked baseline documents unless the TAC explicitly includes Owner-approved remediation and states which changes are approved.
- Do not stage or commit unrelated untracked files. Stage only explicit authorized paths.

### E.3 Change Control

Any need to expand or alter scope MUST trigger a Change Request before the change:

1. Describe the new requirement/risk and why it was not anticipated.
2. List exact additional paths/actions and impact on decisions/baseline.
3. State whether it changes acceptance criteria, security, cost, or schedule.
4. Stop work pending approval from the same authority that approved the TAC (or higher).
5. If approved, append the approval, date, and new allowlist to the task record before editing.

Urgent or unclear changes follow Section F stop-work rather than being implemented informally.

### E.4 Branch Isolation

- Every repo-modifying task MUST use a dedicated branch created from the TAC baseline unless the task is read-only or the Owner explicitly authorizes another mechanism.
- Agents MUST NOT commit directly to `main` or `develop`.
- Branch names SHOULD be descriptive and role-prefixed (`feature/...`, `fix/...`, `docs/...`, `audit/...`, `exec/...`) and MUST NOT reuse or overwrite another unmerged task branch without authorization.
- Agents MUST verify the branch parent/ancestry before committing. A branch name alone does not prove it is based on `main`.
- Coding Agents MUST NOT merge into `main`, `develop`, or any other shared integration branch; force-push; rewrite shared Git history; delete shared or task branches; or change repository protection, rulesets, security settings, secrets, or environments. A TAC authorizing repository writes, branch creation, commits, pushes, or a pull request does not authorize these actions. They are reserved to the Product Owner or an explicitly designated repository maintainer through separately authorized procedures.
- Commits SHOULD be atomic and use Conventional Commit format where applicable; commit messages MUST accurately describe the change.
- Push only when the TAC permits it; verify the remote branch SHA after push.
- Do not open, modify, or close a pull request unless the TAC explicitly permits that exact PR action for that PR. Merging is governed by the absolute Coding Agent prohibition above.

---

## F. Execution Discipline, Stop-Work, and Escalation

### F.1 Execution Rules

- Follow approved standards, design tokens, accessibility (WCAG 2.2 AA / D16), security, SEO, and technical corrections (Rule 13).
- Never invent business, legal, supplier, operational, contact, pricing, licensing, insurance, trademark, or customer-promise facts.
- Label proposals, assumptions, unverified claims, and pending decisions explicitly.
- Do not convert proposals to approved decisions, or non-functional controls to completed features.
- Do not store secrets, credentials, tokens, or personal data in files, logs, commits, or reports. Never request secrets in chat; use approved secure channels only when separately authorized.
- Preserve traceability: cite PRD/PPS IDs and decisions in proposals/reports where applicable.
- Prefer available dedicated tools over destructive shell operations; do not use commands that delete/reset unrelated work.
- If dependencies are not installed or tools are unavailable, report the limitation; do not install packages without explicit authorization.

### F.2 Mandatory Stop-Work Triggers

An agent MUST stop editing and escalate when any of the following occurs:

1. Working tree contains unexpected changes or the branch/HEAD no longer matches the authorized baseline.
2. The request conflicts with approved decisions, locked baseline, or the TAC exclusions.
3. A needed change falls outside the scope lock or requires a new Owner decision.
4. A required decision, missing information item, gate, or approval is pending/unclear.
5. A required test/check fails and fixing it would exceed scope or is not authorized.
6. Verification cannot be performed or evidence is insufficient to support a claim.
7. Sensitive data, secrets, credentials, or personal information is encountered.
8. A destructive or irreversible action (force-push, history rewrite, branch deletion, settings change, production deploy) would be required.
9. Remote divergence, merge conflict, or environment failure prevents safe completion.
10. A prior report or document is found to contain a material false/misleading claim or unsupported acceptance status.
11. Repeated tool/model failure risks corrupting files or losing work.
12. The agent is asked to self-accept a sprint, self-approve a decision reserved to the Owner, or mark work complete without evidence.

### F.3 Escalation Protocol

On stop-work:

1. Stop editing; do not attempt to "fix" governance ambiguity by assumption.
2. Leave the working tree in a safe, inspectable state; do not discard existing work.
3. Record:
   - current branch and commit SHA;
   - what was attempted and what files changed (if any);
   - the exact trigger and evidence;
   - options/consequences and a recommendation (clearly labeled as recommendation);
   - the minimum Owner/Architect decision needed to resume.
4. Mark task/sprint status `BLOCKED` or `ESCALATED` in the report.
5. Do not proceed to adjacent work, next sprint, merge, deployment, or cleanup automatically.

---

## G. Verification, Evidence, and the Evidence Ledger

### G.1 Evidence Classification

Every material claim in an agent report MUST be classified as one of:

| Class | Definition | Example | Required handling |
|-------|------------|---------|-------------------|
| **Directly verified** | Observed in this task by an executed command, direct file inspection, or directly observed API response with exact SHA/context. An API response directly proves what the API returned; it does not independently reproduce a result reported by an external service. | `git rev-parse HEAD`; reading a file; `gh api` response payload (observation of the API response, not independent proof of an external CI result); running `git diff --check`. | State command/source and result; reproducible where possible; do not use direct API observation to upgrade a tool-reported result. |
| **Tool-reported** | Result reported by an external tool/service that the agent did not independently reproduce, even where the status/URL is retrieved through a directly observed API/CLI response. | GitHub Actions run conclusion/URL; third-party validator result; Lighthouse artifact. | Identify tool, run ID/URL, commit SHA; state that API/CLI observation was direct but the underlying result is tool-reported; do not label the result Directly verified. |
| **Agent-reported** | A prior or current agent's claim/report without independent reproduction. | PR body claiming local checks passed; prior QA checklist entries. | Attribute to source; do not upgrade to independently verified without reproducing the check. |
| **Inferred** | A conclusion reasoned from other evidence. | "Because the feature branch is unmerged and the QA items are unverified, Sprint 3 acceptance is unsupported." | Label as inferred; state premises. |
| **Not verified** | Cannot be confirmed from available evidence. | Real-device behavior, screen-reader audit, production DNS, external Cloudflare Pages configuration. | State explicitly as not verified; never imply pass. |

Local PASS, CI PASS, and acceptance are different things. A green CI run on a branch proves only that workflow result for that commit; it does not prove sprint acceptance, merged state, deployment, or production readiness.

### G.2 Minimum Verification Requirements

Before declaring an authorized task complete, the agent MUST:

1. Re-read every modified file in full (not only the diff) and inspect the final diff.
2. Run `git diff --check` (or equivalent) for whitespace/conflict markers.
3. Verify changed-file list against the scope lock; no unintended files/staged artifacts.
4. Verify local Markdown links and cross-references in changed docs if docs are in scope.
5. Run available authorized lint/typecheck/build/tests that are applicable and authorized; if unavailable or failing, record exactly why and do not claim pass.
6. For CI-related claims, verify exact SHA/run ID/result; never cite a different branch's run as main-branch proof.
7. Verify approved-decision consistency (e.g., AD-10 eight categories; AD-1..AD-12 preserved; no silent change to locked decisions).
8. Record limitations and unverified items explicitly.
9. Obtain independent verification where required by the TAC or acceptance gate; otherwise state self-verification limitation.

### G.3 Evidence Ledger Template

Every task report MUST include an evidence ledger. Where a task is read-only audit only, a findings evidence ledger is sufficient. Example columns:

| Evidence ID | Claim / criterion | Evidence class | Source / command / URL | Commit SHA / environment | Observed result | Verifier / date | Limitations / status |
|-------------|-------------------|----------------|------------------------|--------------------------|-----------------|-----------------|----------------------|
| E-01 | Branch based on exact baseline | Directly verified | `git merge-base` / `git rev-parse` | `main` + task branch SHA | `PASS` / `FAIL` | Agent / 2026-12-27 | — |
| E-02 | CI result | Tool-reported (API response directly observed) | GitHub Actions run URL / run ID retrieved via GitHub API | Exact head SHA | `success` / `failure` | Agent / 2026-12-27 | Underlying CI result is tool-reported; API observation is direct; not an independent rebuild |
| E-03 | Local build | Agent-reported | PR body | Branch SHA | `PASS` | Prior agent | Not reproduced in this task |

Rules for the ledger:

- Use exact IDs/SHAs/URLs; no vague "tests passed".
- Record failures as well as passes.
- Separate evidence for each criterion; do not generalize one check to unrelated criteria.
- Mark "N/A" only with a reason.
- Keep raw evidence available where possible (command output summary, file paths, run IDs).
- Do not edit historical evidence to make it pass; append corrections/supersessions.

### G.4 Finding Severity Classification

Every audit, review, or verification finding MUST use exactly one severity from the following scale and MUST explain its impact:

| Severity | Definition | Required handling |
|----------|------------|-------------------|
| **Critical** | Control absence or direct contradiction enabling unauthorized/unreviewed changes to the baseline, or an immediate safety/security risk. | Immediate Owner decision/remediation; adoption blocker where adoption is in scope. |
| **High** | Material false status/scope/decision claim, failing gate, or serious governance defect likely to cause wrong work, unsafe merge, false acceptance, or significant loss of control. | Planned remediation before adoption or acceptance; adoption blocker where applicable. |
| **Medium** | Significant governance, documentation, or technical gap requiring planned remediation, with material but bounded impact. | Remediate or explicitly accept with rationale before closure. |
| **Low** | Limited-impact hygiene, quality, or consistency issue that does not materially weaken authority, safety, or acceptance controls. | Correct in normal documentation/engineering flow. |
| **Informational** | Observation or editorial improvement with no material governance, safety, or acceptance impact. | Optional follow-up; record for completeness. |

Findings MUST NOT use hybrid labels (for example, `Low/Medium`). Each finding MUST state its severity, impact/risk, expected requirement, observed condition, evidence classification, required correction or Owner decision, and whether it blocks adoption when an adoption decision is in scope.

---

## H. Status and Acceptance Model

### H.1 Non-Conflated Status Dimensions

Status MUST be reported across separate dimensions rather than a single ambiguous "done".

#### Execution lifecycle

`PLANNED` → `AUTHORIZED` → `IN PROGRESS` → `IMPLEMENTATION COMPLETE` → `VERIFIED` → `READY FOR ACCEPTANCE` → `SPRINT ACCEPTED` or `SPRINT REJECTED`

Side states allowed from any active state: `BLOCKED`, `ESCALATED`, `CANCELLED`, `SUPERSEDED`.

| Status | Meaning | Who can set / transition |
|--------|---------|--------------------------|
| `PLANNED` | Work identified/proposed; not authorized. No repo edits. | Requester/agent records plan. |
| `AUTHORIZED` | TAC approved with baseline, scope, exclusions, verification. | Product Owner or delegated authority. |
| `IN PROGRESS` | Preflight passed, scope locked, work underway. | Agent after authorization. |
| `BLOCKED` | Cannot proceed due to missing input/dependency/decision. | Agent or authority; requires escalation record. |
| `ESCALATED` | Conflict/stop-work requiring Owner/Architect decision. | Agent or authority. |
| `IMPLEMENTATION COMPLETE` | Authorized changes complete and committed/pushed as permitted; verification pending. | Implementer; includes evidence ledger draft. |
| `VERIFIED` | Required verification evidence complete with classifications and no unresolved failing criterion. | Implementer + independent verifier where required. |
| `READY FOR ACCEPTANCE` | Evidence ledger and handoff complete; awaiting Owner decision. | Agent/Verifier; does not imply acceptance. |
| `SPRINT ACCEPTED` | Product Owner formally accepts the sprint/phase against criteria and evidence. | **Product Owner only**, recorded with date/basis. |
| `SPRINT REJECTED` | Product Owner rejects acceptance; remediation items recorded. | **Product Owner only**, recorded with reasons. |
| `CANCELLED` / `SUPERSEDED` | Work stopped or replaced by an authorized later task/decision. | Authority; record reason and replacement. |

A task-level handoff may state `TASK COMPLETE` only when the authorized task scope and reporting/evidence requirements are satisfied. `TASK COMPLETE` does not equal `SPRINT ACCEPTED`, merged, or deployed.

#### Verification status

`NOT VERIFIED` / `PARTIALLY VERIFIED` / `VERIFIED` / `VERIFICATION FAILED` — always paired with evidence class and scope.

#### Review status

`NOT REVIEWED` / `REVIEWED — FINDINGS` / `REVIEWED — CLEAN` — independent review state. A draft PR with no review is `NOT REVIEWED`.

#### Deployment / environment status

`NOT DEPLOYED` / `PREVIEW OR STAGING` / `PRODUCTION APPROVED` / `PRODUCTION DEPLOYED` — separate from code/CI/acceptance. Never infer live deployment from a build artifact or a workflow file; conversely, absence of GitHub deployment records or a GitHub Pages endpoint does not prove external Cloudflare Pages configuration or external DNS does not exist.

### H.2 Acceptance Gate Rules

A sprint/phase may be marked `SPRINT ACCEPTED` only when:

1. The acceptance scope and criteria are recorded and authorized.
2. The exact commit SHA/evidence baseline is recorded.
3. Required task contracts were executed within scope or approved exceptions exist.
4. All mandatory criteria have classified evidence; failures/unverified items are disclosed and dispositioned by the Owner.
5. Required CI/review/security gates are satisfied or an explicit Owner-approved exception exists.
6. Open blockers/pending decisions affecting acceptance are resolved or explicitly accepted as non-blocking by the Owner.
7. The Product Owner's written acceptance (date, scope, conditions) is recorded.

No agent may mark `SPRINT ACCEPTED` or `SPRINT REJECTED`. CI success, local QA, a completed PR, or "all files modified" is necessary evidence at most, never acceptance.

### H.3 Acceptance Record Template

| Field | Content |
|-------|---------|
| Sprint / phase | e.g., Sprint 3 — Core UI & Navigation |
| Baseline / evidence SHA | Exact commit SHA(s) |
| Evidence ledger reference | Task/audit document and evidence IDs |
| Criteria result | Pass / fail / not verified per criterion |
| Conditions / exceptions | Any Owner-approved conditions or remediation items |
| Decision | `SPRINT ACCEPTED` or `SPRINT REJECTED` |
| Authority | Product Owner name/role |
| Date and record link | Decision/acceptance log entry |

### H.4 Current Status Snapshot (Informational, Not Acceptance)

- **EXEC-05 (this task):** authorized governance/documentation hardening only; see handoff report.
- **Sprint 3 — Core UI & Navigation:** **IN PROGRESS — NOT ACCEPTED**.
- **Sprint 4–6:** not accepted; do not treat unmerged feature-branch work or agent QA as accepted.
- **Sprint 7 BUILD MODE:** **NOT AUTHORIZED** per recorded gate G4; M26 and G3 remain open; production excluded.
- **Main branch:** `main` baseline CI is failing; GitHub records no deployments/environments and no GitHub Pages configuration (API 404), while Cloudflare Pages configuration and external DNS are not verified; there is no independently verified deployment and no verified branch protection.
- **Sprint acceptance authority:** Product Owner only.

---

## I. Reporting and Handoff Contract

### I.1 Mandatory Final Report Format

Every agent task report MUST include:

1. **Execution summary** — what was authorized, what was done, explicit outcome `TASK COMPLETE` / `TASK NOT COMPLETE` / `BLOCKED` / `ESCALATED`.
2. **Task Authorization Contract summary** — authority, baseline, branch, scope/exclusions, allowed actions.
3. **Exact files modified/created/deleted** — paths and change summary per file; confirm untouched forbidden paths.
4. **Decisions applied and any conflicts encountered** — including pending decisions not assumed.
5. **Branch / commits / push status** — branch name, baseline SHA, final SHA, compare/PR URL if applicable; whether PR/merge was not done.
6. **Evidence ledger** — claims, evidence class, source/command/URL, SHA/environment, result, limitations.
7. **Validation and verification results** — commands/checks run, pass/fail, unavailable checks, independent verification status.
8. **Unresolved items / Owner decisions required** — with explicit recommendation if appropriate.
9. **Scope violations or deviations** — state "None" explicitly if none; disclose any stop-work/exception.
10. **Status and readiness assessment** — task status, verification status, review status, sprint acceptance state, deployment status; no conflation.
11. **Next actions** — only those explicitly authorized; do not start them automatically.

### I.2 Handoff Discipline

- Do not claim actions (commit, push, PR, merge, deploy, settings change, verification) that were not performed and evidenced.
- Report failures and partial work honestly; never hide or relabel them.
- Leave the working tree with only authorized changes; do not leave stray temporary files.
- If pushing, verify remote branch SHA matches local final SHA.
- Do not automatically open PRs, deploy, accept sprints, or start follow-up tasks unless separately authorized. Coding Agents never merge shared integration branches (see §§C.2 and E.4).

### I.3 Example Completion Footer

`TASK COMPLETE — <Task ID>` or `TASK NOT COMPLETE — <Task ID>` must be explicit in the final report. For this framework's EXEC-05 application, see `docs/GOVERNANCE_HARDENING_AUDIT.md` and the execution handoff report.

---

## J. GitHub Enforcement Roadmap

### J.1 Verified Current State (2026-12-27) — Not Aspirational

The following repository/GitHub metadata is directly verified from GitHub API/`gh` responses during EXEC-05 and must not be described as enforced. CI run conclusions are Tool-reported (GitHub API response directly observed), not independently rebuilt:

| Control | Verified current state |
|---------|-------------------------|
| Repository visibility / default branch | Public; default `main`; viewer permission `ADMIN` (audit account) |
| Branch protection — `main` | `GET .../branches/main/protection` → HTTP 404 "Branch not protected" |
| Protected flags — sampled branches | `main`, `develop`, `feature/sprint3-core-ui-navigation`, R3 branch, audit branch → `protected: false` |
| Rulesets | `[]` (none) |
| Required checks | None enforced; `main` CI run `50707209401` failed at `npm ci` and PR #1 branch CI run `52044240492` succeeded once but is unmerged/draft — CI conclusions Tool-reported (GitHub API responses directly observed) |
| Pull requests | Only PR `#1` (Draft, R3 branch → `main`, open, no reviews/comments, `mergeable=MERGEABLE`, `mergeStateStatus=CLEAN`, `autoMergeRequest=null`); body still says Actions validation pending |
| GitHub environments | `total_count: 0` |
| GitHub deployment records / GitHub Pages configuration | GitHub `deployments: []`; GitHub Pages API HTTP 404. External Cloudflare Pages configuration and external DNS were not audited. |
| Repository merge settings | merge commit, squash, rebase allowed; `delete_branch_on_merge=false`; `allow_auto_merge=false` |
| Security features | secret scanning, push protection, non-provider patterns, validity checks, Dependabot security updates: disabled |
| Ownership/security/test files | No `.github/CODEOWNERS`, `.github/dependabot.yml`, `SECURITY.md`, test framework/config found |
| CI triggers | `push` to `main`; `pull_request` targeting `main`; single job with Node 20, `npm ci`, lint, `tsc --noEmit`, build |

### J.2 Target Control Set (Proposed — Requires Separate Owner Authorization)

The following is a roadmap. EXEC-05 does not change GitHub settings. Each item requires a separately authorized task (and Owner approval where noted).

| Priority | Control | Target | Purpose | Owner approval |
|----------|---------|--------|---------|----------------|
| P0 | Protect `main` | Require pull request before merge; at least 1 approval; dismiss stale approvals; require conversation resolution; require the verified actual GitHub Actions check context for the workflow (do not assume a combined string such as `CI / build`; confirm the check-run/job name from GitHub API/check run before configuration); block force pushes and deletions; enforce for admins; no bypass except documented Owner emergency | Prevent unreviewed/broken direct changes | Yes |
| P0 | Protect `develop` or settle branch model | Either apply equivalent protection or formally retire/align `develop`; currently 1 commit behind `main` and unprotected | Remove ambiguous integration branch | Yes |
| P0 | Fix baseline CI path | Owner or designated maintainer merges an approved R3 fix or equivalent under separate authorization so `main` is green; only then require the verified check context | Make required status meaningful | Yes (merge/CI) |
| P1 | Enable secret/security controls | Secret scanning + push protection + non-provider patterns + validity checks; Dependabot alerts/security updates and dependency update policy; `SECURITY.md` | Detect leaked credentials/dependencies | Yes for repo settings/security policy |
| P1 | CODEOWNERS / review ownership | Add `.github/CODEOWNERS` for governance, workflows, architecture, locked docs, source areas as agreed | Route required reviews to owners | Yes (ownership model) |
| P1 | Environments and deployment gates | Create `staging` (restricted secrets, reviewers) and `production` (required Owner + Architect reviewers, branch restricted to `main` or release ref, no auto-deploy); connect Pages/Cloudflare only after hosting decision | Prevent unauthorized deployment | Yes (settings/deploy/hosting) |
| P1 | Pull request discipline | PR template requiring Task ID, baseline, scope, exclusions, evidence ledger, verification, acceptance state, and explicit non-claims; keep stale-body checks (update/close PR #1 by Owner decision) | Make PRs auditable | Yes for PR actions |
| P2 | CI hardening | Node runtime 24 or approved supported baseline; add explicit typecheck/test/docs checks; least-privilege `permissions`; concurrency cancel; pin actions or approved version policy; run on PRs to protected branches and main; no deploy jobs in CI without separate workflow authorization | Reliable quality gate | Yes for workflow/deps |
| P2 | Rulesets / config as code | Prefer repository rulesets or documented baseline settings; record verification commands; drift check cadence | Repeatable enforcement | Yes |
| P2 | Branch hygiene | Decide disposition of `exec/exec-03-ci-sprint3-remediation`, `develop`, `audit/...`, merged/unmerged branches; enforce `delete_branch_on_merge` if agreed; no deletion without Owner confirmation | Avoid misleading ancestry/stale work | Yes |
| P3 | Governance verification | Periodic read-only audit of GitHub API state vs this framework; update audit; train agents on new enforcement | Maintain trust | Owner/Architect review |

### J.3 Enforcement Activation Sequence

1. **Owner decides** canonical baseline/scope, PR #1 disposition, and settings authorization (separate from EXEC-05).
2. **Separate authorized task** configures GitHub protections/rulesets/environments/security features and records before/after API evidence. Before requiring any status check, verify the exact GitHub Actions check-run/job context from the actual workflow run; do not assume a combined name such as `CI / build`.
3. **Verify** enforcement by read-only API checks on all protected branches and required checks; record evidence class and limitations.
4. **Update documentation** only after verification; do not document planned controls as existing before they are configured and observed.
5. **Re-audit** at each sprint boundary or material governance change.

### J.4 Enforcement Status Rule

Until the configuration is applied and verified, all project docs and agent reports MUST describe branch protection, required checks, secret scanning, environments, and deployment gates as **not configured / not verified**, not as active controls. Historical statements in `docs/DEVELOPMENT_STANDARDS.md` and `docs/REPO_STRUCTURE.md` claiming protected branches/required PRs are contradictions recorded in the audit, not evidence of enforcement.

---

## K. Exceptions, Review Cadence, and Continuous Improvement

### K.1 Exceptions

- Only the Product Owner (or delegated authority for non-product controls) may grant a temporary exception to this framework, and only when recorded.
- An exception record MUST include: scope, reason, affected controls, compensating controls, expiration/review date, authority, and date.
- Agents MUST NOT self-grant exceptions, silently bypass protections, or treat an expired exception as active.
- Security, secrets, production, and sprint-acceptance controls MUST NOT be excepted by an agent.
- Exceptions are audit findings until closed and verified.

### K.2 Review Cadence

Review this framework and the governance audit:

- after any material Owner decision, baseline reconciliation, scope change, or incident;
- at each sprint boundary, acceptance decision, or release gate;
- whenever GitHub settings or CI enforcement change;
- at least periodically for drift between documented controls and actual repository/GitHub state.

### K.3 Continuous Improvement Rules

- Proposed framework changes require an Owner-approved documentation task; do not silently edit this document or root `AGENTS.md`.
- Keep historical decisions and superseded entries; mark supersession rather than deleting history.
- Add controls based on observed failures (for example, missed evidence, stale status, broken links, failed CI) with a verification method.
- Findings from the audit remain open until closed by evidence; documentation edits alone do not close enforcement findings.
- Maintain a single source of truth per governance domain; link rather than duplicate detailed procedures.

### K.4 Traceability and Related Records

| Record | Location |
|--------|----------|
| Root mandatory instructions | `AGENTS.md` |
| Detailed execution framework | `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md` |
| Governance audit and evidence ledger | `docs/GOVERNANCE_HARDENING_AUDIT.md` |
| Product requirements / platform behavior | `docs/PRD.md`, `docs/PPS.md` |
| Decisions and pending items | `docs/DECISION_LOG.md`, `docs/MISSING_INFO_ASSUMPTIONS.md` |
| Acceptance criteria / QA | `docs/ACCEPTANCE_CRITERIA.md`, `docs/QA_CHECKLIST.md` (subject to reconciliation) |
| Baseline lock and change control | `docs/BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md` |
| Repository status overview | `README.md` |

### K.5 Framework Decisions Requiring Owner Confirmation

- [ ] Adopt this framework as the normative agent execution standard for all future tasks.
- [ ] Reconcile main locked baseline with recorded later Owner decisions (AD-13..AD-21, D20+, etc.) and resolve the conflict inventory.
- [x] **EXEC-09 (2026-12-27) performed the documentation baseline reconciliation** (R-01..R-09): AD-20 recorded as governing platform scope superseding AD-9; AD-10 eight-category taxonomy canonical; D19 resolved (Cloudflare Pages retained; D21 Astro Hybrid direction recorded); R3 toolchain baseline (Astro 5.18.2, Node 24, aligned lockfile) recorded; D1/D3/D4/M12/D5/D9 dispositions recorded; governance framework adoption recorded in principle subject to independent verification. Reconciliation exists on dedicated branch `exec/exec-09-owner-decision-reconciliation-2026-12-27` and is **not merged to `main`**; merge requires separate Owner/authorized-maintainer action.
- [ ] Decide PR #1 disposition and authorize main CI recovery.
- [ ] Authorize a separate GitHub enforcement task using the roadmap in Section J.
- [ ] Define sprint acceptance record location and owner sign-off format.
- [ ] Confirm whether independent verifier must be a separate agent/human or whether fresh-checkout/CI evidence suffices for each task class.

---

*End of EXEC-05 governance framework. This document does not mark any sprint accepted, authorize any build/release, or change any GitHub setting. EXEC-09 reconciliation does not accept any sprint or authorize deployment/BUILD.*
