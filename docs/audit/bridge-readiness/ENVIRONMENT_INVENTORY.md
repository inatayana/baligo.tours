# ENVIRONMENT_INVENTORY.md

**Repository:** D:\_Project\baligo.tours  
**Branch:** audit/full-repository-governance-2026-12-21  
**Git HEAD (post‑correction):** f72d65ccf017396e218507c140e552adeea2c21e  *(RECON-03 baseline snapshot; not the final report commit)*
**Pre‑correction Audit Commit:** 30dec380590a05e64f1e425cdd6cd022c6de717b
**Pre‑bridge‑readiness Correction Commit:** 0d3c5fe7bc30a07391cf4d3046129289625e9b3f
**Inspection Timestamp:** 2026-12-21 (UTC) *(RECON-03 baseline)*
**Inventory Scope:** Post‑correction as of RECON-03 baseline snapshot `f72d65ccf017396e218507c140e552adeea2c21e`; reflects all audit corrections under `docs/audit/` and `docs/audit/bridge-readiness/` made through that point.

## 1. OpenCode Environment

| Item | Value / Method |
|------|----------------|
| **Version** | `opencode v2.6.6` (local process) |
| **Installation method** | Command‑line client: `opencode <subcommand> [flags] [<directory>]` (e.g., `opencode run`, `opencode api`). Standalone private server via `--standalone` flag. |
| **CLI commands** | `opencode upgrade`, `update`, `uninstall`, `acp`, `api`, `debug`, `auth`, `mcp`, `logout`, `session`, `rename`, `prompt`, `run`, `mini`, `service`, `pair`, `reload`, `machine`. |
| **API / SDK** | RESTful HTTP at `http://127.0.0.1:28894/api` (authenticated). Tools exposed via `tools.opencode.<name>` functions (see below). No public SDK package. |
| **Existing MCP server configurations** | None. `opencode mcp list` returns *No MCP servers configured*. `tools.opencode.list_mcp_resources({})` returns empty array. |
| **Agents / commands / skills** | Available via `tools.opencode.session.*` (create, move, interrupt, prompt, rename). Skills/plugins listed in `tools.opencode.models` (search across all providers). Automation workflows exist through `.github/workflows/ci.yml` and CI triggers. |
| **Git version / repository status** | Current branch: `audit/full-repository-governance-2026-12-21`; `git rev-parse HEAD` → `f72d65ccf017396e218507c140e552adeea2c21e`. Remote: `https://github.com/inatayana/baligo.tours.git`. Working tree clean except untracked docx blueprint. |
| **Worktree support** | Yes. `tools.opencode.worktree_create({name})`, `worktree_list()`, `worktree_remove({directory, force})`. Branches added via `git worktree add <path> <branch>`. Isolation is Git‑level only; OS permissions shared. |
| **AI‑EOS orchestration components** | None found. Search for `ai_eos` returned zero matches. No existing task registry, state files, or AI‑EOS tool wrappers. |
| **Models available** | Many (e.g., `openrouter/openai/gpt-4o`, `openrouter/openai/gpt-6.1-sol`, `openrouter/openrouter/free`, `nvidia/nemotron-3-nano-omni...`). Free chat model `openrouter/free` is listed. Use `tools.opencode.models({query:"openrouter/free", provider:"openrouter"})` to retrieve details. |

---

## 2. MCP Component Assessment

### 2.1 Official GitHub Model Context Protocol (MCP) Server
- **Status:** Not installed locally. `opencode mcp list` reports **no MCP servers**.  
- **Supported toolsets:** GitHub’s MCP server is an external service; not part of OpenCode. No built‑in tool definitions.  
- **Permissions/read‑only/write:** Unclear; standard MCP servers expose read‑only APIs by default unless configured otherwise. No evidence of custom read‑only mode.  
- **Recommended toolsets:** None defined; would require building a minimal set matching the 8 required tools (`ai_eos_status`, `ai_eos_create_task`, …).

### 2.2 Filesystem MCP (Local Workspace Access)
- **Available?** Via `tools.opencode.worktree_create`, `worktree_list`, `worktree_remove`. These give Git‑level worktree isolation but **do not provide a full filesystem MCP** (no direct file‑system view, no path restriction enforcement).  
- **Security boundaries:** Worktrees share OS user permissions; no sandbox. Path traversal possible without wrapper logic. Mitigation: enforce allowlists (`allowed_files`) in the bridge before any file operation.

### 2.3 Git MCP
- **Tools:** `tools.opencode.worktree_create`, `worktree_list`, `worktree_remove`, `git rev-parse`, `git log`, `git diff`, `git checkout`, `git commit`, `git push`, `git pull`. All standard Git commands are accessible via the CLI and tools.  
- **Capabilities:** Full branch, commit, diff, status, merge (via worktree), worktree creation, removal. No native MCP “status” object, but equivalent via CLI.

### 2.4 OpenCode Adapter
- **Availability:** Wrappers exist conceptually via `tools.opencode.session.*` and `tools.opencode.worktree_create`. No ready‑made adapter script.  
- **Execution control:** Can invoke `npm run build`, `npx tsc --noEmit`, `npx eslint src`, and call `tools.opencode.worktree_create` inside a disposable worktree.  
- **Limitations:** No unrestricted shell execution; cannot execute arbitrary commands supplied by an external model. Network is localhost only.  
- **Feasibility:** High — leverages existing CLI and toolset; requires thin Python/Node wrapper scripts to orchestrate tasks, capture logs, and enforce scopes.

### 2.5 Reusable Components
- **Worktree creation & branching** (`tools.opencode.worktree_create`, `git worktree add`).  
- **Session management** (`session.create`, `session.prompt`, `session.interrupt`, `session.move`, `session.rename`).  
- **Model lookup** (`tools.opencode.models`).  
- **List resources** (`tools.opencode.list_mcp_resources`).  
- **Tool contracts** (see later sections).  
- **No duplication**: No separate MCP server or filesystem MCP layer is being introduced; reuse existing OpenCode capabilities where appropriate.

---

## 3. Integration Requirements (ChatGPT → Bridge → OpenCode → Agents)

### 3.1 Communication Flow
```
ChatGPT (external, e.g., browser tab)
   │  HTTPS, JWT Bearer token, rate‑limited (60 req/min), 30s timeout
   ▼
+------------------------------------------+
| Secure Local Bridge / MCP Server         |
| • Exposes 8 AI‑EOS tools via JSON‑RPC/stdio |
| • Authenticates ChatGPT via JWT            |
| • Validates request schemas                |
| • Logs every request to .ai-eos/audit/log.jsonl |
| • Rate limits per key                      |
+----------+-----------------------------+
           │   least‑privilege RPC
           ▼
+------------------------------------------+
| AI‑EOS Orchestrator (in‑process)          |
| • Task schema validation                   |
| • Persistent state (.ai-eos/state/tasks/) |
| • File‑scope enforcement (allowed/prohibited) |
| • Self‑verification (build, tsc, eslint, lint) |
| • Independent QA gate                       |
| • Owner‑approval recording                 |
+----------+-----------------------------+
           │   wrapper calls
           ▼
+------------------------------------------+
| OpenCode Runtime (v2.6.6, 127.0.0.1:28894) |
| • worktree_create, session tools          |
| • Models search                            |
+----------+-----------------------------+
           │   task‑bound worktree
           ▼
+------------------------------------------+
| Disposable Worktree (git worktree)        |
| • Branch feature/s3-task-001-search-pill  |
+----------+-----------------------------+
```

### 3.2 ChatGPT Connectivity Model
- **Assumption:** ChatGPT operates as an external orchestrator (browser‑based or API client) and does **not** have direct localhost/stdin access from its runtime environment.
- **Connectivity Requirement:** Any Bridge must be reachable via a configured transport (e.g., internal network tunnel, VPN, or a dedicated gateway). The Bridge cannot rely on browser‑based ChatGPT reaching `127.0.0.1` directly.
- **JWT Auth Flow (planned):**
  1. ChatGPT obtains a short‑lived JWT from its own auth service (not from OpenCode).
  2. JWT includes `scope: ["ai_eos.status", "ai_eos.create_task", ...]` and `exp` (expiry, e.g., 15 min).
  3. Bridge validates JWT signature against the OpenCode session public key.
  2. Bridge checks that requested scopes are a subset of the JWT's `scope` array.
  3. On revocation, the Bridge maintains a revocation list (in‑memory or Redis) and rejects requests with revoked tokens.
- **Unsupported assumptions marked:** 
  - Direct localhost connection from ChatGPT is **not supported** without a tunnel/proxy.
  - Token issuance by OpenCode is **not implemented** – the Bridge would need its own auth service.
- **Conclusion:** A controlled transport (internal network, VPN, or gateway) is required for ChatGPT‑to‑Bridge communication.


### 3.3 GitHub ↔ Local Repository ↔ OpenCode Linkage
- **GitHub** holds the project repo (`baligo.tours`), branches, commits, and PRs.  
- **OpenCode** runs locally on the machine, provides the agent runtime, sessions, and tool calls.  
- **Bridge** sits between them: receives requests from ChatGPT, validates, forwards to OpenCode worktree, captures results, writes audit log.  
- Data flow:  
  1. ChatGPT sends structured request (JWT) → Bridge.  
  2. Bridge authenticates, validates schema, enforces `allowed_files`/`prohibited_files`, then dispatches to OpenCode.  
  3. OpenCode creates/checkout worktree, runs `npm run build`, `tsc --noEmit`, `eslint src`, executes agent code inside worktree, produces artifacts.  
  4. Results (task ID, status, outputs, logs) sent back to Bridge → stored in `.ai-eos/state/tasks/<id>.json`, audit log.  
  5. Bridge updates state, triggers independent QA, waits for Owner approval, then merges to develop/main after approval.  

### 3.4 Security & Governance
- **Least‑privilege authentication:** JWT signed by OpenCode session; scope-limited to `ai_eos.*` tools.  
- **Repository & filesystem allowlists:** Pre‑commit hook rejects changes outside `allowed_files`; dispatch gate blocks prohibited files.  
- **Task isolation:** Each task gets a disposable worktree (`worktrees/s3-task-XXX-YYZ`); Git operations confined to worktree.  
- **Explicit Owner approval:** `ai_eos_approve_gate` endpoint records approval; integration blocked until record exists.  
- **Secret handling:** No secrets committed; `_headers` CSP ensures no inline scripts; logs redacted.  
- **Execution controls:** Timeout 30 s, retry limit, cancellation (`session.interrupt`), bounded cancellation.  
- **Traceability:** Every request logged to `.ai-eos/audit/log.jsonl` (append‑only, SHA‑256 chaining, secret redaction).  
- **Recovery:** Checkpoint files (`checkpoint-XXX.json`) store last known good state; on restart load state, recreate worktree from recorded branch, resume from checkpoint.  

---

## 4. Deliverables

1. `ENVIRONMENT_INVENTORY.md`
2. `MCP_CAPABILITY_MATRIX.md`
3. `OPENCODE_ADAPTER_FEASIBILITY.md`
4. `BRIDGE_ARCHITECTURE_OPTIONS.md`
5. `SECURITY_AND_GOVERNANCE_REVIEW.md`
6. `IMPLEMENTATION_RECOMMENDATION.md`

---

## 5. Strict Restrictions (Non‑Authorization)

- **Read‑only inspection** of all files.
- **Do not install/uninstall** tools or packages.
- **Do not modify** existing documentation, AGENTS.md, DECISION_LOG.md, sprint plans, or approved baselines.
- **Do not create or launch** an MCP server or bridge.
- **Do not change application source code.**
- **Do not start or authorize** any sprint or phase.
- **Do not implement** the Local Bridge or MCP server.
- **Do not deploy or merge** anything other than the corrected audit files.
- **Do not alter** production infrastructure or credentials.

---

## 6. Next Steps (Owner Decision Required)

1. Provide Product Owner sign‑off for Sprint 0 → Sprint 1 transition.
2. Approve AI‑EOS Phase 1 plan (10 deliverables, verification gates, risk register).
3. Authorize Local Bridge / MCP Server MVP (JWT auth, audit log, rate limiting).
4. Resolve cross‑document conflicts (category count, AI‑EOS scope, PWA scope).
5. Begin Phase 1A only after explicit approval.
6. Review and approve remaining Owner decisions (M12, D19, D11, D13–D15, D16–D18, D19 comparison, etc.).

STOP. Awaiting Owner decision and Architect review.
