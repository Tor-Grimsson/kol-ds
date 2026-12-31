#!/usr/bin/env node
/**
 * validate-mobile-size.mjs: on mobile a control's corner and height come from the theme, never from an app (pnpm validate:mobile-size).
 *
 * The sizes are one block, `[data-density="phone"]` in packages/theme/kol-design-tokens.css. An app that writes its own
 * undoes them for that one control, which is how buttons 32, 40 and 44 high with corners of 0, 4 and 8 came to stand on
 * one mobile screen (docs/operations/14-reviews/02-2026-12-29-second-round.md P83, P85). A class for desktop alone
 * (`desk:`) is not read.
 *
 *   M1  a KOL control in an app with a height or a corner in its className.
 *   M2  a KOL control in an app with a height or a corner in its style.
 *   M3  a class in an app that reaches a KOL control inside it and sets either (`[&_.kol-btn]:h-10`).
 *   M4  a rule in an app's stylesheet that sets either on a KOL control's class, or sets one of the size tokens.
 *
 * `<Button variant="text">` is a link in a sentence, not a box, and is not read.
 * Only what is written out is read; a value put together in code is not seen.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const CONTROLS = ['Button', 'ButtonGroup', 'ButtonSplit', 'ToggleGroup', 'TabsRow', 'Stepper', 'MenuDropdown', 'MenuSelect', 'Input', 'InputGroup', 'InputSuggest', 'DatePicker', 'ColorInputRow', 'PhonePress']
const PART = String.raw`\.kol-(?:btn|input|dd-trigger|dd-field|toggle-group|tabs-t(?:rack|ab))(?![a-z])[\w-]*`
const TOKEN = '--kol-(?:btn-(?:h|r|group-h|group-r)|input-(?:h|r)|toggle-group-(?:h|r)|tabs-track-(?:h|r)|dd-field-(?:h|r)|phone-ctl-radius)'
const SIZE = new RegExp(String.raw`^!?(?:(?:min-|max-)?h-|size-|rounded(?:-|!|$)|\[(?:height|min-height|border-radius|${TOKEN}):)`)
const INNER = new RegExp(PART)

/** The variants before a class and the class itself: `mobile:[&_a]:h-10` is `['mobile', '[&_a]']` and `h-10`. */
function parts(word) {
  const out = ['']
  let depth = 0
  for (const c of word) {
    if ('[('.includes(c)) depth++
    if ('])'.includes(c)) depth--
    if (c === ':' && !depth) out.push('')
    else out[out.length - 1] += c
  }
  return { base: out.pop(), variants: out }
}

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    if (['node_modules', 'dist', '_tmp', '_local'].includes(e) || e.startsWith('.')) continue
    const p = join(dir, e)
    if (/apps\/vcap\/extension\/options$/.test(p)) continue
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(jsx|css)$/.test(e)) out.push(p)
  }
  return out
}

const tag = new RegExp(String.raw`<(${CONTROLS.join('|')})\b((?:[^>]|=>)*?)\/?>`, 'gs')
const errors = []
let seen = 0
for (const f of walk(join(ROOT, 'apps'))) {
  const src = readFileSync(f, 'utf8')
  const at = (i, what) => errors.push(`${relative(ROOT, f)}:${src.slice(0, i).split('\n').length}  ${what}`)
  if (f.endsWith('.css')) {
    for (const m of src.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' ')).matchAll(/([^{};]+)\{([^{}]*)\}/g)) {
      const [, sel, body] = m
      const last = sel.split(',').some((s) => INNER.test(s.trim().split(/[\s>+~]+/).pop()))
      const hit = (last && body.match(/(?:^|[;\s])((?:min-|max-)?height|border-radius)\s*:/)) || body.match(new RegExp(`(${TOKEN})\\s*:`))
      if (hit) at(m.index + sel.length - sel.trimStart().length, `${sel.trim().replace(/\s+/g, ' ')} { ${hit[1]} } (M4)`)
    }
    continue
  }
  for (const m of src.matchAll(tag)) {
    if (/\bvariant="text"/.test(m[2])) continue
    seen++
    for (const c of m[2].matchAll(/\bclassName=(?:"([^"]*)"|\{([^}]*)\})/g)) {
      for (const w of (c[1] ?? c[2]).split(/[\s"'`]+/)) {
        const { base, variants } = parts(w)
        if (SIZE.test(base) && !variants.some((v) => v === 'desk' || v.startsWith('['))) at(m.index, `<${m[1]} className="… ${w} …"> (M1)`)
      }
    }
    const style = m[2].match(/\bstyle=\{\{[^}]*?\b(height|minHeight|borderRadius)\b/)
    if (style) at(m.index, `<${m[1]} style={{ ${style[1]} }}> (M2)`)
  }
  for (const m of src.matchAll(/[^\s"'`]*\[&[^\s"'`]*\]:[^\s"'`]+/g)) {
    const { base, variants } = parts(m[0])
    if (SIZE.test(base) && !variants.includes('desk') && variants.some((v) => INNER.test(v) || /\[role=tab\]|_button\b/.test(v))) at(m.index, `${m[0]} (M3)`)
  }
}

if (errors.length) {
  console.error(`mobile-size: ${errors.length} violation(s)\n`)
  for (const e of errors) console.error('  ' + e)
  console.error('\n  Drop it: the size is the theme\'s. For desktop alone, write `desk:` before the class.')
  process.exit(1)
}
console.log(`mobile-size: clean (${seen} controls in the apps, corner and height from the theme)`)
