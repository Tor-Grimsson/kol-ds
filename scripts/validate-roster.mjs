#!/usr/bin/env node
/**
 * validate-roster.mjs — the roster completeness gate (pnpm validate:roster).
 *
 * THE invariant (showcase deep audit 2026-07-15, .kol/llm-context/backlog/):
 * every component exported from any packages/*\/src/index.js barrel must
 *   (a) resolve a Tier — component-package folder, framework, or an explicit
 *       classification.js TIERS entry — AND have a FUNCTIONS_BY_NAME entry, or
 *   (b) appear on a written exemption: EXEMPT / DOCS_ONLY / DEPRECATED /
 *       MEMBER_OF (component-groups overlay).
 * Anything else fails the build. Classification keys that match no live
 * export fail too — rot is caught in both directions.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseBarrelExports, isComponentName, folderOf } from './lib/parse-barrel.mjs'
import { TIERS, FUNCTIONS_BY_NAME, EXEMPT, DOCS_ONLY, DEPRECATED } from '../showcase/src/nav/classification.js'
import { MEMBER_OF } from '../showcase/src/lib/component-groups.js'
import { FAMILIES, FAMILY_BY_NAME } from '../showcase/src/nav/families.js'
import { NO_UI, PAGES, KINDS, kindOf } from '../showcase/src/nav/kinds.js'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const PKGS = join(REPO, 'packages')
const TIER_FOLDERS = new Set(['atoms', 'molecules', 'organisms', 'modules', 'utilities', 'hooks'])
const VALID_TIERS = new Set(['atom', 'molecule', 'organism', 'hook', ...TIER_FOLDERS])
const VALID_FUNCTIONS = new Set(['action', 'input', 'display', 'feedback', 'navigation', 'wayfinding', 'overlay', 'media', 'structure', 'utility'])

function collectBarrels(pkgDir) {
  const src = pkgDir === 'showcase' ? join(REPO, 'showcase/src/specimen') : join(PKGS, pkgDir, 'src')
  if (!existsSync(join(src, 'index.js'))) return null
  const files = {}
  const walk = (dir) => {
    for (const name of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, name.name)
      if (name.isDirectory() && name.name !== 'node_modules') walk(full)
      else if (name.name === 'index.js') files[relative(src, full)] = readFileSync(full, 'utf8')
    }
  }
  walk(src)
  return files
}

const errors = []
const liveNames = new Set()
const owners = {}

for (const dir of [...readdirSync(PKGS), 'showcase']) {
  const files = collectBarrels(dir)
  if (!files) continue
  for (const { name, src } of parseBarrelExports(files)) {
    if (!isComponentName(name) && !/^use[A-Z]/.test(name)) continue
    liveNames.add(name)
    ;(owners[name] ||= []).push(dir)
    if (EXEMPT[name] || DOCS_ONLY.includes(name) || DEPRECATED.includes(name) || MEMBER_OF[name]) continue

    const folder = folderOf(src)
    const tierOk =
      dir === 'component' ? TIER_FOLDERS.has(folder) || folder === 'graphics'
      : /^use[A-Z]/.test(name) || TIER_FOLDERS.has(TIERS[name])
    if (!tierOk) errors.push(`NO TIER      ${dir.padEnd(14)} ${name}  (${dir === 'component' ? 'kol-component export outside atoms/molecules/organisms/utilities/hooks' : 'add an atomic tier to classification.js TIERS'})`)

    if (!VALID_FUNCTIONS.has(FUNCTIONS_BY_NAME[name]))
      errors.push(`NO FUNCTION  ${dir.padEnd(14)} ${name}  (add to classification.js FUNCTIONS_BY_NAME)`)
  }
}

for (const [name, dirs] of Object.entries(owners)) {
  if (dirs.length > 1 && !EXEMPT[name])
    errors.push(`COLLISION    ${dirs.join('+').padEnd(14)} ${name}  (mark the re-export in EXEMPT)`)
}

for (const [name, why] of Object.entries(EXEMPT)) {
  if (!why.startsWith('re-export:@kolkrabbi/kol-')) continue
  const owner = why.slice('re-export:@kolkrabbi/kol-'.length)
  if (owners[name] && !owners[name].includes(owner))
    errors.push(`RE-EXPORT    ${owners[name].join('+').padEnd(14)} ${name}  (EXEMPT names kol-${owner} as the owner, which does not export it)`)
}

{
  const idxFile = join(REPO, 'showcase/src/usage/usage-index.json')
  const idx = new Set(JSON.parse(readFileSync(idxFile, 'utf8')).map((r) => r.name))
  const roster = [...liveNames].filter((n) => isComponentName(n))
  for (const n of roster) {
    const f = FAMILY_BY_NAME[n]?.[0]
    if (!f) errors.push(`NO FAMILY    ${'families.js'.padEnd(14)} ${n}  (add it to showcase/src/nav/families.js)`)
    else if (!FAMILIES.includes(f)) errors.push(`BAD FAMILY   ${'families.js'.padEnd(14)} ${n}  ('${f}' is not in FAMILIES)`)
  }
  for (const n of roster) if (!KINDS.includes(kindOf(n))) errors.push(`NO KIND      ${'kinds.js'.padEnd(14)} ${n}`)
  for (const n of [...NO_UI, ...PAGES]) if (!liveNames.has(n)) errors.push(`DEAD KIND    ${'kinds.js'.padEnd(14)} ${n}  (not an export any more)`)
  for (const n of NO_UI) if (PAGES.includes(n)) errors.push(`TWO KINDS    ${'kinds.js'.padEnd(14)} ${n}  (in NO_UI and PAGES)`)
  const famTag = (f) => `family/${f.toLowerCase().replace(/\s+/g, '-')}`
  for (const r of JSON.parse(readFileSync(idxFile, 'utf8')))
    if (r.family !== (FAMILY_BY_NAME[r.name]?.[0] ?? null)) errors.push(`FAMILY DRIFT ${'usage-index'.padEnd(14)} ${r.name}  (run pnpm extract:usage)`)
  const mdxDir = join(REPO, 'showcase/src/docs/components')
  for (const f of readdirSync(mdxDir).filter((x) => x.endsWith('.mdx'))) {
    const n = f.replace(/\.mdx$/, ''), want = FAMILY_BY_NAME[n]?.[0]
    if (!want) continue
    const tags = readFileSync(join(mdxDir, f), 'utf8').match(/"family\/[a-z-]+"/g) || []
    if (tags.length !== 1 || tags[0] !== `"${famTag(want)}"`) errors.push(`FAMILY DRIFT ${'mdx'.padEnd(14)} ${n}  (run node scripts/sync-mdx-frontmatter.mjs)`)
  }
  for (const n of Object.keys(FAMILY_BY_NAME)) if (!liveNames.has(n)) errors.push(`DEAD KEY     ${'families.js'.padEnd(14)} ${n}  (no barrel exports it)`)
  for (const n of roster) if (!idx.has(n)) errors.push(`NOT COUNTED  ${'usage-index'.padEnd(14)} ${n}  (run pnpm extract:usage)`)
  for (const n of idx) if (!liveNames.has(n)) errors.push(`STALE COUNT  ${'usage-index'.padEnd(14)} ${n}  (no barrel exports it; run pnpm extract:usage)`)
  const pagesDir = join(REPO, 'showcase/src/usage/components')
  for (const f of readdirSync(pagesDir)) {
    const n = f.replace(/\.md$/, '')
    if (!n.startsWith('_') && !idx.has(n)) errors.push(`STALE PAGE   ${'usage-page'.padEnd(14)} ${n}  (its component left the barrels; retire the page)`)
  }
}

const shaped = (n) => isComponentName(n) || /^use[A-Z]/.test(n)
for (const name of [...Object.keys(TIERS), ...Object.keys(EXEMPT)]) {
  if (shaped(name) && !liveNames.has(name))
    errors.push(`DEAD KEY     ${'classification'.padEnd(14)} ${name}  (no barrel exports it)`)
}
for (const name of Object.keys(FUNCTIONS_BY_NAME)) {
  if (shaped(name) && !liveNames.has(name))
    errors.push(`DEAD KEY     ${'functions'.padEnd(14)} ${name}  (no barrel exports it)`)
}

if (errors.length) {
  console.error(`roster: ${errors.length} violation(s)\n`)
  for (const e of errors.sort()) console.error('  ' + e)
  process.exit(1)
}
console.log(`roster: clean (${liveNames.size} exports gated)`)
