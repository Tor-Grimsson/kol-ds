#!/usr/bin/env node
/**
 * validate-views.mjs: nothing hidden (pnpm validate:views).
 *
 * Every top-level VIEW a package exports is mounted somewhere a person can open it: an app under
 * apps/. Born 2026-09-29 (apps review §6c-2): design-editor had exported
 * `LabsView` and `MobileView` since 0.4.0 and nothing in this repo mounted either: the only way to
 * see them was kol-fxr: so the bug that emptied their media picker had no page to show up on.
 *
 *   V1  a view export is mounted: a file under apps/<app>/src that imports the
 *       package (any subpath, or a dynamic import) renders it (`<Name` or `m.Name`), or renders a
 *       component whose own source renders it (NoteEditor through Notes, BrandBook through Brand)
 *
 * A VIEW is named for what it is: an export ending in View · Page · Screen · Layout · Editor ·
 * Library · Explorer · Dashboard · Book · Hub · Shell · Studio. The suffix is the contract: a
 * whole-screen component named anything else is invisible to this gate, so name it like one.
 *
 * Usage: node scripts/validate-views.mjs
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const VIEW = /^[A-Z][A-Za-z0-9]*(View|Page|Screen|Layout|Editor|Library|Explorer|Dashboard|Book|Hub|Shell|Studio)$/

const ALIASES = new Map()

function exportsOf(file) {
  const src = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
  const names = new Set()
  for (const m of src.matchAll(/export\s*\{([^}]*)\}/g)) {
    const defaults = []
    for (const part of m[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/).pop()?.trim()
      if (name) names.add(name)
      if (/^default\s+as\s+/.test(part.trim()) && name) defaults.push(name)
      const [from, to] = part.trim().split(/\s+as\s+/).map((x) => x.trim())
      if (to && from !== 'default' && from !== to) ALIASES.set(to, [...(ALIASES.get(to) ?? []), from])
    }
    if (defaults.length > 1) for (const d of defaults) ALIASES.set(d, [...(ALIASES.get(d) ?? []), ...defaults])
  }
  for (const m of src.matchAll(/export\s+(?:default\s+)?(?:function|const|class)\s+([A-Za-z0-9_]+)/g)) names.add(m[1])
  return [...names].filter((n) => VIEW.test(n))
}

const walk = (dir, out = []) => {
  if (!existsSync(dir)) return out
  for (const e of readdirSync(dir)) {
    if (e === 'node_modules' || e.startsWith('.')) continue
    const p = join(dir, e)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(jsx?|mjs)$/.test(e)) out.push(p)
  }
  return out
}

const appDirs = readdirSync(join(REPO, 'apps')).map((a) => join(REPO, 'apps', a, 'src'))
const files = appDirs.flatMap((d) => walk(d)).map((f) => ({ f, src: readFileSync(f, 'utf8') }))

const rendered = (src) => new Set([...src.matchAll(/<([A-Z][A-Za-z0-9]*)[\s/>.]|\.([A-Z][A-Za-z0-9]*)\b|[?:]\s*([A-Z][A-Za-z0-9]*)\b(?!\s*[:(])/g)].map((m) => m[1] ?? m[2] ?? m[3]))
const pkgFiles = readdirSync(join(REPO, 'packages')).flatMap((d) => walk(join(REPO, 'packages', d, 'src')))
  .map((f) => ({ name: f.split('/').pop().replace(/\.(jsx?|mjs)$/, ''), renders: rendered(readFileSync(f, 'utf8')) }))

/* An old name kept as a thin wrapper (`@deprecated <date> → New` over its one function) is on the retirement ledger, not a view of its own. */
const OLD_NAMES = new Set(readdirSync(join(REPO, 'packages')).flatMap((d) => walk(join(REPO, 'packages', d, 'src'))).map((f) => readFileSync(f, 'utf8'))
  .filter((src) => /@deprecated \d{4}-\d{2}-\d{2} → /.test(src) && (src.match(/export default function /g) ?? []).length === 1 && src.split('\n').length < 20)
  .map((src) => src.match(/export default function ([A-Za-z0-9]+)/)[1]))

const errors = []
let checked = 0
for (const dir of readdirSync(join(REPO, 'packages'))) {
  const pkgFile = join(REPO, 'packages', dir, 'package.json')
  if (!existsSync(pkgFile)) continue
  const { name: pkg } = JSON.parse(readFileSync(pkgFile, 'utf8'))
  const entries = ['index.js', 'index.jsx', 'core.jsx'].map((e) => join(REPO, 'packages', dir, 'src', e)).filter(existsSync)
  const views = [...new Set(entries.flatMap(exportsOf))]
  if (!views.length) continue
  const esc = pkg.replace(/[/.]/g, '\\$&')
  const importsPkg = new RegExp(`['"]${esc}(/[^'"]*)?['"]`)
  const reached = new Set(files.filter(({ src }) => importsPkg.test(src)).flatMap(({ src }) => [...rendered(src)]))
  const own = pkgFiles.filter((f) => f.name)
  for (let grew = true; grew;) {
    grew = false
    for (const f of own) {
      if (!reached.has(f.name)) continue
      for (const n of f.renders) if (!reached.has(n)) { reached.add(n); grew = true }
    }
  }
  for (const view of views) {
    if (OLD_NAMES.has(view)) continue
    checked++
    const mounted = reached.has(view) || (ALIASES.get(view) ?? []).some((a) => reached.has(a))
    if (!mounted) errors.push(`${pkg}  ${view}: exported, mounted nowhere (no app renders it, nor anything they render)`)
  }
}

if (errors.length) {
  console.error(`views: ${errors.length} violation(s), a view nobody can open is a view nobody checks\n`)
  for (const e of errors) console.error('  V1  ' + e)
  process.exit(1)
}
console.log(`views: clean (${checked} view exports, every one mounted)`)
