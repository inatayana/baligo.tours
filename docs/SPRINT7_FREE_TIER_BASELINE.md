# Sprint 7 Free-Tier-First Infrastructure Baseline

> **Task ID**: `BGO-S7-FREE-TIER-BASELINE-01`
> **Status**: Owner-approved infrastructure cost **strategy** — **FREE-TIER-FIRST** — for Sprint 7 staging/local
> baseline. Planning/architecture governance only in PLAN MODE; no accounts, billing, provisioning, code,
> dependencies, migrations, merge, or deployment performed.
> **Owner decision**: `FREE-TIER-FIRST approved as Sprint 7 infrastructure cost strategy` (Owner directive
> recorded by BGO-S7-FREE-TIER-BASELINE-01).
> **Repository**: `inatayana/baligo.tours` · **Branch**: `feature/sprint3-core-ui-navigation`

## 1. Decision Scope

Sprint 7 `M31` no longer proposes a paid Supabase Pro plan as the initial staging baseline. The approved strategy
is **zero-cost Free Tier first wherever technically feasible**, using the already-approved vendors (D20 Supabase,
D21 Cloudflare, existing GitHub repository/CI):

| Layer | Sprint 7 initial baseline | Cost target |
|-------|---------------------------|-------------|
| Database / Auth / Storage | **Supabase Free** — PostgreSQL + Auth + Storage, **Singapore region** | Rp0 ($0 plan fee; Free limits apply) |
| Frontend / edge hosting | **Cloudflare Pages Free** — static prerender + Pages Functions SSR spike | Rp0 ($0 plan fee; Free limits apply) |
| Source control / CI | **GitHub Free** + included GitHub Actions quota | Rp0 ($0 plan fee; included quota limits apply) |

**Strategy approval is not service-setup approval, not a paid-plan approval, and does not authorize billing.**
- **Target cost: Rp0 (IDR 0 plan fees; provider Free Tier $0)** for the Sprint 7 initial baseline — **Supabase
  Free (Singapore) + Cloudflare Pages Free + GitHub Free** — with **no billing, no paid add-ons, no payment
  method, and no automatic upgrade**.
- **Final service setup approval is PENDING** (not explicitly confirmed; no accounts/projects/resources created).
  Creating the staging Free projects/accounts requires explicit Owner approval (see
  `docs/SPRINT7_OWNER_GATE_CHECKLIST.md` G1/G3).
- **Any paid upgrade** (Supabase Pro/PITR, Cloudflare Workers Paid, GitHub paid plan, any add-on) requires the
  upgrade process in §6 and **explicit written Owner approval before any payment method, billing, or plan change**.
- **M26 (admin identity/roles), G3 (staging access & credentials), G4 (BUILD MODE)** remain **OPEN**. M26 policy:
  `OWNER` is the highest-authority role; explicit account identity designation and mandatory TOTP MFA are required;
  actual account identity is **PENDING** (no emails invented/no accounts created). G3 access prerequisites and secure
  credential handoff are defined; actual access verification is **PENDING** (never request secrets in chat, commit
  secrets, or provision infrastructure).
- **BUILD MODE remains NOT AUTHORIZED.** Production provisioning remains excluded from Sprint 7.
- A later production deployment **requires a separate paid-plan upgrade decision** (Free Tier is not approved as
  a production-grade booking/payment platform).

## 2. Provider Free Tier Limits (Reference)

> Source: official provider documentation/pricing pages reviewed during BGO-S7-FREE-TIER-BASELINE-01:
> `https://supabase.com/pricing`, `https://supabase.com/docs/guides/platform/backups`,
> `https://developers.cloudflare.com/pages/platform/limits/`,
> `https://developers.cloudflare.com/workers/platform/pricing/`,
> `https://developers.cloudflare.com/workers/platform/limits/`,
> `https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions`.
> Provider limits/pricing can change; **verify current official limits at provisioning time and record the
> snapshot in the Sprint 7 implementation report**. Values below are not invented and no paid plan is approved.

### 2.1 Supabase Free Tier constraints

| Area | Free Tier limit / behavior | Sprint 7 implication |
|------|----------------------------|----------------------|
| Price | $0/month (Free plan) | Initial staging baseline only; no paid add-ons |
| Active projects | **2 active projects max** per organization | One staging project (second only if needed/local alternative); do not create production project |
| Inactivity pause | **Free projects are paused after 1 week of inactivity** | Staging may become unavailable; unpause before testing; do not rely on always-on availability; **not production-grade uptime** |
| Database size | **500 MB** database size per project (Shared CPU, **500 MB RAM** per pricing page) | Keep Sprint 7 schema/shell + synthetic test data minimal; monitor usage |
| Database egress | **5 GB** egress included | Keep queries/testing light; monitoring required; upgrade trigger applies |
| Cached egress | **5 GB** cached egress included | Same monitoring/trigger |
| File storage | **1 GB** file storage; max file upload **50 MB** | Sprint 7 creates empty bucket/policy foundation only; no bulk media; check limit at provisioning |
| Auth | 50,000 MAU included; basic MFA (TOTP) included; auth audit logs 24 hours; leaked-password protection/session timeouts/single-session features not included on Free (per pricing comparison) | TOTP MFA foundation viable; configure app-side session/idle timeout controls where required by `SECURITY_STANDARDS.md`; do not assume Free includes advanced auth controls |
| Edge Functions | **500,000 invocations** included | No business jobs in Sprint 7; monitor if used |
| API requests | Unlimited API requests | Subject to fair use/other limits; not a reason to skip security controls |
| Logs | API & database log retention **1 day**; log ingestion 1 GB included; log query 100 GB | Do not rely on long log retention; preserve required audit evidence in app tables (`audit_logs`) and Sprint 7 reports |
| Backups | **Automatic backups NOT included**; **PITR NOT included** | **Weekly encrypted logical export is mandatory baseline**; no claim of automatic backups/PITR for Free |
| Point-in-Time Recovery | Paid add-on only (enabled on Pro/Team/Enterprise; vendor reference **$100/month per 7 days retention**, verify before any proposal) | **Not available on Free**; upgrade trigger/decision process applies |
| Support | Community support | No paid support SLA; production not approved on Free |
| Other | No custom-domain add-on included; no image transformations; no branching on Free | Avoid features outside Sprint 7 scope; no add-on purchases |

### 2.2 Cloudflare Pages Free Tier constraints

| Area | Free Tier limit / behavior | Sprint 7 implication |
|------|----------------------------|----------------------|
| Price | $0 plan fee | Initial staging site hosting baseline |
| Builds | **500 builds/month**, **1 build at a time**, timeout **20 minutes** | Keep CI/deploy frequency modest; monitor build usage |
| Projects | Up to 100 Pages projects per account (new-project 48-hour abuse limit may apply) | One protected staging project; production excluded |
| Custom domains | 100 custom domains per project | Staging protected domain/preview only; no public launch |
| Files / size | Up to **20,000 files** per site; max single asset **25 MiB** | Existing static site + minimal SSR fits; monitor builds/assets |
| Deployment retention | Deployments kept **30 days**, **100 most recent** always kept (+ current production) | Rollback window limited to retained deployments; document |
| `_headers` | Max 100 header rules; 2,000 chars per line | Existing `_headers` well below; SSR headers via middleware |
| Redirects | 2,000 static + 100 dynamic (`_redirects`), combined 2,100 | Not material in Sprint 7 |
| Pages Functions (Workers Free) | **100,000 requests/day** shared Workers request quota; **10 ms CPU time per invocation**; **128 MB memory**; **50 subrequests/request**; **64 env vars/Worker** (5 KB each); **5 Cron Triggers/account**; Worker size 64 MiB; version retention 30 days | **Critical constraint for SSR/admin shell**: SSR CPU must stay under 10 ms; if exceeded or quota reached, **upgrade trigger** to Workers Paid applies (requires Owner approval). Auth/session SSR handlers must be lightweight |
| Free request behavior | Exceeding daily request limit returns Cloudflare Error 1027 (route fail-open/fail-closed configurable); CPU exceed returns Error 1102 | Private/admin routes must fail closed; document error behavior |
| Request body size | Cloudflare Free zone max request body **100 MB** | Not a Sprint 7 issue; keep uploads small later |
| Static assets | Static asset requests are free and unlimited; Requests to Pages Functions count as Workers requests | Preserve static-first public pages so they stay outside Functions quota |

### 2.3 GitHub Free & included CI/CD quota

| Area | Free Tier allowance | Sprint 7 implication |
|------|---------------------|----------------------|
| Price | GitHub Free | Existing repo/CI baseline |
| Standard runners — public repositories | Free (does not consume included compute usage) | Confirm repository visibility at BUILD start; do not change visibility without Owner approval |
| Included compute usage — private repositories | **$12 USD/month** included compute usage (resets each billing cycle), standard GitHub-hosted runners; Linux 2-core rate $0.006/min per docs (monthly amount is a USD allowance, not fixed minutes) | Keep CI lean (cache/lockfile, single job matrix for Sprint 7); monitor usage against included quota |
| Overage behavior | Without a valid payment method, usage is **blocked** once included compute usage is consumed; with a payment method, extra usage may be billed | **No payment method/billing may be added without Owner approval**; stop and escalate if quota is exhausted |
| Artifact storage | **500 MB** included (shared with GitHub Packages) | Avoid large build/test artifacts; upload only required evidence where appropriate; do not commit secrets |
| Actions cache | **10 GB per repository** included | Use npm cache moderately; monitor |
| Unincluded paid features | Paid plans/larger runners are not approved | Upgrade requires §6 Owner approval process |

## 3. Backup, Recovery & Availability Limitations (No Overclaims)

1. **Free Tier does not include automatic backups or PITR.** `docs/SECURITY_STANDARDS.md` and D30 target PITR +
   RPO ≤15 min / RTO ≤4 h, but those targets are **architecture objectives, not achieved capabilities** and
   **cannot be delivered by the Supabase Free baseline**.
2. **Weekly encrypted logical export is the mandatory Free Tier baseline safeguard** (per D30 weekly export):
   - Schedule/document manual or Owner-approved CI export using `supabase db dump` / `pg_dump` within Free limits;
   - Encrypt the export and store it in Owner-approved encrypted storage outside the repository; access restricted;
   - Record export date, checksum, encryption/key custody, retention, and restore-test status; no secrets in repo/docs;
   - Restore procedure must be documented and tested locally when feasible; until proven, **RPO/RTO are not claimed
     achieved**. Between weekly exports, potential data loss window is up to 7 days (not ≤15 minutes).
3. **Storage objects are not covered by database dumps**: database backup includes object metadata only; Sprint 7
   creates no real media/voucher data, but the limitation must be documented for later storage use.
4. **Inactivity pause**: Supabase Free pauses after 1 week of inactivity. Staging may be unavailable until
   unpaused; this is acceptable only for non-production staging and must be recorded as an operational limitation.
5. **No production-grade uptime/SLA/support** on any Free Tier: no uptime SLA, community support only, shared
   resources, provider quotas/limits may cause errors or blocked CI. **Free Tier is NOT approved for production.**
6. **Sprint 7 uses synthetic data only** — no real customers, payments, vouchers, or supplier data; data-loss risk
   is therefore limited to Sprint 7 test data.

## 4. Storage, Database & Egress Constraints Summary

- **Supabase**: 500 MB database, 1 GB storage, 5 GB egress + 5 GB cached egress, 50 MB max upload, 500k Edge
  Function invocations, 1-day logs, 2 active projects, pause after 7 days inactivity, no automatic backups/PITR.
- **Cloudflare**: Pages Free 500 builds/month + 1 concurrent build + 20,000 files + 25 MiB file size; Functions
  Free 100,000 requests/day + 10 ms CPU/invocation; deployment retention 30 days plus 100 most recent deployments;
  Free zone request body 100 MB.
- **GitHub**: Free included compute $12 USD/month for private repos (public standard runners free), 500 MB
  artifact storage, 10 GB cache/repo; usage blocked after quota if no payment method; no paid billing without
  Owner approval.
- Sprint 7 must avoid bulk data loads, large media, generated artifacts, and wasteful CI; track usage in the
  implementation report against these limits.

## 5. Upgrade Triggers (Evidence-Based; No Automatic Upgrade)

An upgrade to Supabase Pro, Cloudflare Workers Paid, GitHub paid plan, or any paid add-on may only be **proposed**
when a trigger below is observed or credibly projected. Triggers require evidence and an Owner decision — never
automatic billing.

| Category | Trigger examples (any one, with evidence) | Candidate paid response (not approved) |
|----------|--------------------------------------------|----------------------------------------|
| Database capacity | DB usage sustained ≥70% of 500 MB or projected to exceed before a sprint/release; test data cannot be pruned | Supabase Pro (8 GB included per vendor pricing) |
| Data transfer | Egress or cached egress sustained ≥70–80% of 5 GB in a billing cycle | Supabase Pro (250 GB egress included per vendor pricing) |
| Storage | Storage ≥70–80% of 1 GB or need upload >50 MB / media workflow | Supabase Pro (100 GB file storage, larger uploads per vendor pricing) |
| Functions/Edge compute | Edge Function invocations approaching 500k or business jobs require sustained compute | Supabase Pro / alternative per Owner |
| SSR/edge traffic | Pages Functions approaching 100k requests/day, or SSR/admin handlers hit 10 ms CPU limit/Error 1102, Error 1027 risk, or need >5 cron triggers | Cloudflare Workers Paid (from $5/mo per vendor pricing, 10M req/mo, 30M CPU ms included, 30s default CPU) |
| Recovery/availability | Need automatic daily backups, PITR, RPO ≤15 min / RTO ≤4 h verified, no inactivity pause, uptime SLA, or any production workload with real customer/payment data | Supabase Pro + PITR add-on (~$100/mo per 7-day retention vendor reference; verify current quote) and/or paid support plan — requires explicit Owner approval |
| Security/compliance | Need >1-day log retention, advanced auth controls (leaked-password protection, session timeouts, custom SMTP branding), audit/SSO features, private support, or any security requirement Free cannot satisfy | Supabase Pro/Team or service-specific add-on — requires security review + Owner approval |
| Traffic/CI | GitHub Actions included compute exhausted, artifact >500 MB, Pages builds >500/month, need concurrent builds, or need paid runner performance | Cloudflare/GitHub paid upgrade — requires Owner approval and current vendor quote |
| Business requirement | Production launch, real customer/PII/payment processing, paid support SLA, multi-project staging+production separation | Paid infrastructure baseline proposal before production — **production excluded from Sprint 7** |

**Forbidden without approval**: adding a payment method, enabling overage billing, changing plan, buying add-ons,
or provisioning production resources. If a Free limit blocks Sprint 7 acceptance, **stop and escalate** to
Owner/Architect; the sprint may report the limitation as a blocked/residual item rather than auto-upgrade.

## 6. Upgrade Decision Process (Owner Approval Required)

1. **Detect & measure**: record the trigger metric from provider usage/dashboard/logs (date, value, limit,
   trend/projection, impact on acceptance criteria).
2. **Draft upgrade proposal** (documentation only): trigger evidence, affected service/plan, technical/security
   need, options/alternatives (including mitigation within Free limits), current vendor cost estimate (quote
   date/currency), implementation/rollback plan, data/security impact, and Sprint impact.
3. **Architect review**: confirm architecture/security alignment and no cheaper/safer Free option.
4. **Owner decision**: Owner explicitly approves or rejects in writing; record decision reference in
   `docs/DECISION_LOG.md` (separately authorized doc update) and approval record. **No approval = no upgrade.**
5. **Implement only after approval**: add billing/plan/add-on only for the approved scope; verify; record cost
   actuals; update docs; do not extend approval to other services.
6. **Separate from BUILD MODE**: BUILD MODE authorization does not authorize paid upgrades; paid upgrade approval
   does not authorize production or scope expansion.

Reference vendor pricing (not approved; verify current official pages before any proposal): Supabase Pro from
$25/month (includes one Micro compute credit; additional project compute billed separately), PITR add-on
$100/month per 7 days retention; Cloudflare Workers Paid from $5/month per account; GitHub paid plans/pricing from
official GitHub pricing. Taxes/fees may apply; no estimates are commitments until Owner approval.

## 7. Sprint 7 Gate Status (Updated)

| Gate | Status after FREE-TIER-FIRST decision / `BGO-S7-GATE-RESOLUTION-01` |
|------|----------------------------------------|
| M31 infrastructure cost strategy | **APPROVED — FREE-TIER-FIRST** (Supabase Free Singapore + Cloudflare Pages Free + GitHub Free; target Rp0; no billing/paid add-ons/automatic upgrade). |
| Final service setup approval | **PENDING** — not explicitly confirmed; no accounts/projects/resources created; requires separate explicit Owner approval. |
| M26 admin identity/roles | **OPEN** — policy prepared (`OWNER` highest authority; explicit account identity designation; mandatory TOTP MFA; least privilege); **actual account identity PENDING**; never invent emails/create accounts. |
| G3 staging access & credentials | **OPEN** — prerequisites + secure credential handoff defined; **actual access verification PENDING**; never request secrets in chat/commit secrets/provision. |
| G4 BUILD MODE authorization | **OPEN** — **NOT AUTHORIZED**; separate explicit Owner approval required. |
| Production provisioning | **EXCLUDED from Sprint 7** — requires separate Owner authorization; Free Tier not approved for production; any paid upgrade requires §6 Owner approval. |

## 8. Non-Claims

- Free Tier provides **no** guarantee of uptime/SLA, automatic backups, PITR, or recovery objectives RPO ≤15 min /
  RTO ≤4 h. Those remain unimplemented architecture targets requiring paid upgrade and restore testing.
- No infrastructure/account/billing was created by this documentation change.
- No payment method, paid plan, add-on, or vendor commitment exists or is approved.

## 9. Cross-References

- `docs/DECISION_LOG.md` — D20/D21/D25/D30/D34 approved; M31 strategy updated; M26/M31 gates status
- `docs/SPRINT7_OWNER_GATE_CHECKLIST.md` — G1/M31 strategy approved; G2/G3/G4 OPEN; overall NO-GO
- `docs/SPRINT7_PREBUILD_PACKAGE.md` — Sprint 7 limits, environment, backup/recovery, gates
- `docs/TECHNICAL_ARCHITECTURE.md` — approved architecture vs pending/no-paid-upgrade baseline
- `docs/SPRINT_PLAN.md` — Sprint 7 scope/dependencies/risks
- `docs/SECURITY_STANDARDS.md` — secrets, backup/recovery caveats, security controls
- `docs/MISSING_INFO_ASSUMPTIONS.md` — M31/M26 status
- `docs/LAUNCH_READINESS.md` — production remains separate and paid-upgrade-gated
- `AGENTS.md`, `README.md` — current status and gates
