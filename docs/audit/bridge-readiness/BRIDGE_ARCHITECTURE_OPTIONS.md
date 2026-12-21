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
