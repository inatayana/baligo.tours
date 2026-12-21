# DOCUMENT AUTHORITY MATRIX

**Purpose:** Map every document in the repository to its governing authority, approval status, and relationship to other documents.

---

## A. Matrix Definition  

| Document | Authority | Owner‑Approved? | Status | Version | Last Modified | Governing Decision | Relationship |
|----------|-----------|----------------|--------|---------|---------------|--------------------|--------------|
| AGENTS.md | Owner‑approved (AD‑1‑12) | Yes | ACTIVE | v2.6 | 2026‑12‑05 | AD‑1‑12, D16‑D19 | Defines agent roles; referenced by DECISION_LOG.md |
| DECISION_LOG.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑1‑12, D16‑D19 | Records all approved decisions; referenced by AGENTS.md |
| DESIGN_SYSTEM.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑09 | AD‑12 | Defines design tokens; referenced by COMPONENT_SPECS.md |
| COMPONENT_SPECS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑09 | AD‑12 | Details component specs; used by UI components |
| BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑12 | AD‑9, AD‑10 | Locks baseline; references AD‑9, AD‑10 |
| BRAND_BUSINESS_ARCHITECTURE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑15 | AD‑2, AD‑3 | Defines brand identity; referenced by PRODUCT_UX_DECISIONS.md |
| PRODUCT_UX_DECISIONS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑12 | Guides UX decisions; referenced by DESIGN_TOKENS.md |
| SPRINT_PLAN.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑08 | AD‑18 | Outlines sprint goals; referenced by SPRINT_0_SIGN_OFF_PACKAGE.md |
| SPRINT_0_SIGN_OFF_PACKAGE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | Sprint 0 sign‑off | Confirms Sprint 0 completion; referenced by AGENTS.md |
| SPRINT_0_CLOSURE_REPORT.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | Sprint 0 closure | Documents Sprint 0 closure; referenced by SPRINT_0_SIGN_OFF_PACKAGE.md |
| SPRINT_0_FINAL_VERIFICATION.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | Sprint 0 verification | Verifies Sprint 0 exit criteria; referenced by SPRINT_0_CLOSURE_REPORT.md |
| SPRINT_1_READINESS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑08 | AD‑18 | Prepares for Sprint 1; referenced by SPRINT_1_EXECUTION_SUMMARY.md |
| SPRINT_1_EXECUTION_SUMMARY.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑18 | AD‑18 | Summarizes Sprint 1 execution; referenced by SPRINT_1_READINESS.md |
| PRD.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑04 | AD‑1‑12 | Defines product requirements; referenced by DESIGN_TOKENS.md |
| PPS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑04 | AD‑6, AD‑7 | Platform specifications; referenced by AGENTS.md |
| ACCEPTANCE_CRITERIA.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑06 | AD‑1‑12, D16‑D19 | Defines acceptance criteria; referenced by QA_CHECKLIST.md |
| QA_CHECKLIST.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑06 | AD‑16 | Provides QA checklist; referenced by AGENTS.md |
| SECURITY_STANDARDS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑09 | D16, AD‑16 | Enforces CSP, security policies; referenced by SECURITY_STANDARDS.md |
| MOBILE_FIRST_UX_REVIEW.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑08 | AD‑12 | Guides mobile UI; referenced by DESIGN_TOKENS.md |
| REPO_STRUCTURE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑10 | AD‑8 | Describes repository layout; referenced by README.md |
| TECHNICAL_ARCHITECTURE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑12 | AD‑8 | Describes architecture; referenced by AGENTS.md |
| DEVELOPMENT_STANDARDS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑09 | AD‑6 | Sets coding conventions; referenced by PRD.md |
| HERO_COPY_PROPOSALS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑3 | Proposes hero copy; referenced by PRD.md |
| CONTENT_MATRIX.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑10 | Content matrix; referenced by PAGE_SPECS_*.md |
| VISUAL_DIRECTION.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑08 | AD‑12 | Guides visual style; referenced by DESIGN_TOKENS.md |
| VISUAL_REVIEW_PACKAGE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑08 | AD‑12 | Visual review package; referenced by DESIGN_TOKENS.md |
| VISUAL_APPROVAL_PACKAGE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑08 | AD‑12 | Visual approval package; referenced by DESIGN_TOKENS.md |
| TITLE_ENGINEERING_STANDARD.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑6 | Engineering title standard; referenced by README.md |
| ACCESSIBILITY_ANNOTATIONS.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑09 | D16 | Accessibility requirements; referenced by SECURITY_STANDARDS.md |
| BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑12 | AD‑9, AD‑10 | Locks baseline; referenced by BASELINE_LOCK... |
| BASELINE_LOCK... (conflict) | Owner‑approved | Yes | ACTIVE (but conflicted) | v1.0 | 2026‑12‑12 | AD‑9, AD‑10 | Contains category count conflict (see C1) |
| BALIGO_AI_EOS_Architecture_Blueprint_v1.0.docx | Owner‑proposed (no approval) | No | PROPOSED | v1.0 | 2026‑12‑15 | — | Not yet approved; outlines AI‑EOS architecture |
| README.md | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑16 | AD‑1‑12 | Project overview; referenced by README.md |
| package.json | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | AD‑6 | Dependency declarations |
| package-lock.json | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | AD‑6 | Lockfile |
| astro.config.mjs | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | AD‑6, AD‑8 | Astro configuration |
| tailwind.config.js | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | AD‑12 | Tailwind configuration |
| postcss.config.mjs | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | AD‑6 | PostCSS config |
| eslint.config.mjs | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | AD‑6 | ESLint configuration |
| tsconfig.json | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | AD‑6 | TypeScript strict mode |
| _headers | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑21 | Security (CSP) | CSP headers |
| .github/workflows/ci.yml | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑18 | AD‑6 (no deployment) | CI pipeline |
| .husky/ (directory) | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑18 | AD‑6 | Git hooks |
| .env.example | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑6 | Example environment variables |
| .gitignore | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑6 | Git ignore rules |
| .prettierignore | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑6 | Prettier ignore rules |
| .prettierrc | Owner‑approved | Yes | ACTIVE | v1.0 | 2026‑12‑05 | AD‑6 | Prettier config |

**Key:**  
- **ACTIVE** = Document is current and Owner‑approved.  
- **PROPOSED** = Document exists but has no Owner approval.  
- **UNVERIFIED** = No evidence of approval or existence.  
- **HISTORICAL** = Document is superseded; retained for reference.  

---

## B. Document Authority Summary  

| Category | Documents (examples) | Status |
|----------|----------------------|--------|
| **Owner‑Approved Decisions** | DECISION_LOG.md, SPRINT_0_SIGN_OFF_PACKAGE.md, AD‑1‑12, D16‑D19 | ACTIVE |
| **Governing Baseline** | BASELINE_LOCK..., TECHNICAL_ARCHITECTURE.md, REPO_STRUCTURE.md | ACTIVE |
| **Design System** | DESIGN_SYSTEM.md, COMPONENT_SPECS.md, DESIGN_TOKENS.md | ACTIVE |
| **Product Requirements** | PRD.md, PPS.md, ACCEPTANCE_CRITERIA.md | ACTIVE |
| **Sprint Planning** | SPRINT_PLAN.md, SPRINT_0_SIGN_OFF_PACKAGE.md, SPRINT_0_CLOSURE_REPORT.md | ACTIVE |
| **AI‑EOS Blueprint** | BaliGO_AI_EOS_Architecture_Blueprint_v1.0.docx | PROPOSED (no Owner sign‑off) |
| **Agent Instructions** | AGENTS.md, QA_CHECKLIST.md | ACTIVE |
| **Technical Docs** | TECHNICAL_ARCHITECTURE.md, TECHNICAL_ARCHITECTURE.md, REPO_STRUCTURE.md | ACTIVE |
| **Design & UI** | DESIGN_TOKENS.md, MOBILE_FIRST_UX_REVIEW.md, MOBILE_FIRST_UX_REVIEW.md | ACTIVE |
| **Security** | SECURITY_STANDARDS.md, ACCESSIBILITY_ANNOTATIONS.md | ACTIVE |
| **Proposed / Unverified** | BALIGO_AI_EOS_Architecture_Blueprint_v1.0.docx | PROPOSED |
| **Unverified** | AGENT_SPECIFICATIONS.md (absent) | UNVERIFIED |

---

## D. Relationship Summary  

- **DECISION_LOG.md** is the authoritative source for all AD‑ and D‑decisions; all other documents reference it.  
- **AGENTS.md** defines roles; AGENT_SPECIFICATIONS.md (absent) would extend it.  
- **DESIGN_TOKENS.md** and **MOBILE_FIRST_UX_REVIEW.md** feed into COMPONENT_SPECS.md and UI components.  
- **BASELINE_LOCK...** locks AD‑9 and AD‑10; any change requires Owner approval.  
- **AI_EOS Blueprint** is **PROPOSED** and not yet linked to any approved decision; it will map to AD‑1‑12 once approved.  
- **All source files** (`*.astro`, `*.tsx`, `*.js`, etc.) are **ACTIVE** and must remain unchanged unless Owner‑approved.  

---  

*End of DOCUMENT AUTHORITY MATRIX.*