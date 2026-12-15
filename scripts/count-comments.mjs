/**
 * count-comments.mjs — every comment in the packages, scripts, showcase and apps, sorted by the kinds in
 * docs/operations/11-development-rules/01-no-comments.md.
 *
 *   node scripts/count-comments.mjs                 totals per package, list to --out
 *   node scripts/count-comments.mjs --out <dir>     write comments.json and comments.md there
 *   node scripts/count-comments.mjs --strip         remove every comment of a not-allowed kind
 *   node scripts/count-comments.mjs --check         exit 1 when one is left (pnpm validate:comments)
 */
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs'
import { join, dirname, relative, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from '@babel/parser'
import postcss from 'postcss'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const STRIP = args.includes('--strip')
const CHECK = args.includes('--check')
const OUT = args.includes('--out') ? args[args.indexOf('--out') + 1] : null
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1] : null

const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.turbo', 'coverage'])
const EXTS = new Set(['.js', '.jsx', '.mjs', '.ts', '.tsx', '.css'])

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name) || name.startsWith('.')) continue
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walk(p, out)
    else if (EXTS.has(extname(name))) out.push(p)
  }
  return out
}

const APPS = readdirSync(join(REPO, 'apps')).map((a) => join(REPO, 'apps', a, 'src')).filter((d) => { try { return statSync(d).isDirectory() } catch { return false } })
const files = [...walk(join(REPO, 'packages')), ...walk(join(REPO, 'scripts')), ...walk(join(REPO, 'showcase/src')), ...APPS.flatMap((d) => walk(d))]
  .filter((f) => !ONLY || relative(REPO, f).startsWith(ONLY))

const pkgOf = (rel) => (rel.startsWith('scripts/') ? 'scripts' : rel.startsWith('showcase/') ? 'showcase' : rel.startsWith('apps/') ? `apps/${rel.split('/')[1]}` : rel.split('/')[1])

function kindOf(text, { css, topLevelDoc }) {
  const t = text.trim()
  if (/licen[cs]e|copyright|SPDX-|©/i.test(t)) return 'licence'
  if (/^\s*(eslint-|prettier-ignore|@ts-|istanbul |c8 |@vite-ignore|webpack[A-Z]|stylelint-|#__PURE__|@__PURE__)/.test(t)) return 'switch'
  if (/^[a-z][a-z-]*-ok:/.test(t)) return 'switch'
  if (/@deprecated\b/.test(t) || (css && /^alias$/.test(t)) || /^GENERATED\b/.test(t)) return 'machine'
  if (topLevelDoc) return 'api'
  return 'not-allowed'
}

const all = []
for (const file of files) {
  const rel = relative(REPO, file)
  const src = readFileSync(file, 'utf8')
  const css = file.endsWith('.css')
  const found = []
  if (css) {
    let root
    try { root = postcss.parse(src, { from: file }) } catch (e) { console.error(`parse failed: ${rel}: ${e.message}`); continue }
    root.walkComments((c) => {
      const start = c.source.start.offset
      const end = c.source.end.offset
      found.push({ start, end, text: c.text, kind: kindOf(c.text, { css: true }) })
    })
  } else {
    let ast
    try {
      ast = parse(src, { sourceType: 'module', plugins: ['jsx', 'typescript', 'importAttributes'], errorRecovery: true, allowReturnOutsideFunction: true, allowImportExportEverywhere: true })
    } catch (e) { console.error(`parse failed: ${rel}: ${e.message}`); continue }
    const jsxEmpty = []
    const visit = (n) => {
      if (!n || typeof n.type !== 'string') return
      if (n.type === 'JSXExpressionContainer' && n.expression?.type === 'JSXEmptyExpression') jsxEmpty.push([n.start, n.end])
      for (const k in n) {
        if (k === 'loc' || k === 'leadingComments' || k === 'trailingComments' || k === 'innerComments') continue
        const v = n[k]
        if (Array.isArray(v)) v.forEach(visit)
        else if (v && typeof v.type === 'string') visit(v)
      }
    }
    visit(ast.program)
    for (const c of ast.comments) {
      const lineStart = src.lastIndexOf('\n', c.start - 1) + 1
      const atColumn0 = c.start === lineStart
      const topLevelDoc = c.type === 'CommentBlock' && c.value.startsWith('*') && atColumn0
      const box = jsxEmpty.find(([a, b]) => a < c.start && c.end < b)
      found.push({ start: c.start, end: c.end, box, text: c.value.replace(/^\*/, ''), kind: kindOf(c.value.replace(/^\*/, ''), { css: false, topLevelDoc }) })
    }
  }
  for (const c of found) {
    const line = src.slice(0, c.start).split('\n').length
    const lines = src.slice(c.start, c.end).split('\n').length
    all.push({ file: rel, pkg: pkgOf(rel), line, lines, kind: c.kind, text: c.text.trim().replace(/\s+/g, ' ').slice(0, 160), start: c.start, end: c.end })
  }
  if (STRIP) {
    const cut = found.filter((c) => c.kind === 'not-allowed').sort((a, b) => b.start - a.start)
    if (!cut.length) continue
    let s = src
    const boxesCut = new Set()
    for (const c of cut) {
      if (c.box && boxesCut.has(c.box)) continue
      if (c.box) boxesCut.add(c.box)
      let a = c.start
      let b = c.end
      if (c.box) {
        const others = found.filter((o) => o !== c && o.box === c.box && o.kind !== 'not-allowed')
        if (!others.length) { a = c.box[0]; b = c.box[1] }
      }
      const lineStart = s.lastIndexOf('\n', a - 1) + 1
      const nl = s.indexOf('\n', b)
      const lineEnd = nl === -1 ? s.length : nl
      const before = s.slice(lineStart, a)
      const after = s.slice(b, lineEnd)
      if (/^\s*$/.test(before) && /^\s*$/.test(after)) s = s.slice(0, lineStart) + s.slice(nl === -1 ? s.length : nl + 1)
      else if (/^\s*$/.test(after)) s = s.slice(0, a).replace(/[ \t]+$/, '') + s.slice(b)
      else if (/^\s*$/.test(before)) s = s.slice(0, a) + s.slice(b).replace(/^[ \t]+/, '')
      else s = s.slice(0, a) + " " + s.slice(b)
    }
    s = s.replace(/\n{3,}/g, '\n\n')
    writeFileSync(file, s)
  }
}

const totals = {}
for (const c of all) {
  const t = (totals[c.pkg] ??= { comments: 0, lines: 0, 'not-allowed': 0, 'not-allowed lines': 0 })
  t.comments++
  t.lines += c.lines
  t[c.kind] = (t[c.kind] ?? 0) + 1
  if (c.kind === 'not-allowed') t['not-allowed lines'] += c.lines
}
const bad = all.filter((c) => c.kind === 'not-allowed')

if (OUT) {
  mkdirSync(OUT, { recursive: true })
  writeFileSync(join(OUT, 'comments.json'), JSON.stringify({ totals, comments: all.map(({ start, end, ...c }) => c) }, null, 1) + '\n')
  const md = ['| package | comments | lines | not allowed | not-allowed lines | api | machine | switch | licence |', '|---|---|---|---|---|---|---|---|---|',
    ...Object.entries(totals).sort((a, b) => b[1].lines - a[1].lines).map(([p, t]) => `| ${p} | ${t.comments} | ${t.lines} | ${t['not-allowed']} | ${t['not-allowed lines']} | ${t.api ?? 0} | ${t.machine ?? 0} | ${t.switch ?? 0} | ${t.licence ?? 0} |`)]
  writeFileSync(join(OUT, 'comments.md'), md.join('\n') + '\n')
}

if (CHECK) {
  if (bad.length) {
    for (const c of bad.slice(0, 40)) console.log(`  ${c.file}:${c.line}  ${c.text.slice(0, 100)}`)
    console.log(`\ncomments: ${bad.length} outside the allowed kinds — say it with a name, a smaller piece, a check or a doc (docs/operations/11-development-rules/01-no-comments.md)`)
    process.exit(1)
  }
  console.log(`comments: 0 outside the allowed kinds (${all.length} allowed)`)
} else {
  const sum = (k) => Object.values(totals).reduce((n, t) => n + (t[k] ?? 0), 0)
  console.log(`comments: ${sum('comments')} (${sum('lines')} lines), not allowed ${sum('not-allowed')} (${sum('not-allowed lines')} lines)${STRIP ? ' — before strip' : ''}`)
}
