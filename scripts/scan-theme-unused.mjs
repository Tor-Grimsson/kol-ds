/**
 * scan-theme-unused.mjs: what kol-theme defines that nothing uses.
 *
 *   node scripts/scan-theme-unused.mjs                    the list, every repo in ~/dev/projects read
 *   node scripts/scan-theme-unused.mjs --out <dir>        write unused.json and unused.md there
 *   node scripts/scan-theme-unused.mjs --theme <dir>      read the CSS from another folder
 *   node scripts/scan-theme-unused.mjs --check            exit 1 when anything outside KEEP is unused (pnpm validate:theme-unused)
 *
 * A class is used when its name appears in a code file outside packages/theme (markup, a string, a
 * template): kol-theme's own selectors styling it are not a use. A property is used when any file,
 * the theme included, reads it with var() or names it in code. A name built from a template
 * (`kol-icon-frame-${size}`, `'--kol-size-' + step`) counts as read by every name it can make. A
 * `data-theme-variant` or `data-theme-colors` selector is used when some code file names its Style or set. A property in a Tailwind
 * `@theme` block is Tailwind's scale and is not listed. KEEP names what is unread on purpose: aliases
 * in their window, ladder steps, and the documented type roles.
 *
 * A COLOUR name is held to more (plan-2026-12-16-colour-cut W3). It is used only when something drawn
 * ends at it: a rule of a used class, a code file or a Tailwind utility reads it, or reads a name that
 * reads it. KEEP does not excuse a colour. A colour whose every value is one other name (not a ladder
 * step, not a base) fails as a repeat, unless it is a status colour, a Tailwind `--color-*`, set by code,
 * a skin's hook (set under a Style only, or read with a different fallback), or an alias another repo
 * reads that has its row in 04-retirements.md. The colour count is printed. Sibling repos are read when
 * they exist; with none found, a ledger row alone keeps an alias and an undrawn colour is listed, not failed.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname, extname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { homedir } from 'node:os'
import postcss from 'postcss'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null)
const THEME = opt('--theme') ?? join(REPO, 'packages/theme')
const OUT = opt('--out')
const CHECK = args.includes('--check')
const ROOTS = (opt('--roots') ?? join(homedir(), 'dev/projects')).split(',')

const SKIP = new Set(['node_modules', 'dist', 'build', '.git', '.next', '.vercel', '.turbo', '.astro', '_local', '_tmp', 'coverage', 'retired', 'archive', 'out'])
const CODE = new Set(['.js', '.jsx', '.mjs', '.cjs', '.ts', '.tsx', '.html', '.vue', '.svelte', '.astro', '.mdx', '.css'])

function walk(dir, out) {
  let names
  try { names = readdirSync(dir) } catch { return out }
  for (const n of names) {
    if (SKIP.has(n) || n.startsWith('.')) continue
    const p = join(dir, n)
    let st
    try { st = statSync(p) } catch { continue }
    if (st.isDirectory()) walk(p, out)
    else if (CODE.has(extname(n)) && st.size < 2_000_000) out.push(p)
  }
  return out
}

const themeFiles = readdirSync(THEME).filter((f) => f.endsWith('.css')).map((f) => join(THEME, f))
const themeReal = new Set(themeFiles.map((f) => relative(REPO, f)))

const classes = new Map()
const props = new Map()
const defs = new Map()
const drawRules = []
const variants = new Map()
const tailwind = new Set()
for (const f of themeFiles) {
  const root = postcss.parse(readFileSync(f, 'utf8'))
  const file = f.split('/').pop()
  root.walkRules((r) => {
    const sel = r.selector.replace(/\[[^\]]*\]/g, (m) => { const v = m.match(/data-theme-(?:variant|colors)="([a-z-]+)"/); if (v && !variants.has(v[1])) variants.set(v[1], `${file}:${r.source.start.line}`); return '' })
    for (const m of sel.matchAll(/\.(-?[a-zA-Z_][\w-]*(?:\\:[\w-]+)*)/g)) {
      const c = m[1].replace(/\\/g, '')
      if (!classes.has(c)) classes.set(c, `${file}:${r.source.start.line}`)
    }
  })
  root.walkDecls((d) => {
    if (!d.prop.startsWith('--') || d.prop.startsWith('--tw-')) return
    if (d.parent?.type === 'atrule' && d.parent.name === 'theme') { tailwind.add(d.prop); return }
    if (!props.has(d.prop)) props.set(d.prop, `${file}:${d.source.start.line}`)
    let sel = '', n = d.parent; while (n && n.type !== 'root') { sel = `${n.selector ?? `@${n.name} ${n.params}`} ${sel}`; n = n.parent }
    if (!defs.has(d.prop)) defs.set(d.prop, [])
    defs.get(d.prop).push({ value: d.value.trim(), sel })
  })
  root.walkDecls((d) => {
    if (d.prop.startsWith('--') || !/var\(/.test(d.value) || d.parent?.type !== 'rule') return
    drawRules.push({ selector: d.parent.selector, value: d.value })
  })
}

const words = new Set()
const styleWords = new Set()
const varReads = new Set()
const prefixes = new Set()
const suffixes = new Set()
const propSuffixes = new Set()
const codeReads = new Set()
const outsideReads = new Set()
let outsideFiles = 0
const codeSets = new Set()
const codeFallbacks = []
let files = 0
for (const root of ROOTS) for (const f of walk(root, [])) {
  files++
  const src = readFileSync(f, 'utf8')
  const rel = relative(REPO, f)
  const isTheme = themeReal.has(rel) || f.startsWith(THEME + '/')
  for (const m of src.matchAll(/(?:var\(\s*|[\w\]]-\((?:[\w-]+:)?|\[)(--[\w-]+)/g)) varReads.add(m[1])
  if (isTheme) continue
  const outside = !f.startsWith(REPO + '/')
  if (outside) outsideFiles++
  for (const m of src.matchAll(/(?:var\(\s*|[\w\]]-\((?:[\w-]+:)?|\[|['"`])(--[\w-]+)/g)) { codeReads.add(m[1]); if (outside) outsideReads.add(m[1]) }
  for (const m of src.matchAll(/(?:^|[\s;{\['"`])(--[\w-]+)['"`]?\s*:/gm)) codeSets.add(m[1])
  for (const m of src.matchAll(/var\(\s*(--[\w-]+)\s*,([^()]*(?:\([^()]*(?:\([^()]*\))*[^()]*\))*[^()]*)\)/g)) codeFallbacks.push([m[1], m[2].replace(/\s|_/g, '')])
  const code = f.endsWith('.css') ? '' : src
  for (const m of code.matchAll(/['"`](--[a-zA-Z][\w-]*)['"`]/g)) varReads.add(m[1])
  for (const m of code.matchAll(/[A-Za-z_][\w-]*(?::[\w-]+)*/g)) words.add(m[0])
  for (const m of code.matchAll(/theme-?(?:variant|colors)['"\]]?\s*(?:=|,|:|===|==)\s*\{?\s*['"`]([a-z][\w-]*)/gi)) styleWords.add(m[1])
  for (const m of code.matchAll(/([A-Za-z_-][\w-]*-)\$\{/g)) prefixes.add(m[1])
  for (const m of code.matchAll(/['"`]([A-Za-z_-][\w-]*-)['"`]\s*\+/g)) prefixes.add(m[1])
  for (const m of src.matchAll(/(--[\w-]+-)\$\{|['"`](--[\w-]+-)['"`]\s*\+/g)) prefixes.add(m[1] ?? m[2])
  for (const m of code.matchAll(/\$\{[^}]+\}((?:__|--)[a-z][\w-]*)/g)) suffixes.add(m[1])
  for (const m of code.matchAll(/--\$\{[^}]+\}(-[a-z][\w-]*)/g)) propSuffixes.add(m[1])
}

for (const p of ['--', '-', '--kol-', 'kol-', '--color-']) prefixes.delete(p)
const built = (name) => [...prefixes].some((p) => name.startsWith(p) && name.length > p.length)
const suffixed = (c) => [...suffixes].some((x) => c.endsWith(x) && words.has(c.slice(0, -x.length)))
const unusedClasses = [...classes].filter(([c]) => !words.has(c) && !built(c) && !suffixed(c))
const propSuffixed = (p) => [...propSuffixes].some((x) => p.endsWith(x) && words.has(p.slice(2, -x.length)))
const unusedProps = [...props].filter(([p]) => !varReads.has(p) && !built(p) && !tailwind.has(p) && !propSuffixed(p))
const unusedVariants = [...variants].filter(([v]) => !styleWords.has(v))

const LEDGER = readFileSync(join(REPO, 'docs/operations/01-release/04-retirements.md'), 'utf8')
const LEDGER_ROWS = LEDGER.split('\n').filter((l) => l.startsWith('| ')).map((l) => l.split(' | ')[0])
const onLedger = (n) => LEDGER_ROWS.some((c) => c.includes('`' + n + '`') || c.includes('`' + n.replace(/^\./, '') + '`'))
const KEEP = [
  ['an alias in its window (04-retirements.md)', (n, f) => f === 'kol-inverse-aliases.css' || /kolbox|folio/.test(n) || onLedger(n)],
  ['a ladder step or a state form of a utility', (n, f) => /^\.(hover:|focus:|active:|focus-visible:)?(bg|text|border)-(fg|oq|ui-)/.test(n) || /^--kol-(tracking|ramp)-/.test(n) || f === 'kol-opaque.css' || f === 'kol-opacity.css'],
  ['a type role of a documented set (markdown, reader)', (n) => /^\.kol-(md|reader)-/.test(n)],
  ['used by kol-website: apps/metric/src/terminal.css sets it to 0 for the terminal skin', (n) => /^--kol-radius-(5|14)$/.test(n)],
  ['used by kol-website under its old name: SectionText.jsx in apps/web and apps/foundry writes kol-float-sheet and kol-float-body, whose replacements these are', (n) => /^\.kol-app-(sheet|body)$/.test(n)],
  ['a step of the font width ladder', (n) => /^--kol-font-family-sans-(semi)?(condensed|expanded)$/.test(n)],
]
const keptBy = (x) => KEEP.find(([, t]) => t(x.name, x.at.split(':')[0]))?.[0] ?? null

const LADDER = /^--kol-(fg|oq)(-[a-z]+)*-\d+$/
const BASE = /^--kol-base-/
const COLOUR_LIT = /^(#[0-9a-fA-F]{3,8}|(rgba?|hsla?|color-mix|oklch|oklab|lab|lch|color|light-dark)\(.*\)|transparent|currentColor)$/
const memo = new Map()
const isColour = (p, seen = new Set()) => {
  if (memo.has(p)) return memo.get(p)
  if (seen.has(p) || !defs.has(p)) return false
  seen.add(p)
  const r = defs.get(p).some(({ value }) => { if (COLOUR_LIT.test(value)) return true; const m = value.match(/^var\(\s*(--[\w-]+)\s*(?:,\s*(.*))?\)$/); return !!m && (isColour(m[1], seen) || (!!m[2] && COLOUR_LIT.test(m[2].trim()))) })
  memo.set(p, r); return r
}
const colours = [...defs.keys()].filter((p) => !tailwind.has(p) && isColour(p))
const deadClass = new Set(unusedClasses.map(([c]) => c))
const liveRule = (selector) => selector.split(',').some((one) => [...one.matchAll(/\.(-?[a-zA-Z_][\w-]*(?:\\:[\w-]+)*)/g)].every((m) => !deadClass.has(m[1].replace(/\\/g, ''))))
const refsOf = (v) => [...v.matchAll(/var\(\s*(--[\w-]+)/g)].map((m) => m[1])
const UTIL = /^(bg|text|border(-[trblxy])?|fill|stroke|ring|outline|divide|from|via|to|accent|caret|decoration|placeholder|shadow)-/
const twWords = new Set([...words].map((w) => w.replace(/^.*:/, '')).filter((w) => UTIL.test(w)).map((w) => w.replace(UTIL, '')))
const reached = new Set()
const queue = [...codeReads, ...[...defs.keys()].filter(built)]
for (const r of drawRules) if (liveRule(r.selector)) queue.push(...refsOf(r.value))
for (const t of tailwind) if (twWords.has(t.replace(/^--color-/, ''))) queue.push(t)
const twDefs = new Map()
for (const f of themeFiles) postcss.parse(readFileSync(f, 'utf8')).walkAtRules('theme', (a) => a.walkDecls((d) => twDefs.set(d.prop, d.value)))
while (queue.length) { const p = queue.pop(); if (reached.has(p)) continue; reached.add(p)
  for (const { value } of defs.get(p) ?? []) queue.push(...refsOf(value))
  if (twDefs.has(p)) queue.push(...refsOf(twDefs.get(p))) }
const themeFallbacks = []
for (const f of themeFiles) for (const m of readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/var\(\s*(--[\w-]+)\s*,([^()]*(?:\([^()]*(?:\([^()]*\))*[^()]*\))*[^()]*)\)/g)) themeFallbacks.push([m[1], m[2].replace(/\s/g, '')])
const repeatOf = (p) => { const vs = defs.get(p).map(({ value }) => value.match(/^var\(\s*(--[\w-]+)\s*\)$/)?.[1]); return vs.every((v) => v && v === vs[0]) ? vs[0] : null }
const bare = new Set()
for (const r of drawRules) for (const m of r.value.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)) bare.add(m[1])
const rootLevel = (sel) => sel.replace(/@[a-z]+ \([^)]*\)/g, '').replace(/:is\([^)]*\)|:not\([^)]*\)|\[data-theme[^\]]*\]|:root|\bhtml\b|\.dark\b|\.light\b|[\s,]/g, '') === ''
const hook = (p, x) => defs.get(p).every(({ sel }) => /data-theme-(variant|colors)/.test(sel)) || [...themeFallbacks, ...codeFallbacks].some(([n, fb]) => n === p && fb !== `var(${x})`) || (bare.has(p) && !defs.get(p).some(({ sel }) => rootLevel(sel)))
const colourDead = colours.filter((p) => !reached.has(p)).map((p) => ({ kind: 'colour', name: p, at: props.get(p), kept: outsideFiles ? null : 'no sibling repo found to read it' }))
const repeats = colours.flatMap((p) => { const x = repeatOf(p)
  if (!x || LADDER.test(x) || BASE.test(x) || /^--(kol-status-|ui-(error|warning|info|success)$|color-)/.test(p) || codeSets.has(p) || hook(p, x)) return []
  if ((outsideReads.has(p) || !outsideFiles) && onLedger(p)) return []
  return [{ kind: 'repeat', name: p, at: props.get(p), kept: null, of: x }] })

const list = [
  ...unusedVariants.map(([n, at]) => ({ kind: 'style', name: `data-theme-variant="${n}"`, at })),
  ...unusedClasses.map(([n, at]) => ({ kind: 'class', name: `.${n}`, at })),
  ...unusedProps.filter(([n]) => !colours.includes(n)).map(([n, at]) => ({ kind: 'property', name: n, at })),
].map((x) => ({ ...x, kept: keptBy(x) }))
list.push(...colourDead, ...repeats)
const dead = list.filter((x) => !x.kept)

if (OUT) {
  mkdirSync(OUT, { recursive: true })
  writeFileSync(join(OUT, 'unused.json'), JSON.stringify(list, null, 1) + '\n')
  writeFileSync(join(OUT, 'unused.md'), ['| kind | name | defined at |', '|---|---|---|', ...list.map((x) => `| ${x.kind} | \`${x.name}\` | ${x.at} |`)].join('\n') + '\n')
}
const summary = `theme-unused: ${dead.length} nothing uses or only repeat another, ${list.length - dead.length} kept on purpose (${unusedVariants.length} Styles, ${unusedClasses.length} of ${classes.size} classes, ${unusedProps.length} of ${props.size} properties unread; ${colours.length} colour names, ${colourDead.length} undrawn, ${repeats.length} repeats; ${files} files read)`
if (CHECK && dead.length) {
  for (const x of dead.slice(0, 40)) console.log(`  ${x.at}  ${x.name}${x.of ? ` only repeats ${x.of}` : ''}`)
  console.log(`\n${summary}: use it or move it to _local/retired/`)
  process.exit(1)
}
console.log(summary)
