# Governance Hardening Audit — BaliGO

> EXEC-05 deliverable (2026-12-27). Read-only audit of repository/GitHub governance followed by authorized documentation/governance hardening. Baseline: `main` at `6cd9fced52d59238ee170f4d98caf91cbea21779`; task branch: `exec/exec-05-governance-hardening-2026-12-27`.
> This audit is evidence-based and does not approve any sprint, merge, pull request, deployment, GitHub setting change, or product feature. Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**. Sprint 7 BUILD MODE remains **NOT AUTHORIZED**.
> EXEC-07 consistency remediation (2026-12-27): EXEC-06 findings F-01..F-08 corrected in this audit and companion governance documents from remediation baseline `b44bb862cdf6b55c530f51a48133bef22c97bebf` on `exec/exec-07-governance-consistency-remediation-2026-12-27`; self-verified, pending independent Owner-side audit. This does not adopt the framework or change any decision, acceptance, or GitHub state.

## 1. Executive Summary

The BaliGO repository has a substantial documentation baseline and a small Astro scaffold, but its governance controls are not yet enforced and its baseline documents contradict verified repository/GitHub state in several material places.

### Verified headline findings

1. **No GitHub branch protection or ruleset is active.** `GET /repos/inatayana/baligo.tours/branches/main/protection` returns HTTP 404 "Branch not protected"; `rulesets` is `[]`; sampled branches (`main`, `develop`, `feature/sprint3-core-ui-navigation`, R3 recovery branch, audit branch) all report `protected: false`. This directly contradicts claims in `docs/DEVELOPMENT_STANDARDS.md` and `docs/REPO_STRUCTURE.md` that `main`/`develop` are protected and require PR approval.
2. **`main` CI is failing; the fix is only on an unmerged draft PR branch.** Run `50707209401` on `main` `6cd9fce` failed at `npm ci` (ERESOLVE between `astro@^6.0.0` and `@astrojs/tailwind@6.0.2` peer range; Node 20). Draft PR `#1` (`exec/exec-03-r3-clean-ci-recovery-2026-12-27` at `8a5046b`) has a successful CI run `52044240492`, but the PR is draft, unmerged, has no reviews/comments, and its body still says Actions validation is pending.
3. **AD-10 taxonomy is inconsistent across locked baseline and root reports.** The decision register and data file define eight categories, but root `AGENTS.md`, `docs/ACCEPTANCE_CRITERIA.md`, `docs/PPS.md`, `docs/PRD.md`, `docs/SITEMAP.md`, page specs/journeys, and root Sprint 0/1 reports still contain nine-category or `Nature` references. `docs/TITLE_ENGINEERING_STANDARD.md` claims the acceptance criteria were updated, but they were not.
4. **Phase/status statements are stale.** Root `AGENTS.md` and `README.md` still describe Sprint 0 as current and say no code/no Git/deployment, while the repository is initialized on GitHub (112 tracked files at `main`), has a `package-lock.json`, Astro scaffold, dependencies installed, Husky/lint-staged, and CI configured. `docs/DECISION_LOG.md` still lists M12 Open and says Git init has not started.
5. **Two unreconciled scope baselines exist.** `main` locked documents describe a static pre-launch marketing site excluding Supabase/Auth/Midtrans/booking/auth (AD-9). The unmerged `feature/sprint3-core-ui-navigation` branch (25 commits ahead, `8a87e83`) records later Owner decisions AD-13..AD-21 (AD-20 supersedes AD-9), D20/D21/D25/D30/D34 as Owner Approved, M31 FREE-TIER-FIRST strategy approved, and pending decisions/gates. That branch is unmerged and its implementation is unaccepted.
6. **Actual implementation on `main` is a minimal scaffold, not the documented product.** Only `/`, `/tours`, and one `/tours/sample-tour` route exist; Header links `/about` and `/contact` which do not exist. Component source exists for Astro and React components, but only `Header` and `Footer` are imported and rendered through `DefaultLayout` on actual routes; other components are not present on routes and component behavior is untested. There is no `src/content/tours`, PWA manifest, or service worker; GitHub records no deployments or environments and GitHub Pages API returns 404. External Cloudflare Pages configuration and external DNS were not audited.
7. **Execution controls are absent from the main baseline.** Root `AGENTS.md` has thin roles, no mandatory task authorization contract, no preflight/scope-lock/branch-isolation procedure, no stop-work/escalation protocol, no evidence-ledger/classification standard, no non-conflated acceptance status model, and a duplicated `## 14` heading.
8. **GitHub security and deployment controls are absent/disabled.** Secret scanning/push protection/Dependabot updates disabled; no CODEOWNERS, Dependabot config, SECURITY.md, or test framework/config; GitHub `environments: total_count 0`; GitHub deployment records `[]`; GitHub Pages API 404; auto-merge disabled; `delete_branch_on_merge=false`. External Cloudflare Pages configuration and external DNS were not audited.

### Overall assessment

- **Governance policy:** partially defined but internally inconsistent and not technically enforced.
- **Governance assurance:** low—documented controls cannot be relied on because several are contradicted by GitHub state.
- **Implementation readiness:** minimal scaffold only; main CI red; no independently verified deployment (GitHub records no deployments/environments or Pages configuration; external Cloudflare Pages/DNS not audited); feature-branch work unmerged/unaccepted.
- **Sprint status:** Sprint 3 **IN PROGRESS — NOT ACCEPTED**; Sprint 4–6 not accepted; Sprint 7 BUILD MODE **NOT AUTHORIZED** (G4 open; M26/G3 open).
- **EXEC-05 scope result:** governance audit, framework, and root status/governance updates delivered; no application, dependency, CI, GitHub setting, PR, merge, or deployment change.

---

## 2. Scope, Authorization, and Method

### 2.1 Authorization and Constraints

EXEC-05 was authorized as governance/documentation hardening on a dedicated branch from `main` `6cd9fced52d59238ee170f4d98caf91cbea21779`.

| Item | Constraint |
|------|------------|
| Allowed changes | New audit/framework docs; root `AGENTS.md` and `README.md` updates; commit/push on dedicated branch |
| Forbidden | Application source/UI changes; Sprint 3–7 implementation; dependency/lockfile changes; CI workflow changes; GitHub settings changes; PR creation/modification; merge; deployment; DNS/secrets/production changes; Sprint 3 acceptance; Sprint 4 authorization |
| Existing work | Preserve `main`, all existing branches, and untracked `baligo.tours.code-workspace` |
| PR | No PR opened or modified |
| Evidence standard | Separate directly verified, tool-reported, agent-reported, inferred, and not-verified claims |

### 2.2 Evidence Classification

| Class | Meaning in this audit |
|-------|-----------------------|
| **Directly verified** | Observed by command/API/file inspection during EXEC-05, with exact SHA/context. Direct API observation proves the API response, not an external service's independently reproduced result. |
| **Tool-reported** | Result produced/reported by an external system (e.g., GitHub Actions run conclusion/URL) and not independently rebuilt by EXEC-05, even where retrieved through a directly observed GitHub API/CLI response. |
| **Agent-reported** | Claim in a prior/current agent report, PR body, QA checklist, or guide without independent reproduction in EXEC-05. |
| **Inferred** | Reasoned conclusion from stated evidence. |
| **Not verified** | Cannot be confirmed from available evidence; explicitly not a pass. |

### 2.3 Method

- Read-only Git inspection (`git status`, `rev-parse`, `log`, `ls-remote`, `rev-list`, `show`, `diff`).
- Read-only GitHub CLI/API inspection (`gh repo view`, `gh pr list/view`, `gh api` for branches/protection/rulesets/environments/deployments/pages/repo settings, `gh run list`).
- Direct reading of root governance, README, locked baseline docs, package/config/CI, and `src` tree on `main`.
- Read-only inspection of unmerged `origin/feature/sprint3-core-ui-navigation`, R3, EXEC-04, and prior audit branch content via `git show`/`git diff`.
- Evidence snapshots were taken on 2026-12-27 before EXEC-05 edits; file line references prefixed `main@6cd9fce:` refer to the baseline commit, not the modified EXEC-05 branch.

### 2.4 Authority and Supersession Rules Applied (EXEC-07)

- **High-risk Git/GitHub operations:** Coding Agents MUST NOT merge into `main`, `develop`, or other shared integration branches; force-push; rewrite shared Git history; delete shared or task branches; or change repository protection, rulesets, security settings, secrets, or environments, even when a general TAC permits repository writes, commits, or pushes. These actions are reserved to the Product Owner or an explicitly designated repository maintainer through separately authorized procedures. This rule is aligned across `AGENTS.md` §5, framework §§C.1, C.2, D.2, E.4, and this audit.
- **Decision supersession:** A decision may be superseded only by an explicit Owner-approved decision or recorded Owner authorization that expressly identifies the superseded decision. Agents MUST NOT infer supersession, MUST preserve pending decisions, and MUST escalate material conflicts.

---

## 3. Verified Repository and GitHub State

### 3.1 Git Baseline and Branch Topology

| Item | Verified value | Evidence class | Source |
|------|----------------|----------------|--------|
| Baseline `main` / `origin/main` | `6cd9fced52d59238ee170f4d98caf91cbea21779` | Directly verified | `git rev-parse`, `git ls-remote` |
| EXEC-05 branch | `exec/exec-05-governance-hardening-2026-12-27` at baseline | Directly verified | `git status --short --branch`, `git rev-parse HEAD` |
| Working tree before EXEC-05 | Only untracked `baligo.tours.code-workspace` | Directly verified | `git status --short` |
| Tracked files on `main` | 112 (9 root Markdown files, 33 `docs/*.md`) | Directly verified | `git ls-files` |
| `origin/develop` | `f86530c`; 1 commit behind `main` | Directly verified | `git ls-remote`, `git rev-list --left-right --count` |
| `origin/feature/sprint3-core-ui-navigation` | `8a87e83`; 25 commits ahead of `main`; 86 files changed (+8847/−1408) | Directly verified | `git rev-list`, `git diff --shortstat` |
| `origin/audit/full-repository-governance-2026-12-21` | `6537073`; 13 commits ahead of `main` | Directly verified | `git rev-list` |
| `origin/exec/exec-03-ci-sprint3-remediation` | `48a4934`; 26 commits ahead; parent is `8a87e83` (feature branch), not `main` | Directly verified | `git rev-parse`, `git rev-list` |
| `origin/exec/exec-03-r3-clean-ci-recovery-2026-12-27` | `8a5046b`; 1 commit ahead of `main` | Directly verified | `git ls-remote`, `git rev-list` |
| `origin/exec/exec-04-local-preview-guide-visual-qa-2026-12-27` | `f69f209`; 1 commit ahead of `main` | Directly verified | `git ls-remote`, `git rev-list` |

### 3.2 GitHub Repository, Pull Request, and Enforcement State

| Item | Verified value | Evidence class | Source |
|------|----------------|----------------|--------|
| Repository | `inatayana/baligo.tours`; public; default branch `main`; viewer permission `ADMIN`; not archived | Directly verified | `gh repo view`, `gh api repos/...` |
| Open/closed PRs | Only PR `#1`: `[EXEC-03-R3] Recover CI dependency and Node runtime compatibility`; OPEN, draft; base `main`; head `exec/exec-03-r3-clean-ci-recovery-2026-12-27` @ `8a5046b`; `mergeable=MERGEABLE`; `mergeStateStatus=CLEAN`; `reviewDecision=""`; no reviews/comments; `autoMergeRequest=null`; URL `https://github.com/inatayana/baligo.tours/pull/1` | Directly verified | `gh pr list`, `gh pr view` |
| PR `#1` body | Says local validation PASS and "GitHub Actions validation is pending"; stale relative to tool-reported successful run `52044240492` | Directly verified (PR body observation) | `gh pr view --json body,statusCheckRollup` |
| `main` branch protection | HTTP 404 "Branch not protected" | Directly verified | `gh api repos/.../branches/main/protection` |
| `protected` flag | `false` for `main`, `develop`, `feature/sprint3-core-ui-navigation`, R3 branch, audit branch | Directly verified | `gh api repos/.../branches/<branch> --jq '{name,protected}'` |
| Rulesets | `[]`; `GET rules/branches/main` → `[]` | Directly verified | `gh api repos/.../rulesets`, `.../rules/branches/main` |
| GitHub environments | `total_count: 0`, `environments: []` | Directly verified (GitHub API response) | `gh api repos/.../environments` |
| GitHub deployment records | `[]` | Directly verified (GitHub API response) | `gh api repos/.../deployments` |
| GitHub Pages configuration | HTTP 404 Not Found | Directly verified (GitHub API response) | `gh api repos/.../pages` |
| Merge settings | Merge commit, squash, rebase allowed; `delete_branch_on_merge=false`; `allow_auto_merge=false` | Directly verified | `gh api repos/...` |
| Security features | `dependabot_security_updates`, `secret_scanning`, `secret_scanning_non_provider_patterns`, `secret_scanning_push_protection`, `secret_scanning_validity_checks` all `disabled` | Directly verified | `gh api repos/...` |
| Ownership/security/test files | Missing `.github/CODEOWNERS`, `.github/dependabot.yml`, `SECURITY.md`, test directories, `vitest.config.ts`, `playwright.config.ts` | Directly verified | filesystem/`git ls-files` checks |

GitHub deployment records, environments, and Pages configuration are distinct from external hosting. They do not establish whether external Cloudflare Pages configuration or external DNS exists; those external systems were not audited (Not verified).

### 3.3 GitHub Actions State

Workflow `.github/workflows/ci.yml` on `main` triggers on `push` to `main` and `pull_request` targeting `main`; one `build` job on `ubuntu-latest` with `actions/checkout@v4`, `actions/setup-node@v4` Node 20 with npm cache, then `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`.

| Run ID | Event / head | Head SHA | Result | Notes | Evidence class |
|--------|--------------|----------|--------|-------|----------------|
| `50651910636` | push / `main` | `8f99968` | success | Earlier main scaffold commit | Tool-reported (GitHub API response directly observed) |
| `50707209401` | push / `main` | `6cd9fce` | **failure** | Failed at `npm ci` due ERESOLVE: `astro@^6.0.0` vs `@astrojs/tailwind@6.0.2` peer `^3 || ^4 || ^5`; Node 20.20.2 | Tool-reported (GitHub API/log response directly observed) |
| `52044240492` | pull_request / R3 branch | `8a5046b` | success | `npm ci`, lint, `tsc --noEmit`, build all succeeded on PR branch | Tool-reported (GitHub API response directly observed) |

The GitHub API/log responses confirming these run conclusions were directly observed by EXEC-05; the underlying CI results are tool-reported by GitHub Actions and were not independently rebuilt by EXEC-05.

The PR `#1` body states R3 changed Astro to `^5.18.2`, CI Node to 24, and `package-lock.json` accordingly; commit `8a5046b` touches only `.github/workflows/ci.yml`, `package-lock.json`, and `package.json`. The fix is not on `main`.

### 3.4 Actual Main Implementation

| Area | Verified state on `main` @ `6cd9fce` | Evidence class |
|------|---------------------------------------|----------------|
| Framework/dependencies | Astro `^6.0.0`, `@astrojs/tailwind ^6.0.2`, React 19, TypeScript 5.x, Tailwind 3.4, ESLint/Prettier/Husky/lint-staged configs present; npm lockfile present | Directly verified |
| Pages | `src/pages/index.astro`, `src/pages/tours.astro`, `src/pages/tours/[slug].astro` only | Directly verified |
| Missing documented routes | No `about`, `contact`, `faq`, `privacy`, `terms`, or `404` pages | Directly verified |
| Page content | Minimal placeholder headings/cards; `[slug].astro` only `sample-tour`; Header links `/about` and `/contact` (absent) | Directly verified |
| Components | **Source exists:** Astro `BottomNav`, `CTAButton`, `Footer`, `Header`, `SearchPill`, `TourCard`; React `ContactForm`, `FAQAccordion`, `FilterBar`, `MobileMenu`, `SearchPill`. **Imported:** only `Header` and `Footer` are imported by `DefaultLayout`; no page imports other components. **Rendered through layout:** `Header` and `Footer` render through `DefaultLayout` on `/`, `/tours`, and `/tours/[slug]`. **Present on actual routes:** `Header` and `Footer` only. **Tested:** no component behavior tests exist. | Directly verified |
| Content collections | No `src/content` or `src/content/tours`; only `content/categories.json` with 8 categories | Directly verified |
| PWA | No `public/manifest.json`, `public/sw.js`, or service-worker registration found | Directly verified |
| Deployment | GitHub deployment records: `deployments: []`; GitHub environments `0`; GitHub Pages configuration: API 404. External Cloudflare Pages configuration and external DNS were not audited. | Directly verified (GitHub API response); Not verified (Cloudflare/DNS) |

### 3.5 Unmerged Feature Branch and Prior Work Evidence

- `origin/feature/sprint3-core-ui-navigation` (`8a87e83`, 25 commits ahead of `main`) contains updated governance/decision documents and Sprint 3–6-era implementation, including later owner decision records (AD-13..AD-21; D20/D21/D25/D30/D34; M31; pending D22/D23/D24/D26–D29/D31–D33/D35; gates M26/G3/G4).
- Its `docs/DECISION_LOG.md` records AD-20 as superseding AD-9 (full-platform scope) and D19 as "RESOLVED (recommended): Cloudflare retained ... Owner acknowledgment requested" on the unmerged branch. On `main`, D19 remains PENDING REVIEW; no Owner record makes the branch recommendation final.
- Its `docs/QA_CHECKLIST.md` marks Sprint 3 item `S3-13` responsive breakpoints `NOT VERIFIED`; PWA installability `NOT VERIFIED` (icon files absent per M16); deployed CSP headers `NOT VERIFIED`; runtime SW install/caching behavior `NOT VERIFIED`.
- Its `AGENTS.md` / `DECISION_LOG.md` retain stale/inconsistent statements, e.g. feature `AGENTS.md:93` labels Sprints 0–5 "Historical (completed/closed)" while QA items remain unverified; PWA and M26/G3/G4 gates remain open; Sprint 7 BUILD MODE not authorized.
- `origin/exec/exec-04-local-preview-guide-visual-qa-2026-12-27` (`f69f209`) adds `docs/LOCAL_PREVIEW_TESTING_GUIDE.md` and `docs/VISUAL_QA_CHECKLIST.md` only on that unmerged branch; they are not in `main`. Those documents explicitly state Sprint 3 remains IN PROGRESS — NOT ACCEPTED and distinguish local/CI PASS from acceptance.
- `docs/audit/` artifacts on `origin/audit/full-repository-governance-2026-12-21` are prior audit content, not authoritative baseline; they were not merged into `main`.

All feature/EXEC-04 evidence above is **agent/prior-work reported** except Git tree/commit topology which is **directly verified**.

---

## 4. Findings Register

Severity scale:

- **Critical** — control absence or direct contradiction enabling unauthorized/unreviewed changes to the baseline, or an immediate safety/security risk; immediate Owner decision required.
- **High** — material false status/scope/decision claim, failing gate, or serious governance defect likely to cause wrong work, unsafe merge, false acceptance, or significant loss of control.
- **Medium** — significant governance/documentation/technical gap requiring planned remediation, with material but bounded impact.
- **Low** — limited-impact hygiene, quality, or consistency issue that does not materially weaken authority, safety, or acceptance controls.
- **Informational** — observation or editorial improvement with no material governance, safety, or acceptance impact.

Each finding uses exactly one severity from this scale and includes its impact/risk. Hybrid labels (for example, `Low/Medium`) are not permitted.

### F-01 — Critical — Documented branch protection/review controls are not enforced

- **Evidence:** `main@6cd9fce:docs/DEVELOPMENT_STANDARDS.md:87-95` claims `main`/`develop` are protected and PR/approval/squash rules required; `main@6cd9fce:docs/REPO_STRUCTURE.md:100-105` claims protected/PR required. Verified GitHub: `branches/main/protection` HTTP 404; `protected: false` on sampled branches; `rulesets: []`; no required checks; merge/squash/rebase allowed; `delete_branch_on_merge=false`.
- **Risk:** Anyone with repository write permission can push or force-push directly to `main`/`develop` without PR, review, or passing CI. Agents and auditors may rely on nonexistent protections. PR `#1` has no review and is not required to merge.
- **Required correction:** Stop describing protections as active. Record them as target controls; Owner decides and separately authorizes configuration of branch protection/rulesets/required checks. Do not alter GitHub settings in EXEC-05.
- **Enforcement control:** GitHub branch protection or repository ruleset on `main` and `develop` (or settled branch model): require PR/review, required status check, conversation resolution, block force-push/deletion, enforce for admins; CODEOWNERS review where agreed.
- **Verification:** Re-read API after separate authorized change: protection endpoint returns configured policy; branch `protected: true`; ruleset lists required rules; required status check matches the verified actual GitHub Actions check context (check-run/job name confirmed from GitHub API; do not assume a combined name such as `CI / build`); document evidence with date/SHA.
- **Owner approval required:** **Yes** — GitHub settings/protection and any locked-doc correction.

### F-02 — High — `main` CI is failing; green CI exists only on an unmerged draft branch

- **Evidence (CI conclusions Tool-reported via directly observed GitHub API/log responses; PR body/workflow/file facts Directly verified):** `main@6cd9fce:.github/workflows/ci.yml` uses Node 20 and runs `npm ci`. Run `50707209401` on `main` `6cd9fce` failed at `npm ci` (`ERESOLVE`; `astro@^6.0.0` vs `@astrojs/tailwind@6.0.2` peer `^3 || ^4 || ^5`; Node 20.20.2). Draft PR `#1` head `8a5046b` run `52044240492` succeeded, but PR is open draft/unmerged/no reviews. PR `#1` body still says "GitHub Actions validation is pending". `main@6cd9fce:package.json` uses Astro `^6.0.0`.
- **Risk:** Main branch cannot pass its own CI; any required check would fail. A branch-only success could be cited incorrectly as main green. Merge decision may rely on stale PR body. Dependency/runtime baseline is unresolved.
- **Required correction:** Owner decides disposition of PR `#1` (update body if authorized, merge or replace with approved fix). After merge, verify CI on exact `main` SHA. Keep branch CI vs main CI claims separate. No merge in EXEC-05.
- **Enforcement control:** Required CI status check on `main` after baseline recovery; PR template/evidence requires exact SHA/run ID; ban merging with failing required checks.
- **Verification:** Successful GitHub Actions run on exact post-merge `main` SHA; `main` commit check-runs success; PR state/body updated only if separately authorized.
- **Owner approval required:** **Yes** — PR modification/merge and CI/dependency baseline decision.

### F-03 — High — AD-10 taxonomy drift across root, locked baseline, and reports

- **Evidence:** `main@6cd9fce:docs/DECISION_LOG.md:18` defines eight categories (Nature is secondary discovery attribute). `main@6cd9fce:AGENTS.md:29` says "Nine BaliGO-prefixed categories". `main@6cd9fce:docs/ACCEPTANCE_CRITERIA.md:28` labels "Eight categories (AD-10)" but lists nine including "Nature"; line 71 says "nine-category schema". `main@6cd9fce:docs/PPS.md:208` heading says "Nine Approved BaliGO Categories" while lines 39/67/126/242 say 8. `main@6cd9fce:docs/PRD.md:212,234` say 9 category chips; `docs/SITEMAP.md:44`, `docs/PAGE_SPECS_HOMEPAGE.md:170,213`, `docs/USER_JOURNEYS.md:30`, and root `MOBILE_FIRST_UX_REVIEW.md`, `PRODUCT_UX_DECISIONS.md`, `SPRINT_0_*`, `SPRINT_1_*` contain Nine/9 references. `content/categories.json` contains 8 categories. `main@6cd9fce:docs/TITLE_ENGINEERING_STANDARD.md:339-340` claims PRD category enum updated to 8 entries, but `PRD.md:212,234` still say 9, and the table path is mistyped as `docs/PRDMd`.
- **Risk:** Product, UI, content schema, SEO, and acceptance criteria can diverge on category count/labels; agents may implement nine categories or inconsistent `Nature` handling; test/acceptance claims may be based on contradictory specs.
- **Required correction:** Treat AD-10 eight categories as canonical; preserve historical superseded markers; Product Owner authorizes a locked-baseline remediation task to align all customer-facing category references and fix acceptance criteria/PPS heading/PRD references; root `AGENTS.md` corrected in EXEC-05; audit this remaining drift.
- **Enforcement control:** Single canonical AD-10 enum referenced from decision log/content schema; preflight/acceptance checklist includes taxonomy consistency check; review gate for locked-doc changes; optional docs grep/lint in authorized CI task.
- **Verification:** After Owner-approved remediation, search main docs for conflicting "Nine/nine/9 categor" customer-facing references and confirm only historical references remain; S1-2 lists exactly eight; content schema and UI specs match.
- **Owner approval required:** **Yes** — locked baseline edits; taxonomy already decided as eight.

### F-04 — High — Root and locked docs claim Sprint 0 / no code / M12 open despite real Git/GitHub/scaffold

- **Evidence:** `main@6cd9fce:AGENTS.md:89` says Current Phase Sprint 0; line 141 prohibits Git init before M12; line 144 prohibits backend services. `README.md:4` says "Sprint 0 — Planning phase only. No code, no deployment." `docs/DECISION_LOG.md:86` lists M12 Open ("Git initialization only"), line 199 says no Git init/Sprint 2/dependencies/deployment initiated, and line 192 says engineering readiness blocked until M12. `docs/QA_CHECKLIST.md:8,22` says no code created/Git initialized after M12. `docs/REPO_STRUCTURE.md:4` says no code created yet. `docs/SPRINT_PLAN.md:20` marks Sprint 0 Current. `docs/MISSING_INFO_ASSUMPTIONS.md:21` lists M12 Open blocking Git init. Actual repo has Git history, GitHub repo `inatayana/baligo.tours`, 112 tracked files, package-lock/dependencies/configs, Astro scaffold, and GitHub Actions CI.
- **Risk:** Agents may believe no-code restrictions are active, stall on M12, misstate phase readiness, or misread what is authorized. Stakeholders may think repository is still planning-only.
- **Required correction:** EXEC-05 updates root `AGENTS.md` and `README.md` to verified current state and directs detailed procedures to the framework. Locked docs remain unchanged and are listed for Owner-approved reconciliation; M12/D1/D3/D4 disposition requires Owner record.
- **Enforcement control:** Preflight verifies actual Git/GitHub state; status snapshot dated and evidence-based; phase/status changes require Owner decision record; docs claims checked against repository during audit/review.
- **Verification:** Re-read updated root files; grep root docs for contradictory "Sprint 0 — Planning phase only"/"No Git initialization before M12". After Owner reconciliation, verify locked docs against actual repo.
- **Owner approval required:** **Yes** for locked baseline/decision records; root updates authorized under EXEC-05.

### F-05 — High — Unreconciled canonical scope baseline: static MVP on `main` vs full platform recorded on unmerged branch

- **Evidence:** `main@6cd9fce:docs/PRD.md:70-73` and `docs/PPS.md:525-528` record AD-9 exclusions (no Supabase/Auth, Midtrans, booking engine, user auth); `docs/TECHNICAL_ARCHITECTURE.md:27-39,110` describes static-only Sprint 0/future expansion. Unmerged `origin/feature/sprint3-core-ui-navigation:docs/DECISION_LOG.md:25-40` records AD-13..AD-21 as Owner-approved directives; line 39 AD-20 establishes full tourism discovery/booking/payment/admin/e-voucher platform and explicitly supersedes AD-9; lines 67-75 record D20/D21/D25/D30/D34 Owner Approved; lines 59-65 record M31 FREE-TIER-FIRST strategy approved with final setup/paid upgrade pending; lines 77-94 list pending D22/D23/D24/D26–D29/D31–D33/D35; gates M26/G3/G4 open; branch is unmerged (25 commits ahead) and not accepted.
- **Risk:** Agents may build static-only site or assume full-platform implementation/merge is approved; merge may import unaccepted code and stale docs; acceptance/scope conflict. Decision authority may be bypassed by choosing one branch silently.
- **Required correction:** Product Owner decides canonical governing baseline and reconciliation/merge path for later recorded decisions (including whether/how to update main locked baseline). Root `AGENTS.md` records later decisions as effective Owner records but flags baseline reconciliation pending; no merge or implementation is performed in EXEC-05. Agents must stop and escalate scope conflicts.
- **Enforcement control:** Owner decision record and baseline-lock change control; source hierarchy in framework; branch/merge authorization; preflight conflict check; acceptance gate requires reconciled criteria.
- **Verification:** Recorded Owner reconciliation decision; diff main vs feature branch decisions; updated decision log/baseline references checked for single status; merge only after separate authorization and evidence.
- **Owner approval required:** **Yes** — scope/baseline reconciliation, merge/PR decisions.

### F-06 — High — Sprint 3/4 acceptance and completion claims unsupported; QA partial/unverified

- **Evidence:** `main@6cd9fce:docs/QA_CHECKLIST.md:31-75` all Sprint 3–6 items unchecked; main `ACCEPTANCE_CRITERIA.md` Sprint 3/4 criteria not evidenced by implementation or CI. Unmerged feature QA (`origin/feature/sprint3-core-ui-navigation:docs/QA_CHECKLIST.md`) explicitly marks `S3-13` responsive breakpoints NOT VERIFIED (only spot-checked 390×844 and 1280×900), PWA installability NOT VERIFIED (icons absent per M16), deployed CSP headers NOT VERIFIED, runtime service-worker caching/install behavior NOT VERIFIED. Feature `AGENTS.md:93` calls Sprints 0–5 historical "completed/closed", contradicting unverified QA/gates. EXEC-04 docs are agent-reported and only on unmerged branch `f69f209`; no Owner acceptance record found.
- **Risk:** Unmerged/partial work is treated as accepted, merged, or launch-ready; real-device, screen-reader, PWA install, and deployed-header claims are fabricated or assumed; Sprint 3 acceptance bypassed.
- **Required correction:** Keep **Sprint 3 IN PROGRESS — NOT ACCEPTED**; classify feature/EXEC-04 QA as branch-scoped agent-reported until independently verified; Owner-only acceptance using evidence ledger; clear acceptance status in docs after Owner decision. No Sprint 3/4 action started in EXEC-05.
- **Enforcement control:** Non-conflated status model and acceptance record (framework §H); required evidence classifications; independent verification; Owner sign-off gate; PR/merge gate.
- **Verification:** Owner acceptance record with exact SHA/scope/criteria; evidence entries for S3-1..S3-13 and S4 items with class/limitations; real-device/browser checks separately evidenced; no unchecked/negative item relabeled accepted.
- **Owner approval required:** **Yes** — acceptance, merge, Sprint 3/4 authorization.

### F-07 — High — Main governance lacks mandatory task authorization, preflight, scope lock, stop-work, evidence, and status controls

- **Evidence:** `main@6cd9fce:AGENTS.md:42-65` roles are brief; Sections 5–7 list gates/phases/scope but no task contract, baseline preflight, write allowlist, branch isolation check, stop-work protocol, evidence classification/ledger, or non-conflated acceptance states. `AGENTS.md:158,168` duplicates `## 14`. Scope/missing-info lists are stale (D1–D19/M1–M18 only).
- **Risk:** Agents can modify beyond scope, work from stale baselines, discard unrelated work, make unsupported "done" claims, or fail to escalate conflicts. No reusable record of authority/evidence exists per task.
- **Required correction:** EXEC-05 delivers normative `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md` (Sections A–K) and rewrites root `AGENTS.md` as concise enforcement entry point; apply to all future tasks.
- **Enforcement control:** Mandatory Task Authorization Contract; preflight/scope-lock/branch-isolation checks; stop-work triggers; evidence ledger; Owner-only acceptance; reporting contract.
- **Verification:** Future task reports contain TAC, baseline/branch SHA, changed-file list, evidence ledger, status dimensions; sample audits confirm compliance; violations escalated.
- **Owner approval required:** **No** for framework delivery (EXEC-05-authorized); **Yes** if adopting formal policy/acceptance record format changes or if enforcement requires settings.

### F-08 — High — Acceptance/Definition of Done conflates CI, local QA, merge, and deployment; no evidence ledger

- **Evidence:** `main@6cd9fce:docs/ACCEPTANCE_CRITERIA.md:108-115` says Definition of Done requires merge to `develop`, build passes CI, deployed preview accessible, QA signed off by developer, PO review; `S2-5` line 45 requires Cloudflare Pages preview deployment. GitHub Pages API returns 404 and GitHub deployment records are `[]`; external Cloudflare Pages configuration and external DNS were not audited. `main` CI fails; `docs/QA_CHECKLIST.md:87-90` sign-off only covers launch/content/production deployment, not sprint acceptance. No evidence ledger or acceptance record exists. Feature-branch QA mixes source inspection and local browser tests, with explicit unverified items.
- **Risk:** "Done" depends on unavailable deployment gate or can be claimed from local/branch checks; owner approval is bypassed; CI/local pass is misrepresented as acceptance; no traceable evidence per criterion.
- **Required correction:** Framework §H separates execution, verification, review, acceptance, and deployment states and requires Owner acceptance record; Owner approves future updates to locked acceptance criteria/QA definitions. EXEC-05 does not edit locked acceptance docs.
- **Enforcement control:** Acceptance record template and gate rules; required evidence ledger; PR/acceptance review; CI required after fix; deploy gates separate in environments.
- **Verification:** Each acceptance uses record with SHA/criteria/evidence IDs/limitations; audit sample finds no acceptance without Owner sign-off; deployment status verified via environment/deployment API only when authorized.
- **Owner approval required:** **Yes** for locking criteria changes; **No** for framework status model (EXEC-05-authorized).

### F-09 — High — GitHub security, ownership, and deployment controls absent/disabled

- **Evidence:** GitHub API: secret scanning, push protection, non-provider patterns, validity checks, Dependabot security updates disabled; GitHub `environments: 0`; GitHub deployment records `[]`; GitHub Pages API 404; no `.github/CODEOWNERS`, `.github/dependabot.yml`, `SECURITY.md`, test framework/config; repo allows merge/rebase/squash; `allow_auto_merge=false`; `delete_branch_on_merge=false`. External Cloudflare Pages configuration and external DNS were not audited.
- **Risk:** Credentials/secrets could be pushed without push protection/alerts; dependencies lack automated security updates; no code-owner review routing; no protected staging/production deployment approvals; no deployment audit trail.
- **Required correction:** Implement roadmap in framework §J via separate Owner-authorized repository settings task; do not claim controls exist until configured and verified. EXEC-05 makes no GitHub changes.
- **Enforcement control:** Secret scanning/push protection; Dependabot config/alerts; SECURITY.md; CODEOWNERS; protected environments with required reviewers/branch restrictions; least-privilege Actions permissions.
- **Verification:** Read-only API checks after configuration: security features enabled; environments exist with protection rules; CODEOWNERS/dependabot files present on default branch; deployment attempts blocked/recorded as expected.
- **Owner approval required:** **Yes** — repository settings/security policy/deployment configuration.

### F-10 — Medium — CI gate is narrow and not a complete quality/security gate

- **Evidence:** `main@6cd9fce:.github/workflows/ci.yml` triggers only on `main` push and PRs targeting `main`; single job on Node 20 runs `npm ci`, lint, `npx tsc --noEmit`, build; no test script/framework, no docs link check, no explicit permissions/concurrency, no deploy/preview workflow; `main@6cd9fce:package.json` has no `typecheck` or `test` script; main run fails due dependency/Node baseline.
- **Risk:** Defects not covered by lint/typecheck/build can merge; docs governance drift recurs; workflow permissions may be broader than needed; no signal for non-main push unless PR; Node 20 conflicts with newer tooling engine requirements observed in R3 branch.
- **Required correction:** Separate authorized CI hardening task after Owner decisions: resolve Node/dependency baseline, add required typecheck/test/docs checks, least-privilege permissions/concurrency, trigger policy; keep deployment as separately authorized workflow.
- **Enforcement control:** CI required status after baseline fix; branch protection required checks; PR template evidence; periodic check of workflow triggers/permissions.
- **Verification:** Workflow run logs on exact SHA show expected checks; branch protection references correct check; deliberate check failure blocks merge where enforcement active.
- **Owner approval required:** **Yes** — workflow/dependency changes are outside EXEC-05 and require separate authorization.

### F-11 — Medium — Actual implementation diverges from documented product/architecture claims

- **Evidence:** `main@6cd9fce:src/pages` has only `index.astro`, `tours.astro`, `tours/[slug].astro` (static sample); Header links `/about` and `/contact` which are absent; no FAQ/privacy/terms/404. Component source exists for Astro and React components, but only `Header` and `Footer` are imported and rendered through `DefaultLayout` on actual routes; other components are not present on routes and component behavior is untested. No `src/content/tours`; only `content/categories.json`; no PWA manifest/service worker. GitHub records no deployments/environments and Pages API returns 404; external Cloudflare Pages/DNS were not audited. `docs/REPO_STRUCTURE.md` describes planned files not present; `docs/TECHNICAL_ARCHITECTURE.md` describes content collections/static pipeline not fully realized; README/docs claims/minimal scope conflict.
- **Risk:** Stakeholders may assume navigation/search/PWA/catalogue exist; deploying scaffold creates broken links/404s; acceptance criteria cannot be verified; agents may build on false assumptions about existing components.
- **Required correction:** Document actual scaffold honestly in root README/audit; no implementation changes in EXEC-05; any Sprint 3/4 build/fix requires separate Owner authorization and verified scope.
- **Enforcement control:** Preflight file inventory; acceptance criteria require route/link/functional evidence; CI smoke/link tests after authorized hardening; status reporting separates implementation layer.
- **Verification:** `git ls-files`/route inventory matches reported actual state; future build verification checks routes/links; acceptance evidence covers each criterion.
- **Owner approval required:** **No** for documenting findings; **Yes** for any implementation/CI change.

### F-12 — Medium — Decision register and architecture records contain stale/contradictory statuses and broken references

- **Evidence:** `main@6cd9fce:docs/DECISION_LOG.md:54,56,57` list D1 package manager, D3 linter, D4 pre-commit hooks as Open while npm/lockfile/ESLint/Prettier/Husky/lint-staged exist; line 86 lists M12 Open while GitHub repo exists; line 185 says "None required" while D1/D3/D4/M12 etc remain listed; lines 127-139 unresolved sign-off checkboxes; line 146 says baseline lock = committing static docs to Git and deploying to Cloudflare Pages; line 199 says no Git init; line 125 references nonexistent `docs/AGENTS.md`. `docs/TECHNICAL_ARCHITECTURE.md:46` says Astro version pinned during Sprint 2 and line 58 says Tailwind v4 review; actual `package.json` is Astro `^6.0.0`/Tailwind `^3.4.0`; feature branch records D19 resolution recommended and Astro 5 hybrid; R3 PR uses Astro `^5.18.2`. `D19` status pending on main vs resolved-recommended/acknowledgment requested on feature branch.
- **Risk:** Agents cannot tell which decisions are actually open/approved; may install conflicting stack versions, assume D19/architecture, cite nonexistent path, or misstate baseline lock/deployment requirement.
- **Required correction:** Owner/Architect-approved decision log/architecture reconciliation (append dispositions, preserve superseded entries): M12 resolved; D1/D3/D4 disposition; D19/architecture stack single status; fix baseline lock wording/dead `docs/AGENTS.md` reference; clarify actual vs planned versions. EXEC-05 does not edit locked docs.
- **Enforcement control:** Decision log change-control; document-link checker; preflight verifies decisions against actual repo; architecture review gate before implementation.
- **Verification:** Decision statuses match repository/config/PR decisions; no unresolved dead internal path references; D19 single recorded status; stack version documented in architecture/package.
- **Owner approval required:** **Yes** — decision records and locked baseline documents.

### F-13 — Medium — Security/performance/privacy standards conflict with Rule 13 and recorded later platform scope

- **Evidence:** `main@6cd9fce:docs/SECURITY_STANDARDS.md:8,13-15` says no user data collected/stored and no external API calls (static-only); lines 17-24 exclude Supabase/Midtrans/auth/analytics/booking/admin/SSR; line 41 says "Images lazy-loaded (`loading=\"lazy\"`)" while `DEVELOPMENT_STANDARDS.md:76`/Rule 13 say do not blindly lazy-load hero/LCP image and prioritize LCP asset; CSP/caching/PWA details lines 11,26,51-54 pending. Later recorded Owner decisions on unmerged branch bring Supabase/Auth/RLS/payments/booking into scope (AD-20, D20/D21/D25/D30/D34) pending baseline reconciliation.
- **Risk:** Security/privacy baseline may falsely claim no data/no external calls for future platform; LCP regression if all images lazy-loaded; agents could implement stale MVP restrictions or unapproved backend assumptions; CSP/caching treated as done without evidence.
- **Required correction:** Owner-approved security/performance baseline reconciliation after scope decision: align privacy/data/API statements, correct LCP exception wording, retain CSP/caching/PWA details explicitly pending until verified; root docs link Rule 13 correctly; no implementation in EXEC-05.
- **Enforcement control:** Security/privacy review gate; accessibility/performance checklist including LCP asset review; PR review for data handling; pending-decision check in preflight.
- **Verification:** Updated standards explicitly distinguish static scaffold vs target platform, mark CSP/caching/PWA status, and include hero/LCP exception; future security/performance evidence verified at exact SHA/environment.
- **Owner approval required:** **Yes** — locked standards and scope/data policy reconciliation.

### F-14 — Medium — Documentation integrity defects and unverified remediation claims

- **Evidence:** `main@6cd9fce:AGENTS.md:158,168` duplicate `## 14`; `docs/DECISION_LOG.md:125` nonexistent `docs/AGENTS.md`; `docs/TITLE_ENGINEERING_STANDARD.md:339-340` broken path `docs/PRDMd` and claim PRD enum updated to 8 while `docs/PRD.md:212,234` still say 9; `ACCEPTANCE_CRITERIA.md:28` says eight but lists nine; `PPS.md:208` heading Nine vs 8 list; `QA_CHECKLIST.md`/sign-off unchecked despite `DECISION_LOG.md:111-113` Sprint 0 accepted; `DEVELOPMENT_STANDARDS.md:82`/`TECHNICAL_ARCHITECTURE.md:100` FID debt note preserves old statement while current lines already use INP; README stale.
- **Risk:** Documentation trust erosion; agents cite broken paths or false "completed remediation"; auditors rely on unchecked/unverified claims; onboarding confusion.
- **Required correction:** EXEC-05 fixes root `AGENTS.md` (duplicate heading removed) and README; Owner-approved cleanup for locked docs; add link/heading/stale-claim checks when authorized; any "remediated" claim requires evidence.
- **Enforcement control:** Markdown link checker for changed docs; heading/reference check; review checklist; evidence ledger for doc remediation claims.
- **Verification:** Link checker passes on modified docs; no duplicate H2 headings; grep confirms stale claims fixed or documented; remediation table matches actual file content.
- **Owner approval required:** **Partial** — root fixes under EXEC-05; locked docs require Owner approval.

### F-15 — Medium — Branch topology and hygiene create ancestry/merge confusion

- **Evidence:** Git topology table (§3.1): `develop` 1 behind main; `feature/sprint3-core-ui-navigation` 25 ahead; old `exec/exec-03-ci-sprint3-remediation` (`48a4934`) is 26 ahead with parent `8a87e83` (feature branch), not `main`; `audit/...` 13 ahead; R3 1 ahead; EXEC-04 1 ahead; 7 remote branches plus main. No branch protection, no deletion policy.
- **Risk:** Agents may branch from wrong base, open PR/merge against unexpected ancestry, treat stale branch docs as current, or lose track of active work. Branch names can imply main-based work incorrectly.
- **Severity rationale:** Medium — misleading ancestry can cause wrong-base work/merge assumptions and stale-doc reliance, but the topology itself did not mutate the baseline, and exact-SHA preflight plus merge-authority controls mitigate the impact.
- **Required correction:** Owner/Architect decide branch disposition and canonical baseline; document active branches; archive/merge/delete only with explicit Owner confirmation; every TAC records exact baseline SHA; preflight verifies ancestry.
- **Enforcement control:** Branch isolation/ancestry check; required baseline SHA in TAC/report; periodic branch inventory; branch protection and optional delete-on-merge decision.
- **Verification:** `git merge-base --is-ancestor` check for task branch; documented branch inventory matches remote; cleanup merged/deleted only with recorded approval.
- **Owner approval required:** **Yes** — branch deletion/merge/disposition and branch model.

### F-16 — Medium — Prior work evidence is branch-scoped/agent-reported and not consolidated; provenance can be overstated

- **Evidence:** PR `#1` body reports local checks PASS for `8a5046b` (agent-reported) and stale pending Actions note; GitHub run `52044240492` success is tool-reported via directly observed GitHub API response on that branch (not independently rebuilt). EXEC-04 guide/visual QA are only on unmerged branch `f69f209` (agent-reported); not in `main`. Feature QA mixes source inspection, local headless browser claims, and not-verified items; no test/Lighthouse/real-device/screen-reader artifacts on `main`; no independently verified deployment evidence exists, and external Cloudflare/DNS were not audited. Audit branch artifacts are unmerged.
- **Risk:** Local/CI/agent/branch evidence gets cited as main baseline, acceptance, or production readiness. Unmerged docs disappear from main or conflict after merge. Stakeholders overestimate verification coverage.
- **Required correction:** Require evidence ledger/classification in every task report; keep unmerged branch evidence branch-scoped; consolidate via separate authorized merge/docs task; Owner decides acceptance/merge; do not upgrade agent-reported to verified without reproduction.
- **Enforcement control:** Framework §G reporting/evidence rules; PR template requires evidence ledger/SHA/class; independent verification where required; acceptance gate checks evidence classes.
- **Verification:** Audit final reports for exact SHA/URL/class/limitations; re-run required checks in fresh checkout/CI where authorized; confirm unmerged artifacts are labeled as such.
- **Owner approval required:** **No** for framework/reporting rules; **Yes** for merges/acceptance and any new verification task authorization.

---

## 5. Risk Matrix

| Risk | Likelihood | Impact | Rating | Primary findings | Mitigation priority |
|------|------------|--------|--------|------------------|---------------------|
| Unreviewed/broken direct change to `main` or `develop` | High | High | Critical | F-01, F-02, F-09 | Protect branches + require CI/review; fix main CI |
| Agents follow stale scope/phase and implement wrong product or stall | High | High | Critical | F-03, F-04, F-05, F-12 | Owner baseline reconciliation; source hierarchy; framework preflight |
| Unmerged S3–S6 work or agent QA treated as accepted/launch-ready | High | High | High | F-06, F-08, F-11, F-16 | Owner-only acceptance; status model; evidence ledger |
| Broken main dependency/Node baseline persists | High | Medium | High | F-02, F-10 | Owner PR #1/CI decision; required check after fix |
| Sensitive data/secret or vulnerable dependency exposed | Medium | High | High | F-09, F-10 | Enable security features/Dependabot/SECURITY.md after approval |
| Taxonomy/UI/content/SEO inconsistency ships | Medium | Medium | Medium | F-03, F-05 | Canonical AD-10 cleanup; acceptance check |
| Security/privacy/performance regression from stale standards | Medium | High | High | F-13 | Reconcile standards; LCP/CSP/data review gates |
| Merge confusion from branch ancestry/stale branches | Medium | Medium | Medium | F-15 | Branch inventory/disposition; exact SHA preflight |
| Documentation trust loss / false remediation claims | High | Medium | Medium | F-14 | Docs link/claim checks; review; evidence ledger |

---

## 6. Control Maturity Assessment

Maturity scale: **L0 Absent**, **L1 Ad hoc**, **L2 Defined (documented, not enforced)**, **L3 Enforced (technical gate)**, **L4 Verified/Audited**.

| Control domain | Current state (2026-12-27) | Current level | Target | Key evidence |
|----------------|----------------------------|---------------|--------|--------------|
| Canonical source hierarchy / decision register | Present but inconsistent; later Owner decisions on unmerged branch; stale M12/D1/D3/D4/D19/AD-10 entries | L1–L2 | L3–L4 | F-03, F-04, F-05, F-12 |
| Task authorization contract | Not present in baseline; now defined in EXEC-05 framework | L0 → L2 (documented, not yet operationalized) | L3 | F-07 |
| Role boundaries / separation of duties | Brief roles in old AGENTS; no implementer/verifier/acceptance separation | L1 → L2 framework | L3 | F-07 |
| Preflight / scope lock / branch isolation | No formal preflight/scope lock; branch isolation practiced but unprotected | L1–L2 | L3 | F-01, F-07, F-15 |
| GitHub branch protection / rulesets | None; no protected branches | L0 | L3–L4 | F-01 |
| CI quality gate | Workflow exists but main failing; no tests/docs check/required status; Node 20 issue | L1–L2 | L3 | F-02, F-10 |
| PR review / code ownership | Draft PR #1 no reviews; no CODEOWNERS/PR template | L0–L1 | L3 | F-01, F-09 |
| Security/secret/dependency controls | Secret scanning/push protection/Dependabot disabled; no SECURITY.md | L0 | L3–L4 | F-09 |
| Environment / deployment controls | No GitHub environments, deployment records, or Pages configuration; external Cloudflare Pages/DNS not audited; docs describe planned preview/prod gates | L0 (docs L2 planned) | L3–L4 | F-08, F-09 |
| Acceptance / status model | Mixed planning statements; no Owner acceptance record/ledger; claims conflict | L1 | L3–L4 | F-06, F-08 |
| Evidence ledger / verification classification | Absent before EXEC-05; now defined | L0 → L2 | L3–L4 | F-07, F-16 |
| Documentation integrity / checks | Stale claims, dead references, duplicate headings, broken remediation claims | L1 | L3 | F-14 |
| Branch hygiene | Multiple stale/unmerged branches; misleading ancestry; no cleanup policy | L1 | L2–L3 | F-15 |

---

## 7. Conflict Inventory

| ID | Conflict | Locations (baseline refs) | Impact | EXEC-05 disposition | Required Owner action |
|----|----------|---------------------------|--------|---------------------|-----------------------|
| C-01 | AD-10 count/name: eight vs nine incl Nature | `DECISION_LOG.md:18`, `content/categories.json` vs `AGENTS.md:29`, `ACCEPTANCE_CRITERIA.md:28,71`, `PPS.md:208`, `PRD.md:212,234`, `SITEMAP.md:44`, page specs/journeys, root Sprint reports, `TITLE_ENGINEERING_STANDARD.md:339-340` | Wrong taxonomy/spec/UI/SEO | Root AGENTS corrected to eight; locked docs left unchanged; finding F-03 | Approve locked-doc remediation to eight |
| C-02 | Phase/status: Sprint 0/no code/M12 open vs Git/GitHub/scaffold/CI exist | `AGENTS.md:89,141`, `README.md:4`, `DECISION_LOG.md:86,192,199`, `QA_CHECKLIST.md:8,22`, `REPO_STRUCTURE.md:4`, `SPRINT_PLAN.md:20`, `MISSING_INFO_ASSUMPTIONS.md:21` vs actual repo | Wrong phase/no-code behavior; false readiness | Root AGENTS/README updated; audit F-04; locked docs queued | Approve baseline/status/decision reconciliation (M12/D1/D3/D4 etc.) |
| C-03 | Scope: static MVP AD-9 exclusions vs recorded full platform AD-13..AD-21 (AD-20 supersedes AD-9) | `PRD.md:70-73`, `PPS.md:525-528`, `TECHNICAL_ARCHITECTURE.md` vs `feature/.../docs/DECISION_LOG.md:25-40,67-75` | Wrong product scope/build authorization | Documented in F-05/layer model; no merge/implementation | Decide canonical baseline and reconciliation/merge path |
| C-04 | Docs claim branch protection/PR approval required vs GitHub unprotected | `DEVELOPMENT_STANDARDS.md:87-95`, `REPO_STRUCTURE.md:100-105` vs GitHub API 404/`protected:false`/rulesets `[]` | Unreviewed direct pushes; false assurance | Documented F-01/framework §J; no settings changed | Authorize and verify protections in separate task |
| C-05 | Acceptance/completion claims vs unverified QA/gates | feature `AGENTS.md:93` "Sprints 0–5 completed/closed" vs feature QA NOT VERIFIED items; main QA unchecked | False acceptance/merge readiness | Status kept Sprint 3 IN PROGRESS — NOT ACCEPTED; F-06 | Owner acceptance decision with evidence ledger |
| C-06 | Hosting/D19/architecture version drift | `TECHNICAL_ARCHITECTURE.md:46,58,124-147` (pinned Sprint 2, Tailwind v4 review, D19 pending) vs `package.json` Astro 6/Tailwind 3.4, feature D19 "RESOLVED (recommended)" + Astro 5 Hybrid, R3 Astro 5.18.2 | Wrong stack/version/deployment assumptions | F-12/F-05; no code change | Approve D19/architecture/version reconciliation |
| C-07 | Decision register vs actual repo config | D1/D3/D4/M12 Open vs npm/lockfile/ESLint/Prettier/Husky/GitHub repo; `DECISION_LOG.md:185` "None required" | Agents blocked/confused; assumptions | F-12; audit records | Record actual dispositions/resolutions |
| C-08 | Baseline lock wording/dead path vs actual state | `DECISION_LOG.md:125` `docs/AGENTS.md`, line 146 lock=deploy Cloudflare Pages, line 199 no Git init | Broken reference/wrong gate interpretation | F-12/F-14; root docs fixed; locked docs queued | Approve decision-log/baseline-lock correction |
| C-09 | Security/performance standard conflict | `SECURITY_STANDARDS.md:41` blanket lazy-load vs `DEVELOPMENT_STANDARDS.md:75-76`/Rule 13 LCP exception; static-only privacy/API claims vs later platform scope | LCP regression; wrong security/privacy requirements | F-13; documented | Approve standards reconciliation |
| C-10 | Cloudflare preview exit criterion vs no GitHub Pages configuration/deployment records | `ACCEPTANCE_CRITERIA.md:45` S2-5, `QA_CHECKLIST.md:27` vs GitHub Pages API 404/deployment records `[]` (external Cloudflare/DNS not audited) | Acceptance cannot be verified; false deployment claim | F-08; status model separates deployment | Decide criteria/deployment gate requirements |
| C-11 | PWA/implementation claims vs actual main | Docs/feature QA mention PWA/SPA etc vs main lacks manifest/SW/icons; feature marks installability unverified | False readiness/installability claims | F-06/F-11/F-13; documented | Approve verification plan/acceptance when authorized |
| C-12 | Prior work/branch evidence provenance | R3 PR local PASS/CI pending vs CI success; EXEC-04 docs only on unmerged branch; main has no test artifacts | Agent-reported claims cited as verified/main | F-16; evidence ledger framework | Decide merges/acceptance/verification tasks |

**No conflict in this inventory was silently resolved by editing a locked baseline document in EXEC-05.**

**Supersession rule:** No decision in this inventory is treated as superseded by inference. Only an explicit Owner-approved decision or recorded Owner authorization may supersede an earlier decision. Pending decisions (including D19 on `main`) remain pending until an explicit Owner record.

**Deployment boundary:** GitHub deployment records, GitHub environments, and GitHub Pages configuration are distinct from external Cloudflare Pages configuration and external DNS. Absence of GitHub deployment/Pages records is not proof that external deployment or DNS does not exist; neither external system was audited.

---

## 8. Evidence Provenance and Unverified Claims

| Claim / topic | Evidence class | Basis / source | Limitation |
|---------------|----------------|----------------|------------|
| Git topology, branch SHAs, main tree, configs | Directly verified | `git` commands/file reads during EXEC-05 | Snapshot on 2026-12-27; branch tips can change later |
| GitHub protection/rulesets/environments/deployments/Pages/repo settings/security flags | Directly verified | `gh api` responses during EXEC-05 | Point-in-time API state; audit account permission `ADMIN`; no org-level settings beyond accessible repo data inspected |
| PR #1 state/body/checks | Directly verified | `gh pr list/view` during EXEC-05 | PR body is a document, not independent proof of its claims |
| Actions run conclusions | Tool-reported (GitHub API response directly observed) | Run IDs `50651910636`, `50707209401`, `52044240492` retrieved via GitHub API | Underlying CI results are tool-reported; API observation is direct; EXEC-05 did not independently rebuild the branch |
| R3 local validation PASS (`npm ci`, lint, tsc, build) | Agent-reported | PR #1 body; EXEC-04 guide | Not independently reproduced in EXEC-05; exact commit `8a5046b` referenced |
| EXEC-04 local preview/visual QA | Agent-reported | `docs/LOCAL_PREVIEW_TESTING_GUIDE.md`, `docs/VISUAL_QA_CHECKLIST.md` on unmerged `f69f209` | Not merged to main; not independently reproduced; local/branch-scoped |
| Feature branch QA (Sprint 3/4/PWA) | Agent-reported | `origin/feature/sprint3-core-ui-navigation:docs/QA_CHECKLIST.md` | Unmerged/unaccepted; contains explicit NOT VERIFIED items; no independent reproduction |
| S3-13 responsive breakpoints at 640/768/1024/1280 | Not verified | Feature QA states only 390×844 and 1280×900 spot-checked | Requires manual browser resize testing when authorized |
| PWA installability/service-worker runtime | Not verified | Feature QA states icons absent (M16), runtime behavior not verified; main has no manifest/SW | Must not claim install prompt/offline works |
| Real-device / screen-reader / cross-browser testing | Not verified | No evidence artifacts found in main baseline; docs only plan | Real-device claims prohibited until evidenced |
| GitHub deployment records and environments | Directly verified (GitHub API response; rechecked read-only in EXEC-07) | `deployments: []`; `environments.total_count: 0` | Confirms GitHub records only; does not establish external hosting/deployment status |
| GitHub Pages configuration | Directly verified (GitHub API response; rechecked read-only in EXEC-07) | Pages API HTTP 404 | Confirms no GitHub Pages configuration returned; does not establish external hosting/DNS status |
| Cloudflare Pages configuration | Not verified | No Cloudflare account/configuration audit performed | Do not claim configured or absent |
| External DNS / domain binding | Not verified | No DNS/registrar/domain audit performed | Absence of GitHub Pages/deployment records is not proof that external DNS does not exist |
| Independently verified staging or production deployment | Not verified / none found | No independent deployment verification evidence in repository or GitHub records | Do not claim a deployment exists or that external deployment is absent; only that none is independently verified |
| Production readiness / paid recovery PITR/RPO/RTO | Not verified / not achieved on Free per recorded docs | Feature DECISION_LOG/TECHNICAL_ARCHITECTURE state recovery objectives not verified achievements and Free lacks automatic backups/PITR | Do not claim recovery capabilities achieved |
| Business/legal/supplier/contact facts | Not verified / prohibited to invent | No verified Owner-supplied source found on main; pending M/D items | Agents must not fabricate; use placeholders/pending labels |

---

## 9. Remediation Plan and Priority Order

### P0 — Completed in EXEC-05 (authorized scope only)

1. Create this audit with verified evidence, findings, risk matrix, maturity, conflicts, and unverified claims.
2. Create `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md` with Sections A–K, Task Authorization Contract, roles, preflight, scope lock, branch isolation, stop-work, evidence ledger, non-conflated statuses, reporting contract, and GitHub enforcement roadmap.
3. Rewrite root `AGENTS.md` as concise mandatory entry point: source hierarchy, role boundaries, authorization, preflight, scope lock, branch isolation, verification/evidence, stop-work/escalation, statuses, reporting, current verified status, and links to framework/audit.
4. Update root `README.md` for current repository status/governance links, distinguishing scaffold vs target platform and preserving exclusions/pending decisions.
5. Commit/push only these four files on dedicated branch; no PR/merge/settings/deployment.

### P1 — Owner decisions required (not started)

1. Reconcile canonical scope/baseline: AD-10 eight categories; recorded AD-13..AD-21/AD-20 vs main AD-9; D19; Astro/Tailwind/Node baseline; M12/D1/D3/D4 dispositions; baseline-lock wording/dead refs.
2. Decide PR `#1` disposition (update body, merge, or alternative fix) and get main CI green on exact SHA.
3. Authorize (or decline) GitHub governance settings task: branch protections/rulesets, required checks/reviews, CODEOWNERS, secret scanning/push protection, Dependabot/SECURITY.md, environments/deployment gates.
4. Decide active branch model and disposition of stale/unmerged branches (including feature branch, old EXEC-03 branch, develop, audit/EXEC-04 branches).
5. Decide whether/how to update and re-lock acceptance criteria/QA/standards docs after reconciliation.

### P2 — Separate authorized implementation/verification tasks (not started)

1. Configure and verify GitHub protections/security/environments; document before/after API evidence.
2. Harden CI (supported Node runtime, lockfile/dependency baseline, tests, typecheck/docs checks, least-privilege permissions, concurrency); keep deploy separate.
3. Remediate locked docs through Owner-approved change control (taxonomy, phase/status, decision log, architecture/security/acceptance/QA references, dead links, duplicate/stale claims).
4. Sprint 3 verification/remediation and any Sprint 4+ work only after explicit Owner authorization; update evidence ledger and apply acceptance gate.
5. Branch cleanup/merge only under explicit Owner/Architect authorization and recorded evidence.

---

## 10. EXEC-05 Criteria Evidence Ledger

Final verification checks run before commit; commit/push verification recorded in the final handoff report because the audit file cannot contain its own final commit SHA.

| ID | Criterion | Evidence class | Evidence / source | Result |
|----|-----------|----------------|-------------------|--------|
| E-01 | Dedicated branch created from exact authorized baseline `6cd9fce` with no unrelated commits | Directly verified | `git rev-parse HEAD` = `6cd9fce...` at preflight; `git merge-base --is-ancestor`; `git diff --name-only` shows only 4 authorized files | PASS (pre-commit/verified in final report post-commit) |
| E-02 | Audit actual GitHub state, not just docs | Directly verified (GitHub API responses); Actions run conclusions Tool-reported (GitHub API responses directly observed) | `gh api` protection 404, rulesets `[]`, protected flags `false`, environments 0, deployments `[]`, Pages 404, repo settings/security flags, PRs, and Actions run metadata/conclusions (§3) | PASS |
| E-03 | Prior agent reports/evidence classified; no unsupported claims | Directly verified marking | §3.5, §8, findings F-02/F-06/F-16; R3/EXEC-04/feature QA labeled agent-reported/unmerged; real-device/PWA/production not verified | PASS |
| E-04 | `docs/GOVERNANCE_HARDENING_AUDIT.md` contains findings with ID, severity, evidence, risk, correction, enforcement, verification, Owner-approval flag; risk matrix; conflict inventory | Directly verified | This document §§4–8 | PASS |
| E-05 | `docs/AGENT_GOVERNANCE_AND_EXECUTION_FRAMEWORK.md` covers Sections A–K including TAC, roles, preflight, scope lock, evidence ledger, statuses `PLANNED`…`SPRINT ACCEPTED`/`SPRINT REJECTED`, GitHub roadmap, separate baseline/target/actual/decision layers | Directly verified | Framework headings A–K and §§B, D, G, H, J | PASS |
| E-06 | Root `AGENTS.md` concise and enforces source hierarchy, roles, mandatory authorization, preflight, scope lock, branch isolation, verification/evidence, stop-work/escalation, acceptance states, reporting; no stale AD-10/Sprint 0/M12/no-code contradictions | Directly verified | Re-read `AGENTS.md`; framework links; git diff | PASS |
| E-07 | `README.md` acknowledges actual scaffold + CI, not accepted/production-ready, distinguishes scaffold/target platform, preserves exclusions/pending decisions, links governance docs | Directly verified | Re-read `README.md`; diff | PASS |
| E-08 | Locked PRD/PPS/architecture/design/acceptance baselines and approved decisions untouched; unresolved conflicts documented for Owner approval | Directly verified | `git diff --name-only main...HEAD` only 4 authorized files; locked docs unchanged; §7 conflict inventory; root AGENTS flags reconciliation | PASS |
| E-09 | Governance/documentation only; no application source/UI, Sprint 3–7 implementation, dependency/lockfile/CI workflow changes, settings changes, PR modification/creation, merge, deployment, DNS/secrets/production changes | Directly verified | `git diff --name-only main...HEAD`; `git status`; GitHub PR/settings read-only checks; final report | PASS |
| E-10 | Preserve `main`, existing branches, untracked `baligo.tours.code-workspace`; no commit to main/develop | Directly verified | Pre/post `git rev-parse main`, `git ls-remote`, `git status --short`; branch push only to EXEC-05 branch | PASS (pre-push; post-push verification in final report) |
| E-11 | Commit and push all four completed files on dedicated branch; report branch, final SHA, compare URL | Directly verified post-commit | `git commit`, `git push -u origin exec/exec-05-governance-hardening-2026-12-27`, `git rev-parse HEAD`, `git ls-remote` | Recorded in final handoff report |
| E-12 | Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**; no next action started automatically; Sprint 7 BUILD not authorized | Directly verified | Framework §H.4, root AGENTS, README, audit status; final report | PASS |

### Current EXEC-05 completion status

**EXEC-05 COMPLETE** for the authorized governance/documentation scope only, subject to final commit/push verification in the handoff report. This is **not** a sprint acceptance, merge authorization, deployment, or production-readiness claim.

---

## 11. Exclusions and Limitations

- No application source/UI, tests, dependencies, lockfiles, CI workflows, or GitHub settings were changed.
- No PR was opened, modified, reviewed, merged, or closed; PR `#1` remains draft/open.
- No deployment, Pages/Cloudflare setup, DNS, secrets, billing, or production action was performed.
- No Sprint 3 acceptance or Sprint 4–7 authorization was granted; Sprint 3 remains IN PROGRESS — NOT ACCEPTED and Sprint 7 BUILD MODE remains NOT AUTHORIZED.
- GitHub state is a point-in-time read-only snapshot; external Cloudflare/DNS/business/legal systems were not audited.
- File line references use `main@6cd9fce` for the pre-EXEC-05 baseline; the modified EXEC-05 branch files differ where noted.
- No claim in this audit should be read as independent verification of prior agent-reported local tests, real-device behavior, accessibility conformance, PWA installability, security compliance, or production readiness.

---

## 12. EXEC-07 Governance Consistency Remediation Ledger

> **Task:** EXEC-07 — governance consistency remediation only. **Baseline:** `b44bb862cdf6b55c530f51a48133bef22c97bebf` on `exec/exec-05-governance-hardening-2026-12-27`. **Task branch:** `exec/exec-07-governance-consistency-remediation-2026-12-27`. This ledger is self-verified by the implementing agent; independent Owner-side audit remains pending. It does not adopt the framework, approve EXEC-05/EXEC-07, or authorize any subsequent task.

| Finding | Original EXEC-06 issue | Correction applied | Files / sections changed | Status |
|---------|------------------------|--------------------|--------------------------|--------|
| **F-01** | Contradictory Coding Agent authority for merge, force-push, shared-history rewrite, branch deletion, and repository protection/security settings | Established one absolute rule: Coding Agents are prohibited from those actions even under a general repository-write TAC; only the Product Owner or an explicitly designated repository maintainer may perform them through separately authorized procedures | `AGENTS.md` §§1, 3, 5; framework §§B.3, C.1, C.2, D.2, E.4, H.4, I.2, J.2; `README.md` §§2, 4, 7; this audit §§1, 2.4, 7 | PASS |
| **F-02** | GitHub Actions conclusions classified as “Directly verified” while definitions/examples called them tool-reported | Distinguished direct API/CLI observation from the external service result; CI results are now Tool-reported with direct API observation noted, and agent-reported local checks remain Agent-reported | Framework §§G.1, G.3; this audit §§2.2, 3.3, 8, F-16 | PASS |
| **F-03** | Framework allowed supersession “clearly implied and recorded” | Removed implied supersession; only an explicit Owner-approved decision or recorded Owner authorization expressly identifying the superseded decision may supersede; pending decisions preserved | `AGENTS.md` §1; framework §B.1; this audit §§2.4, 7 | PASS |
| **F-04** | Roadmap assumed required check name `CI / build` | Requires verifying the actual GitHub Actions check-run/job context before configuring repository protection; no settings changed | Framework §§J.2, J.3; this audit §4 (audit finding F-01 verification) | PASS |
| **F-05** | Absolute deployment-absence wording exceeded GitHub evidence boundary | Distinguished GitHub deployment records/environments, GitHub Pages configuration, external Cloudflare Pages configuration, external DNS, and independently verified staging/production deployment; documented external systems as Not verified | `AGENTS.md` §3; `README.md` status/§2; framework §§B.3, G.1, H.1, H.4, J.1; this audit §§1, 3.2, 3.4, 4, 7, 8 | PASS |
| **F-06** | Overbroad “components not wired into layouts/pages” wording | Distinguished component source existence, import, rendering through `DefaultLayout`, presence on actual routes, and tested behavior; only `Header`/`Footer` are wired on actual routes and no component behavior tests exist | `AGENTS.md` §3; `README.md` §2; framework §B.3; this audit §§1, 3.4, 4 | PASS |
| **F-07** | Hybrid `Low/Medium` audit severity and missing framework severity scale | Standardized Critical / High / Medium / Low / Informational with definitions and required impact explanation; changed audit F-15 to Medium with severity rationale and risk-matrix rating to High | Framework §G.4; this audit §4 (severity scale and F-15), §5 | PASS |
| **F-08** | README pending-decisions list omitted D19 | Added D19 as PENDING REVIEW on `main` with the unmerged branch recommendation explicitly not final; aligned decision-layer wording without changing any decision status | `README.md` §4; framework §B.3; this audit §§3.5, 7, 12; `AGENTS.md` §4 statuses preserved | PASS |

**Scope and status statement:** Only the four EXEC-07 authorized files were changed. No application source, dependencies/lockfiles, CI workflow, locked baseline, GitHub setting, PR, merge, deployment, or acceptance status was changed. D19 remains pending on `main`; all other pending decisions remain pending. Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**; Sprint 4–6 work remains not accepted; Sprint 7 BUILD MODE remains **NOT AUTHORIZED**. Framework adoption remains a Product Owner decision.

---

## 13. EXEC-09 Owner Decision Recording & Locked-Baseline Reconciliation (Task Completion Ledger)

> **Task:** EXEC-09 — Owner Decision Recording & Locked-Baseline Reconciliation. **Mode:** CONTROLLED EXECUTION — DOCS / GOVERNANCE ONLY. **Baseline:** `main` at `6cd9fced52d59238ee170f4d98caf91cbea21779`; task branch `exec/exec-09-owner-decision-reconciliation-2026-12-27` created from EXEC-07 baseline `991b699c9122aa11beb98aa8571c11b89daf5c82`. **Authorization level:** DOCS/GOVERNANCE ONLY. **Allowed actions:** edit/commit/push docs/governance Markdown only. **Exclusions:** application source/UI, `package.json`, `package-lock.json`, CI workflows, runtime settings; merge/PR creation/modification; branch deletion/history rewrite; GitHub settings/protection/rulesets/secrets/environments/security; Cloudflare/DNS/hosting provisioning; deployment/publish; sprint acceptance; Sprint 4–7 BUILD authorization.

### 13.1 Owner-Approved Resolutions Applied (R-01..R-09)

The Product Owner explicitly approved the Architect's recommended reconciliation decisions R-01 through R-09. They are recorded as Owner-approved in `docs/DECISION_LOG.md` §11 (reconciled record) and applied to the documentation baseline on the dedicated EXEC-09 branch. They are **not merged to `main`** by EXEC-09.

| ID | Topic | Owner-Approved Resolution Applied |
|----|-------|-----------------------------------|
| R-01 | Platform scope | **AD-20 is the governing platform scope and supersedes AD-9.** AD-9 retained as historical MVP scope record. Platform target, historical MVP delivery scope, and authorized sprint implementation distinguished. Full-platform implementation and Sprint 4–7 BUILD remain **NOT AUTHORIZED**. |
| R-02 | Product taxonomy | **AD-10 remains canonical: eight** official BaliGO categories (Tours, Experiences, Activities, Culinary, Workshops & Classes, Retreats, Mobility, Hospitality). Nature remains a discovery/filter attribute only, not a ninth category. Conflicting locked-document taxonomy references corrected. |
| R-03 | Architecture and hosting | **Cloudflare Pages remains the hosting target.** D21 Astro Hybrid direction recorded as approved architectural direction. Adapter implementation, Workers changes, architecture spikes, and provisioning outside this directive; not implemented/authorized. |
| R-04 | Toolchain | **R3 recovery baseline adopted:** Astro **5.18.2**, Node **24**, aligned lockfile (`package-lock.json`). Recorded as canonical runtime/version baseline. Tailwind v4 evaluation deferred. Application dependencies and CI not modified by EXEC-09. |
| R-05 | Decision register | Resolved/recorded: D1 npm; D3 ESLint + Prettier; D4 Husky + lint-staged (pre-commit hook activation requires separate implementation verification; no tracked `.husky/pre-commit` on `main`, R3, or feature branch); M12 resolved (existing repo `inatayana/baligo.tours`); D5 superseded (Sora + Plus Jakarta Sans); D9 superseded (AD-14/AD-16 real pricing). Dead `docs/AGENTS.md` reference corrected → `AGENTS.md`. Stale baseline-lock wording corrected. Supersession recognized only as Owner-approved records, not inferred from branch content alone. |
| R-06 | Phase and status | Obsolete Sprint 0 / no-code / no-Git statements reconciled as historical. Documentation aligned with verified repo/project state. **Sprint 3 remains IN PROGRESS — NOT ACCEPTED.** Unverified QA items preserved. Sprint acceptance never inferred from branch labels, agent reports, or commit existence. |
| R-07 | Acceptance, QA, and standards | Taxonomy and acceptance-criteria drift corrected. Code review, CI, merge, deployment, manual QA, accessibility, and Owner acceptance separated. All NOT VERIFIED/PENDING items preserved. Security/development standards contradictions reconciled (historical MVP vs AD-20 platform target; Rule 13 LCP prioritization). No external configuration, deployed CSP, PWA installability, service-worker runtime, or manual accessibility validation claimed without evidence. |
| R-08 | CI, PR, and branch model | Toolchain/CI recovery disposition recorded: R3 baseline selected (R-04). **PR #1 remains unmerged pending separate merge authorization.** No agent may merge, delete branches, rewrite shared history, or change repository settings. Branch inventory/disposition recorded; no branch deletion or merge performed. |
| R-09 | Governance | **EXEC-05/07 governance framework approved in principle** by Owner, subject to reconciliation and independent verification conditions in EXEC-08-R1. Documented governance is distinct from implemented enforcement. GitHub branch protection, rulesets, security features, environments, deployment controls, and external Cloudflare/DNS verification require separate authorization; not claimed active. |

### 13.2 Scope Layers (Do Not Conflate)

| Layer | Position |
|-------|----------|
| **Platform target** | AD-20 / AD-13..AD-21 / D20, D21, D25, D30, D34 / M31 strategy: complete discovery, booking, payment, administration, and e-voucher platform. Architecture/strategy approved; **not implemented, not provisioned, not authorized for BUILD**. |
| **Historical MVP delivery scope** | AD-9 static pre-launch marketing website, retained as superseded historical record; UI/CTA/content documents remain historical MVP specifications unless and until superseded by an authorized platform update. |
| **Authorized sprint implementation** | `main` minimal Astro scaffold only (no platform backend/booking/payment/admin/PWA). `feature/sprint3-core-ui-navigation` unmerged/unaccepted. Sprint 3 **IN PROGRESS — NOT ACCEPTED**; Sprint 4–6 not accepted; Sprint 7 BUILD **NOT AUTHORIZED** (G4; M26/G3 open; final Free Tier staging service setup pending; production excluded). |

### 13.3 Changed Files (docs/governance only)

| File | Change summary |
|------|----------------|
| `docs/DECISION_LOG.md` | Added EXEC-09 reconciled status + R-01..R-09; marked AD-9 **SUPERSEDED by AD-20**; added AD-13..AD-21; recorded D19 resolved, D20/D21/D25/D30/D34/M31/FREE-TIER-FIRST reconciliation caveats; updated D1/D3/D4/M12/D5/D9 entries; fixed dead `docs/AGENTS.md` → `AGENTS.md`; updated stale baseline-lock/Sprint 0/no-Git wording; preserved historical sections and pending decisions; added §11 EXEC-09 reconciliation record, §11.1 scope layers, §11.2 architecture/CI/governance records, §11.3 pending decisions/gates. |
| `AGENTS.md` | Added EXEC-09 reconciled status blockquote; AD-9 SUPERSEDED by AD-20; AD-10 canonical eight categories; D19 resolved; D21 Astro Hybrid direction; R3 toolchain baseline; R-05 decision register corrections; R-09 governance in principle; AD-13..AD-21/D20+ platform decisions recognized; updated "conflicts unresolved" wording to "reconciled under EXEC-09"; preserved Sprint 3 NOT ACCEPTED, Sprint 7 NOT AUTHORIZED, PR #1 unmerged, external systems not verified. |
| `README.md` | EXEC-09 reconciled status + R-01..R-09 in status blockquote; AD-20 governing scope supersedes AD-9; eight categories canonical; D19/D21/toolchain R3 baseline; decision statuses corrected; framework adoption in principle with enforcement gaps explicit; Sprint 3 NOT ACCEPTED, Sprint 7 NOT AUTHORIZED, PR #1 unmerged, external systems not verified; platform target/historical MVP/authorized sprint implementation layers separated; pending decisions/gates listed; change control/no-approval-no-deployment wording preserved. |
| `docs/PRD.md` | Reconciled status blockquote distinguishing AD-20 platform target vs MVP delivery scope vs authorized sprint implementation; `PRD-US-02`/`PRD-AC-07` now 8 chips (plus All); updated AD-9/AD-20 historical/current context and D19 wording; added historical MVP scope note to business/functional requirements; CTA trace updated; excluded-scope table reconciled; AD traceability table updated. |
| `docs/PPS.md` | §6 heading renamed from “Nine Approved BaliGO Categories” to eight; WHAT/nine/eight inconsistencies fixed; AD-20/AD-9 historical and D19/D21 direction notes added; hosting/Astro/Tailwind toolchain references updated; `crafted` internal slug note for Workshops & Classes; booking CTA/form treated as historical MVP + AD-18 platform direction; historical MVP exclusions table superseded; platform constraints/limitations reconciled; Section 18 architecture baseline reconciled; document status updated. |
| `docs/TECHNICAL_ARCHITECTURE.md` | Added reconciled status; D19 resolved Cloudflare Pages retained; D21 Astro Hybrid direction recorded (not implemented/provisioned); canonical toolchain baseline Astro 5.18.2/Node 24/aligned lockfile (R-04); Tailwind v4 evaluation deferred; security considerations split historical MVP vs platform target; hosted architecture comparison section marked resolved with historical comparison retained; data flow section reconciled; CI/CD deployment unverified note added. |
| `docs/SECURITY_STANDARDS.md` | Added reconciled status; static-only/no-user-data/no-external-API reconciled as historical MVP scope superseded in target by AD-20 while implementation remains unbuilt; pending CSP/caching/PWA details retained; blanket lazy-loading corrected to Rule 13 LCP exception; documented controls vs verified deployment distinguished; historical MVP exclusions table superseded by AD-20; sign-off marked evidence-required/not claimed complete. |
| `docs/ACCEPTANCE_CRITERIA.md` | Reconciled status blockquote; S1-2 fixed to exactly eight categories (Nature removed as primary category); S4-1 nine-category schema → eight-category; Definition of Done split into separate evidence dimensions (code review, CI, merge, deployment, manual QA, accessibility, Owner acceptance); AD-9/scope statements updated with AD-20 context; EXEC-09 reconciliation note added; pending platform decisions added. |
| `docs/QA_CHECKLIST.md` | Added reconciled status; Sprint 0 “No code created yet” marked historical; all NOT VERIFIED/PENDING evidence explicit; CI/local/manual/accessibility/deployment/Owner acceptance separated; PWA/CSP/caching pending and install-prompt rule kept; Sprint 3 IN PROGRESS — NOT ACCEPTED; Sprint 4–7 BUILD NOT AUTHORIZED; sign-off Owner-only, not granted. |
| `docs/DEVELOPMENT_STANDARDS.md` | Added reconciled status; stale no-code header removed/qualified; D1/D3/D4 adopted (npm, ESLint+Prettier, Husky+lint-staged; hook activation pending implementation verification); branch-protection claims corrected to actual unenforced GitHub state (documented target vs verified current state); decisions-confirmation section updated; INP/LCP rules kept intact; testing standards separated; pending decisions reconciled. |
| `docs/SPRINT_PLAN.md` | Added reconciled status; Sprint 0 marked historical/completed planning phase, not current phase; M12 blocker/current-phase contradiction removed; R3 toolchain baseline and R-08 branch-model disposition recorded (PR #1 unmerged; merge/branch deletion separate authorization); pending decisions/D19 resolved note/R-09 governance update; blockers/gates/risks reconciled; Sprint 3 IN PROGRESS — NOT ACCEPTED; Sprint 4–7 BUILD NOT AUTHORIZED. |
| `docs/MISSING_INFO_ASSUMPTIONS.md` | M12 resolved; D1/D3/D4 adopted; D19 resolved Cloudflare retained; D5/D9 supersession records per R-05; A3/A4/A9 updated to preserve AD-20 platform target vs MVP historical scope; open questions reconciled; sign-off updated (historical scope exclusions superseded by AD-20); pending platform decisions/gates added (§3a). |
| `docs/REPO_STRUCTURE.md` | Added reconciled status; “No code created yet” removed as current state; branch-protection table updated to distinguish target vs verified current state; npm package manager and existing repo identity recorded; actual solution differs from planned tree (minimum scope) noted; decisions requiring confirmation reconciled (M12/D1/D4/D4/R-04/D19). |
| `docs/BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md` | Added EXEC-09 reconciliation note marking stale Sprint 0/no-Git/M12-pending/D19-pending/AD-9 statements historical and pointing to reconciled decisions; historical package preserved; MVP exclusions table superseded context updated; pending decisions section marked historical snapshot; readiness assessment reconciled. |
| `docs/SITEMAP.md` | Line 44: nine → eight AD-10 categories (WHAT mapped to eight categories; Nature discovery/filter attribute). |
| `docs/COMPONENT_SPECS.md` | L256 “9 approved categories” → 8; L282 Places to See group Nature removed; L315 Nature mega-menu row removed; L366-368 breadcrumb Nature → Activities; L546 category list → 8 AD-10 canonical with Nature note; L550 selected display example Nature→Culinary; L597 filter layout Nature removed. |
| `docs/PAGE_SPECS_HOMEPAGE.md` | Discovery cards Nature → Tours (replaced Nature card); L170 “(9 category links)” → “(8 category links — AD-10 canonical; R-02)”; L213 “9 category grid” → “8 category grid”; L413 discovery_card_click Nature removed; category mapping Nature removed. |
| `docs/PAGE_SPECS_EXPLORE.md` | Filter chips `[All] [Nature] [Culinary]…` → Nature removed (3 instances); L261 priceType AD-9/D9 superseded note added; L310 category mapping Nature removed; L191 `?what=nature` → `?what=activities`. |
| `docs/PAGE_SPECS_PRODUCT_DETAIL.md` | Breadcrumb Nature → Activities (2 instances); category mapping Nature removed. |
| `docs/PAGE_SPECS_CONTACT.md` | Category mapping Nature removed. |
| `docs/USER_JOURNEYS.md` | L30 “9 category chips” → “8 category chips (+ All) + sort dropdown (AD-10 canonical; EXEC-09 R-02)”. |
| `docs/VISUAL_DIRECTION.md` | Font stack DM Sans → Sora/Plus Jakarta Sans (D5 superseded per R-05); L344 “9 category chips” → “8 category chips (+ All; AD-10 canonical, EXEC-09 R-02)”. |
| `PRODUCT_UX_DECISIONS.md` | Reconciliation note added; “All + 9 categories” → “All + 8 categories”; “Filter Chips (9 categories)” → “Filter Chips (8 categories + All)”; “Nine categories” row → “Eight categories”; AD-9 MVP problem marked historical MVP (superseded by AD-20). |
| `MOBILE_FIRST_UX_REVIEW.md` | Reconciliation note added; “Nine Categories (AD-10)” → “Eight Categories (AD-10 — canonical, EXEC-09 R-02)” with Nature removed and Crafted/Workshops & Classes internal-slug note; “All 9 chips” → “All 8 category chips (+ All)”; WHAT Select “9 categories + All” → “8 categories + All”; “All + 9 categories” → “All + 8 categories”. |
| `docs/DESIGN_SYSTEM.md` | Category accent tokens annotated: `--color-category-crafted` internal slug for Workshops & Classes; `--color-category-nature` marked retained internal token only — Nature not customer-facing category. |
| `docs/DESIGN_HANDOFF_PACKAGE.md` | Taxonomy consistent (8 categories); no change needed beyond existing AD-10 row (already “8 BaliGO Categories”). |
| `docs/ACCESSIBILITY_ANNOTATIONS.md` | Breadcrumb/category filter “Nature” references → “Activities”; mega menu item “Nature & Landscapes” → “Cultural & Local Journeys”; breadcrumb current “Nature” → “Activities”. |
| `docs/TITLE_ENGINEERING_STANDARD.md` | Reviewed: already consistent with eight categories (Nature as secondary discovery dimension); no taxonomy change needed; status blockquote/pending reviewed — no silent rewrite. |
| `docs/VISUAL_REVIEW_PACKAGE.md` | Reviewed: “Nature” chip present as secondary discovery (consistent with AD-10); no taxonomy change required; D19/M12 statuses left as historical review items (not part of locked baseline taxonomy set). |
| `docs/GOVERNANCE_HARDENING_AUDIT.md` | This section (13) appended — EXEC-09 task completion ledger with evidence classifications, changed-file scope, checks, no enforcement/deployment/sprint-acceptance claims, remaining unverified items. Historical findings/conflicts preserved except noting EXEC-09 resolution status/remaining gaps. |

### 13.4 Evidence Ledger (Classified)

| Claim | Evidence class | Source / command | Result / limitation |
|-------|----------------|------------------|---------------------|
| Branch `exec/exec-09-…` created from EXEC-07 baseline `991b699`; main local/remote match `6cd9fce` | Directly verified | `git status --short --branch`, `git rev-parse HEAD`, `git log -5`, preflight (EXEC-08-R1 confirmed) | Snapshot on 2026-12-27 |
| All edits limited to docs/governance Markdown files | Directly verified | `git diff --name-status` (staged+modified) | `baligo.tours.code-workspace` untracked and untouched |
| No application source, `package.json`, `package-lock.json`, CI workflows changed | Directly verified | `git diff --name-status`; scope lock observed | Only docs/ + AGENTS.md + README.md + audit |
| GitHub state unchanged (no settings/protection/deployment by EXEC-09) | Directly verified | Read-only GitHub state from prior audit (EXEC-05/07); no `.github` edits | No GitHub settings calls made by EXEC-09 |
| `main` CI failing at `npm ci` (Astro `^6.0.0` vs `@astrojs/tailwind@6.0.2`, Node 20); R3 branch CI success Tool-reported | Tool-reported (GitHub API) | Run `50707209401` (main, fail); run `52044240492` (R3 branch, pass); not merged | Branch run ≠ `main` proof; not independently rebuilt |
| AD-13..AD-21, D20/D21/D25/D30/D34, M31 from feature branch (Owner directive) | Tool-reported (git show) | `git show origin/feature/sprint3-core-ui-navigation:docs/DECISION_LOG.md` L1–175 | Unmerged/unaccepted; recorded as Owner-approved direction, not inferred from branch content alone per R-05 |
| Branch protection/rulesets/environments/deployments/Pages absent/disabled | Directly verified | Prior audit EXEC-05/07 (`gh api`: protection 404, rulesets `[]`, environments 0, deployments `[]`, Pages 404) | Point-in-time; not re-audited by EXEC-09 |
| Sprint 3 IN PROGRESS — NOT ACCEPTED; Sprint 7 BUILD NOT AUTHORIZED | Directly verified | `AGENTS.md`, `README.md`, audit §3; Owner status | Acceptance is Owner-only; not self-accepted |

### 13.5 Checks Performed

- `git status --short --branch`, `git rev-parse HEAD`, `git log -5 --oneline --decorate` — branch/HEAD match TAC baseline; clean worktree except pre-existing untracked `baligo.tours.code-workspace` (left untouched).
- Focused grep scan across all Markdown for stale `nine`/`9 category`/`Nature primary category`, AD-9 unmarked status conflicts, `docs/AGENTS.md` dead references, Sprint 0 current/no-code/no-Git, protected-branch claim contradictions, D19 pending stale claims, nine-category schema. Affected locked docs corrected where within EXEC-09 scope; historical review-package items (e.g., `mockups/*`, `SPRINT_0_*`, `SPRINT_1_*`, `Sprint0` reports) preserved as historical artifacts and not silently rewritten unless part of the reconciliation set.
- `git diff --check` — no whitespace/conflict markers introduced (to be re-run pre-commit).
- `git diff --name-status` — confirms only authorized docs/governance Markdown files changed.

### 13.6 Remaining Unverified / Pending Items (Not Resolved by EXEC-09)

- Later pending business/platform decisions: D22 payment gateway, D23 transactional email, D24 WhatsApp automation, D26 customer accounts, D27 payment policy, D28 cancellation/refund/reschedule, D29 voucher/reminder, D31 analytics/monitoring, D32 business contact/sender identity, D33 data retention/privacy, D35 currency/tax. (Do not implement by assumption.)
- Legacy pending: D6 dark mode, D7 blog, D8 contact form endpoint, D10 PWA implementation details, D11 CSP details, D12 caching, D13 SEO meta tags implementation, D14 sitemap/robots generation, D15 accessibility audit tooling, M13/M14 legal/trademark, M16/M17/M18.
- Open gates: M26 admin identity/role designation; G3 staging access; G4 Sprint 7 BUILD MODE **NOT AUTHORIZED**. M31 final Free Tier staging service setup pending; paid upgrades/billing not approved; production excluded until separate launch authorization.
- External Cloudflare Pages configuration and external DNS not audited/verified. No independently verified staging/production deployment. PWA installability/service-worker runtime not verified. Manual accessibility validation not evidenced.
- `main` CI failing at `npm ci`; R3 baseline (Astro 5.18.2, Node 24, aligned lockfile) selected but PR #1 unmerged; post-merge CI must be verified on the exact new `main` SHA.
- Governance documented, not enforced. GitHub protections/rulesets/security features/environments/deployment gates require separate Owner-authorized task.

### 13.7 What EXEC-09 Does NOT Claim

- No sprint acceptance (Sprint 3 remains IN PROGRESS — NOT ACCEPTED; Sprint 4–6 not accepted).
- No Sprint 4–7 BUILD authorization (G4 open; production excluded).
- No merge, branch deletion, history rewrite, PR creation/modification, or GitHub settings change.
- No deployment, Cloudflare/DNS provisioning, or external service change.
- No application source, dependency, lockfile, or CI workflow modification.
- No claim of active branch protection, deployed CSP, PWA installability, service-worker runtime, or manual accessibility conformance.
- Documentation reconciliation ≠ implementation readiness ≠ acceptance ≠ deployment.

---

*End of EXEC-09 Owner Decision Recording & Locked-Baseline Reconciliation ledger. Amends prior audit sections only by noting EXEC-09 resolution status; historical findings and conflicts preserved pending Owner reconciliation/merge of the EXEC-09 branch.*
