#!/usr/bin/env node
/**
 * extract-styles.mjs — the two Styles as data (plan-2026-12-13-family-pages 3.1).
 *
 *   node scripts/extract-styles.mjs            write showcase/src/usage/styles.json
 *   node scripts/extract-styles.mjs --check    exit 1 when the file on disk differs (pnpm validate:styles)
 *
 * Every value is COMPUTED: kol-theme.css loads in Chrome from disk (no server), probe elements carry the KOL classes, and
 * getComputedStyle reads them in Default and Kolbox, light and dark. The /foundations/styles page and
 * docs/documentation/01-foundations/19-styles.md read this file, so neither can say what the CSS does not do. The shadows,
 * the glass and the shadows typed in parts go to /foundations/effects and 20-effects.md the same way.
 */
import { readFileSync, writeFileSync, existsSync, mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(REPO, 'showcase/src/usage/styles.json')
const CHECK = process.argv.includes('--check')
const { chromium } = createRequire(join(REPO, 'package.json'))('playwright')

export const ROLES = {
  page: '--kol-surface-primary', panel: '--kol-surface-secondary', well: '--kol-surface-sunken', ink: '--kol-surface-on-primary',
  'ink-muted': '--kol-fg-64', 'ink-meta': '--kol-fg-48', line: '--kol-fg-12', accent: '--kol-accent-primary', 'on-accent': '--kol-accent-on-primary',
  'tool-canvas': '--kol-ui-canvas', 'tool-field': '--kol-ui-field', 'tool-line': '--kol-ui-line', 'tool-selected': '--kol-ui-selected', danger: '--kol-status-danger',
}
const PROBES = {
  'button-sm': 'button.kol-control.kol-control-sm.kol-btn', 'button-md': 'button.kol-control.kol-control-md.kol-btn', 'button-lg': 'button.kol-control.kol-control-lg.kol-btn',
  'input-md': 'div.kol-control.kol-control-md.kol-input', dropdown: 'button.kol-dd-trigger', tag: 'span.kol-tag', menu: 'div.kol-menu-panel',
}
const LADDER = ['xs', 'sm', 'md', 'lg']
const UI_TYPE = ['title', 'section', 'label', 'row', 'help', 'body', 'value', 'meta']
const SETS = ['article', 'docs', 'research', 'site', 'folio', 'workshop']
const TAGS = ['h1', 'h2', 'h3', 'p', 'code', 'blockquote']
export const SHADOWS = {
  float: '--kol-shadow-float', menu: '--kol-menu-shadow', modal: '--kol-modal-shadow', tooltip: '--kol-tooltip-shadow', 'rail-up': '--kol-shadow-rail-up',
  'scale-sm': '--kol-shadow-sm', 'scale-md': '--kol-shadow-md', 'scale-lg': '--kol-shadow-lg', 'scale-xl': '--kol-shadow-xl', 'scale-inner': '--kol-shadow-inner',
}
export const GLASS = { page: 'div.kol-float.kol-float-glass', media: 'div.kol-float.kol-float-glass.dark' }

import { typedShadows } from './validate-shadows.mjs'

const html = `<!DOCTYPE html><html><head><link rel="stylesheet" href="${pathToFileURL(join(REPO, 'packages/theme/kol-theme.css')).href}"></head><body></body></html>`

const browser = await chromium.launch({ channel: 'chrome' })
const page = await (await browser.newContext()).newPage()
const probe = join(mkdtempSync(join(tmpdir(), 'kol-styles-')), 'probe.html')
writeFileSync(probe, html)
await page.goto(pathToFileURL(probe).href, { waitUntil: 'load' })
await page.waitForTimeout(300)
const data = {}
for (const style of ['default', 'kolbox']) {
  data[style] = {}
  for (const mode of ['light', 'dark']) {
    data[style][mode] = await page.evaluate(({ style, mode, ROLES, PROBES, LADDER, UI_TYPE, SETS, TAGS, SHADOWS, GLASS }) => {
      const h = document.documentElement
      if (style === 'kolbox') h.setAttribute('data-theme-variant', 'kolbox'); else h.removeAttribute('data-theme-variant')
      h.setAttribute('data-theme', mode)
      document.body.innerHTML = ''
      const hex = (c) => { const unit = c.startsWith('color(srgb'); const m = c.replace(/^color\(srgb/, '').match(/[\d.]+/g); if (!m) return c; const [r, g, b, a = 1] = m.map(Number).map((n, i) => (unit && i < 3 ? n * 255 : n)); const x = (n) => Math.round(n).toString(16).padStart(2, '0'); return `#${x(r)}${x(g)}${x(b)}${a < 1 ? x(a * 255) : ''}` }
      const make = (sel, parent = document.body) => { const [tag, ...cls] = sel.split('.'); const el = document.createElement(tag || 'div'); el.className = cls.join(' '); el.textContent = 'Ag'; parent.append(el); return el }
      const font = (cs) => ({ family: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(), size: cs.fontSize, weight: cs.fontWeight, lh: cs.lineHeight })
      const roles = Object.fromEntries(Object.entries(ROLES).map(([k, v]) => { const el = make('span'); el.style.color = `var(${v})`; return [k, hex(getComputedStyle(el).color)] }))
      const parts = Object.fromEntries(Object.entries(PROBES).map(([k, sel]) => { const cs = getComputedStyle(make(sel)); return [k, { radius: cs.borderTopLeftRadius, height: cs.height }] }))
      const root = getComputedStyle(h)
      const ladder = Object.fromEntries(LADDER.map((s) => [s, { height: root.getPropertyValue(`--kol-size-${s}`).trim() || null, text: (() => { const el = make('span'); el.style.fontSize = `var(--kol-ctl-text-${s})`; el.style.fontFamily = 'var(--kol-ctl-font)'; const cs = getComputedStyle(el); return `${cs.fontSize} ${cs.fontFamily.split(',')[0].replace(/["']/g, '')}` })() }]))
      const uiType = Object.fromEntries(UI_TYPE.map((r) => [r, font(getComputedStyle(make(`span.kol-ui-${r}`)))]))
      const richText = Object.fromEntries(SETS.map((set) => { const box = document.createElement('div'); box.setAttribute('data-markdown', set); document.body.append(box); return [set, Object.fromEntries(TAGS.map((t) => [t, font(getComputedStyle(make(t, box)))]))] }))
      const shade = (v) => { const el = make('span'); el.style.boxShadow = `var(${v}, none)`; return getComputedStyle(el).boxShadow }
      const shadows = Object.fromEntries(Object.entries(SHADOWS).map(([k, v]) => [k, shade(v)]))
      const glass = Object.fromEntries(Object.entries(GLASS).map(([k, sel]) => { const cs = getComputedStyle(make(sel)); return [k, { fill: hex(cs.backgroundColor), blur: cs.backdropFilter, shadow: cs.boxShadow, ink: hex(cs.color) }] }))
      return { roles, parts, ladder, uiType, richText, shadows, glass }
    }, { style, mode, ROLES, PROBES, LADDER, UI_TYPE, SETS, TAGS, SHADOWS, GLASS })
  }
}
await browser.close()

const DOC = join(REPO, 'docs/documentation/01-foundations/19-styles.md')
const PICS = join(REPO, 'docs/documentation/01-foundations/_assets/styles')
const pic = (f) => (existsSync(join(PICS, f)) ? `![[_assets/styles/${f}|720]]\n\n` : '')
const row = (cells) => `| ${cells.join(' | ')} |`
const head = (cells) => `${row(cells)}\n${row(cells.map(() => '---'))}`
const both = (fn) => ['default', 'kolbox'].flatMap((st) => ['light', 'dark'].map((m) => fn(data[st][m], st, m)))
const fnt = (f) => `${f.family} ${f.size}/${f.lh} ${f.weight}`
const doc = `---
title: The two Styles
type: reference
status: active
created: 2026-12-13
updated: 2026-12-13
description: Default and Kolbox side by side
covers:
  - the colour roles an app frame paints with, in both Styles and both modes
  - the corners, control sizes, UI type and rich text sets of each Style
sources:
  - scripts/extract-styles.mjs
  - showcase/src/usage/styles.json
  - packages/theme/kol-theme.css
tags:
  - domain/tokens
  - domain/color
  - domain/typography
related:
  - "[[02-color|Colour]]"
  - "[[03-typography|Typography]]"
  - "[[09-sizes|Sizes]]"
  - "[[18-kolbox-reference|Kolbox reference]]"
  - "[[20-effects|Effects]]"
---
<!-- GENERATED by scripts/extract-styles.mjs from styles.json: do not edit by hand (pnpm extract:styles) -->

# The two Styles

Default and Kolbox are the two Styles; Settings (⌘ + ,) puts a site in one, \`data-theme-variant="kolbox"\` on \`<html>\` is Kolbox, no attribute is Default. Both run light and dark. The live page is \`/foundations/styles\` in the showcase. Every value here is computed in Chrome from kol-theme.css.

## Colour

\`\`\`text
┌──────────────┬──────────────────────────────────────┐
│ tool-canvas  │ ink on page                          │
│ ┌──────────┐ │ ┌──────────────────────────────────┐ │
│ │ selected │ │ │ panel, line                      │ │
│ └──────────┘ │ │ ┌──────────────────────────────┐ │ │
│ ink-muted    │ │ │ tool-field                   │ │ │
│              │ │ └──────────────────────────────┘ │ │
│              │ └──────────────────────────────────┘ │
│ tool-line    │ [ accent, on-accent ]   danger       │
└──────────────┴──────────────────────────────────────┘
\`\`\`

${pic('styles-light-colour.png')}${pic('styles-dark-colour.png')}${head(['Role', 'Variable', 'Default light', 'Default dark', 'Kolbox light', 'Kolbox dark'])}
${Object.entries(ROLES).map(([k, v]) => row([k, `\`${v}\``, ...both((d) => `\`${d.roles[k]}\``)])).join('\n')}

## Corners

${pic('styles-light-corners.png')}${head(['Part', 'Default', 'Kolbox'])}
${Object.keys(PROBES).map((k) => row([k, data.default.light.parts[k].radius, data.kolbox.light.parts[k].radius])).join('\n')}

## Control sizes

${head(['Size', 'Default height', 'Default text', 'Kolbox height', 'Kolbox text'])}
${LADDER.map((k) => row([k, data.default.light.ladder[k].height, data.default.light.ladder[k].text, data.kolbox.light.ladder[k].height, data.kolbox.light.ladder[k].text])).join('\n')}

## Text styles

${pic('styles-light-text.png')}${head(['Role', 'Class', 'Default', 'Kolbox'])}
${UI_TYPE.map((k) => row([k, `\`.kol-ui-${k}\``, fnt(data.default.light.uiType[k]), fnt(data.kolbox.light.uiType[k])])).join('\n')}

## Rich text

The markdown sets, \`data-markdown="<set>"\` on a container. A set's type is the same in both Styles where the two columns agree.

${pic('styles-light-rich.png')}${head(['Set', 'Element', 'Default', 'Kolbox'])}
${SETS.flatMap((set) => TAGS.map((t) => row([set, t, fnt(data.default.light.richText[set][t]), fnt(data.kolbox.light.richText[set][t])]))).join('\n')}
`

const typed = typedShadows().map(({ at, text, allowed }) => ({ at, text, allowed }))
const EDOC = join(REPO, 'docs/documentation/01-foundations/20-effects.md')
const edoc = `---
title: Effects
type: reference
status: active
created: 2026-12-13
updated: 2026-12-13
description: Every shadow and the glass, both Styles
covers:
  - the shadow set, named by what casts each shadow
  - the glass a part over the page or over media is made of
  - the shadows still typed in a part
sources:
  - scripts/extract-styles.mjs
  - scripts/validate-shadows.mjs
  - showcase/src/usage/styles.json
tags:
  - domain/tokens
  - domain/color
related:
  - "[[19-styles|The two Styles]]"
  - "[[02-color|Colour]]"
---
<!-- GENERATED by scripts/extract-styles.mjs from styles.json: do not edit by hand (pnpm extract:styles) -->

# Effects

The live page is \`/foundations/effects\` in the showcase: the shadows and the glass in the Style and mode the site is set to, hover a tile for its value, press it to copy. This doc holds all four. Every value here is computed in Chrome from kol-theme.css.

## Shadows

A shadow is named by what casts it. The \`scale-*\` rows are the old size scale.

${head(['Shadow', 'Variable', 'Default light', 'Default dark', 'Kolbox light', 'Kolbox dark'])}
${Object.entries(SHADOWS).map(([k, v]) => row([k, `\`${v}\``, ...both((d) => `\`${d.shadows[k]}\``)])).join('\n')}

## Glass

\`page\` is the glass a part on the page wears; \`media\` is the glass of a part over a picture or video, dark on any page.

${head(['Glass', 'Value', 'Default light', 'Default dark', 'Kolbox light', 'Kolbox dark'])}
${Object.keys(GLASS).flatMap((k) => ['fill', 'blur', 'shadow', 'ink'].map((f) => row([k, f, ...both((d) => `\`${d.glass[k][f]}\``)]))).join('\n')}

## Typed shadows

Shadows a part writes itself instead of reading the set (\`pnpm validate:shadows\`). An allowed one says why.

${typed.length ? `${head(['Where', 'What', 'Allowed'])}\n${typed.map((t) => row([`\`${t.at}\``, `\`${t.text.replace(/\|/g, '\\|').slice(0, 90)}\``, t.allowed ?? 'no'])).join('\n')}` : 'None.'}
`

const json = JSON.stringify({ _: 'GENERATED by scripts/extract-styles.mjs from kol-theme.css, computed in Chrome: do not edit', ...data, typedShadows: typed }, null, 1) + '\n'
if (CHECK) {
  if ((existsSync(OUT) ? readFileSync(OUT, 'utf8') : '') !== json) { console.error('styles: styles.json is stale — run pnpm extract:styles'); process.exit(1) }
  if ((existsSync(DOC) ? readFileSync(DOC, 'utf8') : '') !== doc) { console.error('styles: 19-styles.md is stale — run pnpm extract:styles'); process.exit(1) }
  if ((existsSync(EDOC) ? readFileSync(EDOC, 'utf8') : '') !== edoc) { console.error('styles: 20-effects.md is stale — run pnpm extract:styles'); process.exit(1) }
  console.log('styles: clean (2 Styles, 2 modes)')
} else {
  writeFileSync(OUT, json)
  writeFileSync(DOC, doc)
  writeFileSync(EDOC, edoc)
  console.log('styles: written (2 Styles, 2 modes)')
}
