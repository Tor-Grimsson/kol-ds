#!/usr/bin/env node
/**
 * validate-skin-geometry.mjs — a control has ONE build; a skin sets colour, font, radius and its density, nothing else.
 *
 * THE LAW (2026-12-08, plan-2026-12-08-one-build-per-control; his "when I say built different thats what i mean, different
 * padding, different icon size", "we want things to match so theme changing isnt a problem"): height, padding, gap, icon
 * box, border width, hit area and layout belong to the component and are the same in every skin.
 *
 * WHY A GATE. Kolbox's rules set 247 geometry values across 37 families, so the same Button was 3px of padding and a 14
 * glyph on one skin and a pinned 24 with a 16 glyph on the other. Each was added one at a time, each looked harmless.
 *
 * THE RULE
 *   G1  a rule scoped to a skin (`[data-theme-variant…]`, `:root:not([data-theme-variant])`) may not declare a geometry
 *       custom property or a layout property.
 *
 * WHAT A SKIN MAY SET: its density, in ONE place (`--kol-size-*`, `--kol-glyph-*`, `--kol-ctl-px-*`, kol-base-tokens.css),
 * and the named exceptions below, each with its reason.
 *
 *   node scripts/validate-skin-geometry.mjs [--check]     --check exits 1 on a violation
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const THEME = join(ROOT, 'packages/theme')
const CHECK = process.argv.includes('--check')

/* the density ladder, the skin's by ruling 2.3 */
const DENSITY = /^--kol-(size|glyph-solo|glyph-adj|ctl-px)-(xs|sm|md|lg)$/
/* NAMED EXCEPTIONS: a property (or a selector) and why it stays the skin's */
const EXCEPT = [
  [/^--kol-tag-(h|py|px|gap)$/, "Kolbox's Tag is fxr's control-height chip, Default's a four-size pill (plan 4.5)"],
  [/\.kol-option-row \.kol-tag$/, 'the same chip, in a row'],
]

const FONT = /-(font|size|lh|ls|weight|text|text-lh|text-ls|family|tracking|transform|case)(-touch|-xs|-sm|-md|-lg)?$/
const LOOK = /(bg|fg|ink|color|border|line|fill|shadow|opacity|filter|ring|accent|tint|stroke|vector|image|outline|focus|placeholder|caret|-r|radius|blur|backdrop|dim|scrim|wash|ground|surface|tone|hover|pressed|active|selected|on|off|lit|rule|mark|canvas|elevation)(-[a-z0-9]+)*$/
const GEO = /-(h|w|py|px|pt|pb|pl|pr|pad|p|gap|icon|hit|border-w|min-w|max-w|min-h|max-h|chevron|glyph|thumb|knob|inset|layer|display|scale|indent|offset|x|y|top|left|right|bottom|m|mt|mb|ml|mr|my|mx|basis|cols|rows|align|justify|dir|wrap|grow|shrink|resize|grip|pos|z|track|dot|well|cell|box|sq|square|d|dia|len|bar|step|slot|lead|trail|cap|travel|min|handle|aspect|avatar|stretch)(-[a-z0-9]+)*$/
const RAW = new Set(['height', 'width', 'min-width', 'max-width', 'min-height', 'max-height', 'padding', 'padding-inline', 'padding-block', 'padding-left', 'padding-right', 'padding-top', 'padding-bottom', 'gap', 'column-gap', 'row-gap', 'display', 'position', 'top', 'left', 'right', 'bottom', 'inset', 'margin', 'margin-top', 'margin-left', 'margin-right', 'margin-bottom', 'margin-inline', 'margin-block', 'flex', 'flex-direction', 'flex-wrap', 'flex-shrink', 'flex-grow', 'flex-basis', 'align-items', 'justify-content', 'grid-template-columns', 'grid-template-rows', 'aspect-ratio', 'box-sizing', 'translate', 'transform', 'border-width', 'align-self', 'justify-self', 'place-items', 'order', 'white-space', 'vertical-align', 'inline-size', 'block-size'])
const COLOUR = /--kol-(ui-(field|line|canvas|track|selected|well|tooltip)|oq-|fg-|surface|accent|neutral|color-)|#[0-9a-f]{3,8}\b|transparent|currentcolor|rgb|color-mix/i

export function isGeometry(prop, value) {
  if (!prop.startsWith('--')) return RAW.has(prop)
  if (prop.startsWith('--kol-ui-')) return false /* the roles: a colour, a type */
  if (COLOUR.test(value)) return false
  if (/-border-w(-|$)/.test(prop)) return true
  if (FONT.test(prop) || /focus|-(icon|chevron)-(stroke|vector)$|-(line-w|rule-w|ring|r|mark-stroke)$/.test(prop)) return false
  const g = GEO.exec(prop), k = LOOK.exec(prop)
  return Boolean(g && !(k && k.index > g.index))
}

const violations = []
for (const file of readdirSync(THEME).filter((f) => f.endsWith('.css'))) {
  const src = readFileSync(join(THEME, file), 'utf8')
  const bare = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '))
  /* every innermost rule: a selector and a body with no braces in it */
  for (const m of bare.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selector = m[1].trim().split('\n').pop().trim()
    if (!/data-theme-variant/.test(m[1])) continue
    for (const d of m[2].matchAll(/(?:^|[;\s])((?:--)?[a-z][a-z0-9-]*)\s*:\s*([^;]+)/g)) {
      const [prop, value] = [d[1], d[2].trim()]
      if (DENSITY.test(prop) || EXCEPT.some(([re]) => re.test(prop) || re.test(selector)) || !isGeometry(prop, value)) continue
      violations.push({ file, line: bare.slice(0, m.index + m[1].length + 1 + d.index).split('\n').length, selector, prop, value })
    }
  }
}

if (violations.length) {
  console.log(`skin-geometry: ${violations.length} violation(s)\n`)
  for (const v of violations) console.log(`  G1  packages/theme/${v.file}:${v.line}\n      ${v.selector.slice(0, 110)}\n      ${v.prop}: ${v.value.slice(0, 70)}\n      → the component's base rule sets it, for every skin\n`)
} else {
  console.log('skin-geometry: clean, no skin sets a geometry value')
}
process.exit(CHECK && violations.length ? 1 : 0)
