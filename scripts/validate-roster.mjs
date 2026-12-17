#!/usr/bin/env node
/**
 * validate-roster.mjs — the roster completeness gate (pnpm validate:roster).
 *
 * THE invariant (showcase deep audit 2026-07-15): every component a package barrel exports has a home.
 * Since plan-2026-12-16-small-kol-code 3.3 the home is the new showcase, apps/showcase; the old
 * `showcase/` folder and its registries (classification.js, families.js, kinds.js, the usage index)
 * are not read. Every export must be
 *   (a) shown: a page lists it in `parts:`, or an example imports it, or drawn inside a part that is, or
 *   (b) off the showcase on purpose: OFF_SHOWCASE in lib/new-showcase.mjs names it with a reason, or it
 *       is an alias with a row on the retirement ledger.
 * Also: a kol-component export lives in a tier folder, and two packages export one name only where
 * SHARED_NAMES says why. Keys that name no live export, or a part now shown, fail too: rot is caught in
 * both directions.
 */
import { barrelExports, readShowcase, drawnParts, ledgerNames, OFF_SHOWCASE, SHARED_NAMES } from './lib/new-showcase.mjs'

const TIER_FOLDERS = new Set(['atoms', 'molecules', 'organisms', 'utilities', 'hooks', 'graphics'])

const exports = barrelExports()
const { shown, imported } = readShowcase()
const drawn = drawnParts(exports, imported)
const ledger = ledgerNames()
const errors = []
const live = new Set(exports.map((e) => e.name))
const owners = {}

for (const { pkg, name, folder } of exports) {
  ;(owners[name] ||= []).push(pkg)
  if (pkg === 'component' && !TIER_FOLDERS.has(folder))
    errors.push(`NO TIER      ${pkg.padEnd(14)} ${name}  (a kol-component export outside atoms/molecules/organisms/utilities/hooks/graphics)`)
  if (shown.has(name) || drawn.has(name) || OFF_SHOWCASE[name] || ledger.has(name)) continue
  errors.push(`NOT SHOWN    ${pkg.padEnd(14)} ${name}  (list it in a page's parts:, draw it in an example, or give OFF_SHOWCASE a reason)`)
}

for (const [name, pkgs] of Object.entries(owners)) {
  if (pkgs.length > 1 && !SHARED_NAMES[name]) errors.push(`COLLISION    ${pkgs.join('+').padEnd(14)} ${name}  (rename one, or say why in SHARED_NAMES)`)
}
for (const name of Object.keys(SHARED_NAMES)) {
  if ((owners[name] ?? []).length < 2) errors.push(`DEAD KEY     ${'SHARED_NAMES'.padEnd(14)} ${name}  (one package exports it now)`)
}
for (const name of Object.keys(OFF_SHOWCASE)) {
  if (!live.has(name)) errors.push(`DEAD KEY     ${'OFF_SHOWCASE'.padEnd(14)} ${name}  (no barrel exports it)`)
  else if (shown.has(name) || drawn.has(name)) errors.push(`STALE EXEMPT ${'OFF_SHOWCASE'.padEnd(14)} ${name}  (it is on the showcase now: drop the reason)`)
  else if (ledger.has(name)) errors.push(`STALE EXEMPT ${'OFF_SHOWCASE'.padEnd(14)} ${name}  (it is on the retirement ledger: drop the reason)`)
}

if (errors.length) {
  console.error(`roster: ${errors.length} violation(s)\n`)
  for (const e of errors.sort()) console.error('  ' + e)
  process.exit(1)
}
const onShowcase = [...live].filter((n) => shown.has(n) || drawn.has(n)).length
console.log(`roster: clean (${live.size} exports: ${onShowcase} on the showcase, ${live.size - onShowcase} off it with a reason or on the ledger)`)
