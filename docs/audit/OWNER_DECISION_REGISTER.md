# OWNER DECISION REGISTER

**Purpose:** Record every decision that must be made by the Product Owner (or CEO) for AI‑EOS Phase 1 and beyond, with evidence and reason.

---

## A. Decision List (Owner Approval Checklist)

| # | Decision | Description | Required Evidence | Status |
|---|----------|-------------|-------------------|--------|
| 1 | **Sprint 0 → Sprint 1 transition** | Authorize moving from documentation‑only BUILD to application development. | `SPRINT_0_SIGN_OFF_PACKAGE.md`, `SPRINT_0_CLOSURE_REPORT.md`; Owner sign‑off in `DECISION_LOG.md`. | PENDING |
| 2 | **AI‑EOS Phase 1 plan approval** | Approve Task Specification Template, state schema, worktree isolation, verification gates, risk register, failure recovery, phased roadmap. | Deliverables: `task_spec_template.json`, `.ai-eos/state/tasks/*.json`, checkpoints, 15 acceptance criteria. | PENDING |
| 3 | **Task Specification Template** | Define required fields for task JSON (`task_id`, `sprint`, `objective`, `primary_owner`, `scope`, etc.). | Template file `task_spec_template.json`; field validation script. | PENDING |
| 4 | **Worktree Isolation Design** | Naming convention, mapping, allowed/prohibited files, ownership matrix. | `worktrees/s3-task-001-search-pill`, branch `feature/s3-task-001-search-pill`, `ownership.json`. | PENDING |
| 5 | **Independent Verification Gates design** | Self‑verify, independent QA, owner approval gates, responsibilities, evidence, pass/fail conditions. | Scripts for self‑verify, QA checklist template, gate logic. | PENDING |
| 6 | **Execution State Tracking & Recovery** | `state.json` schema, checkpoint mechanism, backup store, recovery playbook. | `state.json` template, `checkpoint-*.json`, backups dir. | PENDING |
| 7 | **Failure Recovery Procedures** | Crash/restart, incomplete task, worktree corruption, merge conflict, failed verification, lost context, uncommitted changes. | Playbook steps, `recovery_status`, `checkpoint_timestamp`. | PENDING |
| 8 | **End‑to‑End Validation (Phase 1E)** | Full lifecycle test on a disposable test task; simulate crash and recovery. | Test report, recovery evidence. | PENDING |
| 9 | **Local Bridge / MCP Server deployment** | Deploy minimal MCP server exposing the 8 tools, JWT auth, rate limiting, audit log. | Bridge code, Dockerfile optional, config. | PENDING (requires bridge authorization) |
|10 | **Security Risk Acceptance (GHFA‑j687‑52p2‑xcff)** | Deferral of GHFA advisory; mitigation via strict CSP, static-only output, no SSR. | Security standards doc, risk register entry. | PENDING (deferred) |
|11 | **Dependency Upgrade Path (Astro 6.1.6 + Tailwind)** | Plan upgrade when compatible Tailwind version available; do NOT auto‑upgrade now. | Remediation path document. | PENDING (future sprint) |
|12 | **PWA Implementation Scope** | Decide whether to implement PWA service worker, manifest, offline fallback in Phase 1A or later. | PWA spec, test results. | PENDING |
|13 | **Owner‑approval recording mechanism** | How JWT scopes map to `owner_approved` flag; immutable record. | Endpoint `ai_eos_approve_gate`, audit log entry. | PENDING |
|14 | **Audit Log Policy** | Append‑only `log.jsonl`, SHA‑256 chaining, secret redaction, write‑only mode. | Audit log creation script. | PENDING |

---

## B. Decision Evidence Files

| Decision # | Evidence File(s) |
|------------|------------------|
| 1 | `SPRINT_0_SIGN_OFF_PACKAGE.md`, `SPRINT_0_CLOSURE_REPORT.md`, `DECISION_LOG.md` |
| 2 | `task_spec_template.json` (not yet created), `.ai-eos/state/tasks/S3-TASK-001.json` (not yet created) |
| 3 | Same as above |
| 4 | Worktree creation scripts, `ownership.json` draft |
| 5 | Self‑verify script, QA checklist template, gate logic |
| 6 | `state.json` template, `checkpoint-*.json` procedure |
| 7 | Recovery playbook, `recovery_status` field |
| 8 | Test task report, crash simulation logs |
| 9 | Bridge implementation plan, Dockerfile |
|10 | `SECURITY_STANDARDS.md`, GHFA advisory reference |
|11 | Dependency upgrade analysis |
|12 | PWA scope decision memo |
|13 | `ai_eos_approve_gate` endpoint design |
|14 | Audit log design doc |

---

## C. Current Status

- All decisions listed are **PENDING** – none have been recorded as approved.
- The only **ACCEPTED** decisions are those already reflected in `AGENTS.md` and `DECISION_LOG.md` (AD‑1‑12, D16‑D19).
- No new decisions exist for Phase 1A, Local Bridge, security risk, dependency upgrade, PWA, or audit infrastructure.

---

*End of OWNER DECISION REGISTER.*