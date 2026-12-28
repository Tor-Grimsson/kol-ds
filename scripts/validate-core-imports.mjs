#!/usr/bin/env node
/**
 * validate-core-imports.mjs: `kol-theme/core` misses no app tier file (pnpm validate:core-imports).
 *
 * `kol-core.css` is `kol-theme.css` minus the packs, kept by hand. Until kol-theme 0.306.3 it lacked the app and
 * UI type classes, so a core consumer drew hardware labels and rail headings unstyled (ticket CoreLacksAppAndUiType).
 *
 * It fails on a file `kol-theme.css` imports that is in neither `kol-core.css` nor PACKS below. A new file goes in
 * `kol-core.css`, or in PACKS when a core consumer is meant to import it by name.
 *
 *   node scripts/validate-core-imports.mjs               the gate: exit 1 on a file in neither
 *   node scripts/validate-core-imports.mjs --self-check  proves a missing import is caught (no file is written)
 */
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const THEME = join(dirname(fileURLToPath(import.meta.url)), '..', 'packages/theme')

const PACKS = [
  'kol-construction.css',
  'kol-type-reader-classes.css',
  'kol-components-dashboards.css',
  'kol-components-database.css',
  'kol-components-workshop.css',
  'kol-components-time.css',
  'kol-components-controls.css',
]

const imports = (css) => [...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/@import\s+["']\.\/([^"']+)["']/g)].map((m) => m[1])

export function missingFromCore(theme, core, packs = PACKS) {
  const known = new Set([...imports(core), ...packs])
  return imports(theme).filter((file) => !known.has(file))
}

if (process.argv.includes('--self-check')) {
  const theme = '@import "./a.css" layer(components);\n@import "./b.css" layer(components);\n@import "./pack.css" layer(components);'
  const ok = missingFromCore(theme, '@import "./a.css";\n/* @import "./b.css"; */', ['pack.css']).join() === 'b.css'
    && missingFromCore(theme, '@import "./a.css";\n@import "./b.css";', ['pack.css']).length === 0
  console.log(ok ? 'core-imports self-check: a missing import is caught' : 'core-imports self-check FAILED')
  process.exit(ok ? 0 : 1)
}

const read = (name) => readFileSync(join(THEME, name), 'utf8')
const missing = missingFromCore(read('kol-theme.css'), read('kol-core.css'))

if (missing.length) {
  console.error(`core-imports: ${missing.length} file${missing.length === 1 ? '' : 's'} of kol-theme.css in neither kol-core.css nor PACKS (scripts/validate-core-imports.mjs)`)
  for (const file of missing) console.error(`  packages/theme/${file}`)
  process.exit(1)
}
console.log('core-imports: every file of kol-theme.css is in kol-core.css or a named pack')
