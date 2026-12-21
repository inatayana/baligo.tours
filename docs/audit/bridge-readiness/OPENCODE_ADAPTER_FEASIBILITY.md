# OPENCODE_ADAPTER_FEASIBILITY.md

**Purpose:** Assess whether the required OpenCode Adapter can be implemented by wrapping existing OpenCode tools.

### Feasibility Rating Definitions
- **Technical Feasibility:** Capability can be realized using existing OpenCode tools with thin wrapper scripts; may still require implementation and testing.
- **Implemented:** Capability is already coded and operational in the current audit environment.
- **Security‑Validated:** Capability has been reviewed against the security boundary (worktrees are not OS‑level sandboxes) and no violations found.
- **Operationally Tested:** Capability has been exercised end‑to‑end (e.g., via a test task).

## 1. Existing OpenCode Toolset (Verified)

| Tool | Signature | Capability Relevant to Adapter |
|------|-----------|-------------------------------|
| `worktree_create({name})` | Returns worktree directory. | Create per‑task worktree. |
| `worktree_list()` | Lists worktrees. | Verify isolation. |
| `worktree_remove({directory, force})` | Removes worktree (force only with confirmation). | Cleanup. |
| `session.create({title})` | Creates independent session. | Run agent inside worktree. |
| `session.prompt({sessionID, text})` | Sends instruction to session; queues or runs immediately. | Execute task instruction. |
| `session.interrupt({sessionID})` | Interrupts session. | Bounded cancellation. |
| `session.move({sessionID})` | Moves session. | State recovery. |
| `session.rename({sessionID, title})` | Renames session. | Session management. |
| `models({query, provider})` | Returns matching models. | Identify agents/model IDs. |
| `list_mcp_resources({})` | Lists MCP resources. | Currently empty. |
| `list_mcp_events({server})` | Lists MCP server events. | Not currently used. |

## 3. Feasibility Score

| Criterion | Score | Notes |
|-----------|-------|-------|
| Technical feasibility | HIGH | Uses existing tools; thin wrappers suffice. |
| Operational risk | MEDIUM | Requires careful path validation and timeout handling. |
| Security risk | MEDIUM | Worktrees are not sandboxes; procedural enforcement required. |
| Owner approval required | YES | Phase 1A must be approved before implementation. |

---

## 2. Adapter Requirements Mapping

| Requirement | Feasibility | Evidence / Notes |
|-------------|-------------|-------------------|
| Dispatch a task to a worktree | **Feasible** | Use `worktree_create({name})`, then run `session.prompt` with task instructions. |
| Capture execution status/output | **Feasible** | Session prompt returns result; build/tsc/eslint logs can be captured via subprocess wrappers. |
| Support bounded execution timeout | **Feasible** | Use Python/Node `subprocess.run(timeout=30)` around commands; also `session.interrupt` for hangs. |
| Support cancellation | **Feasible** | `session.interrupt({sessionID})`. |
| Prevent arbitrary shell execution | **Feasible** | Only fixed command list is executed: `npm run build`, `npx tsc --noEmit`, `npx eslint src`. |
| Path allowlist enforcement | **Not built‑in** | Must add pre‑commit/dispatch checks. |
| State persistence | **Not built‑in** | Bridge must write `.ai-eos/state/tasks/<id>.json` and checkpoints. |
| Independent QA | **Feasible** | QA agent can be dispatched via a separate session; must not be same as coding agent. |
| Audit logging | **Not built‑in** | Bridge must write `log.jsonl` entries. |

## 3. Feasibility Score

| Criterion | Score | Notes |
|-----------|-------|-------|
| Technical feasibility | HIGH | Uses existing tools; thin wrappers suffice. |
| Operational risk | MEDIUM | Requires careful path validation and timeout handling. |
| Security risk | MEDIUM | Worktrees are not sandboxes; procedural enforcement required. |
| Owner approval required | YES | Phase 1A must be approved before implementation. |

---

## 4. Conclusion
The OpenCode Adapter is technically feasible using existing OpenCode toolset. No additional infrastructure or MCP server is required for the core execution flow. Implementation is limited by:
- File‑scope enforcement (must be added).
- Persistent state and audit logging (must be added).
- Independent QA and Owner‑approval recording (must be added).

These are within the scope of Phase 1A and later phases, pending Owner approval.
