# LOCAL BRIDGE / MCP READINESS

**Purpose:** Evaluate current repository readiness for a secure Local Bridge / MCP Server and propose an architecture and staged plan.

---

## A. Current Readiness

| Capability | Current State | Evidence | Ready? |
|------------|---------------|----------|--------|
| Existing task registry | No | No task JSON files | No |
| Existing workflow engine | No | No task lifecycle implementation | No |
| Persistent state | No | No `.ai-eos/state/` | No |
| OpenCode execution adapter | Partial | OpenCode `worktree_create`, `worktree_list`, `worktree_remove`, `session.*` tools exist; no wrapper for task dispatch | Partial |
| MCP interface | No | `opencode mcp list` → "No MCP servers configured" | No |
| Authentication and client authorization | No | Local API requires auth; no MCP client config | No |
| Scope validation | No | No allowed/prohibited file checks | No |
| Workspace isolation | Partial | Worktrees isolate Git branches but not filesystem/process security | Partial |
| Task lifecycle | No | No state machine implementation | No |
| Logs and evidence | No | No execution logs or artifact store | No |
| Cancellation and timeout | No | No bounded execution wrapper | No |
| Retry and recovery | No | No checkpoint or recovery scripts | No |
| Independent QA | Generic | `docs/QA_CHECKLIST.md` only | No |
| Owner approval enforcement | No | No `owner_approved` flag or audit entry | No |
| Integration and Git gates | No | No merge gate scripts | No |

**Overall readiness:** LOW.

---

## B. Reuse vs New Implementation

| Capability | Reuse (yes/no) | Reuse Rationale |
|------------|----------------|-----------------|
| Worktree creation via `tools.opencode.worktree_create` | YES | Already available; no duplicate system needed |
| OpenCode session tools (`session.*`) | YES | Already available; can be wrapped |
| Model list via `tools.opencode.models` | YES | Already available for agent identification |
| Task state persistence | NO | Must be implemented in `.ai-eos/state/tasks/` |
| File‑scope enforcement | NO | Must be implemented via pre‑commit/dispatch checks |
| Verification scripts | NO | Must be implemented (build/tsc/eslint wrappers) |
| Audit log | NO | Must be created |
| Owner‑approval recording | NO | Must be created |

---

## C. Proposed Bridge Architecture

```
External AI Orchestrator (ChatGPT)
    │  HTTPS (loopback only) + JWT auth, rate limit, 30s timeout
    ▼
+------------------------------------------+
|  MCP Bridge Server (FastAPI/Node)        |
|  - JWT verification                      |
|  - Rate limiting per API key (60/min)   |
|  - JSON Schema validation for inputs    |
|  - Audit log entry per request          |
|  - Tool dispatch: ai_eos_status,          |
|    ai_eos_create_task, ai_eos_dispatch_task, |
|    ai_eos_get_task, ai_eos_get_logs,     |
|    ai_eos_cancel_task, ai_eos_run_qa,   |
|    ai_eos_approve_gate (Owner only)      |
+----------+-----------------------------+
           │   least‑privilege RPC
           ▼
+------------------------------------------+
|  AI‑EOS Orchestrator (in‑process)        |
|  - Task schema validation                |
|  - State persistence (.ai-eos/state/)   |
|  - File‑scope enforcement                |
|  - Self‑verification execution           |
|  - Independent QA gate                 |
|  - Owner‑approval recording            |
+----------+-----------------------------+
           │   wrapper calls
           ▼
+------------------------------------------+
|  OpenCode Runtime (v2.6.6, local API)    |
|  - worktree_create, session tools       |
|  - Bounded execution (timeout, cancel) |
+----------+-----------------------------+
           │   task‑bound worktree
           ▼
+------------------------------------------+
|  Task Worktree (disposable)             |
|  - Branch per task, allowed/prohibited files |
+----------+-----------------------------+
```

**Security Boundary:**  
- Bridge binds to `127.0.0.1` by default; no public exposure.  
- JWT auth; least‑privilege scopes per tool.  
- Path canonicalisation; reject traversal.  
- Worktrees are not a security sandbox; procedural enforcement is required.  
- Audit log with SHA‑256 chaining; secret redaction.  

---

## D. Staged Implementation Plan

| Phase | Goal | Deliverable | Owner Decision Required |
|-------|------|-------------|-------------------------|
| Phase 0 | Audit (already done) | This document | None |
| Phase 1 | MCP Foundation | Minimal MCP server with stdio transport; JWT auth; request validation; audit log entry | **YES** – bridge deployment authorization |
| Phase 2 | AI‑EOS Task Integration | Task schema (`ai_eos_create_task`), persistent state, ownership registry | **YES** – Phase 1A plan approval (already delivered) |
| Phase 3 | OpenCode Execution Adapter | Wrapper for worktree creation, dispatch, log capture, bounded execution | **YES** – Phase 2 completion; no new Owner decision (uses existing OpenCode) |
| Phase 4 | Verification & QA | Self‑verify script (build/tsc/eslint/file‑scope), independent QA checklist, QA pass/fail evidence | **YES** – QA enforcement design |
| Phase 5 | End‑to‑End Validation | Automated tests for all acceptance criteria in isolated worktree | **YES** – Owner sign‑off before production‑adjacent use |

**Required Owner Decisions:**  
1. Approve MCP Bridge deployment (Phase 1).  
2. Approve Phase 1A plan (task schema, state tracking, worktree isolation, verification gates, risk register).  
3. Approve security controls (path validation, secret redaction, audit log design).  
4. Approve PWA scope decision (G14).  
5. Approve security risk acceptance (GHFA‑j687‑52p2‑xcff).  

**Blocking status:** All required Owner decisions are pending. No implementation may begin without them.

---  

*End of LOCAL BRIDGE MCP READINESS.*