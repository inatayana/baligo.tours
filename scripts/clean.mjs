// BaliGO — safe build-cache cleanup (BGO-MAINT-CACHE-01).
//
// Deletes ONLY known regenerable build artifacts. Never touches source code,
// content, assets, docs, configuration, dependencies, or user data.
//
// What it deletes (and how to regenerate):
//   dist/              — Astro static build output          -> npm run build
//   .astro/            — generated content types (.d.ts)    -> npm run build | npx astro sync
//   node_modules/.vite — Vite dependency pre-bundle cache    -> regenerated automatically
//                        by the next `npm run dev` / build (dev-server optimization cache only)
//
// What it preserves (never touched): src/, public/, content/, docs/, scripts/, mockups/,
// layout-ide/, .github/, .husky/, node_modules/ (dependencies themselves), .git/,
// package.json / lockfile, and every other repository file.
//
// When to run: after a failed build, before regenerating from scratch, or when
// disk/clutter housekeeping is wanted. Run while NO dev server (`npm run dev`) is
// running. Cloudflare Pages builds always start from a clean environment, so this
// script is local-maintenance only — it has no effect on production.
//
// Usage:
//   npm run clean            — remove the artifacts listed above
//   npm run clean -- --dry-run — print what would be removed, delete nothing
import { rmSync, existsSync, statSync, readdirSync } from 'node:fs'
import { join, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(import.meta.url), '..', '..')

// Allowlist — the ONLY paths this script may remove. Anything else is refused.
const TARGETS = [
  { dir: 'dist', reason: 'Astro static build output (regenerate: npm run build)' },
  { dir: '.astro', reason: 'generated content types (regenerate: npm run build / npx astro sync)' },
  { dir: join('node_modules', '.vite'), reason: 'Vite dependency pre-bundle cache (regenerates automatically)' },
]

const dryRun = process.argv.includes('--dry-run')

function dirSize(path) {
  let bytes = 0
  let files = 0
  const walkDir = (p) => {
    for (const entry of readdirSync(p)) {
      const full = join(p, entry)
      const st = statSync(full)
      if (st.isDirectory()) walkDir(full)
      else {
        bytes += st.size
        files++
      }
    }
  }
  walkDir(path)
  return { bytes, files }
}

const fmtMB = (bytes) => `${(bytes / (1024 * 1024)).toFixed(2)} MB`

console.log(dryRun ? 'BaliGO clean (dry run — nothing will be deleted)\n' : 'BaliGO clean\n')

let removedDirs = 0
let removedBytes = 0
let removedFiles = 0

for (const { dir, reason } of TARGETS) {
  const target = resolve(ROOT, dir)
  const rel = relative(ROOT, target)

  // Guard 1: must resolve INSIDE the repository root (no symlink/.. escapes).
  if (!target.startsWith(ROOT)) {
    console.error(`  REFUSED (outside repo root): ${rel}`)
    process.exit(1)
  }
  // Guard 2: must be one of the allowlisted entries (defense in depth —
  // a typo in TARGETS can never delete e.g. src/ or node_modules itself).
  const normalized = rel.replaceAll('\\', '/')
  if (
    !['dist', '.astro', 'node_modules/.vite'].includes(normalized) ||
    normalized === 'node_modules'
  ) {
    console.error(`  REFUSED (not in allowlist): ${rel}`)
    process.exit(1)
  }

  if (!existsSync(target) || !statSync(target).isDirectory()) {
    console.log(`  skip     ${rel} (not present)`)
    continue
  }

  const { bytes, files } = dirSize(target)
  console.log(`${dryRun ? '  would rm' : '  removing'} ${rel}  (${fmtMB(bytes)}, ${files} files) — ${reason}`)
  if (!dryRun) {
    rmSync(target, { recursive: true, force: true })
    if (existsSync(target)) {
      console.error(`  FAILED   ${rel} still exists after removal`)
      process.exit(1)
    }
  }
  removedDirs++
  removedBytes += bytes
  removedFiles += files
}

console.log(
  `\n${dryRun ? 'Would free' : 'Freed'} ${fmtMB(removedBytes)} across ${removedDirs} director${removedDirs === 1 ? 'y' : 'ies'} (${removedFiles} files).`
)
if (!dryRun) {
  console.log('Regenerate with: npm run build  (dist/ + .astro/) — .vite re-optimizes automatically.')
}
process.exit(0)
