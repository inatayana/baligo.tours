// BaliGO — post-build SEO audit (BGO-S5-CONTENT-SEO-03, S5-2/S5-3/S5-4)
//
// Audits the Astro static build output (dist/) for SEO consistency. Chained into
// `npm run build` after update-csp-hashes.mjs — a failing audit fails the build.
//
// Checks:
//   1. Every built page has a non-empty <title>, meta description, canonical URL,
//      Open Graph tags, and html lang — all unique across pages (no duplicates).
//   2. Canonical URLs are absolute https://baligo.tours URLs matching the file path.
//   3. Sitemap: every listed URL resolves to a built file, is not noindexed, and its
//      canonical matches the sitemap URL. Coverage: every indexable page (not 404,
//      not noindexed, not robots-disallowed) is listed.
//   4. robots.txt declares the sitemap.
//   5. Internal links resolve AND use the target's canonical URL form: every internal
//      href/src in built HTML (a, img, script, link) must map to an existing dist
//      file and match its canonical form exactly — directory routes end with "/",
//      bare files (e.g. /404) do not. Catches missing trailing slashes on internal
//      links (BGO-S5-PERF-04 remediation).
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs'
import { join, extname } from 'node:path'

const DIST = 'dist'
const SITE_ORIGIN = 'https://baligo.tours'

const errors = []
const fail = (msg) => {
  errors.push(msg)
  console.log(`  FAIL  ${msg}`)
}
const ok = (msg) => console.log(`  ok    ${msg}`)

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else out.push(p)
  }
  return out
}

const distFiles = walk(DIST)
const htmlFiles = distFiles.filter((f) => f.endsWith('.html'))

// ---------- helpers ----------
function resolveFile(pathname) {
  const clean = pathname.split(/[?#]/)[0]
  const candidates = []
  if (clean === '/' || clean === '') candidates.push('/index.html')
  else if (clean.endsWith('/')) candidates.push(clean + 'index.html')
  else if (!extname(clean)) candidates.push(clean + '/index.html', clean + '.html')
  else candidates.push(clean)
  for (const c of candidates) {
    const f = join(DIST, c.replace(/^\//, ''))
    if (existsSync(f) && statSync(f).isFile()) return f
  }
  return null
}

function fileToUrl(relPath) {
  // dist/index.html -> SITE_ORIGIN/ ; dist/tours/index.html -> .../tours/ ;
  // dist/404.html -> .../404 ; dist/offline/index.html -> .../offline/
  let p = relPath.replaceAll('\\', '/')
  if (p === 'index.html') return `${SITE_ORIGIN}/`
  if (p.endsWith('/index.html')) return `${SITE_ORIGIN}/${p.replace(/index\.html$/, '')}`
  if (p === '404.html') return `${SITE_ORIGIN}/404`
  return `${SITE_ORIGIN}/${p}`
}

const attr = (tag, name) => {
  const m = tag.match(new RegExp(`${name}="([^"]*)"`))
  return m ? m[1] : null
}

// ---------- parse pages ----------
const pages = htmlFiles.map((file) => {
  const relPath = file.slice(DIST.length + 1)
  const html = readFileSync(file, 'utf8')
  // Strip HTML comments before scanning so explanatory code comments
  // (e.g. "<img src=...> referenced a non-existent file") are not mistaken for links.
  const htmlNoComments = html.replace(/<!--[\s\S]*?-->/g, '')
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || ''
  const metaTag = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)
  const canonicalTag = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"\s*\/?>/)
  const robotsMeta = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/)
  const ogTitle = html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/)
  const ogDesc = html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/)
  const ogUrl = html.match(/<meta\s+property="og:url"\s+content="([^"]*)"/)
  const lang = html.match(/<html\s+lang="([^"]*)"/)
  return {
    file,
    relPath,
    url: fileToUrl(relPath),
    html: htmlNoComments,
    title: title.trim(),
    description: metaTag ? metaTag[1].trim() : null,
    canonical: canonicalTag ? canonicalTag[1] : null,
    noindex: robotsMeta ? robotsMeta[1].includes('noindex') : false,
    ogTitle: ogTitle ? ogTitle[1] : null,
    ogDescription: ogDesc ? ogDesc[1] : null,
    ogUrl: ogUrl ? ogUrl[1] : null,
    lang: lang ? lang[1] : null,
  }
})

// ---------- robots.txt ----------
const robotsPath = join(DIST, 'robots.txt')
const robotsText = existsSync(robotsPath) ? readFileSync(robotsPath, 'utf8') : ''
const disallowed = [...robotsText.matchAll(/^\s*Disallow:\s*(\S+)/gm)].map((m) => m[1])
if (!robotsText.includes(`Sitemap: ${SITE_ORIGIN}/sitemap-index.xml`)) {
  fail(`robots.txt must declare "Sitemap: ${SITE_ORIGIN}/sitemap-index.xml"`)
} else {
  ok('robots.txt declares the sitemap')
}

const isDisallowed = (url) => {
  const path = new URL(url).pathname
  return disallowed.some((d) => d !== '/' && path.startsWith(d))
}

// ---------- 1. per-page metadata ----------
console.log('\n[1] Per-page metadata (title, description, canonical, OG, lang)')
{
  const failuresBefore = errors.length
  const seenTitles = new Map()
  const seenDescs = new Map()
  const seenCanonicals = new Map()
  let checked = 0
  for (const p of pages) {
    const where = p.relPath
    // robots-disallowed utility pages (e.g. /offline/) are not intended for
    // indexing — they need no indexing metadata suite.
    if (isDisallowed(p.url)) continue
    checked++
    if (!p.title) fail(`${where}: missing <title>`)
    if (p.title.length > 70) fail(`${where}: title longer than 70 chars (${p.title.length})`)
    if (seenTitles.has(p.title)) fail(`${where}: duplicate title, also on ${seenTitles.get(p.title)}: "${p.title}"`)
    else seenTitles.set(p.title, where)

    if (!p.description) fail(`${where}: missing meta description`)
    else if (p.description.length > 165) fail(`${where}: description longer than 165 chars (${p.description.length})`)
    else if (seenDescs.has(p.description)) fail(`${where}: duplicate description, also on ${seenDescs.get(p.description)}`)
    else seenDescs.set(p.description, where)

    if (!p.canonical) fail(`${where}: missing canonical URL`)
    else if (!p.canonical.startsWith(SITE_ORIGIN + '/')) fail(`${where}: canonical not absolute ${SITE_ORIGIN} URL: ${p.canonical}`)
    // 404.html is emitted as a bare file (Astro special case) — its URL has no
    // trailing slash and the page is a non-indexable utility page, so only the
    // canonical-vs-URL identity check is waived for it.
    else if (p.relPath !== '404.html' && p.canonical !== p.url)
      fail(`${where}: canonical (${p.canonical}) does not match built URL (${p.url})`)
    if (p.canonical) {
      if (seenCanonicals.has(p.canonical)) fail(`${where}: duplicate canonical, also on ${seenCanonicals.get(p.canonical)}`)
      else seenCanonicals.set(p.canonical, where)
    }

    if (!p.ogTitle) fail(`${where}: missing og:title`)
    if (!p.ogDescription) fail(`${where}: missing og:description`)
    if (!p.ogUrl || p.ogUrl !== p.canonical) fail(`${where}: og:url missing or != canonical`)
    if (!p.lang) fail(`${where}: missing html lang attribute`)
  }
  if (errors.length === failuresBefore) ok(`all ${checked} indexable pages pass per-page metadata checks`)
}

// ---------- 2. sitemap ----------
console.log('\n[2] Sitemap consistency and coverage')
{
  const failuresBefore = errors.length
  const sitemapIndex = readFileSync(join(DIST, 'sitemap-index.xml'), 'utf8')
  const childLocs = [...sitemapIndex.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  const sitemapUrls = []
  for (const loc of childLocs) {
    const file = join(DIST, new URL(loc).pathname.replace(/^\//, ''))
    if (!existsSync(file)) {
      fail(`sitemap child file missing: ${loc}`)
      continue
    }
    const child = readFileSync(file, 'utf8')
    for (const m of child.matchAll(/<loc>([^<]+)<\/loc>/g)) sitemapUrls.push(m[1])
  }

  const sitemapSet = new Set(sitemapUrls)
  const pagesByUrl = new Map(pages.map((p) => [p.url, p]))

  for (const url of sitemapUrls) {
    if (!resolveFile(new URL(url).pathname)) fail(`sitemap URL does not resolve to a built file: ${url}`)
    const page = pagesByUrl.get(url)
    if (!page) {
      fail(`sitemap URL has no matching page entry: ${url}`)
      continue
    }
    if (page.noindex) fail(`sitemap contains a noindexed page: ${url}`)
    if (page.canonical !== url) fail(`sitemap URL and canonical differ for: ${url}`)
  }

  const missingFromSitemap = pages.filter(
    (p) =>
      p.relPath !== '404.html' &&
      !p.noindex &&
      !isDisallowed(p.url) &&
      !sitemapSet.has(p.url)
  )
  for (const p of missingFromSitemap) {
    fail(`indexable page missing from sitemap: ${p.url}`)
  }

  if (errors.length === failuresBefore) {
    ok(`sitemap lists ${sitemapUrls.length} indexable URLs, all resolve, none noindexed`)
    ok(`every indexable built page is covered by the sitemap`)
  }
}

// ---------- 3. internal links ----------
console.log('\n[3] Internal link resolution (no broken internal links)')
{
  const failuresBefore = errors.length
  let checked = 0
  for (const p of pages) {
    const refs = []
    for (const m of p.html.matchAll(/<a\s[^>]*>/g)) {
      const href = attr(m[0], 'href')
      if (href) refs.push(href)
    }
    for (const m of p.html.matchAll(/<(?:img|script)\s[^>]*>/g)) {
      const src = attr(m[0], 'src')
      if (src) refs.push(src)
    }
    for (const m of p.html.matchAll(/<link\s[^>]*>/g)) {
      const rel = attr(m[0], 'rel') || ''
      const href = attr(m[0], 'href')
      // canonical is checked against the built URL in [1]; check the rest
      if (href && rel !== 'canonical') refs.push(href)
    }
    for (const href of refs) {
      if (
        href === '#' ||
        href.startsWith('#') ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('data:')
      )
        continue
      if (href.startsWith('/')) {
        checked++
        const resolved = resolveFile(href)
        if (!resolved) {
          fail(`broken internal link on ${p.relPath}: "${href}"`)
          continue
        }
        // Trailing-slash / canonical-form consistency (BGO-S5-PERF-04): the
        // reference must match the canonical URL form of the file it resolves
        // to (directory routes end with "/", bare files do not).
        const expected = fileToUrl(resolved.slice(DIST.length + 1))
        const actual = SITE_ORIGIN + href.split(/[?#]/)[0]
        if (actual !== expected) {
          fail(
            `non-canonical internal link on ${p.relPath}: "${href}" (canonical form: ${expected.replace(SITE_ORIGIN, '')})`
          )
        }
      } else {
        fail(`non-absolute internal link on ${p.relPath}: "${href}" (use root-relative /...)`)
      }
    }
  }
  if (errors.length === failuresBefore) ok(`all ${checked} internal root-relative references resolve to built files`)
}

// ---------- result ----------
console.log('\n==================== SEO AUDIT RESULT ====================')
if (errors.length > 0) {
  console.log(`FAILED — ${errors.length} problem(s):`)
  for (const e of errors) console.log(`  - ${e}`)
  process.exit(1)
} else {
  console.log(`PASSED — ${pages.length} pages audited, 0 problems`)
  process.exit(0)
}
