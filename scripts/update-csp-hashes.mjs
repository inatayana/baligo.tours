// BaliGO — CSP inline-payload hash injection (BGO-S5-QA-02)
//
// The strict CSP in public/_headers uses script-src 'self' / style-src 'self'
// (no unsafe-inline). Astro islands require three small inline runtime scripts
// (island bootstrap, astro-island custom element, hydration directive) and one
// inline <style> (astro-island{display:contents}). Static hosting cannot use
// nonces, so this script computes SHA-256 CSP hashes of every inline
// <script>/<style> payload emitted by the build and appends them to the
// script-src / style-src directives in dist/_headers.
//
// Runs automatically as part of `npm run build` so hashes can never drift
// from the actual build output (e.g. after an Astro upgrade).
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const DIST = 'dist'
const HEADERS_FILE = join(DIST, '_headers')

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else out.push(p)
  }
  return out
}

function collectInlinePayloads(tag) {
  const payloads = new Set()
  const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'g')
  for (const file of walk(DIST).filter((f) => f.endsWith('.html'))) {
    const html = readFileSync(file, 'utf8')
    for (const m of html.matchAll(re)) {
      // External tags (<script src>) have empty bodies — only hash inline payloads
      if (m[1].trim().length > 0) payloads.add(m[1])
    }
  }
  return [...payloads]
}

function cspHash(source) {
  return `'sha256-${createHash('sha256').update(source, 'utf8').digest('base64')}'`
}

function patchHeaders(scriptHashes, styleHashes) {
  let text = readFileSync(HEADERS_FILE, 'utf8')
  const lines = text.split('\n')
  const cspIndex = lines.findIndex((l) => /^\s*Content-Security-Policy:/.test(l))
  if (cspIndex === -1) {
    console.error('update-csp-hashes: no Content-Security-Policy line found in dist/_headers')
    process.exit(1)
  }

  const csp = lines[cspIndex]
  let patched = csp
  if (scriptHashes.length > 0) {
    patched = patched.replace(/script-src[^;]*/, (d) => `${d.trimEnd()} ${scriptHashes.join(' ')}`)
  }
  if (styleHashes.length > 0) {
    patched = patched.replace(/style-src[^;]*/, (d) => `${d.trimEnd()} ${styleHashes.join(' ')}`)
  }

  if (patched === csp) {
    console.log('update-csp-hashes: no inline payloads found; CSP unchanged')
    return
  }
  lines[cspIndex] = patched
  writeFileSync(HEADERS_FILE, lines.join('\n'), 'utf8')
  console.log(
    `update-csp-hashes: injected ${scriptHashes.length} script hash(es) + ${styleHashes.length} style hash(es) into dist/_headers`
  )
  for (const h of scriptHashes) console.log('  script-src', h)
  for (const h of styleHashes) console.log('  style-src ', h)
}

patchHeaders(
  collectInlinePayloads('script').map(cspHash),
  collectInlinePayloads('style').map(cspHash)
)
