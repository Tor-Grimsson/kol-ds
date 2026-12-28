#!/usr/bin/env node
/**
 * extract-figma-sync.mjs: what the code exports, what the Figma library draws and what Code Connect links, side by side
 * (plan-2026-12-25-library-code-sync 1.1).
 *
 * The parts are `barrelExports()`, the list the roster gate reads, so the two agree. The library is read from
 * `figma/masters.json`, a snapshot the Figma agent writes; nothing here calls Figma.
 *
 *   figma/masters.json              { components: [{ name, node, page, … }], icons: [{ name, node, … }] }
 *   figma/*.figma.js, icons/        a Code Connect file; `figma/unmapped/` counts as a file, not linked
 *   figma/sync-verdicts.json        hand-kept: name → { verdict, into, as, reason }; read, never written
 *   scripts/data/usage/figma-sync.json              every row, with the files behind each count
 *   docs/operations/10-figma/15-sync-table.md       the page
 *
 * A user is a file that imports the part by name, not one that only writes its tag: `Box`, `Files` and `Card` are also
 * local names in other repos. An icon's users are files that write its name in quotes, so a common word over-counts.
 *
 *   node scripts/extract-figma-sync.mjs [--masters <file>]
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
const put = (file, text) => { if (!existsSync(file) || readFileSync(file, 'utf8') !== text) writeFileSync(file, text) }
import { join, relative, dirname, basename, resolve } from 'node:path'
import { parse } from '@babel/parser'
import { REPO, barrelExports, readShowcase, ledgerNames, drawnParts } from './lib/new-showcase.mjs'
import { isComponentName } from './lib/parse-barrel.mjs'
import { DEV, SKIP_DIRS } from './lib/consumer-roots.mjs'
import { drawings } from './icon-set.mjs'
import { FAMILY_BY_NAME } from './data/nav/families.js'
import { kindOf } from './data/nav/kinds.js'

const OUT_JSON = join(REPO, 'scripts/data/usage/figma-sync.json')
const OUT_DOC = join(REPO, 'docs/operations/10-figma/15-sync-table.md')
const argAt = process.argv.indexOf('--masters')
const MASTERS = argAt > 0 ? resolve(process.argv[argAt + 1]) : join(REPO, 'figma/masters.json')
const VERDICTS = join(REPO, 'figma/sync-verdicts.json')
const CONSUMERS = ['fxr', 'website', 'atlas', 'hq', 'mirror', 'monitor', 'branding']
const VERDICT_WORDS = ['keep', 'merge', 'retire', 'no-drawing']

const rel = (f) => relative(REPO, f)
const read = (f) => readFileSync(f, 'utf8')
const norm = (s) => s.replace(/[^a-z0-9]/gi, '').toLowerCase()
const walk = (dir, out = []) => {
  if (!existsSync(dir)) return out
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || SKIP_DIRS.has(e.name) || ['public', 'docs', 'lobby', 'target'].includes(e.name)) continue
    const full = join(dir, e.name)
    if (e.isDirectory()) walk(full, out)
    else if (/\.(jsx?|tsx?|mjs)$/.test(e.name) && !/\.(test|check|spec)\./.test(e.name)) out.push(full)
  }
  return out
}

const unparsed = []
const asts = new Map()
const astOf = (file) => {
  if (asts.has(file)) return asts.get(file)
  let ast = null
  const plugins = /\.tsx?$/.test(file) ? (file.endsWith('x') ? ['typescript', 'jsx'] : ['typescript']) : ['jsx']
  try { ast = parse(read(file), { sourceType: 'module', plugins, errorRecovery: true }) } catch { unparsed.push(file) }
  asts.set(file, ast)
  return ast
}
const visit = (node, fn) => {
  if (!node || typeof node.type !== 'string') return
  fn(node)
  for (const k in node) {
    if (k === 'loc' || k === 'leadingComments' || k === 'trailingComments' || k === 'innerComments') continue
    const v = node[k]
    if (Array.isArray(v)) v.forEach((c) => c && visit(c, fn))
    else if (v && typeof v.type === 'string') visit(v, fn)
  }
}


const pkgJson = (dir) => JSON.parse(read(join(REPO, 'packages', dir, 'package.json')))
const pkgDirs = readdirSync(join(REPO, 'packages')).filter((d) => existsSync(join(REPO, 'packages', d, 'package.json')) && !pkgJson(d).private)
const dirOfPkg = Object.fromEntries(pkgDirs.map((d) => [pkgJson(d).name, d]))
const ledger = ledgerNames()
/** An old name → the part its ledger row names first. */
const heirOf = (name) => {
  const row = read(join(REPO, 'docs/operations/01-release/04-retirements.md')).split('\n').find((l) => l.startsWith(`| \`${name}\` |`))
  return row?.split('|')[3]?.match(/`<?([A-Z]\w+)/)?.[1] ?? null
}
const showcase = readShowcase()

/** file → [{ name, key }] for every `export { … } from './file'` of a barrel; `key` is the name inside that file. */
const helpers = []
const exportKeys = new Map()
const reExported = new Set()
for (const pkg of pkgDirs) {
  for (const barrel of walk(join(REPO, 'packages', pkg, 'src')).filter((f) => basename(f) === 'index.js')) {
    for (const n of astOf(barrel)?.program.body ?? []) {
      if (n.type !== 'ExportNamedDeclaration') continue
      const isTop = barrel === join(REPO, 'packages', pkg, 'src/index.js') || n.source?.value.startsWith('./')
      const names = n.specifiers.map((s) => ({ name: s.exported.name, key: s.local?.name }))
      if (n.declaration) for (const d of n.declaration.declarations ?? [n.declaration]) if (d.id?.name) names.push({ name: d.id.name })
      const base = n.source?.value.startsWith('.') ? resolve(dirname(barrel), n.source.value) : null
      const file = base && [base, `${base}.jsx`, `${base}.js`].find((f) => existsSync(f) && /\.jsx?$/.test(f))
      for (const { name, key } of names) {
        if (n.source && !base) { if (isComponentName(name)) reExported.add(`${pkg}/${name}`); continue }
        if (file && isComponentName(name)) exportKeys.set(`${pkg}/${name}`, { file, key })
        else if (isTop && !helpers.some((h) => h.pkg === pkg && h.name === name)) helpers.push({ pkg, name, file: rel(file || barrel) })
      }
    }
  }
}

const slugOwner = new Map()
for (const p of showcase.pages) for (const n of p.parts) slugOwner.set(n, [...(slugOwner.get(n) ?? []), p.slug])
const catalog = read(join(REPO, 'apps/showcase/src/catalog.js'))
const groupOf = {}
for (const m of catalog.matchAll(/^\s+['"]?([\w ]+)['"]?:\s*\[([^\]]*)\],?$/gm)) for (const q of m[2].matchAll(/'([^']+)'/g)) groupOf[norm(q[1])] ??= m[1]
const PKG_FAMILY = { terminal: 'Terminal', pulse: 'Terminal', dashboards: 'Dashboard', shell: 'Editor', hardware: 'Hardware', workshop: 'Docs' }

const declOf = (ast, name) => {
  for (const s of ast.program.body) {
    const d = s.type.startsWith('Export') && s.declaration ? s.declaration : s
    if ((d.type === 'FunctionDeclaration' || d.type === 'ClassDeclaration') && d.id?.name === name) return { stmt: s, fn: d }
    if (d.type === 'VariableDeclaration') for (const v of d.declarations) if (v.id?.name === name) return { stmt: s, fn: v.init }
  }
  return null
}
const measure = (file, key, name, seen = new Set()) => {
  const src = read(file), ast = astOf(file), whole = src.split('\n').length
  if (!ast) return { lines: whole, props: [], classes: [], tags: [] }
  let local = key
  if (!key || key === 'default') {
    const d = ast.program.body.find((s) => s.type === 'ExportDefaultDeclaration')?.declaration
    local = d?.id?.name ?? d?.name ?? (d?.type === 'CallExpression' ? d.arguments.find((a) => a.type === 'Identifier')?.name : null) ?? name
  }
  for (const s of ast.program.body) for (const sp of s.type === 'ExportNamedDeclaration' && !s.source ? s.specifiers : []) if (sp.exported.name === key) local = sp.local.name
  const hit = declOf(ast, local)
  let fn = hit?.fn
  while (fn?.type === 'CallExpression') fn = fn.arguments.find((a) => /Function|CallExpression/.test(a.type)) ?? null
  const props = new Set()
  const take = (pat) => { for (const p of pat.properties) if (p.type === 'ObjectProperty' && p.key.name) props.add(p.key.name) }
  let arg = fn?.params?.[0]
  if (arg?.type === 'AssignmentPattern') arg = arg.left
  if (arg?.type === 'ObjectPattern') take(arg)
  const classes = new Set(), tags = new Set()
  visit(hit?.stmt ?? ast.program, (n) => {
    if (arg?.type === 'Identifier') {
      if (n.type === 'VariableDeclarator' && n.id.type === 'ObjectPattern' && n.init?.name === arg.name) take(n.id)
      if (n.type === 'MemberExpression' && !n.computed && n.object.name === arg.name) props.add(n.property.name)
    }
    if (n.type === 'JSXOpeningElement' && n.name.name) tags.add(n.name.name)
    const text = n.type === 'StringLiteral' ? n.value : n.type === 'TemplateElement' ? n.value.raw : null
    if (text) for (const c of text.matchAll(/\bkol-[\w-]+/g)) classes.add(c[0])
  })
  seen.add(local)
  if (arg?.type === 'Identifier') visit(hit.stmt, (n) => {
    if (n.type !== 'JSXOpeningElement' || seen.has(n.name.name) || !n.attributes.some((a) => a.type === 'JSXSpreadAttribute' && a.argument.name === arg.name)) return
    if (!declOf(ast, n.name.name)) return
    for (const p of measure(file, n.name.name, n.name.name, seen).props) props.add(p)
  })
  return { whole, own: hit ? hit.stmt.loc.end.line - hit.stmt.loc.start.line + 1 : whole, props: [...props], classes: [...classes], tags: [...tags] }
}

const parts = []
for (const e of barrelExports()) {
  if (reExported.has(`${e.pkg}/${e.name}`)) continue
  const at = exportKeys.get(`${e.pkg}/${e.name}`)
  const file = e.file ?? at?.file
  const twin = parts.find((p) => p.name === e.name)
  if (!file) { reExported.add(`${e.pkg}/${e.name}`); continue }
  parts.push({
    id: twin ? `${e.pkg}/${e.name}` : e.name, name: e.name, pkg: e.pkg, file: rel(file), key: at?.key,
    tier: e.pkg === 'component' ? e.folder ?? '' : '',
    family: FAMILY_BY_NAME[e.name]?.[0] ?? groupOf[norm(e.name)] ?? (slugOwner.get(e.name) ?? []).map((s) => groupOf[norm(s)]).find(Boolean) ?? PKG_FAMILY[e.pkg] ?? 'Core',
    kind: ledger.has(e.name) ? 'alias' : kindOf(e.name),
    ...measure(file, at?.key, e.name),
  })
}
for (const p of parts) {
  p.sharesFile = parts.filter((q) => q !== p && q.file === p.file).map((q) => q.id)
  p.lines = p.sharesFile.length ? p.own : p.whole
  p.drawnBy = parts.filter((q) => q !== p && q.file === p.file && q.tags.includes(p.name)).map((q) => q.id)
}


const byFile = new Map()
for (const p of parts) byFile.set(p.file, [...(byFile.get(p.file) ?? []), p])
const inPkg = (pkg, name) => parts.find((p) => p.pkg === pkg && p.name === name) ?? parts.find((p) => p.name === name && !p.id.includes('/'))
const bestIn = (list, key) => {
  const same = list.filter((p) => p.key === key || (!p.key && p.name === key))
  return same.find((p) => p.kind !== 'alias') ?? same[0] ?? null
}
const resolveLocal = (from, spec) => {
  const base = resolve(dirname(from), spec)
  return [base, `${base}.jsx`, `${base}.js`, join(base, 'index.js')].find((f) => existsSync(f) && /\.jsx?$/.test(f))
}

/** Every part a file imports, re-exports, or takes off a lazy import. */
const usesOf = (file, local) => {
  const used = new Set(), quoted = new Set()
  const ast = astOf(file)
  if (!ast) return { used, quoted }
  const take = (spec, key, isDefault) => {
    const m = spec.match(/^(@kolkrabbi\/[\w-]+)(?:\/(.+))?$/)
    if (m) {
      const pkg = dirOfPkg[m[1]]
      if (!pkg) return
      const p = !m[2] || !/\.jsx?$|\//.test(m[2])
        ? inPkg(pkg, key)
        : bestIn(byFile.get(`packages/${pkg}/${m[2].replace(/^(?!src\/)/, 'src/')}`) ?? [], key) ?? inPkg(pkg, isDefault ? basename(m[2]).replace(/\.jsx?$/, '') : key)
      if (p) used.add(p.id)
    } else if (local && spec.startsWith('.')) {
      const f = resolveLocal(file, spec)
      if (!f) return
      const p = basename(f) === 'index.js' ? parts.find((q) => q.name === key && q.file.startsWith(`${rel(dirname(f))}/`)) : bestIn(byFile.get(rel(f)) ?? [], key)
      if (p) used.add(p.id)
    }
  }
  const spaces = new Map()
  visit(ast.program, (n) => {
    if (n.type === 'ImportDeclaration') for (const s of n.specifiers) {
      if (s.type === 'ImportNamespaceSpecifier') spaces.set(s.local.name, n.source.value)
      else take(n.source.value, s.type === 'ImportDefaultSpecifier' ? 'default' : s.imported.name ?? s.imported.value, s.type === 'ImportDefaultSpecifier')
    }
    if (n.type === 'ExportNamedDeclaration' && n.source) for (const s of n.specifiers) if (s.local) take(n.source.value, s.local.name, s.local.name === 'default')
    if ((n.type === 'MemberExpression' || n.type === 'JSXMemberExpression') && spaces.has(n.object.name)) take(spaces.get(n.object.name), n.property.name)
    if (n.type === 'CallExpression' && (n.callee.type === 'Import' || n.callee.property?.name === 'then')) {
      const imp = n.callee.type === 'Import' ? n : n.callee.object
      if (imp?.callee?.type === 'Import' && imp.arguments[0]?.type === 'StringLiteral') {
        if (n.callee.type === 'Import') take(imp.arguments[0].value, 'default', true)
        else visit(n.arguments[0], (c) => { if (c.type === 'MemberExpression' && !c.computed) take(imp.arguments[0].value, c.property.name) })
      }
    }
    if (n.type === 'StringLiteral' && /^[\w-]{1,48}$/.test(n.value)) quoted.add(n.value)
  })
  return { used, quoted }
}

const users = Object.fromEntries(parts.map((p) => [p.id, { packages: [], apps: [], showcase: [], own: [], out: {} }]))
const partById = Object.fromEntries(parts.map((p) => [p.id, p]))
const icons = [...drawings().values()].sort((a, b) => a.name.localeCompare(b.name))
const iconUsers = Object.fromEntries(icons.map((i) => [i.name, { in: 0, out: 0 }]))

const tally = (files, local, record) => {
  for (const f of files) {
    const { used, quoted } = usesOf(f, local)
    for (const id of used) record(id, f)
    if (!f.includes('/packages/icons/')) for (const q of quoted) if (Object.hasOwn(iconUsers, q)) iconUsers[q][local ? 'in' : 'out']++
  }
}
tally(walk(join(REPO, 'packages')).filter((f) => f.includes('/src/') && basename(f) !== 'index.js'), true, (id, f) => {
  if (partById[id].file !== rel(f)) users[id].packages.push(rel(f))
})
tally(walk(join(REPO, 'apps')), true, (id, f) => {
  const r = rel(f)
  if (!r.startsWith('apps/showcase/')) return users[id].apps.push(r)
  const slug = r.match(/^apps\/showcase\/src\/examples\/([^/]+)\//)?.[1]
  const mine = slug && (norm(slug) === norm(partById[id].name) || (slugOwner.get(partById[id].name) ?? []).includes(slug))
  users[id][mine ? 'own' : 'showcase'].push(r)
})
const missingRepos = CONSUMERS.filter((c) => !existsSync(join(DEV, `kol-${c}`)))
if (missingRepos.length) { console.error(`figma-sync: missing consumer repos ${missingRepos.join(', ')}`); process.exit(1) }
for (const c of CONSUMERS) {
  tally(walk(join(DEV, `kol-${c}`)), false, (id, f) => (users[id].out[c] ??= []).push(relative(join(DEV, `kol-${c}`), f)))
}


const COMMON = new Set(['className', 'children', 'style', 'id', 'onClick', 'title', 'label', 'size', 'variant', 'disabled', 'value', 'onChange', 'ariaLabel', 'open', 'onClose', 'icon', 'items', 'active', 'actions'])
const rare = {}
for (const p of parts) for (const t of new Set([...p.props.filter((x) => !COMMON.has(x)).map((x) => `p:${x}`), ...p.classes.map((x) => `c:${x}`), ...p.tags.filter((x) => /^[A-Z]/.test(x)).map((x) => `t:${x}`)])) (rare[t] ??= []).push(p.id)
const weight = Object.fromEntries(Object.entries(rare).map(([t, ids]) => [t, Math.log(parts.length / ids.length)]))
const total = {}, shared = {}
for (const [t, ids] of Object.entries(rare)) for (const a of ids) {
  total[a] = (total[a] ?? 0) + weight[t]
  for (const b of ids) if (a !== b) (shared[a] ??= {})[b] = (shared[a][b] ?? 0) + weight[t]
}
const closest = (id) => Object.entries(shared[id] ?? {}).map(([b, s]) => ({ name: b, share: s / (total[id] + total[b] - s) }))
  .filter((x) => x.share >= 0.2).sort((a, b) => b.share - a.share).slice(0, 3).map((x) => ({ name: x.name, share: Math.round(x.share * 100) }))


if (!existsSync(MASTERS)) { console.error(`figma-sync: ${rel(MASTERS)} is not there; the Figma agent writes it`); process.exit(1) }
const snapshot = JSON.parse(read(MASTERS))
const nodeOf = (m) => String(m.node ?? m.id ?? '').replace('-', ':')
const masters = (snapshot.components ?? snapshot.masters ?? []).map((m) => ({ ...m, node: nodeOf(m) }))
const iconMasters = (snapshot.icons ?? []).map((m) => ({ ...m, node: nodeOf(m) }))

const connect = (dir, linked) => (existsSync(dir) ? readdirSync(dir) : []).filter((f) => f.endsWith('.figma.js')).map((f) => {
  const src = read(join(dir, f))
  const node = src.match(/node-id=([\d-]+)/)?.[1]?.replace('-', ':')
  return { path: rel(join(dir, f)), linked, node, part: src.match(/^\/\/ component=(\S+)/m)?.[1], name: f.replace('.figma.js', ''), icon: /<IconLoader\s+name=/.test(src) && /component=Icon\b/.test(src) }
})
const files = [...connect(join(REPO, 'figma'), true), ...connect(join(REPO, 'figma/unmapped'), false)]
const iconFiles = [...connect(join(REPO, 'figma/icons'), true), ...files.filter((f) => f.icon)]
const partFiles = files.filter((f) => !f.icon)

const bare = (name) => name.replace(/^_+/, '').split('/')[0].trim()
const partByNorm = new Map(parts.map((p) => [norm(p.name), p]))
const masterPart = (m) => {
  const f = partFiles.find((x) => x.linked && x.node === m.node)
  return parts.find((p) => p.name === f?.name) ?? parts.find((p) => p.name === f?.part) ?? partByNorm.get(norm(bare(m.name))) ?? null
}
const masterOwner = (m) => {
  const p = masterPart(m)
  return p?.kind === 'alias' ? parts.find((q) => q.name === heirOf(p.name)) ?? p : p
}
for (const m of masters) m.part = masterOwner(m)?.id ?? null
const iconNames = new Set(icons.map((i) => i.name))
const IDENTITY_SRC = join(REPO, 'node_modules/@kolkrabbi/kol-identity/src/kol-icon-set-identity')
const identityNames = new Set(existsSync(IDENTITY_SRC) ? readdirSync(IDENTITY_SRC).filter((n) => existsSync(join(IDENTITY_SRC, n, `${n}.svg`))) : [])
for (const m of iconMasters) m.icon = iconNames.has(m.name) || identityNames.has(m.name) ? m.name : iconFiles.find((f) => f.node === m.node && iconNames.has(f.name))?.name ?? null

const kept = existsSync(VERDICTS) ? JSON.parse(read(VERDICTS)) : {}
const rows = parts.map((p) => {
  const mine = masters.filter((m) => m.part === p.id)
  const master = mine.find((m) => m.name === p.name) ?? mine.find((m) => bare(m.name) === p.name) ?? mine[0]
  const file = partFiles.find((f) => f.name === p.name) ?? partFiles.find((f) => f.part === p.name)
  const u = users[p.id]
  const outside = Object.fromEntries(CONSUMERS.map((c) => [c, u.out[c]?.length ?? 0]))
  return {
    id: p.id, name: p.name, package: p.pkg, tier: p.tier, family: p.family, kind: p.kind, source: p.file, sharesFile: p.sharesFile,
    master: master ? { name: master.name, node: master.node, page: master.page, published: master.published ?? null, others: mine.length - 1 } : null,
    file: file ? { path: file.path, linked: file.linked } : null,
    users: { packages: u.packages.length, apps: u.apps.length, showcase: u.showcase.length, outside: Object.values(outside).reduce((a, b) => a + b, 0), ...outside },
    usedBy: { sameFile: p.drawnBy, packages: u.packages, apps: u.apps, showcase: u.showcase, outside: u.out },
    lines: p.lines, props: p.props.length, propNames: p.props, closest: closest(p.id),
    verdict: kept[p.id] ?? null,
  }
}).sort((a, b) => a.name.localeCompare(b.name))
const iconRows = icons.map((i) => {
  const base = i.name.endsWith('-solid') ? i.name.slice(0, -6) : null
  const m = iconMasters.find((x) => x.icon === i.name) ?? (base ? iconMasters.find((x) => x.icon === base && x.type === 'set') : undefined)
  const f = iconFiles.find((x) => x.name === i.name) ?? (base && m ? iconFiles.find((x) => x.name === base) : undefined)
  return { name: i.name, set: i.set, group: i.group, master: m ? { name: m.name, node: m.node, page: m.page ?? null } : null, file: f ? { path: f.path, linked: f.linked } : null, users: iconUsers[i.name] }
})

const gaps = {
  noMaster: rows.filter((r) => !r.master && r.file),
  neither: rows.filter((r) => !r.master && !r.file),
  noFile: rows.filter((r) => r.master && !r.file?.linked),
  noCode: masters.filter((m) => !m.part),
  iconNoMaster: iconRows.filter((r) => !r.master),
  iconNoFile: iconRows.filter((r) => r.master && !r.file?.linked),
  iconNoCode: iconMasters.filter((m) => !m.icon),
}
const badVerdict = Object.entries(kept).filter(([n, v]) => !n.startsWith('_') && (!partById[n] || !VERDICT_WORDS.includes(v.verdict) || (v.verdict === 'merge' && !partById[v.into])))
const unruled = rows.filter((r) => !r.verdict)
const verdicts = Object.fromEntries(VERDICT_WORDS.map((w) => [w, rows.filter((r) => r.verdict?.verdict === w).length]))
const counts = {
  parts: rows.length, names: new Set(rows.map((r) => r.name)).size, reExports: reExported.size, helpers: helpers.length, icons: iconRows.length,
  masters: masters.length, iconMasters: iconMasters.length,
  gaps: Object.fromEntries(Object.entries(gaps).map(([k, v]) => [k, v.length])),
  unused: rows.filter((r) => !r.users.packages && !r.users.apps && !r.users.outside && !r.usedBy.sameFile.length).length, verdicts,
}
const today = new Date().toISOString().slice(0, 10)
put(OUT_JSON, JSON.stringify({ generated: today, snapshot: snapshot.generated ?? snapshot.date ?? null, counts, parts: rows, icons: iconRows, mastersWithoutCode: gaps.noCode.map(({ name, node, page }) => ({ name, node, page })), iconMastersWithoutCode: gaps.iconNoCode.map(({ name, node }) => ({ name, node })), helpers }, null, 1) + '\n')


const code = (s) => `\`${s}\``
const cell = (s) => String(s).replace(/\|/g, '\\|')
const masterCell = (m) => (m ? `${m.page ? `${m.page} ` : ''}${code(m.node)}` : 'none')
const fileCell = (f) => (!f ? 'none' : f.linked ? 'linked' : 'not linked')
const outCell = (r) => CONSUMERS.filter((c) => r.users[c]).map((c) => `${c} ${r.users[c]}`).join(', ') || '0'
const verdictCell = (v) => (!v ? '' : v.verdict === 'merge' ? `merge into ${code(v.into)}` : v.verdict)
const families = [...new Set(rows.map((r) => r.family))].sort()
const created = existsSync(OUT_DOC) ? read(OUT_DOC).match(/^created: (.+)$/m)?.[1] ?? today : today

const page = `---
title: Sync table
type: reference
status: active
created: ${created}
updated: ${today}
description: Every part in code, library and Code Connect
aliases:
  - figma sync
  - code connect gaps
covers:
  - which code parts and icons have a master and a Code Connect file
  - who uses each part, in this repo and in seven others
  - the masters no code part answers to
sources:
  - scripts/extract-figma-sync.mjs
  - figma/masters.json
  - figma/sync-verdicts.json
tags:
  - domain/figma
  - domain/components
  - audience/agency-internal
related:
  - "[[INDEX|Figma]]"
  - "[[14-showcase-pages|Showcase pages]]"
  - "[[../01-release/04-retirements|Retirements]]"
---

# Sync table

Generated by \`pnpm extract:figma-sync\`; never edit by hand. The library side is \`figma/masters.json\`, the verdicts are \`figma/sync-verdicts.json\`, and the files behind every count are in \`scripts/data/usage/figma-sync.json\`.

## Gaps

| Gap | Parts | Icons |
|---|---|---|
| In code, no master, a file that links nowhere | ${gaps.noMaster.length} | ${gaps.iconNoMaster.filter((r) => r.file).length} |
| In code, no master and no file | ${gaps.neither.length} | ${gaps.iconNoMaster.filter((r) => !r.file).length} |
| Has a master, no linked file | ${gaps.noFile.length} | ${gaps.iconNoFile.length} |
| Master with no code | ${gaps.noCode.length} | ${gaps.iconNoCode.length} |

## Totals

| List | Count |
|---|---|
| Code parts | ${rows.length} |
| Icons | ${iconRows.length} |
| Component masters | ${masters.length} |
| Icon masters | ${iconMasters.length} |
| Parts with a master | ${rows.filter((r) => r.master).length} |
| Parts with a linked file | ${rows.filter((r) => r.file?.linked).length} |
| Parts no package, app or other repo uses | ${counts.unused} |
| Hooks and helpers, not in the table | ${helpers.length} |
| Verdicts: ${VERDICT_WORDS.join(', ')} | ${VERDICT_WORDS.map((w) => verdicts[w]).join(', ')} |

A part re-exported by a second package has one row (${[...reExported].sort().map(code).join(', ') || 'none'}). Two parts that share a name have a row each, the second under its package.

## Columns

| Column | Reads |
|---|---|
| Master | The page and node in the library, or none |
| File | Its Code Connect file: linked, not linked (\`figma/unmapped/\`) or none |
| Pkg | Files in \`packages/*/src\` that import it, not its own and not a barrel |
| Apps | Files in \`apps/\`, not the showcase |
| Shown | Showcase files other than its own page's |
| Outside | Files per other repo that import it |
| Lines | Its own lines; the declaration's where a file holds several parts |
| Closest | The part whose props, classes and drawn parts overlap it most, 20% or over |

## Parts

${families.map((f) => `### ${f}

| Part | Package | Tier | Master | File | Pkg | Apps | Shown | Outside | Lines | Props | Closest | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
${rows.filter((r) => r.family === f).map((r) => `| ${code(r.id)} | ${r.package} | ${r.tier} | ${masterCell(r.master)} | ${fileCell(r.file)} | ${r.users.packages} | ${r.users.apps} | ${r.users.showcase} | ${outCell(r)} | ${r.lines} | ${r.props} | ${r.closest[0] ? cell(`${r.closest[0].name} ${r.closest[0].share}%`) : ''} | ${verdictCell(r.verdict)} |`).join('\n')}
`).join('\n')}
## Masters

Every component master in the snapshot and the code part it answers to.

| Master | Page | Node | Part |
|---|---|---|---|
${[...masters].sort((a, b) => a.name.localeCompare(b.name)).map((m) => `| ${code(cell(m.name))} | ${m.page ?? ''} | ${code(m.node)} | ${m.part ? code(m.part) : 'none'} |`).join('\n')}

## Icons

Users are files that write the name in quotes, so a name that is also a common word counts too high; a 0 is a true 0.

| Icon | Set | Master | File | In | Outside |
|---|---|---|---|---|---|
${iconRows.map((r) => `| ${code(r.name)} | ${r.set} | ${masterCell(r.master)} | ${fileCell(r.file)} | ${r.users.in} | ${r.users.out} |`).join('\n')}

## Helpers

Exported by a package, not a component: hooks, functions and constants.

| Package | Names |
|---|---|
${pkgDirs.filter((d) => helpers.some((h) => h.pkg === d)).map((d) => `| ${d} | ${helpers.filter((h) => h.pkg === d).map((h) => code(h.name)).join(', ')} |`).join('\n')}
`
put(OUT_DOC, page)

console.log(`figma-sync: ${rows.length} parts, ${iconRows.length} icons, ${masters.length} component masters, ${iconMasters.length} icon masters`)
console.log(`  gaps, parts: ${gaps.noMaster.length} no master, ${gaps.neither.length} neither, ${gaps.noFile.length} no linked file, ${gaps.noCode.length} no code`)
console.log(`  gaps, icons: ${gaps.iconNoMaster.length} no master, ${gaps.iconNoFile.length} no linked file, ${gaps.iconNoCode.length} no code`)
console.log(`  verdicts: ${VERDICT_WORDS.map((w) => `${verdicts[w]} ${w}`).join(', ')}, ${unruled.length} without one`)
if (unparsed.length) console.log(`  not parsed: ${unparsed.map((f) => relative(DEV, f)).join(', ')}`)
if (badVerdict.length) { console.error(`  bad verdicts: ${badVerdict.map(([n]) => n).join(', ')}`); process.exit(1) }
