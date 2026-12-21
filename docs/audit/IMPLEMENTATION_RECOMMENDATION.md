# IMPLEMENTATION_RECOMMENDATION.md

**Purpose:** Concrete, evidence‑based implementation plan for the Secure Local Bridge / MCP Server (Phase 1A) and subsequent AI‑EOS task execution.

## 1. Phase Plan (Phased Implementation)

| Phase | Objective | Deliverables | Owner Decision Required |
|-------|-----------|--------------|------------------------|
| **Phase 1A – Foundation Setup** | Define Task Specification Template, persistent state schema, checkpoint mechanism, recovery playbook. | `task_spec_template.json`, `.ai-eos/state/tasks/*.json`, `checkpoint-*.json`, backup store, recovery script. | Coding Agent (planning only); Execution later by Owner‑approved agent. |
| **Phase 1B – Worktree Isolation & Ownership** | Create worktrees per task (`worktrees/s3-task-XXX-YYZ`), branch `feature/s3-task-XXX-YYZ`, allowed/prohibited files, ownership registry. | At least one test worktree; ownership matrix. | Coding Agent assigned to a test task; Architect verifies. |
| **Phase 1C – Verification Gates** | Self‑verify (build, tsc, eslint, file‑scope), independent QA checklist, owner approval gate. | Self‑verify script, QA checklist template, `run_qa` integration. | Coding Agent creates scripts; Architect runs QA. |
| **Phase 1D – State Tracking & Recovery** | Persistent `state.json` in each worktree root, backups, checksum validation, recovery procedures. | `state.json` schema, `backups/<id>-<ts>.json`, recovery playbook. | Coding Agent implements; Architect reviews. |
| **Phase 1E – End‑to‑End Validation** | Full lifecycle on a disposable test task: creation → worktree → self‑verify → QA → Owner approval → integration → closure; simulate crash/recovery. | Test task report, recovery evidence. | All phases complete before handoff. |

## 2. Detailed Steps

### Phase 1A — Foundation Setup
1. Create `task_spec_template.json` with all fields defined in Section 2 of the audit.
2. Verify OpenCode tools (`tools.opencode.worktree_create`, `session.*`, `models`).
3. No repo changes; create new file `docs/audit/task_spec_template.json`.
4. Record template location and validate against schema.
5. Obtain Owner approval for Phase 1A scope and acceptance criteria (10 deliverables).
6. Commit template file; no push yet (documentation-only).

### Phase 1B — Worktree Isolation & Ownership
1. For each approved task, run:
   ```
   tools.opencode.worktree_create({name:"s3-task-001-search-pill"})
   git worktree add <path> feature/s3-task-001-search-pill
   ```
2. Branch name convention: `feature/s3-task-<nnn>-<slug>`.  
3. Define `allowed_files` / `prohibited_files` arrays; implement pre‑commit check:
   ```bash
   git diff --name-only | grep -vxFf <allowed_files_list>
   git diff --name-only | grep -xFf <prohibited_files_list>
   ```
4. Assign primary owner (`primary_owner`) and record in `ownership.json`.
5. Create `state.json` skeleton at `<worktree_root>/state.json`:
   ```json
   {
     "task_id":"S3-TASK-001",
     "status":"assigned",
     ...
   }
   ```
6. Commit worktree setup; no production commit.

### Phase 1C — Verification Gates
1. Write self‑verify script (`scripts/self_verify.sh`):
   - Run `npm run build`
   - Run `npx tsc --noEmit`
   - Run `npx eslint src`
   - File‑scope check via `git diff --name-only`.
2. Write QA checklist (`qa_checklist.json`) covering touch targets, safe areas, responsive behavior.
3. Implement `ai_eos_run_qa` wrapper that calls QA checklist and records result.
4. Integrate `ai_eos_approve_gate` endpoint so integration is blocked until `owner_approved=true`.

### Phase 1D — State Tracking & Backup
1. Create directory `.ai-eos/state/tasks/` and `.ai-eos/state/backups/`.
2. Implement `state.json` update protocol (temp file + SHA‑256 hash, atomic rename, backup copy).
3. Add `checkpoint-*.json` creation before major changes.
4. Validate integrity on restart: recompute SHA‑256 excluding `state_hash`.

### Phase 1E — End‑to‑End Validation
1. Deploy a disposable test task (e.g., “Create README documenting AI‑EOS status”).
2. Execute full cycle through bridge → OpenCode → verification → QA → Owner approval → integration.
3. Simulate crash mid‑task: interrupt session, recreate worktree from recorded branch, reload state, resume from checkpoint.
4. Produce test report and recovery evidence.

---

## 3. Security Controls (All Phases)
- **Authentication:** JWT Bearer token issued by OpenCode session; scopes limited to `ai_eos.*` tools.
- **Rate limiting:** 60 requests/minute per key, burst 10.
- **Timeout:** 30 s per request; retry limit configurable.
- **Path canonicalisation:** Use `path.resolve()`; reject components starting with `..`.
- **Secret handling:** No secrets committed; environment variables injected at runtime; logs redacted.
- **Audit log:** Append‑only `log.jsonl` entries chained by SHA‑256; secret redaction applied.
- **File‑scope enforcement:** Pre‑commit/dispatch checks reject prohibited files.
- **Worktree isolation:** Git‑level isolation; OS shared; procedural enforcement required.
- **No SSR or user input into `define:vars`.**

---

## 4. Verification Requirements (Pre‑Completion)

Before declaring any work complete:

- Re‑read every modified file.
- Confirm AD‑1…AD‑12 remain consistent.
- Confirm cross‑references, IDs, section links.
- Run Markdown/link/documentation checks.
- Evidence‑based reporting only; no unsupported claims.
- Independent verification of test results.

---

## 5. Next Actions (Owner Decision Needed)

1. **Owner sign‑off** for Phase 1A scope and 15 acceptance criteria.
2. Begin Phase 1A after explicit approval.
3. Subsequent phases contingent on Phase 1A completion.
4. Sprint 3 authorization contingent on Phase 1 verification and Owner sign‑off.
5. Security risk GHFA‑j687‑52p2‑xcff deferred pending separate decision.

STOP. Awaiting Owner approval for Phase 1A implementation.
