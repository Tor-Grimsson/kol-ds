#!/usr/bin/env node
/**
 * validate-figma-sync.mjs: the code, the Figma library and Code Connect name the same parts
 * (plan-2026-12-25-library-code-sync 4.1).
 *
 * It reruns `extract-figma-sync.mjs`, so the table is fresh, then fails on:
 *   a code export with no verdict in `figma/sync-verdicts.json` (a new part: give it a master, or `no-drawing`)
 *   a part ruled `keep` with no master in `figma/masters.json`
 *   a master with no code part, unless `figma/masters-owed.json` names it: it waits in the library until he starts Figma work
 *   a drawn part with no linked Code Connect file
 *   an icon in the icon set with no master (unless `figma/masters-owed.json` names it), or an icon master with no drawing
 *   an icon file that `write-figma-icons.mjs` would write differently
 *
 * The library side is `figma/masters.json`, the snapshot the Figma agent retakes after it adds, renames or trashes a
 * master. Nothing here calls Figma.
 *
 *   node scripts/validate-figma-sync.mjs
 */
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const HERE = dirname(fileURLToPath(import.meta.url))
const REPO = join(HERE, '..')
const run = (file, args = []) => spawnSync(process.execPath, [join(HERE, file), ...args], { encoding: 'utf8' })

const extract = run('extract-figma-sync.mjs')
if (extract.status !== 0) {
  console.error(`figma-sync: the table could not be built\n${extract.stdout}${extract.stderr}`)
  process.exit(1)
}

const sync = JSON.parse(readFileSync(join(REPO, 'scripts/data/usage/figma-sync.json'), 'utf8'))
const verdicts = JSON.parse(readFileSync(join(REPO, 'figma/sync-verdicts.json'), 'utf8'))
const owed = JSON.parse(readFileSync(join(REPO, 'figma/masters-owed.json'), 'utf8'))
const verdictOf = (id) => verdicts[id]?.verdict

const found = []
const add = (what, names) => { if (names.length) found.push([what, names]) }

add('code export with no verdict (draw it, or rule it no-drawing)', sync.parts.filter((p) => !verdictOf(p.id)).map((p) => p.id))
add('verdict that is not keep or no-drawing (finish the merge or the retirement)', sync.parts.filter((p) => ['merge', 'retire'].includes(verdictOf(p.id))).map((p) => p.id))
add('kept part with no master', sync.parts.filter((p) => verdictOf(p.id) === 'keep' && !p.master).map((p) => p.id))
add('master with no code part', sync.mastersWithoutCode.map((m) => m.name).filter((name) => !owed.includes(name)))
add('drawn part with no linked Code Connect file', sync.parts.filter((p) => p.master && !p.file?.linked).map((p) => p.id))
add('icon with no master (a `-solid` drawing counts under its base icon\'s set)', sync.icons.filter((i) => !i.master && !owed.includes(i.name)).map((i) => i.name))
add('icon master with no drawing in the icon set', sync.iconMastersWithoutCode.map((m) => m.name))

const icons = run('write-figma-icons.mjs', ['--check'])
if (icons.status !== 0) found.push(['icon Code Connect files differ from the generator (run pnpm figma:icons)', [icons.stdout.split('\n')[0]]])

const total = found.reduce((n, [, names]) => n + names.length, 0)
if (!total) {
  console.log(`figma-sync: ${sync.counts.parts} parts, ${sync.parts.filter((p) => p.master).length} drawn and linked, 0 violations`)
  process.exit(0)
}
for (const [what, names] of found) console.error(`  ${what}: ${names.length}\n    ${names.join(' ')}`)
console.error(`figma-sync: ${total} violations`)
process.exit(1)
