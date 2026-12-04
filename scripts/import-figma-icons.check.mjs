#!/usr/bin/env node
// Self-check for `import-figma-icons.mjs --parity`: an export made from the code's own names reads 0 gaps
// and exits 0; one name dropped, one added and one solid dropped are each listed and exit 1.
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'

const here = dirname(fileURLToPath(import.meta.url))
const SRC = join(here, '../packages/icons/src')
const walk = (d, o = []) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p, o) : f.endsWith('.svg') && o.push(f.slice(0, -4)) } return o }
const names = [...new Set(['interface', 'signal'].flatMap((s) => walk(join(SRC, 'kol-icon-set-' + s))))]
const line = names.find((n) => !n.endsWith('-solid') && !names.includes(n + '-solid'))
const solid = names.find((n) => n.endsWith('-solid'))

const run = (list) => {
  const f = join(mkdtempSync(join(tmpdir(), 'icon-parity-')), 'export.txt')
  writeFileSync(f, list.map((n) => n + '=').join('\n'))
  return spawnSync('node', [join(here, 'import-figma-icons.mjs'), '--parity', f], { encoding: 'utf8' })
}

const ok = run(names)
assert.equal(ok.status, 0, ok.stdout)

const bad = run([...names.filter((n) => n !== line && n !== solid), 'zz-not-in-code'])
assert.equal(bad.status, 1)
assert.match(bad.stdout, new RegExp(`in code, not in Figma: 1\\n  ${line}\\n`))
assert.match(bad.stdout, /in Figma, not in code: 1\n {2}zz-not-in-code\n/)
assert.match(bad.stdout, new RegExp(`solid cut on one side only: 1\\n  ${solid} \\(code only\\)`))
console.log(`parity check passed (${names.length} names; dropped ${line} and ${solid})`)
