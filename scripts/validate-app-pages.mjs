#!/usr/bin/env node
/**
 * validate-app-pages.mjs — every place in an app has its page (pnpm validate:app-pages, plan-2026-12-15-one-search W6).
 *
 * Reads the places an app's switcher lists (chess's SCREENS, Folio's own places and the demo's host pages) and fails on one
 * with no row in docs/documentation/09-apps/INDEX.md. Every page there has the app page's sections
 * (.kol/docs-framework/02-archetypes.md), and a page in another repo is there when that repo is on this machine.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const DOCS = join(REPO, 'docs/documentation/09-apps')
const SECTIONS = ['Address', 'Regions', 'Host', 'Parts', 'Keys', 'Search', 'Phone', 'States']
const read = (p) => readFileSync(join(REPO, p), 'utf8')
const labels = (text, re) => [...text.matchAll(re)].map((m) => m[1])
const PLACE = /\{ id: '[^']+', icon: '[^']+', label: '([^']+)'/g

const places = {
  Chess: labels(read('apps/chess/src/screens/Frame.jsx').match(/SCREENS = \[([\s\S]*?)\n\]/)[1], /label: '([^']+)'/g),
  Folio: ['Home', 'Settings', ...['packages/folio/src/features.js', 'packages/folio/src/Folio.jsx', 'apps/folio/src/fixture/pages.jsx'].flatMap((p) => labels(read(p), PLACE))],
}

const errors = []
const index = readFileSync(join(DOCS, 'INDEX.md'), 'utf8')
const rows = index.split('\n').map((l) => l.split(/(?<!\\)\|/).map((c) => c.trim()))
for (const [app, names] of Object.entries(places)) {
  if (names.length < 5) errors.push(`${app}: its places were not read; the list in the code has changed shape`)
  const said = new Set(rows.filter((r) => r[1] === app).flatMap((r) => r[2].split(', ')))
  for (const n of new Set(names)) if (!said.has(n)) errors.push(`${app}: "${n}" has no page in docs/documentation/09-apps/INDEX.md`)
}

let pages = 0
for (const dir of readdirSync(DOCS, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== '_assets')) {
  for (const f of readdirSync(join(DOCS, dir.name)).filter((n) => n.endsWith('.md') && n !== 'INDEX.md')) {
    pages += 1
    const heads = labels(readFileSync(join(DOCS, dir.name, f), 'utf8'), /^## (.+)$/gm)
    if (heads.join() !== SECTIONS.join()) errors.push(`${dir.name}/${f}: its sections are ${heads.join(', ')}; an app page has ${SECTIONS.join(', ')}`)
    if (!index.includes(`[[${dir.name}/${f.slice(0, -3)}\\|`)) errors.push(`${dir.name}/${f}: no row in INDEX.md`)
  }
}

for (const path of labels(index, /`(kol-[a-z-]+\/docs\/[^`]+)`/g)) {
  const root = join(REPO, '..', path.split('/')[0])
  if (existsSync(root) && !existsSync(join(REPO, '..', path))) errors.push(`${path}: not there`)
}

if (errors.length) { console.error(`app-pages: ${errors.length} violations\n${errors.map((e) => `  ${e}`).join('\n')}`); process.exit(1) }
console.log(`app-pages: ${pages} pages, every place has one`)
