#!/usr/bin/env node
/**
 * generate-scheme-copies.mjs — each theme block is written once; its copy for the system's setting is generated.
 *
 *   node scripts/generate-scheme-copies.mjs           rewrite every copy in kol-theme from its source (pnpm scheme-copies)
 *   node scripts/generate-scheme-copies.mjs --check   exit 1 when a copy is not what its source gives (pnpm validate:scheme-copies)
 *
 * Not every app sets `data-theme` on <html>: the showcase, folio, metric, tools and kol-chess stamp it only from a saved
 * choice, and kol-framework's `useTheme().clear()` removes it. Those pages follow the system, so a dark (or light) rule
 * keyed on the attribute needs the same declarations under `@media (prefers-color-scheme: …)`, gated on a root with no
 * choice. CSS cannot join the attribute and the media query in one rule, so the copy stays in the shipped file; this
 * script writes it (plan-2026-12-16-colour-tokens 3.4).
 *
 * The source is the rule written right above the media block, and it must name `[data-theme="dark"]` (or `"light"`).
 * The media block's selector is kept as written; its declarations are replaced by the source's.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const THEME = join(REPO, 'packages/theme')
const CHECK = process.argv.includes('--check')
const MARK = '/* GENERATED from the rule above by scripts/generate-scheme-copies.mjs */'

const close = (css, open) => {
  let depth = 0
  for (let k = open; k < css.length; k++) {
    if (css[k] === '{') depth++
    else if (css[k] === '}' && --depth === 0) return k
  }
  throw new Error('unbalanced braces')
}

const ruleBefore = (css, at) => {
  const end = css.slice(0, at).trimEnd().length - 1
  if (css[end] !== '}') return null
  let depth = 0, open = end
  for (let k = end; k >= 0; k--) {
    if (css[k] === '}') depth++
    else if (css[k] === '{' && --depth === 0) { open = k; break }
  }
  const prev = Math.max(css.lastIndexOf('}', open - 1), css.lastIndexOf('*/', open - 1) + 1)
  return { selector: css.slice(prev + 1, open).trim(), body: css.slice(open + 1, end) }
}

const declarations = (body) => body.split('\n').map((l) => l.trim()).filter(Boolean)

export function copies() {
  const out = []
  for (const name of readdirSync(THEME).filter((f) => f.endsWith('.css')).sort()) {
    const file = join(THEME, name)
    const css = readFileSync(file, 'utf8')
    let next = '', from = 0, count = 0
    for (const m of css.matchAll(/@media \(prefers-color-scheme: (dark|light)\) \{/g)) {
      const scheme = m[1]
      const end = close(css, m.index + m[0].length - 1)
      const inner = css.slice(m.index + m[0].length, end).replace(/\/\*[\s\S]*?\*\//g, '')
      const selector = inner.slice(0, inner.indexOf('{')).trim()
      const source = ruleBefore(css, m.index)
      const at = `${relative(REPO, file)}:${css.slice(0, m.index).split('\n').length}`
      if (!source || !source.selector.includes(`[data-theme="${scheme}"]`)) throw new Error(`${at}: the rule above this ${scheme} media block does not name [data-theme="${scheme}"]`)
      const lines = declarations(source.body)
      const written = lines.length === 1 && !source.body.includes('\n')
        ? `@media (prefers-color-scheme: ${scheme}) {\n  ${MARK}\n  ${selector} { ${lines[0]} }\n}`
        : `@media (prefers-color-scheme: ${scheme}) {\n  ${MARK}\n  ${selector} {\n${lines.map((l) => `    ${l}`).join('\n')}\n  }\n}`
      next += css.slice(from, m.index) + written
      from = end + 1
      count++
    }
    if (!count) continue
    next += css.slice(from)
    out.push({ file, name, count, stale: next !== css, next })
  }
  return out
}

const all = copies()
const stale = all.filter((c) => c.stale)
const total = all.reduce((n, c) => n + c.count, 0)
if (CHECK) {
  for (const c of stale) console.log(`  packages/theme/${c.name}`)
  if (stale.length) { console.log(`\nscheme copies: ${stale.length} file(s) out of date — run pnpm scheme-copies`); process.exit(1) }
  console.log(`scheme copies: ${total} in ${all.length} files, all current`)
} else {
  for (const c of stale) writeFileSync(c.file, c.next)
  console.log(`scheme copies: ${total} in ${all.length} files, ${stale.length} rewritten`)
}
