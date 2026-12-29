#!/usr/bin/env node
/**
 * validate-public.mjs: every file in the root `public/` is loaded by something (pnpm validate:public).
 *
 * plan-2026-12-03-public-folder W4.1: `public/` had grown to 41 MB of hand copies and pictures nothing loaded,
 * because nothing checked it. A file passes when its served path (`/samples/photos/tt-01.jpg`) or its repo path
 * (`public/samples/photos/tt-01.jpg`) appears in code under apps, packages or scripts, or in another
 * public text file (a manifest loads its icons). Template paths count: `/previews/modules/${id}.webp` loads
 * every file it can match.
 *
 * `headApp({ icon: '/pulse' })` in an app's Vite config loads the icons `headApp` links from that folder.
 *
 * A video's segment passes when the playlist beside it lists it.
 *
 * Two exceptions, both checked another way:
 *   public/identity/<id>/   the identity set's rendered files, copied by `pnpm identity:copy`. They must be
 *                           byte-equal to their source in @kolkrabbi/kol-identity's src/kol-icon-set-identity/<id>/
 *                           (node_modules, a root devDependency since the set left kol-icons, 0.81.0), a
 *                           page head may link any of them, so they are not load-checked. `manifests/` is.
 *   robots.txt              read by crawlers by name.
 *
 *   node scripts/validate-public.mjs               the gate: exit 1 on an unloaded file or a stale identity copy
 *   node scripts/validate-public.mjs --self-check  proves a stray file is caught (no file is written)
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, dirname, relative, extname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PUBLIC = join(ROOT, 'public')
const SET = join(ROOT, 'node_modules/@kolkrabbi/kol-identity/src/kol-icon-set-identity')
const SELF = relative(ROOT, fileURLToPath(import.meta.url))
const CODE_EXT = new Set(['.js', '.jsx', '.mjs', '.cjs', '.ts', '.tsx', '.css', '.html', '.json', '.mdx', '.webmanifest', '.xml', '.txt'])
const SKIP_DIR = new Set(['node_modules', 'dist', '.git', '.vite'])

const walk = (dir, out = []) => {
  if (!existsSync(dir)) return out
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) { if (!SKIP_DIR.has(e.name)) walk(p, out) } else out.push(p)
  }
  return out
}

const sources = ['apps', 'packages', 'scripts', 'public'].flatMap((d) => walk(join(ROOT, d)))
  .filter((p) => CODE_EXT.has(extname(p)) && relative(ROOT, p) !== SELF)
const corpus = sources.map((p) => ({ p: relative(ROOT, p), text: readFileSync(p, 'utf8') }))

const templates = []
for (const { text } of corpus) {
  for (const m of text.matchAll(/\bheadApp\(\{[^)]*?\bicon: '([^']+)'/g)) {
    templates.push(new RegExp(`^${m[1]}/(?:apple-touch-icon-dark|icon-192|icon-512|icon-512-maskable)\\.png$`))
  }
  for (const m of text.matchAll(/`([^`\n]*\$\{[^`\n]*)`/g)) {
    if (!m[1].includes('/')) continue
    const parts = m[1].split(/\$\{[^}]*\}/)
    if (!parts.some((s) => /\/[A-Za-z][\w.-]+/.test(s))) continue
    templates.push(new RegExp(parts.map((s) => s.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&')).join('[^/]*?') + '$'))
  }
}

const playlists = files => files.filter((f) => f.endsWith('.m3u8'))
const inPlaylist = (rel, files) => playlists(files).some((f) => dirname(f) === dirname(rel) && readFileSync(join(PUBLIC, f), 'utf8').split('\n').includes(rel.slice(dirname(rel).length + 1)))

const isLoaded = (rel, files) => {
  if (inPlaylist(rel, files)) return true
  const served = `/${rel}`
  const needle = new RegExp(`(?:${[served, encodeURI(served)].map((n) => n.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&')).join('|')})(?![\\w.-])`)
  if (corpus.some(({ p, text }) => p !== `public/${rel}` && needle.test(text))) return true
  return templates.some((re) => re.test(served))
}

const scan = (files) => {
  const unloaded = []
  const stale = []
  for (const rel of files) {
    const id = rel.match(/^identity\/([^/]+)\//)?.[1]
    if (id && id !== 'manifests') {
      const src = join(SET, id, rel.slice(`identity/${id}/`.length))
      if (!existsSync(src) || !readFileSync(src).equals(readFileSync(join(PUBLIC, rel)))) stale.push(rel)
      continue
    }
    if (rel === 'robots.txt') continue
    if (!isLoaded(rel, files)) unloaded.push(rel)
  }
  return { unloaded, stale }
}

const files = walk(PUBLIC).map((p) => relative(PUBLIC, p))

if (process.argv.includes('--self-check')) {
  const stray = 'stray-self-check-0000.png'
  const hit = !isLoaded(stray, files)
  console.log(hit ? 'validate-public self-check: a stray file is caught' : 'validate-public self-check: FAILED, a stray file passed')
  process.exit(hit ? 0 : 1)
}

const { unloaded, stale } = scan(files)
for (const f of unloaded) console.error(`  unloaded  public/${f}`)
for (const f of stale) console.error(`  stale     public/${f} (differs from its identity source; run pnpm identity:copy)`)
const n = unloaded.length + stale.length
console.log(`validate-public: ${n} ${n === 1 ? 'file' : 'files'} (${files.length} in public/, ${unloaded.length} unloaded, ${stale.length} stale identity copies)`)
process.exit(n ? 1 : 0)
