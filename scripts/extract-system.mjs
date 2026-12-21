#!/usr/bin/env node
/**
 * extract-system.mjs — the system tracker (plan-2026-12-13-system-tracker W2, W3).
 *
 * Runs the test of docs/documentation/00-overview/06-one-system.md § Test against every component (kind
 * `component` in showcase/src/nav/kinds.js) and writes docs/documentation/00-overview/08-system-tracker.md:
 * the totals, the totals per family, every component's state, and a history of the totals.
 *
 * A law that already has a gate is read from that gate (skin-geometry, colour-roles, control-type): a gate
 * that reports findings fails the components its findings name; a clean gate passes the law for the CSS it
 * covers. The rest are pattern checks over the component's JSX and the theme rules naming its classes.
 * Each check returns pass, fail (with the line), "?" (can't tell) or n/a. A component is ON with no fail and
 * no "?", FAILING with any fail, UNKNOWN otherwise.
 *
 *   node scripts/extract-system.mjs            write the page (and a history row when the totals moved)
 *   node scripts/extract-system.mjs --check    exit 1 when the page on disk differs (pnpm validate:system)
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { FAMILIES, FAMILY_BY_NAME } from '../showcase/src/nav/families.js'
import { kindOf } from '../showcase/src/nav/kinds.js'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const CHECK = process.argv.includes('--check')
const PAGE = join(REPO, 'docs/documentation/00-overview/08-system-tracker.md')
const HISTORY = join(REPO, 'scripts/system-history.json')
const json = (p) => JSON.parse(readFileSync(join(REPO, p), 'utf8'))

const sources = json('showcase/src/usage/component-sources.json')
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(join(d, e.name))) : /\.jsx?$/.test(e.name) ? [join(d, e.name)] : [])
const defined = {}
for (const pkg of readdirSync(join(REPO, 'packages'))) {
  const dir = join(REPO, 'packages', pkg, 'src'); if (!existsSync(dir)) continue
  for (const f of walk(dir)) for (const m of readFileSync(f, 'utf8').matchAll(/(?:function|class|const)\s+([A-Z]\w+)/g)) defined[m[1]] ||= f.slice(REPO.length + 1)
}
const sourceOf = (n) => sources[n] || defined[n]
const styling = json('showcase/src/usage/styling.json')
const themeEra = new Set(json('scripts/theme-classes-baseline.json').aliases || [])

const rulesByClass = {}
const themeDir = join(REPO, 'packages/theme')
for (const f of readdirSync(themeDir).filter((x) => x.endsWith('.css'))) {
  const css = readFileSync(join(themeDir, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    for (const c of m[1].matchAll(/\.(kol-[\w-]+)/g)) (rulesByClass[c[1]] ||= []).push({ sel: m[1].trim(), body: m[2] })
  }
}

const gate = (script, args = []) => {
  try { return { clean: true, out: execFileSync('node', [join(REPO, 'scripts', script), ...args], { encoding: 'utf8' }) } }
  catch (e) { return { clean: false, out: String(e.stdout || '') } }
}
const GATES = {
  kolbox: gate('validate-skin-geometry.mjs', ['--check']),
  colour: gate('validate-colour-roles.mjs', ['--check']),
  text: gate('validate-control-type.mjs'),
}
const named = (g, file, classes) => !g.clean && (g.out.includes(file) || classes.some((c) => g.out.includes(c)))

const LADDER = ['Button', 'Input', 'IconFrame', 'IconToggle', 'Dropdown', 'Stepper', 'SearchInput', 'Combobox', 'ViewToggle', 'Textarea', 'ButtonGroup', 'TabsRow', 'Tag', 'ControlSlider', 'ToggleSwitch']
const lineOf = (src, re) => { const i = src.search(re); return i < 0 ? 0 : src.slice(0, i).split('\n').length }
const STYLE_FACE = /var\(\s*--kol-type-(?:text|label)-font\s*,\s*var\(\s*--kol-font-family-mono\s*\)\s*\)/g
const kolboxCss = readdirSync(themeDir).filter((x) => x.endsWith('.css')).map((f) => readFileSync(join(themeDir, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')).join('\n')
const kolboxBodies = [...kolboxCss.matchAll(/([^{}]*kolbox[^{}]*)\{([^{}]*)\}/g)].map((m) => m[2]).join('\n')
const STYLE_SET = new Set([...kolboxCss.matchAll(/var\(\s*(--kol-[\w-]+)\s*,\s*var\(\s*--kol-font-family-mono\s*\)\s*\)/g)].map((m) => m[1]).filter((v) => new RegExp(`${v}\\s*:`).test(kolboxBodies)))
const styleFace = (t) => t.replace(STYLE_FACE, '').replace(/var\(\s*(--kol-[\w-]+)\s*,\s*var\(\s*--kol-font-family-mono\s*\)\s*\)/g, (m, v) => (STYLE_SET.has(v) ? '' : m))
const MONO_BY_JOB = new Set(['AsciiCursor', 'CodeCell'])
const RULED = {
  SelectionOverlay: { colour: 'a label chip on a canvas, not a scrim (sweep 2026-09-03)' },
}
const RULED_SIZE = {
  CodeBlock: 'a code block: its size is its padding and type; the copy button is a corner affordance',
  Breadcrumb: 'a line of links: its size is its type, there is no box',
  ParamBindDot: 'an indicator dot (xs, sm, md), not a box in a row',
  OriginPicker: 'a 3 x 3 grid of cells: its size is the cell, like a glyph ladder',
}
const blank = (t) => t.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/^(\s*)\/\/.*$/gm, (m, a) => a + ' '.repeat(m.length - a.length))
const ROLE_MIX = /color-mix\(in_?\s*(?:srgb|oklch|oklab)\s*,(?:\s*(?:var\(--kol-[\w-]+\)|transparent|currentColor)(?:_?\s*\d+%)?\s*,?)+\)/g
const STEPS = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl']
const OWN_SCALE = {}
{ const doc = readFileSync(join(REPO, 'docs/documentation/01-foundations/09-sizes.md'), 'utf8')
  const sweep = doc.slice(doc.indexOf('## Sweep'), doc.indexOf('\n## ', doc.indexOf('## Sweep') + 3))
  for (const m of sweep.matchAll(/^\| ([A-Z][\w, ]*?) \|.*\| its own: ([^|]+?) \|$/gm)) for (const n of m[1].split(/,\s*/)) OWN_SCALE[n] = m[2] }

function test(name) {
  const file = sourceOf(name)
  if (!file || !existsSync(join(REPO, file))) return { laws: { source: '?' }, notes: ["source: can't tell, no file defines it"] }
  const src = readFileSync(join(REPO, file), 'utf8')
  const code = blank(src)
  const built = [...code.matchAll(/(kol-[\w-]*-)\$\{size\}/g)].flatMap((m) => STEPS.map((st) => m[1] + st))
  const classes = [...(styling[name]?.classes || []), ...built]
  const own = new Set(classes)
  const rules = [...new Set(classes.flatMap((c) => rulesByClass[c] || []))].filter((r) => r.sel.split(',').some((part) => !/\b(?:code|kbd|samp|pre)\s*$/.test(part.trim()) && [...part.matchAll(/\.(kol-[\w-]+)/g)].every((c) => own.has(c[1]))))
  const css = rules.map((r) => r.body).join('\n')
  const laws = {}, notes = []
  const fail = (law, why, re) => { laws[law] = 'fail'; notes.push(`${law}: ${why}${re ? ` (${file}:${lineOf(code, re) || '?'})` : ''}`) }
  const unsure = (law, why) => { laws[law] = '?'; notes.push(`${law}: can't tell, ${why}`) }

  const era = [...themeEra].find((c) => new RegExp(`['"\\s\`]${c}['"\\s\`]`).test(code))
  if (era) fail('classes', `writes the theme-era class ${era}`, new RegExp(era)); else laws.classes = 'pass'

  const typed = /(?:bg|text|border|fill|stroke|from|via|to|ring|outline|shadow|decoration)-\[(?:#|rgb|hsl|color-mix)|(?<=[{,]\s*)(?:color|background|backgroundColor|fill|stroke|borderColor)\s*:\s*['"`](?:#[0-9a-fA-F]{3,8}|rgb|hsl)/
  const paint = code.replace(ROLE_MIX, 'var(--kol-role)')
  if (RULED[name]?.colour) { laws.colour = 'pass'; notes.push(`colour: ruled, ${RULED[name].colour}`) }
  else if (typed.test(paint)) { laws.colour = 'fail'; notes.push(`colour: a colour typed in place (${file}:${lineOf(paint, typed)})`) }
  else if (named(GATES.colour, file, classes)) fail('colour', 'named by validate:colour-roles')
  else laws.colour = 'pass'

  const mono = /\bfont-mono\b|--kol-font-family-mono/
  if (MONO_BY_JOB.has(name)) laws.face = 'pass'
  else if (mono.test(styleFace(code))) fail('face', 'the mono face typed in place', mono)
  else if (mono.test(styleFace(css))) fail('face', 'a rule of its class types the mono face, no Style sets it')
  else laws.face = 'pass'

  const style = /(?:===?|!==?)\s*['"](?:kolbox|folio)['"]|['"](?:kolbox|folio)['"]\s*(?:===?|!==?)|THEME_WORDS/
  if (style.test(code)) fail('variant', 'reads a Style\'s name', style); else laws.variant = 'pass'

  laws.kolbox = named(GATES.kolbox, file, classes) ? (fail('kolbox', 'named by validate:skin-geometry'), 'fail') : 'pass'

  const sized = /[{,]\s*size\s*(?:=|,|})/.test(code.replace(/\s+/g, ' ').slice(0, 3000))
    && /\$\{size\}|\[size\]|\bsize\s*[=!]==?|data-size|size=\{size\}|\bsize\s*\?/.test(code)
  const pxSize = /[{,]\s*size\s*=\s*\d/.test(code)
  if (sized && OWN_SCALE[name]) { notes.push(`size: ruled its own scale, ${OWN_SCALE[name]} (09-sizes § Sweep)`); laws.height = laws.text = laws.geometry = 'n/a'; return { laws, notes } }
  const dflt = code.match(/[{,]\s*size\s*=\s*['"]([\w-]+)['"]/)?.[1]
  const offSteps = dflt && !STEPS.includes(dflt)
  const pxMap = /\b(?:SIZES?|[A-Z_]*SIZE[A-Z_]*)\s*=\s*\{\s*['"]?\w+['"]?\s*:\s*\d/.test(code)
  const control = /<(?:button|input|select|textarea)\b|role=["'](?:button|slider|switch|checkbox|tab|menuitem|option|combobox)["']|<(?:Button|Input|Dropdown|IconToggle|Slider|SearchInput|Textarea)\b/.test(code) || /\bonClick\b/.test(code)
  const ownPart = Object.keys(OWN_SCALE).find((c) => c !== name && new RegExp(`<${c}\\b[^>]*\\bsize=`).test(code))
  const laddered = LADDER.some((c) => c !== name && new RegExp(`<${c}[\\s>]`).test(code)) || /--kol-size-|kol-btn-|kol-control-/.test(code + css)
  const why = !sized ? null : RULED_SIZE[name] ? `ruled not a ladder control, ${RULED_SIZE[name]}` : pxSize ? 'size is a pixel scale, not the ladder' : offSteps ? `size is not a ladder step ('${dflt}')` : laddered ? null : pxMap ? 'size is a pixel scale, not the ladder' : !control ? 'not a control: nothing to press or type in' : ownPart ? `sizes ${ownPart}, ruled its own scale` : null
  if (why) notes.push(`size: n/a, ${why}`)
  if (!sized || why) { laws.height = laws.text = laws.geometry = 'n/a'; return { laws, notes } }
  const renders = LADDER.some((c) => c !== name && new RegExp(`<${c}[\\s>]`).test(code))
  const reads = (re) => re.test(code) || re.test(css)

  if (reads(/--kol-size-|kol-btn-|kol-control-/) || renders) laws.height = 'pass'; else unsure('height', 'takes size but reads no size step and renders no ladder control')
  const stamped = /\b(?:xs|sm|md|lg)\s*:\s*['"`][^'"`]*\bkol-(?:mono|helper)-\d+/
  if (stamped.test(code)) fail('text', 'text size stamped by size with a type class', stamped)
  else if (named(GATES.text, file, classes)) fail('text', 'named by validate:control-type')
  else if (reads(/--kol-ctl-text-|kol-btn-|kol-control-/) || renders) laws.text = 'pass'
  else if (!reads(/font-size|kol-(?:mono|helper|sans|serif)-|\btext-(?:\[\d|xs|sm|base|lg|\dxl)/)) laws.text = 'n/a'
  else unsure('text', 'takes size but reads no text step and renders no ladder control')
  const fixed = /\b(?:rounded|h|min-h|px|py|p)-\[\d+(?:\.\d+)?px\]/
  if (fixed.test(code)) fail('geometry', 'a fixed corner, height or padding', fixed); else laws.geometry = 'pass'
  return { laws, notes }
}

const rows = Object.keys(FAMILY_BY_NAME).filter((n) => kindOf(n) === 'component').sort().map((n) => {
  const { laws, notes } = test(n)
  const v = Object.values(laws)
  const state = v.includes('fail') ? 'failing' : v.includes('?') ? 'unknown' : 'on'
  return { name: n, family: FAMILY_BY_NAME[n][0], state, notes }
})
const kinds = {}; for (const n of Object.keys(FAMILY_BY_NAME)) kinds[kindOf(n)] = (kinds[kindOf(n)] || 0) + 1
const tally = (rs) => ({ total: rs.length, on: rs.filter((r) => r.state === 'on').length, failing: rs.filter((r) => r.state === 'failing').length, unknown: rs.filter((r) => r.state === 'unknown').length })
const all = tally(rows)

const today = new Date().toISOString().slice(0, 10)
let history = existsSync(HISTORY) ? JSON.parse(readFileSync(HISTORY, 'utf8')) : []
const last = history[history.length - 1]
const moved = !last || ['total', 'on', 'failing', 'unknown'].some((k) => last[k] !== all[k])
if (moved && !CHECK) {
  if (last?.date === today) history = history.slice(0, -1)
  history.push({ date: today, ...all, plan: process.env.SYSTEM_PLAN || last?.plan || 'plan-2026-12-13-system-tracker' })
  writeFileSync(HISTORY, JSON.stringify(history, null, 2) + '\n')
}

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0)
const page = `---
title: System tracker
type: reference
status: active
created: 2026-12-13
updated: ${history[history.length - 1]?.date || today}
description: Every component against the one-system test
covers:
  - how many components are on the system, failing, or unknown
  - the same per family
  - each component's state and the laws it fails
  - the totals over time
sources:
  - scripts/extract-system.mjs
  - showcase/src/nav/kinds.js
tags:
  - domain/architecture
  - domain/conventions
related:
  - "[[INDEX|Overview]]"
  - "[[06-one-system|one system]]"
---

# System tracker

Generated by \`pnpm extract:system\` from the test in [[06-one-system|one system]]; never edit by hand.
A component is **on** when no law fails and none is undecided, **failing** when one fails, **unknown**
when a law could not be decided from its code. Laws: classes, colour, face, variant, kolbox, and for a
control that takes \`size\`: height, text, geometry.

## Totals

**${all.on} of ${all.total} components on the system (${pct(all.on, all.total)}%).** ${all.failing} failing, ${all.unknown} unknown.

Not counted: ${kinds.page || 0} pages, ${kinds.noUI || 0} with no UI, ${kinds.alias || 0} aliases, ${kinds.showcase || 0} showcase parts (\`showcase/src/nav/kinds.js\`).

## Families

| Family | Components | On | Failing | Unknown |
|---|---|---|---|---|
${FAMILIES.map((f) => [f, tally(rows.filter((r) => r.family === f))]).filter(([, t]) => t.total).map(([f, t]) => `| ${f} | ${t.total} | ${t.on} | ${t.failing} | ${t.unknown} |`).join('\n')}

## Components

${FAMILIES.filter((f) => rows.some((r) => r.family === f)).map((f) => `### ${f}

| Component | State | Why |
|---|---|---|
${rows.filter((r) => r.family === f).map((r) => `| \`${r.name}\` | ${r.state} | ${r.notes.join('; ').replace(/\|/g, '\\|')} |`).join('\n')}
`).join('\n')}
## History

| Date | Components | On | Failing | Unknown | Plan |
|---|---|---|---|---|---|
${history.map((h) => `| ${h.date} | ${h.total} | ${h.on} | ${h.failing} | ${h.unknown} | ${h.plan} |`).join('\n')}
`

if (CHECK) {
  const disk = existsSync(PAGE) ? readFileSync(PAGE, 'utf8') : ''
  if (disk !== page) { console.error('system: the tracker is stale — run pnpm extract:system'); process.exit(1) }
  console.log(`system: clean (${all.on} of ${all.total} on)`)
} else {
  writeFileSync(PAGE, page)
  console.log(`system: ${all.on} on, ${all.failing} failing, ${all.unknown} unknown of ${all.total}`)
}
