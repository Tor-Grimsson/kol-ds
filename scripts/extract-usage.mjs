#!/usr/bin/env node
/**
 * extract-usage.mjs — mine real-world component usage from KOL consumer apps.
 *
 * Walks a curated set of consumer projects (the "use cases"), finds every JSX
 * usage of each exported KOL component, and emits:
 *   - showcase/src/usage/components/<Component>.md   human/LLM reference, one file per component
 *   - showcase/src/usage/usage-index.json   machine-readable, rendered by the gallery
 *
 * Source-available, honest: snippets are copied verbatim from the consumers and
 * attributed by app. No network, no deps.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, basename, relative, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseBarrelExports, isComponentName, folderOf } from './lib/parse-barrel.mjs'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = join(HERE, '..')
import { DEV, consumerRoots, SKIP_DIRS } from './lib/consumer-roots.mjs'
import { FAMILY_BY_NAME } from '../showcase/src/nav/families.js'
const ORIGINS = JSON.parse(readFileSync(new URL('../showcase/src/usage/component-origins.json', import.meta.url), 'utf8'))

const ROOT_DEFS = consumerRoots('extract-usage')
const ROOTS = ROOT_DEFS.map((r) => r.abs)

const CODE_RE = /\.(jsx|tsx|js|ts)$/

const registry = []
{
  const pkgsDir = join(REPO, 'packages')
  for (const dir of [...readdirSync(pkgsDir), 'showcase']) {
    const src = dir === 'showcase' ? join(REPO, 'showcase/src/specimen') : join(pkgsDir, dir, 'src')
    if (!existsSync(join(src, 'index.js'))) continue
    const files = {}
    const collect = (d) => {
      for (const name of readdirSync(d, { withFileTypes: true })) {
        const full = join(d, name.name)
        if (name.isDirectory() && name.name !== 'node_modules') collect(full)
        else if (name.name === 'index.js') files[relative(src, full)] = readFileSync(full, 'utf8')
      }
    }
    collect(src)
    const pkg = dir === 'showcase' ? 'showcase' : JSON.parse(readFileSync(join(pkgsDir, dir, 'package.json'), 'utf8')).name
    for (const e of parseBarrelExports(files)) {
      if (!isComponentName(e.name)) continue
      if (registry.some((r) => r.name === e.name)) continue
      const cat = folderOf(e.src) || (dir === 'framework' ? 'framework' : 'flat')
      registry.push({ name: e.name, pkg, category: cat, src: e.src,
        file: (dir === 'showcase' ? 'showcase/src/specimen/' : `packages/${dir}/src/`) + e.src.replace(/^\.\//, '') })
    }
  }
}

const NON_JSX = new Set(['ModalProvider', 'PopoverPanel'])
const components = registry.filter((c) => /^[A-Z]/.test(c.name))

function* walk(dir) {
  let entries
  try { entries = readdirSync(dir) } catch { return }
  for (const name of entries) {
    if (SKIP_DIRS.has(name) || name.startsWith('.')) continue
    const full = join(dir, name)
    let st
    try { st = statSync(full) } catch { continue }
    if (st.isDirectory()) yield* walk(full)
    else if (CODE_RE.test(name)) yield full
  }
}

const files = []
for (const root of ROOTS) for (const f of walk(root)) files.push(f)

function appOf(file) {
  for (const r of ROOT_DEFS) {
    if (!file.startsWith(r.abs + '/')) continue
    if (r.kind === 'app') return basename(r.abs)
    const rest = relative(r.abs, file).split('/')
    return rest[0] || basename(r.abs)
  }
  return basename(dirname(file))
}

function snippetsFor(name, text) {
  const found = []
  const tag = new RegExp(`<${name}\\b`, 'g')
  let m
  while ((m = tag.exec(text)) && found.length < 40) {
    const start = m.index
    const selfClose = text.slice(start).match(new RegExp(`^<${name}\\b[\\s\\S]*?/>`))
    let snip
    if (selfClose) {
      snip = selfClose[0]
    } else {
      const paired = text.slice(start).match(new RegExp(`^<${name}\\b[\\s\\S]*?</${name}>`))
      snip = paired ? paired[0] : (text.slice(start).match(new RegExp(`^<${name}\\b[^>]*>`)) || ['<' + name + '>'])[0]
    }
    if (snip.length > 700) snip = (text.slice(start).match(new RegExp(`^<${name}\\b[^>]{0,300}>?`)) || ['<' + name + '>'])[0]
    found.push(snip.trim())
  }
  return found
}

const results = new Map(components.map((c) => [c.name, {
  ...c, count: 0, apps: new Set(), files: new Set(), candidates: [],
  edges: [], weighted: 0,
}]))

const fileEdges = new Map()

for (const file of files) {
  let text
  try { text = readFileSync(file, 'utf8') } catch { continue }
  const app = appOf(file), rel = relative(DEV, file)
  for (const c of components) {
    if (NON_JSX.has(c.name) || !text.includes('<' + c.name)) continue
    const snips = snippetsFor(c.name, text)
    if (!snips.length) continue
    const r = results.get(c.name)
    r.count += snips.length
    r.apps.add(app)
    r.files.add(rel)
    if (!fileEdges.has(rel)) fileEdges.set(rel, { app, uses: new Map() })
    fileEdges.get(rel).uses.set(c.name, snips.length)
    if (r.candidates.length < 200) for (const s of snips) r.candidates.push({ app, file: rel, code: s })
  }
}

const starsFor = (uses, sole) => (uses >= 3 ? (sole ? 5 : 4) : 3)

for (const [file, rec] of fileEdges) {
  const sole = rec.uses.size === 1
  for (const [name, uses] of rec.uses) {
    const r = results.get(name)
    if (!r) continue
    const stars = starsFor(uses, sole)
    r.edges.push({ file, app: rec.app, uses, stars })
    r.weighted += stars
  }
}
for (const r of results.values()) r.edges.sort((a, b) => b.stars - a.stars || b.uses - a.uses)

const internalRoots = [join(REPO, 'packages'), join(REPO, 'showcase')].filter(existsSync)
const internalFiles = []
for (const root of internalRoots) for (const f of walk(root)) internalFiles.push(f)

const outbound = new Map()
for (const file of internalFiles) {
  let text
  try { text = readFileSync(file, 'utf8') } catch { continue }
  const rel = relative(REPO, file)
  const self = basename(file).replace(/\.\w+$/, '')
  const uses = new Map()
  for (const c of components) {
    if (c.name === self || NON_JSX.has(c.name)) continue
    if (!text.includes('<' + c.name)) continue
    const n = snippetsFor(c.name, text).length
    if (n) uses.set(c.name, n)
  }
  if (!uses.size) continue
  const sole = uses.size === 1
  const list = []
  for (const [name, n] of uses) {
    const stars = starsFor(n, sole)
    list.push({ target: name, uses: n, stars })
    const r = results.get(name)
    if (r) r.internal = (r.internal || 0) + stars
  }
  outbound.set(rel, list.sort((a, b) => b.stars - a.stars || b.uses - a.uses))
}

const definedIn = new Map()
for (const c of components) if (c.file) (definedIn.get(c.file) || definedIn.set(c.file, []).get(c.file)).push(c.name)
const hosts = new Map(components.map((c) => [c.name, new Set()]))
for (const [file, names] of definedIn) {
  if (names.length < 2) continue
  let text
  try { text = readFileSync(join(REPO, file), 'utf8') } catch { continue }
  for (const x of names) if (snippetsFor(x, text).length) for (const y of names) if (y !== x) hosts.get(x).add(y)
}
for (const [file, list] of outbound) for (const { target } of list) for (const y of definedIn.get(file) || []) if (y !== target) hosts.get(target)?.add(y)
for (const r of results.values()) {
  const seen = new Set(), reach = new Set(), queue = [...(hosts.get(r.name) || [])]
  while (queue.length) {
    const y = queue.shift()
    if (seen.has(y) || y === r.name) continue
    seen.add(y)
    for (const a of results.get(y)?.apps || []) if (!r.apps.has(a)) reach.add(a)
    for (const z of hosts.get(y) || []) queue.push(z)
  }
  r.via = [...(hosts.get(r.name) || [])].sort()
  r.appsVia = [...reach].sort()
}

function pickExamples(cands) {
  const score = (c) => (/\w=[{"']/.test(c.code) ? 3 : 0)
    + (c.code.includes('\n') ? 1 : 0)
    + (c.code.length >= 50 && c.code.length <= 480 ? 2 : 0)
    - (/\.\.\.\s*\/?>/.test(c.code) ? 3 : 0)
  const ranked = [...cands].sort((a, b) => score(b) - score(a))
  const out = [], seen = new Set(), apps = new Set()
  for (const pass of [1, 2]) for (const c of ranked) {
    if (out.length >= 5) break
    if (seen.has(c.code)) continue
    if (pass === 1 && apps.has(c.app)) continue
    out.push(c); seen.add(c.code); apps.add(c.app)
  }
  return out
}
for (const r of results.values()) r.examples = pickExamples(r.candidates)

const usageDocs = join(REPO, 'showcase/src/usage/components')
const showcaseUsage = join(REPO, 'showcase/src/usage')
mkdirSync(usageDocs, { recursive: true })
mkdirSync(showcaseUsage, { recursive: true })

const index = []
const sorted = [...results.values()].sort((a, b) => b.count - a.count)

for (const r of sorted) {
  const apps = [...r.apps].sort()
  const entry = {
    name: r.name, pkg: r.pkg, category: r.category,
    family: FAMILY_BY_NAME[r.name]?.[0] ?? null,
    origin: ORIGINS[r.name]?.source ?? null,
    count: r.count, apps, files: r.files.size,
    appsVia: r.appsVia, via: r.via.slice(0, 20),
    tags: [...(FAMILY_BY_NAME[r.name] ? [`family/${FAMILY_BY_NAME[r.name][0].toLowerCase().replace(/\s+/g, '-')}`] : []), ...apps.map((a) => `used-by/${a}`)],
    weighted: r.weighted,
    internal: r.internal || 0,
    src: r.src,
    edgeCount: r.edges.length,
    edges: r.edges.slice(0, 60),
    examples: r.examples,
  }
  index.push(entry)

  const byStar = r.edges.reduce((a, e) => (a[e.stars] = (a[e.stars] || 0) + 1, a), {})
  const md = []
  md.push(`# ${r.name}`)
  md.push('')
  md.push(`- **Package:** \`${r.pkg}\``)
  md.push(`- **Category:** ${r.category}`)
  md.push(`- **Family:** ${entry.family ?? '—'}`)
  md.push(`- **Tags:** ${entry.tags.map((t) => `\`${t}\``).join(' ')}`)
  if (entry.origin) md.push(`- **Origin:** \`${entry.origin}\``)
  md.push(`- **Real-world usages found:** ${r.count} across ${r.files.size} files in ${apps.length} apps`)
  md.push(`- **Weighted inbound:** ${r.weighted}★ across ${r.edges.length} edges`
    + (r.edges.length ? ` — ${[5, 4, 3].filter((s) => byStar[s]).map((s) => `${byStar[s]}×${s}★`).join(' · ')}` : ''))
  md.push(`- **Used in:** ${apps.length ? apps.join(', ') : '— (no consumer usage found)'}`)
  if (r.via.length) md.push(`- **Drawn by:** ${r.via.slice(0, 12).join(', ')}${r.via.length > 12 ? ` and ${r.via.length - 12} more` : ''}${r.appsVia.length ? `, which reach ${r.appsVia.join(', ')}` : ''}`)
  md.push('')
  if (r.edges.length) {
    md.push(`## Who depends on this`)
    md.push('')
    md.push('Weighted, not counted: a 5★ dependent is a near-copy and breaks if this is removed; a 3★ dependent loses one element.')
    md.push('')
    md.push('| ★ | uses | file |')
    md.push('|---|---|---|')
    for (const e of r.edges.slice(0, 12)) md.push(`| ${e.stars} | ${e.uses} | \`${e.file}\` |`)
    if (r.edges.length > 12) md.push(`| … | | _${r.edges.length - 12} more_ |`)
    md.push('')
  }
  md.push(`## Import`)
  md.push('')
  md.push('```jsx')
  md.push(`import { ${r.name} } from '${r.pkg}'`)
  md.push('```')
  md.push('')
  if (r.examples.length) {
    md.push(`## Real usage`)
    md.push('')
    for (const ex of r.examples) {
      md.push(`From \`${ex.file}\`:`)
      md.push('')
      md.push('```jsx')
      md.push(ex.code)
      md.push('```')
      md.push('')
    }
  } else {
    md.push('_No consumer usage mined yet — component is published but unused across the scanned apps._')
    md.push('')
  }
  writeFileSync(join(usageDocs, `${r.name}.md`), md.join('\n'))
}

writeFileSync(join(showcaseUsage, 'usage-index.json'), JSON.stringify(index, null, 2))
writeFileSync(join(showcaseUsage, 'composition-index.json'),
  JSON.stringify(Object.fromEntries([...outbound].sort()), null, 2))

const withUsage = index.filter((e) => e.count > 0).length
console.log(`scanned ${files.length} files across ${ROOTS.length} roots`)
console.log(`components tracked: ${components.length}  |  with real usage: ${withUsage}`)
console.log(`emitted: showcase/src/usage/components/*.md (${index.length})  +  showcase/src/usage/usage-index.json`)
console.log('\ntop 15 by usage:')
for (const e of sorted.slice(0, 15)) console.log(`  ${String(e.count).padStart(5)}  ${e.name.padEnd(18)} ${e.apps.size} apps`)

const weights = index.map((e) => e.weighted).filter(Boolean).sort((a, b) => a - b)
if (weights.length) {
  const median = weights[Math.floor(weights.length / 2)]
  const threshold = Math.max(median * 3, 2)
  const canon = index.filter((e) => e.weighted >= threshold).sort((a, b) => b.weighted - a.weighted)
  console.log(`\nweighted median ${median} | canon threshold ${threshold} (3x median) | ${canon.length} over`)
  console.log('top 15 by WEIGHTED inbound (the canon candidates):')
  for (const e of canon.slice(0, 15)) {
    console.log(`  ${String(e.weighted).padStart(5)}★ ${e.name.padEnd(18)} ${e.edgeCount} edges`)
  }
}
