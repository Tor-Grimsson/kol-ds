#!/usr/bin/env node
/**
 * validate-rail-width.mjs: a rail opens at 380 at most (pnpm validate:rail-width).
 *
 * plan-2026-12-25-chess-second-pass 3.4, his ruling 2026-12-26: a rail opens at `--kol-rail-w-app` (380) at most,
 * and anything that needs more room is a window. The database viewer stood on a Rail 1120 wide, the terminal on
 * one 576 and 1024 wide, the table's record view on one 50vw wide; all three are windows now.
 *
 * It fails on:
 *   a rail width token in kol-theme (`--kol-rail-w-*`, `--kol-*-rail-*w`) set over 380px
 *   a `<Rail … width=…>` in packages or apps whose width is a px figure over 380, or a vw or % figure
 *
 * A rail the user drags wider is their own choice and is not read (`RailResize`, `resizable`). A phone's rail fills
 * the screen by the phone rule and is not read either. A bottom or top rail's `height` is not a width.
 *
 *   node scripts/validate-rail-width.mjs               the gate: exit 1 on a rail that opens wider than 380
 *   node scripts/validate-rail-width.mjs --self-check  proves a wide token and a wide Rail are caught (no file is written)
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const MAX = 380
const SKIP = new Set(['node_modules', 'dist', '.vite', '_local'])

const walk = (dir, ext, out = []) => {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue
    const at = join(dir, name)
    if (statSync(at).isDirectory()) walk(at, ext, out)
    else if (ext.some((e) => name.endsWith(e))) out.push(at)
  }
  return out
}

export function wideTokens(css) {
  const found = []
  for (const m of css.matchAll(/(--kol-(?:rail-w-[\w-]+|[\w-]*rail[\w-]*-w))\s*:\s*(\d+(?:\.\d+)?)px/g)) {
    if (Number(m[2]) > MAX) found.push(`${m[1]}: ${m[2]}px`)
  }
  return found
}

export function wideRails(jsx) {
  const found = []
  for (const m of jsx.matchAll(/<Rail\b[^>]*?\bwidth=(?:"([^"]+)"|\{([^}]+)\})/gs)) {
    const value = m[1] ?? m[2]
    const px = [...value.matchAll(/(\d+(?:\.\d+)?)(?:px)?(?![\w%])/g)].map((n) => Number(n[1]))
    if (/\d(?:vw|%)/.test(value) || px.some((n) => n > MAX)) found.push(`<Rail width=${value.trim()}>`)
  }
  return found
}

if (process.argv.includes('--self-check')) {
  const ok = wideTokens('--kol-rail-w-app: 448px;').length === 1 && wideTokens('--kol-rail-w-app: 380px;').length === 0
    && wideRails('<Rail side="right" width="50vw">').length === 1 && wideRails('<Rail width={1120}>').length === 1 && wideRails('<Rail width="320px">').length === 0
  console.log(ok ? 'rail-width self-check: a wide token and a wide Rail are caught' : 'rail-width self-check FAILED')
  process.exit(ok ? 0 : 1)
}

const fails = []
for (const file of walk(join(ROOT, 'packages/theme'), ['.css'])) for (const hit of wideTokens(readFileSync(file, 'utf8'))) fails.push(`${relative(ROOT, file)}: ${hit}`)
for (const root of ['packages', 'apps']) for (const file of walk(join(ROOT, root), ['.jsx'])) for (const hit of wideRails(readFileSync(file, 'utf8'))) fails.push(`${relative(ROOT, file)}: ${hit}`)

if (fails.length) {
  console.error(`rail-width: ${fails.length} rail${fails.length === 1 ? '' : 's'} open wider than ${MAX}. A rail opens at ${MAX} at most; what needs more room is a window.`)
  for (const f of fails) console.error(`  ${f}`)
  process.exit(1)
}
console.log(`rail-width: no rail opens wider than ${MAX}`)
