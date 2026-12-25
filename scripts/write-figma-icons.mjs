#!/usr/bin/env node
/**
 * write-figma-icons.mjs — every icon's Code Connect file, written from the icon set and `figma/masters.json`
 * (plan-2026-12-25-library-code-sync 3.1). No icon file is written by hand.
 *
 * An icon gets a file when it has a drawing in the icon set and a master in the library. An app or brand mark (a
 * drawing in kol-identity) with a master gets an `IconIdentity` file. A master that is a set
 * with a `<name>-solid` drawing beside it gets the `solid` switch. Where a name has both a set and a single
 * master, the set wins.
 *
 *   node scripts/write-figma-icons.mjs           write what differs, list what has no master or no drawing
 *   node scripts/write-figma-icons.mjs --check   write nothing; exit 1 if a file is missing, differs or is extra
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { drawings } from './icon-set.mjs'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(REPO, 'figma/icons')
const CHECK = process.argv.includes('--check')
const END = '.figma.js'

const snapshot = JSON.parse(readFileSync(join(REPO, 'figma/masters.json'), 'utf8'))
const icons = drawings()

const masters = new Map()
for (const m of snapshot.icons) if (!masters.has(m.name) || m.type === 'set') masters.set(m.name, m)

const head = (node) => `// url=https://www.figma.com/design/${snapshot.file}/kol-ds-ui--library?node-id=${node.replace(':', '-')}
// source=packages/icons/src
// component=Icon
import figma from 'figma'
`
const tail = (name) => `  imports: ["import { IconLoader } from \\"@kolkrabbi/kol-component\\""],
  id: '${name}',
}
`
const plain = (name, node) => `${head(node)}
export default {
  example: figma.code\`<IconLoader name="${name}" />\`,
${tail(name)}`
const solid = (name, node) => `${head(node)}
const suffix = figma.selectedInstance.getEnum('solid', { "true": "-solid", "false": "" })

export default {
  example: figma.code\`<IconLoader name="${name}\${suffix}" />\`,
${tail(name)}`

const IDENTITY_SRC = join(REPO, 'node_modules/@kolkrabbi/kol-identity/src/kol-icon-set-identity')
const identity = new Set(existsSync(IDENTITY_SRC) ? readdirSync(IDENTITY_SRC).filter((n) => existsSync(join(IDENTITY_SRC, n, `${n}.svg`))) : [])
const mark = (name, node) => `${head(node).replace('// source=packages/icons/src', '// source=@kolkrabbi/kol-identity').replace('// component=Icon', '// component=IconIdentity')}
export default {
  example: figma.code\`<IconIdentity name="${name}" />\`,
  imports: ["import { IconIdentity } from \\"@kolkrabbi/kol-identity\\""],
  id: '${name}',
}
`

const want = new Map()
const noDrawing = []
for (const [name, m] of masters) {
  if (!icons.has(name) && identity.has(name)) { want.set(name, mark(name, m.node)); continue }
  if (!icons.has(name)) { noDrawing.push(name); continue }
  want.set(name, m.type === 'set' && icons.has(`${name}-solid`) ? solid(name, m.node) : plain(name, m.node))
}

const have = existsSync(OUT) ? readdirSync(OUT).filter((f) => f.endsWith(END)).map((f) => f.slice(0, -END.length)) : []
const extra = have.filter((n) => !want.has(n))
const changed = []
for (const [name, text] of want) {
  const file = join(OUT, name + END)
  if (existsSync(file) && readFileSync(file, 'utf8') === text) continue
  changed.push(name)
  if (!CHECK) writeFileSync(file, text)
}

console.log(`icon files: ${want.size} wanted, ${changed.length} ${CHECK ? 'missing or different' : 'written'}, ${extra.length} extra, ${noDrawing.length} masters without a drawing`)
if (changed.length) console.log(`  ${CHECK ? 'differ' : 'wrote'}: ${changed.join(' ')}`)
if (extra.length) console.log(`  extra (no master or no drawing; move to _local/retired/): ${extra.join(' ')}`)
if (noDrawing.length) console.log(`  master without a drawing: ${noDrawing.join(' ')}`)
if (CHECK && (changed.length || extra.length)) process.exit(1)
