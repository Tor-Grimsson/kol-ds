#!/usr/bin/env node
/**
 * validate-all.mjs — every gate, one command, one number (pnpm validate).
 *
 * Runs all validators to completion rather than stopping at the first failure,
 * because the point is the scoreboard: which laws hold, which have drifted, and
 * by how much. Exits non-zero if any gate fails, so CI can use it too.
 *
 * `pnpm build` deliberately does NOT run this yet — width and rails currently
 * fail, and wiring a red gate into the deploy path would just break Vercel.
 * They join the build in phase 3 of the recovery plan, once the counts are 0.
 */
import { spawnSync } from 'node:child_process'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))

const GATES = [
  ['syntax', 'validate-syntax.mjs'],
  ['roster', 'validate-roster.mjs'],
  ['preview-files', 'validate-preview-files.mjs'],
  ['placements', 'validate-placements.mjs'],
  ['relative-imports', 'validate-relative-imports.mjs'],
  ['homes', 'validate-homes.mjs'],
  ['imports', 'validate-imports.mjs'],
  ['taxonomy', 'validate-taxonomy.mjs'],
  ['groups', 'validate-groups.mjs'],
  ['foundations', 'validate-foundations.mjs'],
  ['width', 'validate-width.mjs'],
  ['rails', 'validate-rails.mjs'],
  ['frontmatter', 'sync-mdx-frontmatter.mjs'],
  ['references', 'validate-references.mjs'],
  ['drift', 'validate-drift.mjs'],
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
  ['consumption', 'validate-consumption.mjs'],
  ['icon-ink', 'validate-icon-ink.mjs'],
  ['step-word', 'validate-step-word.mjs'],
  ['icon-duplicates', 'validate-icon-duplicates.mjs'],
  ['icon-fills', 'validate-icon-fills.mjs'],
  ['native-title', 'validate-native-title.mjs'],
  ['no-middots', 'validate-no-middots.mjs'],
  ['variants', 'validate-variants.mjs'],
  ['control-type', 'validate-control-type.mjs'],
  ['views', 'validate-views.mjs'],
  ['helper-text', 'validate-helper-text.mjs'],
  ['public', 'validate-public.mjs'],
  ['figma-sync', 'validate-figma-sync.mjs'],
  ['mirrors', 'validate-mirrors.mjs'],
  ['tone-aliases', 'validate-tone-aliases.mjs'],
  ['comments', 'count-comments.mjs'],
  ['app-pages', 'validate-app-pages.mjs'],
  ['folio-parts', '../packages/folio/src/parts.check.mjs'],
  ['resizable', '../packages/component/src/utilities/resizable.check.mjs'],
]

const ARGS = { 'validate-colour-roles.mjs': ['--check'], 'extract-system.mjs': ['--check'], 'extract-families.mjs': ['--check'], 'extract-styles.mjs': ['--check'], 'sync-mdx-frontmatter.mjs': ['--check'], 'validate-retirements.mjs': ['--check'], 'extract-icon-cuts.mjs': ['--check'], 'validate-props.mjs': ['--check'], 'validate-dd-trigger.mjs': ['--check'], 'validate-skin-geometry.mjs': ['--check'], 'count-comments.mjs': ['--check'], 'scan-theme-unused.mjs': ['--check'], 'validate-shadows.mjs': ['--check'], 'generate-scheme-copies.mjs': ['--check'] }

const results = []
for (const [name, file] of GATES) {
  const r = spawnSync(process.execPath, [join(HERE, file), ...(ARGS[file] ?? [])], { encoding: 'utf8' })
  const out = `${r.stdout || ''}${r.stderr || ''}`
  const count = Number(out.match(/:\s*(\d+)\s+(violation|file)/)?.[1] ?? 0)
  results.push({ name, ok: r.status === 0, count, out: out.trimEnd() })
}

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
console.log(`\n  all ${results.length} gates clean\n`)
