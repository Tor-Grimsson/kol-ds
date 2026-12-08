#!/usr/bin/env node
/**
 * validate-step-word.mjs — one word for a step of a scale (pnpm validate:step-word).
 *
 * The law (user, 2026-12-08: *"Ive raised this before, I hate when we dont agree on words and what
 * they mean."*). A position on a scale (a control's size, an ink, a corner) is a STEP. The other
 * word for it came in with one plan, spread to 171 files and meant two things; it was renamed in
 * one pass (the rename plan of 2026-12-08) and this gate keeps it out.
 *
 * THE RULE
 *
 *   S1  The word does not appear in code, comments or the living docs: packages, scripts,
 *       showcase/src, apps and docs/documentation. History keeps it (CHANGELOG.md, docs/operations,
 *       .kol), and so do fixtures. The four retiring aliases (`--kol-` + word + `-xs|sm|md|lg`) pass
 *       while they are on the retirement ledger.
 *
 * `--self-test` proves the pattern: red on the word, clean on words that only contain it.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const W = ['r', 'u', 'n', 'g'].join('') /* spelled apart so this file passes its own gate */
const ALIAS = new RegExp(`--kol-${W}-(xs|sm|md|lg)\\b`, 'g')
/* the word alone, in a compound (`same` + Word), or in a constant; never inside another word */
const HIT = new RegExp(`(?<![A-Za-z\\u00c0-\\u00ff])${W}s?(?![a-z])|(?<![A-Z])R${W.slice(1)}s?(?![a-z])|(?<![A-Za-z])${W.toUpperCase()}S?(?![A-Za-z])`)
const bad = (line) => HIT.test(line.replace(ALIAS, ''))

if (process.argv.includes('--self-test')) {
  const red = [`a ${W} of the ladder`, `const same${W[0].toUpperCase()}${W.slice(1)} = 1`, `${W.toUpperCase()}_CLASSES`, `--kol-btn-${W}`, `three ${W}s`]
  const clean = [`--kol-${W}-xs: var(--kol-size-xs);`, `d${W}i`, `K${W} Thep`, `g${W}e`, `Ände${W}`]
  const fail = [...red.filter((l) => !bad(l)).map((l) => `not caught: ${l}`), ...clean.filter(bad).map((l) => `false alarm: ${l}`)]
  console.log(fail.length ? fail.join('\n') : `step-word self-test: ${red.length} red, ${clean.length} clean`)
  process.exit(fail.length ? 1 : 0)
}

const EXT = /\.(css|jsx?|mjs|tsx?|mdx?|html)$/
function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    if (e === 'node_modules' || e === 'dist' || e === 'fixture' || e === 'CHANGELOG.md' || e.startsWith('.')) continue
    const p = join(dir, e)
    const st = statSync(p)
    if (st.isDirectory()) walk(p, out)
    else if (EXT.test(e)) out.push(p)
  }
  return out
}
const errors = []
const files = ['packages', 'scripts', 'showcase/src', 'apps', 'docs/documentation'].flatMap((d) => walk(join(ROOT, d)))
for (const f of files) readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
  if (bad(line)) errors.push(`  S1  ${relative(ROOT, f)}:${i + 1}  ${line.trim().slice(0, 110)}`)
})
if (errors.length) { console.log(`step-word: ${errors.length} violation(s)\n${errors.join('\n')}\n  Say "step". The size tokens are --kol-size-*.`); process.exit(1) }
console.log(`step-word: clean (${files.length} files)`)
