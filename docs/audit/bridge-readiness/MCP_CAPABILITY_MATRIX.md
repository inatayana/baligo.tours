# MCP_CAPABILITY_MATRIX.md

**Purpose:** Assess MCP (Model‑Context‑Protocol) capabilities that are available locally versus those that would require an external server.

### Feasibility Rating Definitions
- **Technical Feasibility:** The capability can be realized using existing OpenCode tools with thin wrapper scripts; may still require implementation and testing.
- **Implemented:** The capability is already coded and operational in the current audit environment.
- **Security‑Validated:** The capability has been reviewed against the security boundary (no sandbox, procedural allowlists only) and no violations found.
- **Operationally Tested:** The capability has been exercised end‑to‑end (e.g., via a test task) and verified.

## 1. Official GitHub Model Context Protocol (MCP) Server
| Capability | Current Status | Evidence |
|------------|----------------|----------|
| Server installed | **No** MCP server configured locally. | `opencode mcp list` → “No MCP servers configured”. |
| Supported toolsets | Unavailable locally; would need custom implementation. | None found; `tools.opencode.list_mcp_resources({})` returns `[]`. |
| Permissions (read‑only) | Not applicable. | No server. |
| Permissions (write) | Not applicable. | No server. |
| Recommended toolset for this project | N/A; the 8 required AI‑EOS tools (`ai_eos_status`, `ai_eos_create_task`, …) must be built as wrapper scripts. | Audit findings. |

## 2. Filesystem MCP (Local Workspace Access)
| Capability | Current Status | Evidence / Limitations |
|------------|----------------|------------------------|
| Workspace view via MCP | **Partial** – OpenCode provides Git worktree isolation via `tools.opencode.worktree_*`. | Worktrees are Git‑level only; OS permissions shared. No built‑in path allowlists. |
| Path restriction / allowlist enforcement | **Not enforced** by OpenCode. | Must be implemented in bridge scripts (pre‑commit/dispatch checks). |
| Sandbox isolation | **Not provided** – worktrees share OS user permissions. | Residual risk noted in AR‑08 (worktrees not a sandbox). |
| Reuse potential | Yes – can reuse worktree creation, listing, removal. | Existing `tools.opencode.worktree_*` commands. |

## 3. Git MCP
| Capability | Current Status | Evidence |
|------------|----------------|----------|
| Status retrieval | Yes. | `git rev-parse HEAD`, `git log`, `git status`. |
| Diff / branch / commit | Yes. | `git diff`, `git branch`, `git commit`. |
| Worktree support | Yes. | `tools.opencode.worktree_create`, `worktree_list`, `worktree_remove`. |
| Branching | Yes. | Branches added via `git worktree add <path> <branch>`. |

## 4. OpenCode Adapter
| Capability | Current Status | Evidence |
|------------|----------------|----------|
| Task dispatch to worktree | **Feasible** – wrapper can invoke `tools.opencode.worktree_create`, then execute `npm run build`, `npx tsc --noEmit`, `npx eslint src` inside the worktree. | No ready‑made script; requires thin wrapper. |
| Bounded cancellation | **Supported** – `tools.opencode.session.interrupt`. | Can terminate session. |
| Timeout handling | **Supported** – configurable in wrapper; default 30 s. | Must be coded. |
| Secret / credential handling | **Not possible** – no secure storage; avoid injecting secrets. | Recommend environment variables injected at runtime only. |
| Audit logging | **Partial** – logs captured from tool output; no structured JSON log yet. | Bridge will add `log.jsonl`. |

## 5. Reusable Components (No Duplication)
- `tools.opencode.worktree_create`, `worktree_list`, `worktree_remove`.
- `tools.opencode.session.*` (create, prompt, interrupt, move, rename).
- `tools.opencode.models` (search for model IDs, e.g., `openrouter/free`).
- `tools.opencode.list_mcp_resources` (empty – documented for future use).
- Git command wrappers (`git rev-parse`, `git diff`, `git branch`, `git checkout`, `git commit`, `git push`, `git pull`).

**Overall:** The existing OpenCode toolset provides enough primitives to build the AI‑EOS bridge without installing a separate MCP server. All required capabilities can be realized through wrapper scripts that enforce allowed/prohibited file scopes, perform verification, and log evidence.

---

## 6. Summary
- **No external MCP server** is currently present; the project must rely on OpenCode‑native tooling.
- **Worktrees** give Git isolation but not filesystem sandboxing.
- **Git** and **OpenCode** capabilities cover the needed functionality (task dispatch, verification, logs).
- **Recommendation:** Build the bridge as a minimal scripted service that wraps these primitives, enforces file‑scope checks, and logs audit entries. No need for a standalone MCP server in Phase 1A.
