#!/usr/bin/env node
/**
 * validate-all.mjs: every gate, one command, one number (pnpm validate).
 *
 * `pnpm validate` runs every gate at once, one per core. `pnpm validate <gate> <gate>` runs
 * only those. A clean full run is remembered against the state of the tree, so a second run
 * with nothing changed answers at once (a release publishes eight packages and each asks);
 * `--force` runs them again.
 *
 * Runs all validators to completion rather than stopping at the first failure,
 * because the point is the scoreboard: which laws hold, which have drifted, and
 * by how much. Exits non-zero if any gate fails, so CI can use it too.
 *
 * `pnpm build` deliberately does NOT run this yet: width and rails currently
 * fail, and wiring a red gate into the deploy path would just break Vercel.
 * They join the build in phase 3 of the recovery plan, once the counts are 0.
 */
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { cpus } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))

const GATES = [
  ['syntax', 'validate-syntax.mjs'],
  ['roster', 'validate-roster.mjs'],
  ['preview-files', 'validate-preview-files.mjs'],
  ['placements', 'validate-placements.mjs'],
  ['relative-imports', 'validate-relative-imports.mjs'],
  ['taxonomy', 'validate-taxonomy.mjs'],
  ['groups', 'validate-groups.mjs'],
  ['width', 'validate-width.mjs'],
  ['rails', 'validate-rails.mjs'],
  ['references', 'validate-references.mjs'],
  ['reachable', 'validate-reachable.mjs'],
  ['vault-links', 'validate-vault-links.mjs'],
  ['headings', 'validate-headings.mjs'],
  ['chrome', 'validate-chrome.mjs'],
  ['metadata', 'validate-metadata.mjs'],
  ['fences', 'validate-fences.mjs'],
  ['chapters', 'validate-chapters.mjs'],
  ['tags', 'validate-tags.mjs'],
  ['retirements', 'validate-retirements.mjs'],
  ['theme-unused', 'scan-theme-unused.mjs'],
  ['shadows', 'validate-shadows.mjs'],
  ['icon-cuts', 'extract-icon-cuts.mjs'],
  ['icon-tags', 'validate-icon-tags.mjs'],
  ['motion', 'validate-motion.mjs'],
  ['props', 'validate-props.mjs'],
  ['dd-trigger', 'validate-dd-trigger.mjs'],
  ['skin-geometry', 'validate-skin-geometry.mjs'],
  ['colour-roles', 'validate-colour-roles.mjs'],
  ['scheme-copies', 'generate-scheme-copies.mjs'],
  ['system', 'extract-system.mjs'],
  ['families', 'extract-families.mjs'],
  ['styles', 'extract-styles.mjs'],
  ['icon-ink', 'validate-icon-ink.mjs'],
  ['step-word', 'validate-step-word.mjs'],
  ['icon-duplicates', 'validate-icon-duplicates.mjs'],
  ['icon-fills', 'validate-icon-fills.mjs'],
  ['native-title', 'validate-native-title.mjs'],
  ['no-em-dashes', 'validate-no-em-dashes.mjs'],
  ['no-middots', 'validate-no-middots.mjs'],
  ['variants', 'validate-variants.mjs'],
  ['control-type', 'validate-control-type.mjs'],
  ['mobile-size', 'validate-mobile-size.mjs'],
  ['views', 'validate-views.mjs'],
  ['helper-text', 'validate-helper-text.mjs'],
  ['public', 'validate-public.mjs'],
  ['figma-sync', 'validate-figma-sync.mjs'],
  ['rail-width', 'validate-rail-width.mjs'],
  ['core-imports', 'validate-core-imports.mjs'],
  ['mirrors', 'validate-mirrors.mjs'],
  ['tone-aliases', 'validate-tone-aliases.mjs'],
  ['comments', 'count-comments.mjs'],
  ['app-pages', 'validate-app-pages.mjs'],
  ['app-head', 'validate-app-head.mjs'],
  ['folio-parts', '../packages/folio/src/parts.check.mjs'],
  ['resizable', '../packages/component/src/utilities/resizable.check.mjs'],
]

const ARGS = { 'validate-colour-roles.mjs': ['--check'], 'extract-system.mjs': ['--check'], 'extract-families.mjs': ['--check'], 'extract-styles.mjs': ['--check'], 'validate-retirements.mjs': ['--check'], 'extract-icon-cuts.mjs': ['--check'], 'validate-props.mjs': ['--check'], 'validate-dd-trigger.mjs': ['--check'], 'validate-skin-geometry.mjs': ['--check'], 'count-comments.mjs': ['--check'], 'scan-theme-unused.mjs': ['--check'], 'validate-shadows.mjs': ['--check'], 'generate-scheme-copies.mjs': ['--check'] }

const ROOT = join(HERE, '..')
const STAMP = join(ROOT, 'node_modules/.cache/kol-validate.json')
const SKIP = new Set(['node_modules', 'dist', '_local', '.git', '.vercel', '.turbo'])
const force = process.argv.includes('--force')
const named = process.argv.slice(2).filter((a) => !a.startsWith('--'))
const unknown = named.filter((n) => !GATES.some(([g]) => g === n))
if (unknown.length) { console.error(`no gate named ${unknown.join(', ')}`); process.exit(2) }
const run = named.length ? GATES.filter(([g]) => named.includes(g)) : GATES

function tree() {
  const hash = createHash('sha1')
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true }).sort((x, y) => (x.name < y.name ? -1 : 1))) {
      if (SKIP.has(e.name)) continue
      const full = join(dir, e.name)
      if (e.isDirectory()) walk(full)
      else if (e.isFile()) { const st = statSync(full); hash.update(`${full}:${st.size}:${st.mtimeMs}\n`) }
    }
  }
  for (const top of ['packages', 'apps', 'docs', 'scripts', 'figma', 'tools', 'lobby', 'package.json']) {
    const full = join(ROOT, top)
    if (!existsSync(full)) continue
    if (statSync(full).isDirectory()) walk(full); else hash.update(`${full}:${statSync(full).mtimeMs}\n`)
  }
  return hash.digest('hex')
}

const before = tree()
if (!force && !named.length && existsSync(STAMP)) {
  const last = JSON.parse(readFileSync(STAMP, 'utf8'))
  if (last.tree === before && last.gates === GATES.length) {
    console.log(`\n  all ${GATES.length} gates clean (nothing changed since the clean run at ${last.at}; --force runs them again)\n`)
    process.exit(0)
  }
}

const one = ([name, file]) => new Promise((done) => {
  const child = spawn(process.execPath, [join(HERE, file), ...(ARGS[file] ?? [])])
  let out = ''
  child.stdout.on('data', (d) => { out += d })
  child.stderr.on('data', (d) => { out += d })
  child.on('close', (status) => done({ name, ok: status === 0, count: Number(out.match(/:\s*(\d+)\s+(violation|file)/)?.[1] ?? 0), out: out.trimEnd() }))
})
const results = new Array(run.length)
let next = 0
await Promise.all(Array.from({ length: Math.min(cpus().length, run.length) }, async () => {
  while (next < run.length) { const i = next++; results[i] = await one(run[i]) }
}))

for (const r of results) {
  if (r.ok) continue
  console.error(`\n── ${r.name} ${'─'.repeat(Math.max(0, 60 - r.name.length))}`)
  console.error(r.out)
}

const width = Math.max(...results.map((r) => r.name.length))
const failed = results.filter((r) => !r.ok)
const total = failed.reduce((n, r) => n + r.count, 0)

console.log('\n  gate' + ' '.repeat(width - 2) + 'result')
console.log('  ' + '─'.repeat(width + 14))
for (const r of results) {
  const pad = ' '.repeat(width - r.name.length + 2)
  console.log(`  ${r.name}${pad}${r.ok ? 'clean' : `${r.count} violation(s)`}`)
}

if (failed.length) {
  console.log(`\n  ${failed.length} of ${results.length} gates failing · ${total} violation(s) total\n`)
  process.exit(1)
}
if (!named.length && tree() === before) {
  mkdirSync(dirname(STAMP), { recursive: true })
  writeFileSync(STAMP, JSON.stringify({ tree: before, gates: GATES.length, at: new Date().toTimeString().slice(0, 5) }))
}
console.log(`\n  all ${results.length} gates clean\n`)
