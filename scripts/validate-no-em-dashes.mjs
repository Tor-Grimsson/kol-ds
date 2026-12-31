#!/usr/bin/env node
/**
 * validate-no-em-dashes.mjs: no em dash anywhere we write (pnpm validate no-em-dashes).
 *
 * It reads every text file under `apps`, `packages`, `docs`, `scripts` and `tools`, plus the root
 * README and package.json: strings, JSX text and comments in code, every line of everything else. A colon, a comma
 * or two sentences take the dash's place, never a hyphen or an en dash. Regular expressions are skipped, so code can
 * still read the character in people's files.
 *
 * One exemption: the user's own words. A dash inside double quotes passes when the same paragraph names him beside
 * the quote (`user`, `his words`, `his points`, `he said`, `verbatim`), in a markdown doc or a code comment.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from '@babel/parser'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DASH = String.fromCharCode(0x2014)
const ENTITY = /&mdash;|&#8212;|&#x2014;/gi
const ESCAPE = /\\u2014|\\u\{2014\}/i
const ESCAPES = new RegExp(ESCAPE, 'gi')
const TEXT = /\.(jsx?|mjs|cjs|tsx?|mdx?|css|json|html|txt|py|sh|svg|ya?ml)$/
const CODE = /\.(jsx?|mjs|cjs|tsx?)$/
const SKIP = new Set(['node_modules', 'dist', '_local', '.git', '.kol', '.vercel', '.turbo'])
const BUILT = /apps\/vcap\/extension\/options$/
const QUOTE = /"[^"]{1,700}"|\u201c[^\u201d]{1,700}\u201d/g
const HIS = /\b(user(?:'s)?|his words?|his points?|he said|he asked|verbatim)\b/i

const walk = (dir, out = []) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue
    const p = join(dir, e.name)
    if (BUILT.test(p)) continue
    if (e.isDirectory()) walk(p, out)
    else if (e.isFile() && TEXT.test(e.name)) out.push(p)
  }
  return out
}

const files = ['apps', 'packages', 'docs', 'scripts', 'tools']
  .map((top) => join(ROOT, top))
  .filter((dir) => existsSync(dir))
  .flatMap((dir) => walk(dir))
  .concat(['README.md', 'package.json'].map((f) => join(ROOT, f)).filter((f) => existsSync(f)))

const errors = []
let quoted = 0
const hit = (file, line, text) => errors.push(`${relative(ROOT, file)}:${line}  ${text.trim().slice(0, 160)}`)

const prose = (file, block, first, hisCanSpeak) => {
  let text = block.replace(ENTITY, DASH)
  if (!text.includes(DASH)) return
  for (const m of hisCanSpeak ? [...text.matchAll(QUOTE)] : []) {
    const near = text.slice(Math.max(0, m.index - 240), m.index) + ' ' + text.slice(m.index + m[0].length, m.index + m[0].length + 60)
    if (!m[0].includes(DASH) || !HIS.test(near)) continue
    quoted += m[0].split(DASH).length - 1
    text = text.slice(0, m.index) + m[0].replaceAll(DASH, ' ') + text.slice(m.index + m[0].length)
  }
  text.split('\n').forEach((line, i) => { if (line.includes(DASH)) hit(file, first + i, line) })
}

const paragraphs = (file, src) => {
  const vault = file.endsWith('.md')
  let block = [], first = 1
  const lines = src.split('\n')
  lines.forEach((line, i) => {
    if (/^\s*>?\s*$/.test(line)) { if (block.length) prose(file, block.join('\n'), first, vault); block = []; return }
    if (!block.length) first = i + 1
    block.push(line)
  })
  if (block.length) prose(file, block.join('\n'), first, vault)
}

const code = (file, src) => {
  const ast = parse(src, { sourceType: 'module', plugins: ['jsx', 'typescript', 'importAttributes'], errorRecovery: true, allowReturnOutsideFunction: true })
  const visit = (node) => {
    if (!node || typeof node !== 'object') return
    if (Array.isArray(node)) { for (const n of node) visit(n); return }
    if (typeof node.type !== 'string') return
    const text = { StringLiteral: node.value, DirectiveLiteral: node.value, JSXText: node.value, TemplateElement: node.value?.cooked ?? node.value?.raw }[node.type]
    if (typeof text === 'string') {
      if (text.replace(ENTITY, DASH).includes(DASH)) {
        const raw = src.slice(node.start, node.end).split('\n')
        const found = raw.map((part, i) => [part.replace(ENTITY, DASH).replace(ESCAPES, DASH), i]).filter(([part]) => part.includes(DASH))
        for (const [part, i] of found) hit(file, node.loc.start.line + i, part)
      }
    }
    for (const key of Object.keys(node)) {
      if (key === 'loc' || key === 'comments' || key.endsWith('Comments') || key === 'extra') continue
      visit(node[key])
    }
  }
  visit(ast.program)
  let run = null
  const flush = () => { if (run) prose(file, run.text, run.line, true); run = null }
  for (const c of ast.comments) {
    if (c.type === 'CommentLine') {
      if (run && c.loc.start.line === run.last + 1) { run.text += `\n${c.value}`; run.last++ } else { flush(); run = { text: c.value, line: c.loc.start.line, last: c.loc.start.line } }
    } else { flush(); prose(file, c.value, c.loc.start.line, true) }
  }
  flush()
}

for (const file of files) {
  const src = readFileSync(file, 'utf8')
  if (!src.includes(DASH) && src.search(ENTITY) < 0 && !(CODE.test(file) && ESCAPE.test(src))) continue
  if (CODE.test(file)) code(file, src)
  else paragraphs(file, src)
}

if (errors.length) {
  console.error(`no-em-dashes: ${errors.length} violation(s), ${quoted} in his quoted words passed\n${errors.join('\n')}`)
  process.exit(1)
}
console.log(`no-em-dashes: 0 violations (${quoted} in his quoted words passed)`)
