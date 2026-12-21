# IMPLEMENTATION GAP REGISTER

**Purpose:** Document all gaps between requirements and actual implementation, with gap ID, description, type, impact, evidence of gap, recommended action, and Owner decision requirement.

---

## A. Gap Register

| ID | Gap Description | Gap Type | Impact | Evidence (file/path) | Recommended Action | Owner Decision Required? |
|----|----------------|----------|--------|----------------------|--------------------|--------------------------|
| G1 | Phase 1A not started – no task schema, state files, verification scripts | Missing capability | Blocks any future task execution; no durable state | No `.ai-eos/` dir; no `state.json`; no checkpoints | Create task spec JSON template, persistent state store, self‑verify script; obtain Owner approval before work begins | **YES** (Phase 1A start gate) |
| G2 | Local Bridge / MCP Server missing | Missing capability | External orchestrator cannot interact with AI‑EOS; no controlled task submission or status retrieval | `opencode mcp list` → "No MCP servers configured"; no `ai_eos_*` tools in repo | Deploy minimal MCP bridge (FastAPI/Node) with JWT auth, rate limiting, audit log, 8 required tools; implement tool contracts | **YES** (Bridge deployment authorization) |
| G3 | Persistent task state missing (worktrees only) | Missing capability | Task state lost on OpenCode restart; recovery impossible | No `.ai-eos/state/tasks/*.json`; no backups | Implement durable state files, backup store, checkpoint mechanism; recovery scripts | **YES** (State tracking & recovery) |
| G4 | Independent QA gate missing | Missing capability | QA cannot verify code‑changing tasks; integration may bypass gates | No `qa_checklist.json`; no `run_qa` script; no QA sign‑off records | Create QA checklist (touch‑target, safe‑area, responsive, code‑review); integrate into dispatch flow; require QA PASS/FAIL evidence | **YES** (QA enforcement) |
| G5 | File‑scope enforcement missing (allowed/prohibited files) | Missing capability | Prohibited files may be modified; commit rejection absent | No pre‑commit hook; no dispatch validation for `allowed_files`/`prohibited_files` | Implement pre‑commit file‑scope check (`git diff --name-only | grep -vxFf <allowed>`); abort if violation | **YES** (File‑scope enforcement) |
| G6 | Recovery & checkpoint missing | Missing capability | Loss of work on crash; no documented recovery | No `checkpoint-*.json`; no backup store | Implement checkpoint creation, backup to `.ai-eos/state/backups/`, recovery procedure (load state, recreate worktree) | **YES** (Recovery & checkpoint) |
| G7 | Owner‑approval recording missing | Missing capability | Integration may proceed without Owner sign‑off; governance breach | No `owner_approved` flag in state; no audit entry for approval | Add Owner‑approval endpoint (`ai_eos_approve_gate`), record in audit log, update state | **YES** (Owner approval integrity) |
| G8 | Security controls missing (path traversal, secret redaction, least privilege) | Missing capability | Potential data leakage, path escape, unrestricted shell via external model | Worktrees share OS permissions; no canonicalisation; logs contain secrets | Canonicalise paths with `resolve()`, reject `..` components, redact secrets in logs, enforce CSP, no SSR, no user input into `define:vars` | **HIGH** (Security risk) |
| G9 | Automated tests missing (15 acceptance criteria) | Missing capability | No verification that implementation meets criteria; CI does not cover bridge or AI‑EOS flows | No `tests/` directory; no CI jobs for bridge/AI‑EOS | Add automated test suite covering all 15 acceptance criteria; integrate into CI; run on disposable worktree | **MEDIUM** |
| G10 | Audit log missing (immutable traceability) | Missing capability | No traceable request history; compliance cannot be proven | No `.ai-eos/audit/log.jsonl`; no chaining hashes | Create append‑only `log.jsonl` with SHA‑256 chaining, redacted entries, write‑only mode | **MEDIUM** |
| G11 | Touch‑target size enforcement not automated | Missing capability | AD‑12 touch target ≥44px not guaranteed | Lint passes but no size checks; manual review only | Add CSS variable check (`--touch-target-min`) and visual inspection step in QA | **MEDIUM** |
| G12 | Dependency upgrade blocked by peer conflict (Astro 6.1.6 vs Tailwind 6.0.2) | Known limitation | Build failures if upgraded prematurely | `package-lock.json` shows conflict; `@astrojs/tailwind@6.0.2` prevents Astro 6.1.6 install | Defer upgrade until Tailwind version resolves; plan future sprint | LOW (informational) |
| G13 | No production deployment configuration | Missing capability | Production deployment not authorized per AGENTS.md §6 | No `deployment.yml`; no Cloudflare Pages config beyond static output | Document deployment steps; do NOT deploy now | HIGH (Production not authorized) |
| G14 | No service worker / PWA implementation | Missing capability | PWA (AD‑11) not functional | No `service-worker.js`; only static assets | Decide whether to implement PWA in Phase 1A; if yes, add service worker, manifest, offline fallback | YES (PWA scope decision) |

---  

*End of IMPLEMENTATION GAP REGISTER.*