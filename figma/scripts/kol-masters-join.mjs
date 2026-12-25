// Joins the parts returned by kol-masters-snapshot.js and writes figma/masters.json.
// node figma/scripts/kol-masters-join.mjs <session transcript .jsonl, or text files holding one part each>
import { readFileSync, writeFileSync } from 'node:fs'

const found = []
const take = (t) => { if (typeof t === 'string' && t.startsWith('kol-masters part ')) found.push(t) }
for (const file of process.argv.slice(2)) {
  const raw = readFileSync(file, 'utf8')
  if (!file.endsWith('.jsonl')) { take(raw); continue }
  for (const line of raw.split('\n')) {
    if (!line.includes('kol-masters part ')) continue
    const content = JSON.parse(line).message?.content
    for (const block of Array.isArray(content) ? content : []) {
      if (block.type !== 'tool_result') continue
      for (const c of Array.isArray(block.content) ? block.content : [{ text: block.content }]) take(c.text)
    }
  }
}

const parts = {} // the last run wins
let total = 0
let check
for (const t of found) {
  const cut = t.indexOf('\n')
  const [, part, of, json] = t.slice(0, cut).match(/^kol-masters part (\d+) of (\d+) (.*)$/)
  parts[part] = t.slice(cut + 1)
  total = Number(of)
  check = JSON.parse(json)
}
const missing = Array.from({ length: total }, (_, i) => i).filter((i) => !(i in parts))
if (!total || missing.length) throw new Error(`parts missing: ${total ? missing.join(', ') : 'all'}`)

const rows = Array.from({ length: total }, (_, i) => parts[i]).join('').trimEnd().split('\n')
const split = rows.indexOf('icons')
const KIND = { T: 'TEXT', B: 'BOOLEAN', I: 'INSTANCE_SWAP', L: 'SLOT' }
const TYPE = { S: 'set', C: 'component' }
const codepoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0)
const masters = rows.slice(0, split).map((row) => {
  const [name, node, type, page, section, variants, instances, props] = JSON.parse(row)
  return {
    name, node, type: TYPE[type], page, section,
    published: !/^[_.]/.test(name),
    properties: props.map(([n, v]) => Array.isArray(v) ? { name: n, type: 'VARIANT', values: v } : { name: n, type: KIND[v] || v }),
    variants, instances,
  }
}).sort((a, b) => codepoint(a.page, b.page) || codepoint(a.name, b.name) || codepoint(a.node, b.node))
const icons = rows.slice(split + 1).map((row) => {
  const [, type, node, name] = row.match(/^([SC])(\S+) (.*)$/)
  return { name, node, type: TYPE[type] }
}).sort((a, b) => codepoint(a.name, b.name) || codepoint(a.node, b.node))
if (masters.length !== check.masters || icons.length !== check.icons) throw new Error('the parts come from different runs')

const list = (items) => items.map((i) => '    ' + JSON.stringify(i)).join(',\n')
const note = 'instances counts what was placed by hand on the library and screens pages: on the page, in another master, or in a slot. '
  + "Left out: showcase page frames, the samples in a master's own doc frame, and copies carried inside another instance. What a slot holds by default counts once per instance, so high counts run high; 0 means nowhere."
writeFileSync(new URL('../masters.json', import.meta.url), `{
  "file": "pkH8n7uJB7rIZltD92GtFk",
  "read": ${JSON.stringify(new Date().toLocaleDateString('sv'))},
  "note": ${JSON.stringify(note)},
  "masters": [
${list(masters)}
  ],
  "icons": [
${list(icons)}
  ]
}
`)
console.log(`${masters.length} masters, ${icons.length} icons`)
