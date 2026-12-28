#!/usr/bin/env node
/**
 * validate-no-middots.mjs: no middot in the prose we write (pnpm validate no-middots).
 *
 * It reads the docs vault under `docs`, the showcase's content pages and every package's README and CHANGELOG. A
 * sentence, a comma or a real list takes the middot's place. Fenced code and code spans are skipped: a bucket's name
 * or a label shown there is data, not prose.
 *
 * One exemption, as in validate-no-em-dashes.mjs: the user's own words. A middot inside double quotes passes when the
 * same paragraph names him beside the quote (`user`, `his words`, `his points`, `he said`, `verbatim`).
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DOT = String.fromCharCode(0xb7)
const ENTITY = /&middot;|&#183;|&#xb7;/gi
const TEXT = /\.mdx?$/
const SKIP = new Set(['node_modules', 'dist', '_local', '.git', '.kol', '.vercel', '.turbo'])
const QUOTE = /"[^"]{1,700}"|\u201c[^\u201d]{1,700}\u201d/g
const HIS = /\b(user(?:'s)?|his words?|his points?|he said|he asked|verbatim)\b/i

const walk = (dir, out = []) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue
    const p = join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (e.isFile() && TEXT.test(e.name)) out.push(p)
  }
  return out
}

const files = ['docs', 'apps/showcase/src/content']
  .map((top) => join(ROOT, top))
  .filter((dir) => existsSync(dir))
  .flatMap((dir) => walk(dir))
  .concat(readdirSync(join(ROOT, 'packages')).flatMap((p) => ['README.md', 'CHANGELOG.md'].map((f) => join(ROOT, 'packages', p, f))).filter((f) => existsSync(f)))

const errors = []
let quoted = 0

const prose = (file, block, first) => {
  let text = block.replace(/(`+)[^`\n]+\1/g, (m) => m.replaceAll(DOT, ' ')).replace(ENTITY, DOT)
  if (!text.includes(DOT)) return
  for (const m of [...text.matchAll(QUOTE)]) {
    const near = text.slice(Math.max(0, m.index - 240), m.index) + ' ' + text.slice(m.index + m[0].length, m.index + m[0].length + 60)
    if (!m[0].includes(DOT) || !HIS.test(near)) continue
    quoted += m[0].split(DOT).length - 1
    text = text.slice(0, m.index) + m[0].replaceAll(DOT, ' ') + text.slice(m.index + m[0].length)
  }
  text.split('\n').forEach((line, i) => { if (line.includes(DOT)) errors.push(`${relative(ROOT, file)}:${first + i}  ${line.trim().slice(0, 160)}`) })
}

for (const file of files) {
  const src = readFileSync(file, 'utf8')
  if (!src.includes(DOT) && src.search(ENTITY) < 0) continue
  let block = [], first = 1, fence = null
  const flush = () => { if (block.length) prose(file, block.join('\n'), first); block = [] }
  src.split('\n').forEach((line, i) => {
    const mark = line.match(/^\s*(?:>\s*)?(`{3,}|~{3,})/)?.[1]
    if (fence) { if (mark && mark[0] === fence[0] && mark.length >= fence.length) fence = null; return }
    if (mark) { flush(); fence = mark; return }
    if (/^\s*>?\s*$/.test(line)) { flush(); return }
    if (!block.length) first = i + 1
    block.push(line)
  })
  flush()
}

if (errors.length) {
  console.error(`no-middots: ${errors.length} violation(s), ${quoted} in his quoted words passed\n${errors.join('\n')}`)
  process.exitCode = 1
} else console.log(`no-middots: 0 violations (${quoted} in his quoted words passed)`)
