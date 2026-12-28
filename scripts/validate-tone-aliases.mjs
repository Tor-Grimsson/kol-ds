#!/usr/bin/env node
/**
 * validate-tone-aliases.mjs: no `tone="grey"`, no `tone="faint"` and none of their classes (pnpm validate:tone-aliases).
 *
 * `grey` and `faint` were `primary` under other names: a row of grey and primary buttons read as a choice in source and
 * drew as one (plan-2026-12-13-checks-that-see W3). Both names and their classes dropped on 2026-12-28
 * (docs/operations/01-release/04-retirements.md § Dropped), so a use draws nothing now. This keeps them out.
 *
 *   A1  `tone="grey"`, `tone="faint"`, `tone={'grey'}` or `tone: 'grey'` (and faint) in a code file under apps/
 *       or packages/. Write `tone="primary"`.
 *   A2  the classes `kol-tone-grey`, `kol-tone-faint` and `kol-icon-frame-grey` in a code or CSS file there. Write
 *       `kol-tone-primary`.
 *
 * Not read: CHANGELOGs (history).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SKIP = new Set(['node_modules', 'dist', '.vite', 'build'])
const CODE = /\.(m?js|jsx|tsx?|mdx|css)$/
const ALIAS = /\btone\s*(?:=\s*\{?\s*|:\s*)['"](grey|faint)['"]/g
const CLASS = /(?<![\w-])(kol-tone-grey|kol-tone-faint|kol-icon-frame-grey)(?![\w-])/g

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    if (SKIP.has(e) || e.startsWith('.')) continue
    const p = join(dir, e)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (CODE.test(e)) out.push(p)
  }
  return out
}

const errors = []
let files = 0
for (const top of ['apps', 'packages']) {
  for (const f of walk(join(ROOT, top))) {
    files++
    const src = readFileSync(f, 'utf8')
    for (const m of src.matchAll(ALIAS)) {
      const line = src.slice(0, m.index).split('\n').length
      errors.push(`${relative(ROOT, f)}:${line}  tone "${m[1]}" is dropped: write tone="primary" (A1)`)
    }
    for (const m of src.matchAll(CLASS)) {
      const line = src.slice(0, m.index).split('\n').length
      errors.push(`${relative(ROOT, f)}:${line}  class "${m[1]}" is dropped: write kol-tone-primary (A2)`)
    }
  }
}

if (errors.length) {
  console.error(`tone-aliases: ${errors.length} violation(s)\n`)
  for (const e of errors) console.error('  ' + e)
  process.exit(1)
}
console.log(`tone-aliases: clean (${files} files, no tone="grey", tone="faint" or their classes)`)
