#!/usr/bin/env node
/**
 * validate-reachable.mjs: the reachability lock (pnpm validate:reachable).
 *
 * A surface that exists but cannot be found does not exist. The node graph once existed in the package, mounted, and was
 * reachable only by clicking a tag inside one route: its only control hidden behind a state you had to already be in.
 *
 * The checks are static because the failures were static: a gate on a boolean, a dropped field.
 *
 *   E3  the tag overlay's graph control is not gated behind having filters
 *   E5  the shell's search results keep a row's `action`
 *
 * E1, E2 and E4 read the old showcase's rail and router and left with it (2026-12-28).
 */
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(REPO, p), 'utf8')
const errors = []

const overlaySrc = read('packages/workshop/src/tags/TagModeOverlay.jsx')
if (/\{hasFilters && \(\s*<Tooltip label=\{viewMode/.test(overlaySrc)) {
  errors.push(
    'packages/workshop/src/tags/TagModeOverlay.jsx  the graph toggle is gated on ' +
    'hasFilters: the control does not exist until a tag is active, so the graph ' +
    'can only be found by accident'
  )
}
if (/\{hasFilters && viewMode === 'graph' \?/.test(overlaySrc)) {
  errors.push(
    "packages/workshop/src/tags/TagModeOverlay.jsx  the graph BODY is gated on " +
    'hasFilters: the button can be clicked with nothing happening'
  )
}

const shellSrc = read('packages/shell/src/ShellLayout.jsx')
const rowAt = shellSrc.indexOf('const toRow')
const projection = rowAt < 0 ? '' : shellSrc.slice(rowAt, shellSrc.indexOf('\nconst ', rowAt + 1))
if (!/action:\s*item\.action/.test(projection)) {
  errors.push(
    'packages/shell/src/ShellLayout.jsx  searchResults drops `action`: ' +
    'a row with an action closure will render and click and do nothing'
  )
}

if (errors.length) {
  console.error(`reachable: ${errors.length} violation(s)\n`)
  for (const e of errors) console.error('  ' + e)
  process.exit(1)
}
console.log('reachable: clean (the tag graph and the search actions are findable)')
