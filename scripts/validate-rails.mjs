#!/usr/bin/env node
/**
 * validate-rails.mjs — the one-rail lock (pnpm validate:rails).
 *
 * The law is already written, in docs/documentation/04-compositions/02-shells.md:
 *
 *     "the right TOC rail wears the LEFT tree's exact idiom — shell-nav-item
 *      kol-mono-14 rows — and EVERY rail section label is the kol-doc-eyebrow
 *      voice."
 *
 * It had no gate, so it drifted into three row idioms inside a single rail —
 * one of them directly beneath a comment that reads `ONE rail voice (user law)`.
 *
 * Four mechanical checks over the six files that render rail chrome:
 *
 *   R1  rows wear ONE type class      — kol-mono-14, nothing else
 *   R2  labels wear ONE voice         — kol-doc-eyebrow, nothing else
 *   R3  eyebrows wear ONE box         — shell-sidebar-toggle, and no second
 *                                       spacing owner stacked on top of it
 *   R4  headers come from RailSection — no hand-written step class, no
 *                                       hand-placed count, order is the law
 *
 * R4 was added 2026-08-01 for the same reason R3 was, one level up. R3 made
 * the eyebrow's BOX have one owner; the user then pointed at the COUNT — (7)
 * on the right rail's L1, (8) on the left rail's L2, two rails printing the
 * same affordance on different rows. The classes were never the problem: the
 * three steps already had a class each. What was missing is that nothing
 * declared them a LADDER, and every affordance hanging off a step — count,
 * collapse, chevron — was hand-typed at each call site.
 *
 * So the fix is a component, not a class: `RailSection` owns the step and
 * therefore owns where the count goes. R4 asserts nobody bypasses it. The
 * proof this works was already in the repo — L3 is the one step a component
 * (`DocsToc`) already owned, and the one step that never drifted.
 *
 * R3 was added 2026-08-01 after the user measured the two rails against each
 * other: the left eyebrow carried `shell-sidebar-toggle shell-sidebar-label`
 * on the wrapper AND `shell-sidebar-label` again on the inner label plus an
 * inline height, the right borrowed `shell-nav-group-header` + one
 * `shell-sidebar-label`. Same row, two boxes. R1 and R2 both passed the whole
 * time — they lock the VOICE, and nothing locked the BOX. The failure mode is
 * not a wrong value, it is spacing owned in more than one place at once, so
 * the gate counts owners rather than measuring pixels.
 *
 * Scope is the rail COMPONENTS, not the rail files. DocumentationReader.jsx
 * holds both the rail and the article-body renderer; scoping by file flagged
 * `kol-sans-heading-05` on an <h3> in the document itself, which is correct
 * there. So the walk tracks the enclosing component and only judges lines
 * inside one whose name reads as rail chrome (Sidebar / Toc / Rail / Nav).
 * A kol-helper-* class is right almost everywhere else in the repo; it is a
 * SECOND row ramp inside the rails that this gate exists to stop.
 */
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const errors = []

const RAIL_FILES = [
  'packages/workshop/src/shell/ShellRail.jsx',
  'packages/workshop/src/docs/DocumentationReader.jsx',
  'packages/component/src/molecules/DocsToc.jsx',
  'showcase/src/lib/ShellChrome.jsx',
]

const ROW_CLASS = 'kol-mono-14'
const LABEL_CLASS = 'kol-doc-eyebrow'

const FOREIGN_TYPE = /\b(kol-mono-(?!14\b)\d+|kol-helper-\d+|kol-sans-[\w-]+)\b/

const RULER_MARK = /\bkol-toc-label\b/

const FOREIGN_ROW = /\b(shell-sidebar-link|shell-sidebar-action)\b/

const EYEBROW_BOXES = ['shell-sidebar-toggle', 'shell-sidebar-label', 'shell-nav-group-header']
const IS_EYEBROW = new RegExp(`\\b${LABEL_CLASS}\\b`)
const INLINE_Y = /\b(padding|paddingTop|paddingBottom|paddingBlock|margin|marginTop|marginBottom|marginBlock|height)\s*:\s*['"]?[\d.]/

const LADDER_OWNER = 'packages/workshop/src/shell/RailSection.jsx'
const ROW_OWNERS = [
  'packages/workshop/src/shell/RailRow.jsx',
  'packages/component/src/molecules/DocsToc.jsx',
]
const ROW_CLASS_RE = /\bshell-nav-item\b/
const STEP_CLASSES = /\b(shell-sidebar-toggle|shell-nav-group-header)\b/
const HAND_COUNT = />\(\{[^}]*\}\)</

const SECTION_ORDER = ['Documentation', 'Operations']
const VAULT_MARKER = null
const ORDER_FILE = 'showcase/src/lib/ShellChrome.jsx'

const isComment = (l) => {
  const t = l.trim()
  return t.startsWith('*') || t.startsWith('//') || t.startsWith('/*') || t.startsWith('{/*')
}

const RAIL_COMPONENT = /(Sidebar|Toc|Rail|Nav)/i
const DECLARES = /^(?:export\s+(?:default\s+)?)?(?:function\s+(\w+)|const\s+(\w+)\s*=)/

for (const relPath of RAIL_FILES) {
  const lines = readFileSync(join(REPO, relPath), 'utf8').split('\n')
  let scope = ''
  for (const [i, line] of lines.entries()) {
    const decl = line.match(DECLARES)
    if (decl) scope = decl[1] || decl[2] || ''
    if (isComment(line)) continue
    if (!RAIL_COMPONENT.test(scope)) continue
    if (!/class(Name)?\s*=|`[^`]*\b(kol-|shell-)/.test(line)) continue

    const type = RULER_MARK.test(line) ? null : line.match(FOREIGN_TYPE)
    if (type) {
      errors.push(
        `${relPath}:${i + 1}  '${type[0]}' in rail chrome — rows are ` +
        `'${ROW_CLASS}', labels are '${LABEL_CLASS}'`
      )
    }
    const row = line.match(FOREIGN_ROW)
    if (row) {
      errors.push(
        `${relPath}:${i + 1}  '${row[0]}' is a second row geometry — ` +
        `the rails have one ('shell-nav-item')`
      )
    }

    if (IS_EYEBROW.test(line)) {
      const owners = EYEBROW_BOXES.filter((c) => new RegExp(`\\b${c}\\b`).test(line))
      if (owners.length > 1) {
        errors.push(
          `${relPath}:${i + 1}  ${owners.length} box owners on one eyebrow ` +
          `(${owners.join(' + ')}) — padding and margin belong to exactly one`
        )
      }
      if (owners.includes('shell-nav-group-header')) {
        errors.push(
          `${relPath}:${i + 1}  an eyebrow wearing 'shell-nav-group-header' — ` +
          `that is the NAV row's box; eyebrows use 'shell-sidebar-toggle' or 'shell-sidebar-label'`
        )
      }
    }
    if (INLINE_Y.test(line) && EYEBROW_BOXES.some((c) => new RegExp(`\\b${c}\\b`).test(line))) {
      errors.push(
        `${relPath}:${i + 1}  y-spacing set inline on a rail row — ` +
        `it belongs in the shared box rule, where both rails can read it`
      )
    }

    if (!ROW_OWNERS.includes(relPath) && ROW_CLASS_RE.test(line) && /class(Name)?\s*=/.test(line)) {
      errors.push(
        `${relPath}:${i + 1}  'shell-nav-item' written by hand — rail rows come ` +
        `from <RailRow>, which owns the one row string`
      )
    }
    if (relPath !== LADDER_OWNER) {
      const step = line.match(STEP_CLASSES)
      if (step && /class(Name)?\s*=/.test(line)) {
        errors.push(
          `${relPath}:${i + 1}  '${step[0]}' written by hand — rail headers come ` +
          `from <RailSection level={1|2}>, which owns the step's class AND its count`
        )
      }
      if (HAND_COUNT.test(line)) {
        errors.push(
          `${relPath}:${i + 1}  a count span placed by hand — pass \`count\` to ` +
          `RailSection so both rails put it on the same step`
        )
      }
    }
  }
}

{
  const src = readFileSync(join(REPO, ORDER_FILE), 'utf8')
  const seen = SECTION_ORDER
    .map((label) => ({ label, at: src.indexOf(`label="${label}"`) }))
    .filter((s) => s.at !== -1)
  const actual = [...seen].sort((a, b) => a.at - b.at).map((s) => s.label)
  const expected = SECTION_ORDER.filter((l) => actual.includes(l))
  if (actual.join(' > ') !== expected.join(' > ')) {
    errors.push(
      `${ORDER_FILE}  the Docs rail renders '${actual.join(' > ')}' but ` +
      `02-shells.md § Rails per space states '${expected.join(' > ')}'`
    )
  }
  const vaultAt = VAULT_MARKER ? src.indexOf(VAULT_MARKER, src.indexOf('shell-rail-stack')) : -1
  const lastLiteral = Math.max(...seen.map((s) => s.at))
  if (vaultAt !== -1 && seen.length && vaultAt < lastLiteral) {
    errors.push(
      `${ORDER_FILE}  the vault eyebrows render above the showcase sections — ` +
      `02-shells.md:138 puts Documentation/Operations last (user ruling 2026-08-09)`
    )
  }
}

if (errors.length) {
  console.error(`rails: ${errors.length} violation(s)\n`)
  for (const e of errors) console.error('  ' + e)
  process.exit(1)
}
console.log('rails: clean (one row idiom, one label voice, one eyebrow box, one ladder)')
