# SECURITY AND GOVERNANCE REVIEW

**Purpose:** Assess least‑privilege authentication, repository/filesystem allowlists, task isolation, explicit Owner approval before protected operations, secret handling, execution logging and traceability, cancellation/recovery.

## 1. Least-Privilege Authentication

| Requirement | Current State | Evidence / Gap |
|-------------|---------------|----------------|
| JWT Bearer token from OpenCode session | **Exists** – `opencode api get /api/info` returns version & pid; unauthenticated calls return `_tag: UnauthorizedError`. | API requires auth header. |
| Scope restriction to AI‑EOS tools (`ai_eos.*`) | **Not implemented yet** – no tool scopes defined in bridge. | To be added via MCP server config or middleware. |
| Rate limiting per key (60 req/min) | **Not implemented** – would need wrapper logic. | Recommended in Architecture Options §4. |
| Timeout (30 s) | **Not implemented** – default command timeout unknown. | Must be coded in wrapper scripts. |
| Cancellation (bounded) | **Supported** – `tools.opencode.session.interrupt({sessionID})`. | Available but must be invoked correctly. |

### 1.5 JWT Authentication Details (Planned – Not Implemented)

| Item | Detail | Status / Assumption |
|------|--------|---------------------|
| **JWT issuer** | Planned Bridge auth service (separate from OpenCode). OpenCode itself does not issue JWTs for AI‑EOS tools today. | Unsupported assumption until Bridge auth service is built. |
| **Authentication flow** | ChatGPT obtains short‑lived JWT from its own auth service; Bridge validates JWT signature against OpenCode session public key; Bridge checks requested scopes ⊆ JWT `scope` array. | Planned; not coded. |
| **Token expiry** | Planned default 15 min; refresh via refresh token flow. | Not implemented. |
| **Scope validation** | Bridge enforces that each requested scope is a subset of the JWT `scope` array (e.g., `ai_eos.status`, `ai_eos.create_task`). | Not implemented. |
| **Revocation** | Planned in‑memory revocation list on Bridge; requests with revoked tokens rejected. | Not implemented. |
| **Credential handling** | No credentials stored by Bridge; tokens not written to logs; secrets redacted in audit log. | Not implemented. |

**Unsupported assumption marked:** Direct JWT issuance by OpenCode session is not available today; the Bridge would need its own auth service to issue/validate JWTs. This is flagged as a pending Owner decision.

## 2. Repository & Filesystem Allowlists

| Requirement | Current State | Evidence / Gap |
|-------------|---------------|----------------|
| Allowed files only for tasks | **Not enforced** – no pre‑commit/dispatch check. | Would require script: `git diff --name-only \| grep -vxFf <allowed_files>`. |
| Prohibited files never modified | **Not enforced** – any change to prohibited file is possible. | Same as above. |
| Path traversal prevention | **Not built‑in** – worktrees share OS permissions. | Mitigation: canonicalise paths with `path.resolve`, reject components starting with `..`. |
| No access outside repo root | **Partial** – worktree path is under repo root; no external mounts. | Git worktree restricts to repo root; additional checks needed. |
| Secret redaction in logs | **Not implemented** – logs capture raw output. | Bridge must redact tokens, passwords, env vars before writing audit log. |
| Audit log immutability | **Not implemented** – plain append‑only file. | Need SHA‑256 chaining and write‑only mode after creation. |

## 3. Task Isolation

- Each task gets a disposable worktree (`worktrees/s3-task-XXX-YYZ`).  
- Branch created via `feature/s3-task-XXX-YYZ`.  
- All Git operations confined to the worktree; changes visible only inside it.  
- Worktrees are **not** security sandboxes (shared OS user). Procedural enforcement required (file‑scope, ownership registry).

## 4. Explicit Owner Approval Before Protected Operations

| Operation | Required Approval | Mechanism |
|-----------|------------------|-----------|
| Creating a task (via `ai_eos_create_task`) | Owner sign‑off on scope, risk classification, acceptance criteria | `ai_eos_approve_gate` endpoint records flag; integration blocked until record exists. |
| Dispatching an authorized task | Owner approval of gate pass (self‑verify + QA) | Integration merge blocked if `owner_approved=false`. |
| Integrating into develop/main | Owner approval after self‑verify, independent QA, and verification gates | Gate script checks `state.json.owner_approved === true`. |
| Production deployment | Separate decision (explicitly NOT authorized by this plan) | Deployment blocked until Owner explicitly authorizes. |

### 4.1 Owner Approval Record Design

An auditable Owner approval record binds each protected operation to:
- **Task ID** – unique identifier (`S3-TASK-001`, etc.).
- **Scope** – description of work and risk classification.
- **Target Commit SHA** – commit SHA at which integration is merged (e.g., `30dec38…`).
- **Verification Results** – build, `tsc --noEmit`, `eslint src`, self‑verify status, QA PASS/FAIL evidence.
- **Approver** – name and role of the approving owner.
- **Timestamp** – ISO‑8601 date/time of approval.
- **Protected Operation Flag** – boolean; `true` for creating, dispatching, or integrating into develop/main; `false` otherwise.

The record must be written via the `ai_eos_approve_gate` endpoint and checked in state files (`state.json.owner_approved === true`) before any merge to main/develop.

## 5. Secret Handling

- No secrets committed to repo.
- Environment variables injected at runtime only (e.g., via `.env.example`).
- Bridge does not store keys; uses short‑lived JWT signed by OpenCode session.
- Log entries redacted for any token, password, or credential value.

## 6. Execution Logging & Traceability

- Every request logged to `.ai-eos/audit/log.jsonl`.
- Append‑only, each line includes timestamp, request_id, chatgpt_token_hash, endpoint, status, task_id, state_before/after, worktree_path, owner_approval_flag.
- Chains: each entry's hash chained to previous entry’s hash (SHA‑256).
- Redaction applied before write.

## 7. Cancellation & Failure Recovery

- Session interruption (`session.interrupt`) can abort long‑running agent runs.
- Timeout 30 s; retry limited (configurable).
- On failure: revert to last checkpoint file (`checkpoint-XXX.json`), restore state, resume from branch recorded in `state.json`.
- Worktree recovery: if worktree missing, recreate via `tools.opencode.worktree_create` using stored branch and worktree_path.

---

## 8. Summary Checklist

- [ ] JWT auth & scope validation implemented.
- [ ] Rate limiting (60/min) per key.
- [ ] Request size limit (64 KB).
- [ ] Timeout 30 s, retry limit.
- [ ] Audit log written to `.ai-eos/audit/log.jsonl` (append‑only, SHA‑256 chain).
- [ ] Secret redaction in logs.
- [ ] File‑scope enforcement (`allowed_files`/`prohibited_files`) checked before dispatch.
- [ ] Owner‑approval flag recorded and auditable.
- [ ] Independent QA checklist integrated; QA PASS/FAIL evidence stored.
- [ ] No unrestricted shell execution; only fixed commands allowed.
- [ ] Worktrees isolated but not sandboxed; procedural enforcement documented.
- [ ] No production deployment or infrastructure changes without separate Owner authorization.

---

*End of SECURITY_AND_GOVERNANCE_REVIEW.md.*