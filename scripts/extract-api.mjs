#!/usr/bin/env node
/**
 * extract-api — generates the component API tables from SOURCE via
 * react-docgen, killing the last hand-authored drift surface
 * (component-docs.js api arrays were maintained by hand).
 *
 * Emits showcase/src/usage/api-tables.json:
 *   { ComponentName: [ { prop, type, def, desc } ] }
 *
 * The showcase merges these with DOC_DATA's authored rows — authored
 * descriptions win (docgen only sees per-prop JSDoc, which most KOL
 * components don't carry), generated rows win on existence + defaults.
 */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse, builtinResolvers, defaultHandlers } from 'react-docgen'

const resolver = new builtinResolvers.FindAllDefinitionsResolver()

function destructuredPropsHandler(documentation, componentDefinition) {
  let fn = componentDefinition
  if (fn.isCallExpression?.()) fn = fn.get('arguments')[0]
  if (fn?.isVariableDeclarator?.()) fn = fn.get('init')
  const param = fn?.get?.('params')?.[0]
  if (!param) return
  const pattern = param.isAssignmentPattern() ? param.get('left') : param
  if (!pattern.isObjectPattern()) return
  for (const prop of pattern.get('properties')) {
    if (!prop.isObjectProperty()) continue
    const key = prop.get('key')
    const name = key.isIdentifier() ? key.node.name : key.isStringLiteral() ? key.node.value : null
    if (name) { const d = documentation.getPropDescriptor(name); d.required ??= false }
  }
}
const handlers = [...defaultHandlers, destructuredPropsHandler]

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')

function parseExports(indexPath) {
  const out = []
  if (!existsSync(indexPath)) return out
  const txt = readFileSync(indexPath, 'utf8')
  for (const m of txt.matchAll(/export \{ ([^}]*) \} from '(\.\/[^']+)'/g)) {
    for (const raw of m[1].split(',')) {
      const name = raw.replace(/default as /, '').trim()
      if (/^[A-Z]\w+$/.test(name)) out.push({ name, src: m[2] })
    }
  }
  return out
}

const typeOf = (p) =>
  p.tsType?.raw ?? p.tsType?.name ?? p.flowType?.name ?? p.type?.name ?? '—'

const tables = {}
const sources = {}
let filesParsed = 0, failed = []

const NON_UI = new Set(['media-client', 'scrape', 'theme'])
const roots = readdirSync(join(REPO, 'packages'), { withFileTypes: true })
  .filter((d) => d.isDirectory() && !NON_UI.has(d.name))
  .map((d) => ({
    pkg: d.name,
    index: join(REPO, 'packages', d.name, 'src/index.js'),
    base: join(REPO, 'packages', d.name, 'src'),
  }))
  .filter((r) => existsSync(r.index))
roots.push({ pkg: 'showcase', index: join(REPO, 'showcase/src/specimen/index.js'), base: join(REPO, 'showcase/src/specimen') })
for (const { index, base } of roots) {
  const byFile = new Map()
  for (const e of parseExports(index)) {
    if (!byFile.has(e.src)) byFile.set(e.src, [])
    byFile.get(e.src).push(e.name)
  }
  for (const [src, names] of byFile) {
    const abs = join(base, src)
    if (!existsSync(abs)) continue
    for (const n of names) sources[n] ??= abs.replace(`${REPO}/`, '')
    let docs
    try {
      docs = parse(readFileSync(abs, 'utf8'), { filename: abs, resolver, handlers })
      filesParsed++
    } catch (err) {
      failed.push(`${src}: ${err.message.split('\n')[0]}`)
      continue
    }
    const named = new Set(docs.filter((d) => names.includes(d.displayName) && d.props).map((d) => d.displayName))
    for (const doc of docs) {
      const name =
        names.includes(doc.displayName) ? doc.displayName
        : [names.length === 1 ? names[0] : names[docs.indexOf(doc)]].find((n) => n && !named.has(n)) ?? null
      if (!name || !doc.props) continue
      tables[name] ??= Object.entries(doc.props).map(([prop, p]) => ({
        prop,
        type: typeOf(p),
        def: p.defaultValue?.value ?? '—',
        desc: (p.description || '').trim(),
      }))
    }
  }
}

const out = join(REPO, 'showcase/src/usage/api-tables.json')
writeFileSync(out, JSON.stringify(tables, null, 2) + '\n')
const srcOut = join(REPO, 'showcase/src/usage/component-sources.json')
writeFileSync(srcOut, JSON.stringify(sources, null, 2) + '\n')
console.log(`api-tables: ${Object.keys(tables).length} components from ${filesParsed} files → ${out}`)
console.log(`sources: ${Object.keys(sources).length} components → ${srcOut}`)
if (failed.length) {
  console.log(`\nunparsable (${failed.length}):`)
  for (const f of failed) console.log('  · ' + f)
}
