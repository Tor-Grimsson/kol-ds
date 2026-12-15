/**
 * roster.js — the component roster, derived FROM THE PACKAGE BARRELS at
 * build time. Truthful by construction: an export appears here because it
 * exists in a package src barrel right now — there is no generated
 * JSON to go stale (usage-index.json is enrichment, joined in registry.js).
 *
 * Tier resolution:
 *   - kol-component: from the src folder (atoms/molecules/organisms/utilities/hooks).
 *   - every other package: from classification.js TIERS (validated for
 *     completeness by `pnpm validate:roster`). Unresolvable → 'misc' — the
 *     visible bug bucket (00-taxonomy: misc must stay empty) — and a red build.
 *   - `family` is the package dir — the Package ordering and the set pages.
 */
import { parseBarrelExports, isComponentName, folderOf } from '../../../scripts/lib/parse-barrel.mjs'
import { TIERS, EXEMPT } from './classification.js'
import { isComponentAdmitted } from './admitted.js'

const barrelTxts = import.meta.glob('../../../packages/*/src/**/index.js', {
  eager: true, query: '?raw', import: 'default',
})
const pkgJsons = import.meta.glob('../../../packages/*/package.json', {
  eager: true, import: 'default',
})
const showcaseBarrel = import.meta.glob('../specimen/index.js', { eager: true, query: '?raw', import: 'default' })

const TIER_FOLDERS = new Set(['atoms', 'molecules', 'organisms', 'modules', 'utilities', 'hooks'])

const byPackage = {}
for (const [path, txt] of Object.entries(barrelTxts)) {
  const m = path.match(/packages\/([^/]+)\/src\/(.*)$/)
  if (!m) continue
  ;(byPackage[m[1]] ||= {})[m[2]] = txt
}

export const ROSTER = []
for (const [dir, files] of Object.entries(byPackage)) {
  if (!files['index.js']) continue
  const pkgJson = Object.entries(pkgJsons).find(([p]) => p.includes(`packages/${dir}/package.json`))?.[1]
  const pkg = pkgJson?.name || `@kolkrabbi/kol-${dir}`
  for (const { name, src } of parseBarrelExports(files)) {
    if (!isComponentName(name) && !/^use[A-Z]/.test(name)) continue
    if (EXEMPT[name] && !EXEMPT[name].startsWith('re-export')) continue
    if (EXEMPT[name]?.startsWith('re-export:') && EXEMPT[name].slice('re-export:'.length) !== pkg) continue
    const folder = folderOf(src)
    const tier = dir === 'component'
      ? (TIER_FOLDERS.has(folder) ? folder : 'misc')
      : (TIERS[name] ?? 'misc')
    const rowTier = /^use[A-Z]/.test(name) ? 'hooks' : tier
    ROSTER.push({ name, pkg, pkgDir: dir, src, tier: rowTier, admitted: isComponentAdmitted(rowTier) })
  }
}

for (const txt of Object.values(showcaseBarrel)) {
  for (const { name, src } of parseBarrelExports({ 'index.js': txt })) {
    if (!isComponentName(name) || EXEMPT[name]) continue
    const tier = TIERS[name] ?? 'misc'
    ROSTER.push({ name, pkg: '@kolkrabbi/kol-styleguide', pkgDir: 'showcase', src, tier, admitted: isComponentAdmitted(tier) })
  }
}

const seen = new Set()
export const ROSTER_BY_NAME = {}
for (const row of ROSTER) {
  if (seen.has(row.name)) continue
  seen.add(row.name)
  ROSTER_BY_NAME[row.name] = row
}
