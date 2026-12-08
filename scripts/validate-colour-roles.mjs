#!/usr/bin/env node
/**
 * validate-colour-roles.mjs — a ground, a fill, a line and an ink name a surface or a role; a skin supplies the value.
 *
 * THE LAW (2026-12-08, plan-2026-12-08-default-on-roles; his "so they are not even following the same css class system?",
 * "this seems to be one of the issues we keep having by maintaining two rules right?"): no rule types a ladder step
 * (`--kol-oq-NN`, `--kol-fg-NN`) in place for a ground, a fill, a hover, a line or an ink, and no part has a SECOND rule,
 * a variable one skin sets while the other takes the base rule's own typed fallback.
 *
 * WHY A GATE. Kolbox's rules set a part's variable to a role; Default never set it and drew the fallback. Each side was
 * fixed alone and they drifted: six finds by eye in one afternoon (the bucket split, the view group, close's hover, Use,
 * the search trigger, the active tab). An opaque step (`oq`) is mixed from the PAGE's ground, so on a raised window of
 * nearly that grey the fill drew nothing.
 *
 * THE RULES
 *   C1  a base rule of the theme's component CSS types a ladder step as a ground or a line
 *   C2  a component types one as a Tailwind utility (`bg-fg-08`, `border-oq-16`)
 *   C3  a colour variable is set under one skin only while a base rule reads it with a different fallback
 *   C4  a base rule types a ladder step as an ink            C5  a component types one as a utility (`text-fg-64`)
 *       (an ink on the OPAQUE ladder, `oq`, is an icon's and stays: a role is a wash, and icons may not wear one)
 *   C6  as C3, for a radius variable                          C7  as C3, for a type variable
 *
 * NOT COUNTED: a rule scoped to a skin (its own values); a step of 48 and up or an absolute one used as a ground or a
 * line, which is an ink MARK (a knob, a thumb, a scrim), not a fill; the files that DEFINE the ladders and the roles.
 *
 *   node scripts/validate-colour-roles.mjs [--check] [--list C1,C3] [--json]     --check exits 1 on an enforced rule
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const THEME = join(ROOT, 'packages/theme')
const SRC = join(ROOT, 'packages/component/src')
const arg = (n) => process.argv.includes(n)
const LIST = (process.argv[process.argv.indexOf('--list') + 1] ?? '').split(',').filter(Boolean)

/* the rules a phase has closed; the rest are counted and printed, never failed on */
const ENFORCED = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7']
/* NAMED EXCEPTIONS: [rule, pattern on `file:selector property` or the variable, why] */
const EXCEPT = [
  /* a control's ground on Default is its TONE's (outline, ghost, grey …); Kolbox draws one filled field whatever the tone.
     Which of the two Default wears is a look, his to rule; until then the variable stays Kolbox's override of the tone */
  ['C3', /--kol-(input-bg|textarea-bg|textarea-border|color-row-bg|menu-bg|tooltip-bg|btn-pressed-bg)$/, "the tone's ground, overridden by Kolbox"],
  /* a part one skin draws and the other leaves out, or draws with another mark: a look, not a second wiring */
  ['C3', /--kol-(check-on-bg|check-on-line|slider-value-bg|menu-row-hover-bg|menu-shadow|playback-float-fill|avatar-ring|account-chip-avatar-ring|wheel-ring)$/, "a mark the skin draws its own way"],
  ['C3', /--kol-(swatch-sel-(border|ring)|spectrum-(handle-fill|handle-ring|hue-fill))$/, "the colour picker's selection marks"],
  /* Tag is the named exception of the first plan (4.5): Kolbox's is fxr's chip, Default's a four-size pill */
  ['C3', /--kol-tag-/, 'Tag, two builds by ruling'],
  /* an ink tied to a fill the skin draws its own way (the tooltip's ground, the switch's knob, the tile's pill) */
  ['C3', /--kol-(tooltip-fg|switch-knob-color|media-tile-pill-ink)$/, "the ink of a mark the skin draws its own way"],
  /* WHICH STEP OF THE RADIUS SCALE A PART'S CORNER TAKES is the skin's look (Kolbox's menu 13 to Default's 8, its pucks
     round). No base rule types a pixel corner for these (plan 8.3) */
  ['C6', /--kol-(slider-field-r|menu-r|menu-row-r|btn-group-r|swatch-r|bind-r|spectrum-strip-r|wheel-r)$/, "the corner's step, the skin's"],
  /* a focus mark or cut one skin draws and the other leaves out */
  ['C3', /--kol-(check-focus-color|input-focus-color|wheel-focus-color|account-chip-cut-color|menu-rule-ink|bind-ring(-hover)?)$/, 'a mark the skin draws its own way'],
  /* TYPE (plan 8.2). 74 reads take a role both skins set (the control text, the UI text, the label, title and row
     weights). These do not: the two skins set the text in different type on purpose, and no one role gives both their
     value without moving a skin. Each is named with what Default draws and what Kolbox draws */
  ['C7', /--kol-tag-/, 'Tag, two builds by ruling'],
  ['C7', /--kol-(menu-row|menu-label|label|xy-label|slider-value|kbd|kbd-sm|kbd-md|media-label|media-crumb)-(font|size|lh|ls|weight|case)$/, "Default's utility type (mono caps, tracked); Kolbox's UI text"],
  ['C7', /--kol-(ql-title|ql-meta|ql-time|kind-note|playback-time|playback-rate|item-name|figure-caption)-(font|size|lh|ls|weight)$/, "Default's mono label step; Kolbox's help and meta roles"],
  ['C7', /--kol-(textarea|input-affix|label-help)-(font|size|lh)$/, 'Default inherits the control\'s type; Kolbox types it'],
  ['C7', /--kol-command-(font|label-lh|label-weight|foot-lh|foot-weight|row-lh|row-weight|field-lh)$/, "the search window: Default's control and meta roles (mono); Kolbox Figma's quick actions window"],
  ['C7', /--kol-(breadcrumb-ls|breadcrumb-lg-(size|lh|weight)|btn-ls|btn-inverted-weight)$/, "a crumb's and a Button's own steps, the skin's"],
]

const FILES = readdirSync(THEME).filter((f) => /^kol-components-.*\.css$|^kol-type-ui-classes\.css$/.test(f))
const bare = (s) => s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
const LADDER = /var\(--kol-((?:oq|fg)(?:-ab)?-(\d+))\)/g
const isMark = (step) => /-ab-/.test(step) || Number(step.split('-').pop()) >= 48
const kindOf = (prop) => {
  if (prop.startsWith('--')) {
    if (/bg|fill|ground|wash|well|track|layer/.test(prop) && !/fg|ink/.test(prop)) return 'ground'
    if (/border|line|rule|ring|stroke|divider|outline/.test(prop)) return 'line'
    if (/fg|ink|color|text|glyph|caret/.test(prop)) return 'ink'
    return null
  }
  if (prop.startsWith('background')) return 'ground'
  if (/^(border|outline)/.test(prop) || prop === 'box-shadow') return 'line'
  if (['color', 'fill', 'stroke', 'caret-color', 'text-decoration-color', '-webkit-text-fill-color'].includes(prop)) return 'ink'
  return null
}

const found = { C1: [], C2: [], C3: [], C4: [], C5: [], C6: [], C7: [] }
const skinSets = { kolbox: new Map(), other: new Set() }
const reads = []

for (const file of [...FILES, 'kol-color.css']) {
  const src = bare(readFileSync(join(THEME, file), 'utf8'))
  /* walk the braces so a rule inside @media or @layer knows its whole chain of selectors */
  const stack = []
  let start = 0
  for (const m of src.matchAll(/[{}]/g)) {
    if (m[0] === '{') { stack.push(src.slice(start, m.index).trim()); start = m.index + 1; continue }
    const body = src.slice(start, m.index), bodyAt = start
    const chain = stack.join(' '), selector = (stack.pop() ?? '').split('\n').pop().trim()
    start = m.index + 1
    const skin = /data-theme-variant=["']kolbox/.test(chain) ? 'kolbox' : /data-theme-variant/.test(chain) ? 'skin' : null
    for (const d of body.matchAll(/(?:^|;)\s*([-\w]+)\s*:\s*([^;{}]+)/g)) {
      const [, prop, value] = d
      const line = src.slice(0, bodyAt + d.index + d[0].indexOf(prop)).split('\n').length
      if (prop.startsWith('--kol-')) {
        if (skin === 'kolbox') { if (!skinSets.kolbox.has(prop)) skinSets.kolbox.set(prop, value.trim()) } else if (!skin) skinSets.other.add(prop)
      }
      if (skin || file === 'kol-color.css') continue
      for (const r of value.matchAll(/var\((--kol-[a-z0-9-]+)\s*,\s*((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)/g)) reads.push({ file, line, selector, name: r[1], fallback: r[2].trim() })
      const kind = kindOf(prop)
      if (!kind) continue
      for (const l of value.matchAll(LADDER)) {
        if (kind !== 'ink' && isMark(l[1])) continue
        /* an OPAQUE step is the icon ladder, the law (validate-icon-ink.mjs): only a wash typed as an ink is counted.
           ponytail: a text typed on an opaque step passes too; tell icon from text here if that ever drifts */
        if (kind === 'ink' && l[1].startsWith('oq')) continue
        found[kind === 'ink' ? 'C4' : 'C1'].push({ file, line, kind, step: l[1], prop, selector })
      }
    }
  }
}

const KINDS = {
  C3: [/bg|fg|ink|fill|line|border|color|ground|wash|stroke|ring|shadow/, /-size$|-lh$|-ls$|font|weight|-r$|radius|-w$|stroke$|vector$/],
  C6: [/-r$|-r-|radius/, /$^/],
  C7: [/font|-size$|-lh$|-ls$|weight|tracking|-case$|transform/, /$^/],
}
for (const [rule, [is, not]] of Object.entries(KINDS)) {
  for (const r of reads) {
    if (!skinSets.kolbox.has(r.name) || skinSets.other.has(r.name) || r.name.startsWith('--kol-ui-')) continue
    if (!is.test(r.name) || not.test(r.name) || r.fallback === skinSets.kolbox.get(r.name)) continue
    found[rule].push({ ...r, kolbox: skinSets.kolbox.get(r.name) })
  }
}

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f)
  return statSync(p).isDirectory() ? walk(p) : /\.jsx?$/.test(f) ? [p] : []
})
for (const path of walk(SRC)) {
  const text = readFileSync(path, 'utf8')
  for (const m of text.matchAll(/(?<![\w-])((?:[a-z-]+:)*)(bg|border|ring|outline|divide|text|fill|stroke|decoration|caret|placeholder)-((?:oq|fg)(?:-ab)?-(\d+))\b/g)) {
    const ink = ['text', 'fill', 'stroke', 'decoration', 'caret', 'placeholder'].includes(m[2])
    if (!ink && isMark(m[3])) continue
    if (ink && m[3].startsWith('oq')) continue
    found[ink ? 'C5' : 'C2'].push({ file: relative(SRC, path), line: text.slice(0, m.index).split('\n').length, kind: ink ? 'ink' : m[2] === 'bg' ? 'ground' : 'line', util: m[0] })
  }
}

const key = (rule, v) => `${v.file}:${v.selector ?? ''} ${v.prop ?? v.util ?? ''} ${v.name ?? ''}`
for (const rule of Object.keys(found)) {
  found[rule] = found[rule].filter((v) => !EXCEPT.some(([r, re]) => r === rule && re.test(key(rule, v))))
}

const LABEL = {
  C1: 'typed ground or line in a base rule', C2: 'typed ground or line utility', C3: 'colour variable with a second rule',
  C4: 'typed ink in a base rule', C5: 'typed ink utility', C6: 'radius variable with a second rule', C7: 'type variable with a second rule',
}
const count = Object.fromEntries(Object.entries(found).map(([k, v]) => [k, v.length]))
count.C1g = found.C1.filter((v) => v.kind === 'ground').length; count.C1l = found.C1.length - count.C1g
count.C2g = found.C2.filter((v) => v.kind === 'ground').length; count.C2l = found.C2.length - count.C2g
for (const r of ['C3', 'C6', 'C7']) count[`${r}v`] = new Set(found[r].map((v) => v.name)).size

if (arg('--json')) { console.log(JSON.stringify(count)); process.exit(0) }
for (const rule of LIST) {
  for (const v of found[rule] ?? []) {
    console.log(`  ${rule}  ${v.file}:${v.line}  ${v.step ?? v.util ?? v.name}  ${v.prop ?? ''}  ${v.kolbox ? `kolbox ${v.kolbox.slice(0, 44)} | else ${v.fallback.slice(0, 44)}  ` : ''}${(v.selector ?? '').slice(0, 70)}`)
  }
}
const failing = ENFORCED.filter((r) => found[r].length)
console.log(failing.length ? `colour-roles: ${failing.reduce((n, r) => n + found[r].length, 0)} violation(s)` : `colour-roles: clean on the enforced rules (${ENFORCED.join(' ') || 'none yet'})`)
for (const rule of Object.keys(found)) {
  const extra = rule === 'C1' ? ` (${count.C1g} grounds, ${count.C1l} lines)` : rule === 'C2' ? ` (${count.C2g} grounds, ${count.C2l} lines)` : count[`${rule}v`] != null ? ` (${count[`${rule}v`]} variables)` : ''
  console.log(`  ${rule}  ${String(found[rule].length).padStart(4)}  ${LABEL[rule]}${extra}${ENFORCED.includes(rule) ? '' : '   [counted, not enforced]'}`)
}
if (failing.length && !LIST.length) console.log(`\n  list them: node scripts/validate-colour-roles.mjs --list ${failing.join(',')}`)
process.exit(arg('--check') && failing.length ? 1 : 0)
