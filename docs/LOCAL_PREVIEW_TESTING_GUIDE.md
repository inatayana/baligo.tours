# Local Preview Testing Guide — BaliGO.tours

> EXEC-04 documentation deliverable. Documentation-only; no application source, runtime implementation, dependency manifest, lockfile, or workflow is modified by this guide.
> Sprint 3 remains **IN PROGRESS — NOT ACCEPTED**. CI PASS is not equivalent to Sprint acceptance or production readiness.

## 1. Purpose and Scope

This guide explains how the Owner can safely run the BaliGO.tours site locally in preview mode and inspect the rendered pages without changing application code.

Use this guide together with:

- `docs/VISUAL_QA_CHECKLIST.md` — structured manual visual and responsive QA checklist.
- `docs/QA_CHECKLIST.md` — project QA checklist (Sprint 3 items remain unchecked / not accepted unless separately recorded by the Owner).

**Boundaries of this task:**

- Local preview only.
- No deployment, Cloudflare Pages publication, DNS change, secret change, or production configuration change.
- No source-code fixes, dependency upgrades, refactors, or Sprint 3–7 implementation.
- Do not run `npm run format` during read-only QA; that script rewrites files.
- Do not commit generated output (`dist/`, `.astro/`) or local workspace files.

---

## 2. Current Repository State and Safe Preview Target

| Item | Verified value |
|---|---|
| Approved `main` baseline | `6cd9fced52d59238ee170f4d98caf91cbea21779` |
| Validated CI recovery branch | `exec/exec-03-r3-clean-ci-recovery-2026-12-27` |
| Validated recovery commit | `8a5046b8db610931b1d70f2fb655b206ce93cb17` |
| Draft PR for recovery | PR `#1` (Draft; not merged; merge not authorized by this guide) |
| Recovery commit relationship | 1 commit ahead of `main`, 0 behind |
| Application source at recovery commit | Same application pages as the `main` baseline; only CI dependency/runtime files differ |

### Important pre-merge dependency note

The unmerged `main` baseline declares `astro@^6.0.0`, while `@astrojs/tailwind@6.0.2` requires peer `astro: ^3.0.0 || ^4.0.0 || ^5.0.0`. On `main`, `npm ci` fails with `ERESOLVE` (confirmed in GitHub Actions run `50707209401`), and the `main` workflow still pins Node 20, which does not satisfy the `@astrojs/react@7.1.10` engine requirement (`node >=22.23.4`).

**Until the Owner separately merges the recovery PR into `main`, run preview testing from the validated recovery commit `8a5046b8db610931b1d70f2fb655b206ce93cb17`.** Do not "fix" local installation with `--force`, `--legacy-peer-deps`, or manual edits to `package.json` / `package-lock.json`.

If the recovery PR has already been merged by the Owner, the updated `main` may be used instead; verify `git rev-parse HEAD` and `git status --short` first.

---

## 3. Prerequisites and Supported Runtime

| Requirement | Verified / supported value | Notes |
|---|---|---|
| Node.js | **24.x** — locally verified with `v24.19.0`; CI verified with `v24.24.0` | `@astrojs/react@7.1.10` requires `node >=22.23.4`; `eslint@10.17.0` supports `>=24`; Node 20 is not suitable |
| npm | **11.17.0** verified locally | Uses committed `package-lock.json` (`lockfileVersion 3`); Astro engine requires npm `>=9.6.5` |
| Git | Required to fetch/checkout the validated commit | Preserve untracked local workspace files |
| Browser | Modern desktop browser with DevTools | For visual QA and console/network inspection; see `docs/VISUAL_QA_CHECKLIST.md` |
| Secrets / `.env` | Not required for the current static preview | No `import.meta.env` usage exists in current source/config; never add or commit secrets for local preview |

Check your installed versions before installing dependencies:

```text
node --version
npm --version
```

If Node is not 24.x, select a Node 24 runtime before running `npm ci`.

---

## 4. Safe Repository Setup

### 4.1 Record your current branch first

```text
git branch --show-current
git status --short
```

Keep `baligo.tours.code-workspace` (if present) untouched and untracked. Do not commit it.

### 4.2 Fetch and inspect the validated recovery commit

```text
git fetch origin --prune
git rev-parse main
git rev-parse 8a5046b8db610931b1d70f2fb655b206ce93cb17
```

Expected values before preview:

- `main` = `6cd9fced52d59238ee170f4d98caf91cbea21779` (unless Owner has since merged recovery)
- recovery commit = `8a5046b8db610931b1d70f2fb655b206ce93cb17`

### 4.3 Check out the validated recovery commit without changing it

```text
git switch --detach 8a5046b8db610931b1d70f2fb655b206ce93cb17
```

This is a read-only verification checkout. Do not create commits, amend, rebase, or modify tracked files on this detached checkout.

> Note: the two EXEC-04 documentation files live on the EXEC-04 documentation branch. When you switch to the recovery commit, those two new docs are not present in that checkout. Read them from your editor/GitHub before switching, or return to your documentation branch afterward with `git switch <original-branch>`.

### 4.4 Install dependencies reproducibly

From the repository root of the preview checkout:

```text
npm ci
```

- `npm ci` installs exactly from `package-lock.json` and exits `0` on the validated recovery commit.
- Do not substitute `npm install` for reproducible verification.
- Non-fatal warnings observed locally include a deprecation notice for transitive `tsconfck@3.1.6`, npm allow-scripts notices for `esbuild` / `sharp`, and `npm audit` vulnerability counts. Do not suppress them or run `npm audit fix --force` during preview QA.
- `npm ci` runs the `prepare` script (`husky`), which creates ignored local hook metadata; it does not modify tracked source files.

Confirm the working tree remains clean apart from pre-existing untracked local files:

```text
git status --short
```

---

## 5. Validation Commands (Actual Repository Scripts)

Run these commands in order from the repository root. They match the repository's CI workflow (`npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`).

| Step | Command | Verified result on recovery commit |
|---|---|---|
| 1. Clean install | `npm ci` | PASS (exit 0) |
| 2. Lint | `npm run lint` | PASS (exit 0) on clean checkout before build |
| 3. TypeScript check | `npx tsc --noEmit` | PASS (exit 0); there is no `typecheck` npm script |
| 4. Production build | `npm run build` | PASS (exit 0); output written to `dist/` |
| 5. Local preview | `npm run preview` | Starts Astro preview server |

**Available `package.json` scripts relevant to local work:**

- `npm run dev` — Astro development server (`astro dev`); not required for this preview guide.
- `npm run build` — static production build (`astro build`) into `dist/`.
- `npm run preview` — serves the built `dist/` output locally (`astro preview`).
- `npm run lint` — `eslint .`
- `npm run format` — rewrites files; **do not run during read-only QA**.

**Lint ordering note:** `eslint.config.mjs` does not ignore generated `.astro/` or `dist/` directories. CI runs `npm run lint` before `npm run build` on a clean checkout. If you run `npm run lint` after a build, generated files may cause lint errors. For a clean-baseline re-check, remove only ignored generated folders with your file manager or `Remove-Item -Recurse -Force .astro, dist` (PowerShell) / `rm -rf .astro dist` (bash), then re-run `npm run lint` before rebuilding. Do not edit ESLint configuration during QA.

---

## 6. Accessing the Local Preview

Start the preview server:

```text
npm run preview
```

Verified default local URL:

```text
http://localhost:4321/
```

- The preview server listens on localhost port `4321` by default and reports `Local http://localhost:4321/` in the terminal.
- To bind explicitly to loopback, use:

```text
npm run preview -- --host 127.0.0.1 --port 4321
```

- The default output reports `Network: use --host to expose`; keep the preview bound to localhost for local QA.

### Current routes available in the baseline build

Verified against the static build output and local preview:

| URL | Local result | Actual baseline content |
|---|---|---|
| `/` | `200` | Header with BaliGO link and desktop nav (About, Tours, Contact); `<h1>BaliGO</h1>`; tagline "Discover Bali Beyond the Ordinary"; footer |
| `/tours/` | `200` | "Tours" heading and one "Sample Tour" card in a responsive grid |
| `/tours/sample-tour/` | `200` | Heading `sample-tour` and text "Tour details page." |
| `/sitemap-index.xml` | `200` | Sitemap index pointing to `/sitemap-0.xml` |
| `/sitemap-0.xml` | `200` | Entries for `/`, `/tours/`, `/tours/sample-tour/` |
| `/about` | `404` | Linked from the header, but no About page exists on this baseline |
| `/contact` | `404` | Linked from the header, but no Contact page exists on this baseline |

**Not present / not implemented on this baseline:** Global Search Pill with WHERE/WHEN/WHAT/WHO, mobile bottom navigation with Discover/Explore/Saved/Trips/Profile, `/about`, `/contact`, `robots.txt`, PWA manifest/service worker, booking/payment/account pages, and custom 404 page. Do not report these as passing features; record them as **NOT PRESENT** in the visual QA checklist.

---

## 7. Stopping the Preview Server

1. Return to the terminal running `npm run preview`.
2. Press `Ctrl+C` to stop the server.
3. Confirm the port is no longer listening, or simply close that terminal window.

If port `4321` is already in use:

- Stop the previous preview server before starting a new one.
- Do not terminate unrelated system processes.
- As an alternative, run `npm run preview -- --port 4322` and open `http://localhost:4322/`.

Do not leave preview servers running after QA is complete.

---

## 8. What Local Preview Does and Does Not Validate

### Local preview validates

- Reproducible dependency installation from the committed lockfile (`npm ci`).
- Local lint, TypeScript check, and production static build success.
- Rendered HTML/CSS/JS assets served from the built `dist/` output.
- Visual layout, typography, spacing, responsive breakpoints, horizontal overflow, focus visibility, contrast, and console/network behavior in the browser used.
- Local route availability (expected 200 and 404 responses as listed above).
- Generated sitemap availability at local URLs.

### Local preview does NOT validate

- GitHub Actions runner results (separate CI evidence; see PR #1 workflow run for the recovery commit).
- Cloudflare Pages hosting behavior, `_headers` / CSP enforcement, caching, HTTPS, DNS, CDN, or production deployment.
- Sprint 3 implementation, acceptance criteria, or acceptance status (Sprint 3 remains not accepted).
- Unimplemented pages or features listed as **NOT PRESENT** above.
- Backend services, forms, email, booking, payment, authentication, or WhatsApp integration (not present on this baseline).
- Real-device touch behavior, cross-browser matrix on physical devices, screen-reader passes, or field Core Web Vitals.
- Image optimization (current baseline pages contain no `<img>` elements or image assets).
- Full WCAG 2.2 AA conformance; checklist items are manual inspection prompts only.

**CI PASS is not equivalent to Owner acceptance or production readiness.**

---

## 9. Common Startup / Build Errors and Diagnostics

| Symptom | Likely cause | Safe diagnostic and action |
|---|---|---|
| `npm ci` fails with `ERESOLVE` mentioning `@astrojs/tailwind@6.0.2` peer `astro "^3.0.0 || ^4.0.0 || ^5.0.0"` and `Found: astro@6.0.0` | Running on unmerged `main` baseline with `astro ^6.0.0` | Verify you are on the validated recovery commit `8a5046b...` (`git rev-parse HEAD`). Do not use `--force` or `--legacy-peer-deps`; do not edit `package.json` or the lockfile. Report if the commit still fails. |
| Engine / unsupported Node warning or failure | Node is not 24.x (for example Node 20) | Run `node --version`; use Node 24.x. Do not change `engines` or package versions. |
| `npm ci` rejects lockfile as out of sync | Working tree not at validated commit or dependency files modified | Run `git status --short` and `git rev-parse HEAD`; restore the validated checkout without discarding user files; report the discrepancy. |
| `npm run lint` fails with errors only under `.astro/` or `dist/` | Generated files exist and are not ignored by current ESLint config | Run lint before build on a clean checkout, or remove only ignored generated `.astro/` and `dist/` folders and retry. Do not edit `eslint.config.mjs` during QA. |
| `npm run build` fails | Environment mismatch or unexpected repository state | Capture the complete terminal error, `node --version`, `npm --version`, `git rev-parse HEAD`, and `git status --short`; stop and report. Do not patch source code or dependencies during preview QA. |
| `npm run preview` exits because port 4321 is in use | Another preview/dev server is already running | Stop the earlier preview process; or start preview on another port (`npm run preview -- --port 4322`) and open the corresponding URL. |
| Page shows default 404 for `/about` or `/contact` | These pages are not implemented on the baseline | Expected baseline gap. Record under navigation/content findings in `docs/VISUAL_QA_CHECKLIST.md`; do not create pages. |
| Browser shows blank/unstyled page or console errors | Build/runtime defect or stale build | Confirm `npm ci`, `npm run build`, then `npm run preview` completed; hard-refresh browser; capture browser console/network errors and build log. Record as build/runtime defect; do not fix during QA. |

### Safe troubleshooting rules

- Never modify tracked files (`src/`, `package.json`, `package-lock.json`, configs, workflow, docs other than recording QA evidence in your own report) while performing preview QA.
- Never run `npm install`, `npm audit fix`, `npm audit fix --force`, `npm pkg set`, or upgrade commands.
- Never commit `dist/`, `.astro/`, `node_modules/`, `.env` files, or `baligo.tours.code-workspace`.
- Never deploy, push preview output, or change Cloudflare/DNS/secrets/production settings.
- Record exact commands, exit codes, terminal output, branch/commit, browser/version, and screenshots; report defects for a later Owner-authorized remediation task.

---

## 10. Recording Preview Results

Use the companion checklist `docs/VISUAL_QA_CHECKLIST.md` for all pages and viewports. At the end of the session, report separately:

1. **Build/runtime status** — Node/npm versions, commit SHA, `npm ci`, lint, typecheck, build, preview startup result.
2. **Visual/layout findings** — page, viewport, reproduction steps, expected vs actual, severity, evidence.
3. **Unavailable/unverified items** — routes or Sprint 3 features not present on the baseline, plus tests not performed (real devices, screen reader, Cloudflare preview, etc.).
4. **Owner decision request** — do not mark Sprint 3 accepted and do not begin remediation or Sprint 4 without separate Owner authorization.

---

## 11. Assumptions and Unverified Items

- Verified commands and route statuses were exercised on the validated recovery commit `8a5046b8db610931b1d70f2fb655b206ce93cb17` with Node `v24.19.0` and npm `11.17.0` on Windows.
- CI workflow run evidence exists separately for that commit on GitHub Actions (`ubuntu-26.04`, Node `v24.24.0`); local preview does not replace GitHub Actions evidence.
- Hosting/preview on Cloudflare Pages, mobile physical devices, screen-reader testing, and real-network performance were not executed and remain unverified.
- If the Owner has merged the recovery PR, re-verify `main` SHA/package versions before following this guide on `main`.
