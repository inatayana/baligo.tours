# AUDIT EVIDENCE INDEX

**Purpose:** Index all evidence used in the audit: file paths, relevant sections, commit hashes, test commands, and verification limitations.

---

## A. Repository Evidence

| Evidence | Path | Commit/Version | Notes |
|----------|------|----------------|-------|
| AGENTS.md | `D:\_Project\baligo.tours\AGENTS.md` | HEAD `6cd9fced52d59238ee170f4d98caf91cbea21779` | Governance, AD‑1‑12, D16‑D19 |
| DECISION_LOG.md | `D:\_Project\baligo.tours\DECISION_LOG.md` | HEAD `6cd9fced...` | Records approved decisions |
| DESIGN_SYSTEM.md | `D:\_Project\baligo.tours\DESIGN_SYSTEM.md` | HEAD | Design tokens |
| COMPONENT_SPECS.md | `D:\_Project\baligo.tours\COMPONENT_SPECS.md` | HEAD | Component specs |
| BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md | `D:\_Project\baligo.tours\BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md` | HEAD | Baseline lock, category count conflict |
| BRAND_BUSINESS_ARCHITECTURE.md | `D:\_Project\baligo.tours\BRAND_BUSINESS_ARCHITECTURE.md` | HEAD | Brand identity |
| PRODUCT_UX_DECISIONS.md | `D:\_Project\baligo.tours\PRODUCT_UX_DECISIONS.md` | HEAD | UX decisions |
| SPRINT_PLAN.md | `D:\_Project\baligo.tours\SPRINT_PLAN.md` | HEAD | Sprint planning |
| SPRINT_0_SIGN_OFF_PACKAGE.md | `D:\_Project\baligo.tours\SPRINT_0_SIGN_OFF_PACKAGE.md` | Commit `a5678e9` | Sprint 0 sign‑off |
| SPRINT_0_CLOSURE_REPORT.md | `D:\_Project\baligo.tours\SPRINT_0_CLOSURE_REPORT.md` | Commit `a5678e9` | Sprint 0 closure |
| SPRINT_0_FINAL_VERIFICATION.md | `D:\_Project\baligo.tours\SPRINT_0_FINAL_VERIFICATION.md` | Commit `a5678e9` | Sprint 0 verification |
| SPRINT_1_READINESS.md | `D:\_Project\baligo.tours\SPRINT_1_READINESS.md` | HEAD | Sprint 1 readiness (no work) |
| SPRINT_1_EXECUTION_SUMMARY.md | `D:\_Project\baligo.tours\SPRINT_1_EXECUTION_SUMMARY.md` | HEAD | Sprint 1 summary (empty) |
| PRD.md | `D:\_Project\baligo.tours\docs\PRD.md` | HEAD | Product requirements |
| PPS.md | `D:\_Project\baligo.tours\docs\PPS.md` | HEAD | Platform specifications |
| ACCEPTANCE_CRITERIA.md | `D:\_Project\baligo.tours\docs\ACCEPTANCE_CRITERIA.md` | HEAD | Acceptance criteria |
| QA_CHECKLIST.md | `D:\_Project\baligo.tours\docs\QA_CHECKLIST.md` | HEAD | Generic QA checklist |
| SECURITY_STANDARDS.md | `D:\_Project\baligo.tours\docs\SECURITY_STANDARDS.md` | HEAD | Security standards (CSP) |
| MOBILE_FIRST_UX_REVIEW.md | `D:\_Project\baligo.tours\MOBILE_FIRST_UX_REVIEW.md` | HEAD | Mobile‑first UX |
| REPO_STRUCTURE.md | `D:\_Project\baligo.tours\docs\REPO_STRUCTURE.md` | HEAD | Repo structure |
| TECHNICAL_ARCHITECTURE.md | `D:\_Project\baligo.tours\docs\TECHNICAL_ARCHITECTURE.md` | HEAD | Technical architecture |
| DEVELOPMENT_STANDARDS.md | `D:\_Project\baligo.tours\docs\DEVELOPMENT_STANDARDS.md` | HEAD | Development standards |
| HERO_COPY_PROPOSALS.md | `D:\_Project\baligo.tours\docs\HERO_COPY_PROPOSALS.md` | HEAD | Hero copy |
| CONTENT_MATRIX.md | `D:\_Project\baligo.tours\docs\CONTENT_MATRIX.md` | HEAD | Content matrix |
| VISUAL_DIRECTION.md | `D:\_Project\baligo.tours\docs\VISUAL_DIRECTION.md` | HEAD | Visual direction |
| VISUAL_REVIEW_PACKAGE.md | `D:\_Project\baligo.tours\docs\VISUAL_REVIEW_PACKAGE.md` | HEAD | Visual review |
| VISUAL_APPROVAL_PACKAGE.md | `D:\_Project\baligo.tours\docs\VISUAL_APPROVAL_PACKAGE.md` | HEAD | Visual approval |
| TITLE_ENGINEERING_STANDARD.md | `D:\_Project\baligo.tours\docs\TITLE_ENGINEERING_STANDARD.md` | HEAD | Engineering title standard |
| ACCESSIBILITY_ANNOTATIONS.md | `D:\_Project\baligo.tours\docs\ACCESSIBILITY_ANNOTATIONS.md` | HEAD | Accessibility |
| design files under `docs/` (all) | `D:\_Project\baligo.tours\docs\*.md` | HEAD | Governance docs |
| `package.json` | `D:\_Project\baligo.tours\package.json` | HEAD `6cd9fce` | Dependencies: `astro@6.0.0`, `@astrojs/tailwind@6.0.2`, `@astrojs/react` |
| `package-lock.json` | `D:\_Project\baligo.tours\package-lock.json` | HEAD | Locked versions |
| `astro.config.mjs` | `D:\_Project\baligo.tours\astro.config.mjs` | HEAD | Integrations: react, tailwind, sitemap |
| `tailwind.config.js` | `D:\_Project\baligo.tours\tailwind.config.js` | HEAD | Design tokens, content config |
| `postcss.config.mjs` | `D:\_Project\baligo.tours\postcss.config.mjs` | HEAD | Plugins: tailwind, autoprefixer |
| `eslint.config.mjs` | `D:\_Project\baligo.tours\eslint.config.mjs` | HEAD | Flat config |
| `tsconfig.json` | `D:\_Project\baligo.tours\tsconfig.json` | HEAD | Strict mode |
| `_headers` | `D:\_Project\baligo.tours\_headers` | HEAD | CSP `script-src 'self'` |
| `.github/workflows/ci.yml` | `D:\_Project\baligo.tours\.github\workflows\ci.yml` | Commit `f0a42c1` | CI: npm ci, build, lint |
| `.husky/` | `D:\_Project\baligo.tours\.husky` | Commit `f0a42c1` | Git hooks |
| `.env.example` | `D:\_Project\baligo.tours\.env.example` | HEAD | Env vars template (no secrets) |
| `.gitignore`, `.prettierrc`, `.prettierignore` | `D:\_Project\baligo.tours\` | HEAD | Ignore/format rules |
| `src/` source files | `D:\_Project\baligo.tours\src\` | HEAD | Astro pages/layouts, React components |
| `content/categories.json` | `D:\_Project\baligo.tours\content\categories.json` | HEAD | Category data |
| `dist/` (generated) | `D:\_Project\baligo.tours\dist\` | Build output | Generated static assets |
| `gyg_area_cat_*.xml` (8 files) | `D:\_Project\baligo.tours\gyg_area_cat_*.xml` | 2020‑2026 | Large data files |
| `BaliGO_AI_EOS_Architecture_Blueprint_v1.0.docx` | `D:\_Project\baligo.tours\BaliGO_AI_EOS_Architecture_Blueprint_v1.0.docx` | 2026‑12‑15 | Proposed AI‑EOS blueprint (untracked) |
| `mockups/` (files) | `D:\_Project\baligo.tours\mockups\` | Various | Design mockups, screenshots, tokens.css |

---

## B. Git Evidence

| Item | Value |
|------|-------|
| Current HEAD | `6cd9fced52d59238ee170f4d98caf91cbea21779` |
| Branch | `main` |
| Remote | `origin https://github.com/inatayana/baligo.tours.git` |
| Commits | `a5678e9` (Sprint 0 baseline), `f0a42c1` (Sprint 2 foundation), `f86530c` (Sprint 2 closure), `8f99968` (lint config), `6cd9fce` (taxonomy remediation) |
| Uncommitted | None (clean tree) |
| Untracked | `BaliGO_AI_EOS_Architecture_Blueprint_v1.0.docx` |

---

## C. Test Commands and Results

| Test | Command | Result |
|------|---------|--------|
| Build | `npm run build` (not executed during audit) | UNVERIFIED (build output present in `dist/`, but no current test run recorded) |
| Type‑check | `npx tsc --noEmit` (not executed) | UNVERIFIED |
| Lint | `npx eslint src` (not executed) | UNVERIFIED |
| CI workflow | `.github/workflows/ci.yml` (file present; no run log) | UNVERIFIED |
| Git status | `git status` | Clean (except untracked docx) |

---

## D. Verification Limitations

- Large data files (gyg_area_cat_*.xml) were not individually inspected.  
- The .docx blueprint was not unpacked; only its presence and untracked status recorded.  
- No automated tests were executed because none are defined for the audit.  
- No production deployment verification was attempted (not authorized).  
- Accessibility compliance relies on manual review evidence only.  

---

*End of AUDIT EVIDENCE INDEX.*