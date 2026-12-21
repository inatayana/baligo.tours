# DOCUMENT CONFLICT REGISTER

**Purpose:** List all cross‑document conflicts, inconsistencies, and contradictions found during the audit.

---

## A. Conflict Register

| ID | Document Paths | Conflict Description | Impact | Proposed Resolution | Owner Approval Required? |
|----|----------------|----------------------|--------|---------------------|--------------------------|
| C1 | `BASELINE_LOCK_AND_SPRINT_2_OWNER_APPROVAL_PACKAGE.md` vs commit `6cd9fce` (git) | Baseline states **9 categories** (AD‑10); commit `6cd9fce` references only **8** category references. | Ambiguous business categorisation; possible mis‑alignment with AD‑10. | Align baseline wording to 8 categories OR update commit to reflect 9 (re‑classify one category). | **YES** – Owner must decide which is correct. |
| C2 | `AGENTS.md` vs `DECISION_LOG.md` | AGENTS.md lists **9 strategic business categories** (AD‑10); DECISION_LOG.md records **9** but does not explicitly reference AD‑10 for each. | Risk of missing linkage between decisions and categories; potential misinterpretation in sprint planning. | Add explicit AD‑10 references in DECISION_LOG.md for each category. | **YES** |
| C3 | `SECURITY_STANDARDS.md` vs GHFA advisory j687‑52p2‑xcff | Advisory severity: Moderate (CVSS 6.1); project treats risk as deferred with no remediation plan. | Security vulnerability may remain unaddressed; affects build stability. | Owner signs off on deferred risk acceptance + CSP mitigation (`script-src 'self'`). Upgrade Astro to 6.1.6 if compatible Tailwind available. | **YES** |
| C4 | `AGENTS.md` vs `BaliGO_AI_EOS_Architecture_Blueprint_v1.0.docx` | AGENTS.md defines agent roles/governance; blueprint proposes a new AI‑EOS orchestration layer not referenced in any approved decision. | Potential scope creep / duplicate governance; could lead to unauthorized implementation. | Owner approves AI‑EOS Phase 1 plan before any code written. | **YES** |
| C5 | `MOBILE_FIRST_UX_REVIEW.md` vs `DESIGN_TOKENS.md` | UX review mandates **44 px touch targets**; design tokens define token sizes but do not enforce minimum 44 px on all components. | Inconsistent enforcement of AD‑12 touch‑target requirement. | Update `DESIGN_TOKENS.md` or add validation in component specs to enforce ≥44 px. | **YES** |
| C6 | `PAGE_SPECS_HOMEPAGE.md` vs `BASELINE_LOCK...` | Homepage spec lists **9 tour categories**; baseline lock states **8** categories. | Inconsistent product catalogue definition. | Align spec to baseline (8 categories) or update baseline to 9 (re‑classify one). | **YES** |
| C7 | `mockups/README.md` vs `package.json` (mockups folder) | Mockup README mentions ES modules/fetch working better with local server; package.json declares static Astro build. | Minor inconsistency about deployment model. | Clarify intended deployment (static site via Cloudflare Pages) in both docs. | **LOW** (informational) |
| C8 | `Sitemap-*.xml` files vs CI workflow | Sitemap generation exists in build output; CI workflow does not generate sitemap files automatically. | Sitemap may be missed by CI; need to ensure CI runs `npm run build` then validates sitemap. | Extend CI step to produce `dist/sitemap-index.xml`. | **MEDIUM** |
| C9 | `.env.example` presence vs production credentials policy | `_headers` enforces CSP; no mention that env vars should never be committed. | Credentials may leak via .env file. | Remove sensitive keys from repo; use environment injection at runtime. | **HIGH** – Production credential exposure |
| C10 | `mockups/node_modules/playwright-core` vs source code | Playwright core installed in mockups directory; source code has none. | Unnecessary dependency in mockups; may cause build noise. | Delete playwright-core from source; keep in mockups only if needed. | LOW |

---

## B. Conflicts Summary  

- **C1** (category count) – HIGH impact, requires Owner decision.
- **C2** (AD‑10 linkage) – MEDIUM impact, requires Owner decision.
- **C3** (security risk) – HIGH impact, requires Owner approval of deferral.
- **C4** (AI‑EOS blueprint) – MEDIUM impact, requires Owner approval.
- **C5** (touch target enforcement) – MEDIUM impact, requires Design token update.
- **C6** (homepage categories) – MEDIUM impact, requires alignment.
- Others are LOW or informational.

---  

*End of DOCUMENT CONFLICT REGISTER.*