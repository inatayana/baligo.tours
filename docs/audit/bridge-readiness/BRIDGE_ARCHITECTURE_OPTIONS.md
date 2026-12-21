# BRIDGE_ARCHITECTURE_OPTIONS.md

**Purpose:** Compare options for the secure Local Bridge / MCP Server.

## Option A: FastAPI / Node stdio MCP Bridge (Recommended)

**Architecture:** A local process (stdio or Unix domain socket) that exposes the 8 AI‑EOS tools to ChatGPT via MCP client.

**Pros**
- Uses standard MCP protocol; no HTTP exposure.
- Can bind to local stdio socket; no network exposure.
- Easier to enforce least‑privilege scopes.
- Supports JSON‑RPC tools/list and tools/call.

**Cons**
- Requires a new Python/Node package (fastapi/uvicorn or Express). Dependency installation required (not allowed in Sprint 0).
- Development needed before any implementation.

**Security Controls (per requirements)**
- JWT Bearer auth (scope‑restricted).
- Rate limiting (60 req/min per key).
- Request body size limit (64 KB).
- Timeout 30 s.
- Audit log (append‑only, SHA‑256 chained, redacted secrets).
- Path canonicalisation and `..` rejection.
- Allowed/prohibited file checks before any dispatch.

## Option B: HTTP Loopback Bridge (FastAPI on 127.0.0.1:8000)

**Architecture:** FastAPI server bound to loopback, exposed to ChatGPT via internal tunnel (if any).

**Pros**
- Familiar REST API; easier debugging.

**Cons**
- Exposes a TCP port; loopback only mitigates but still reachable by any local process.
- Must implement MCP tool contract (JSON‑RPC) manually if ChatGPT expects MCP.
- No stdio transport.

## Option C: No Bridge (Direct OpenCode API)

**Architecture:** ChatGPT calls the OpenCode local API at `127.0.0.1:28894` directly.

**Pros**
- No new infrastructure.

**Cons**
- OpenCode API is authenticated and has no task registry, persistent state, file‑scope enforcement, or audit log.
- Insufficient for the required capabilities (task creation, QA, Owner approval).
- Would expose unrestricted access to OpenCode tools, violating least‑privilege.

## Recommendation

**Option A (stdio MCP Bridge) is recommended.** It matches the requirement of an MCP server, provides secure local transport, and can be extended later to an HTTP interface if required by ChatGPT’s environment. Deployment should bind to a local Unix domain socket or `127.0.0.1:0`; no public network exposure.

---

## Integration with GitHub and Filesystem

- GitHub provides the repository (origin remote) for Git‑level operations (status, branch, commit, push).  
- The Bridge does not directly access GitHub; it interacts with the local repository at `D:\_Project\baligo.tours`.  
- Filesystem access is restricted to:
  - Repository source paths (allowed files).
  - `.ai-eos/` state directory.
  - Disposable worktrees under `worktrees/`.
- No direct access to arbitrary files or other system paths.

---

## Security Boundary Summary

- The Bridge must never expose unrestricted shell execution.
- Worktrees are not a security sandbox; procedural enforcement (allowed/prohibited files) is mandatory.
- All operations must go through validated JSON‑RPC tool calls; no arbitrary command execution from an external model.

## Execution Semantics (Separate Request vs Task Timeouts)

| Semantic | Definition | Evidence / Requirement |
|----------|------------|------------------------|
| **Request timeout** | Maximum time the Bridge waits for a response to a client request (e.g., `ai_eos_status`). | 30 s (configurable). |
| **Task execution timeout** | Maximum time for a dispatched task (e.g., `ai_eos_create_task`, agent run) to complete before failure. | 30 s per phase; overall task timeout configurable (e.g., 5 min). |
| **Cancellation** | Explicit termination of a running task via `tools.opencode.session.interrupt` or Bridge cancel API. | Must preserve task state and worktree changes; no data loss beyond checkpoint. |
| **Heartbeat** | Periodic keep‑alive from the Bridge to the client (e.g., every 10 s) to detect connectivity; used to abort requests exceeding the request timeout. | Recommended. |
| **Retry** | Bounded retries for transient failures (e.g., network jitter). | Maximum retry count configurable (e.g., 2); retries for read‑only queries only. |
| **Recovery** | After a crash or worktree loss, the Bridge reloads the latest state from `.ai-eos/state/tasks/<id>.json`, recreates the worktree from the recorded branch, and resumes from the last checkpoint. | Documented in Phase 1D. |

## Security Boundary of OpenCode Agents, Subprocesses, Git Worktrees, and the Bridge

- **OpenCode agents** run inside disposable worktrees but share OS user permissions; they are **not** OS‑level sandboxed.
- **Subprocesses** (build, tsc, eslint) run with the OS user permissions of the agent; path allowlists (`allowed_files`/`prohibited_files`) are enforced only procedurally (pre‑commit/dispatch checks).
- **Git worktrees** isolate Git operations (branch, commits) but do not restrict file system access outside the worktree.
- **The Bridge** is the only component that must enforce:
  - Path canonicalisation and `..` rejection.
  - Allowed/prohibited file checks before any dispatch.
  - Audit logging.
  - Least‑privilege scope validation for JWT tokens.
