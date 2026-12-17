#!/usr/bin/env node
/**
 * validate-variants.mjs — a component is only ever given a variant it has (pnpm validate:variants).
 *
 * Why (editor audit 2026-09-27, finding #11 of the editor review): the design editor passed
 * `SegmentedToggle variant="ghost"` and `variant="primary"`. Neither exists, the component does not
 * complain, and both fell back to the default — the outlined strip — beside `filled` and `tonal`
 * strips on the same panel. The user saw five toggle looks and read it as inline styling.
 *
 *   V1  `<Button variant="…">` names a variant the component handles. The allowed set is READ from
 *       the component: Button's `LOOK` keys (its looks) and `SHAPES` (the shapes it still takes as a
 *       variant), ButtonGroup's `variant === '…'` branches and its default. `danger` is not on it:
 *       Button warns and draws `destructive`.
 *
 *   V2  The inverted fill (the ink as fill) only where ALLOWED_INVERTED names the file with a reason.
 *       User, 2026-09-29: *"the inverted tone button, which I have said numerous times NOT to default"*.
 *       Since One Button (plan-2026-12-16-small-kol-code 2.54) that fill is `variant="primary"`, one per
 *       screen; its old word `tone="inverted"` counts too. A Button with nothing set is the grey fill.
 *
 * Read: packages/ and apps/ (the new showcase is apps/showcase). The old showcase/ folder is not the
 * truth since plan 3.3 and is not read. Only literal values are checked; an expression (`variant={v}`)
 * is the caller's to get right.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

const COMPONENTS = {
  ButtonGroup: 'packages/component/src/molecules/ButtonGroup.jsx',
  Button: 'packages/component/src/atoms/Button.jsx',
}

const ALLOWED_INVERTED = {
  'packages/print/src/PrintStudio.jsx': 'PrintStudio moved from kol-styleguide verbatim (plan-2026-12-09-folio-tickets-and-leftovers 1.3): its PDF button is the studio\'s one filled action, as kol-studio drew it',
  'apps/media/src/KindOverview.jsx': 'a copy of kol-website apps/media (plan-2026-12-06-folio-in-kolbox 6.0): its back button stays as the website draws it, so the Default skin matches the website box for box',
  'packages/component/src/molecules/Modal.jsx': 'the dialog OK, the one action of the dialog',
  'packages/component/src/organisms/Questionnaire.jsx': 'Next and the submit, the one action of the form (plan 2.54: primary, one per screen)',
  'apps/tools/src/catalog/App.jsx': 'the floating Variants button — Round 16 drew it inverted over the page',
  'packages/component/src/molecules/VariantsControl.jsx': 'the floating Variants button, the catalog\'s, shipped as the one component (OneVariantsControl 2026-10-29)',
  'packages/shell/src/HubHome.jsx': 'the masthead\'s round button — the catalog\'s Variants button, inverted over the page (user 2026-10-23: "a component like apps/catalog")',
  'apps/showcase/src/examples/code-block/languages.jsx': 'a code sample shown as text in a CodeBlock, not a drawn Button',
  'apps/showcase/src/examples/code-block/overview.jsx': 'a code sample shown as text in a CodeBlock, not a drawn Button',
}
/** The new showcase's examples follow shadcn's pages: an example's one main action is `primary` (plan 2.54). */
const INVERTED_FOLDERS = { 'apps/showcase/src/examples/': 'an example draws the one main action of its screen, as shadcn\'s page does (plan 2.54)' }
const invertedAllowed = (file) => ALLOWED_INVERTED[file] || Object.keys(INVERTED_FOLDERS).some((dir) => file.startsWith(dir))

function allowed(file) {
  const src = readFileSync(join(ROOT, file), 'utf8')
  const set = new Set([...src.matchAll(/variant === '([\w-]+)'/g)].map((m) => m[1]))
  const look = src.match(/const LOOK = \{([^}]*)\}/)
  const shapes = src.match(/const SHAPES = \[([^\]]*)\]/)
  if (look) {
    set.clear()
    for (const m of look[1].matchAll(/^\s*([\w-]+):/gm)) set.add(m[1])
    if (shapes) for (const m of shapes[1].matchAll(/'([\w-]+)'/g)) set.add(m[1])
    return set
  }
  const def = src.match(/variant = '([\w-]+)'/)
  if (def) set.add(def[1])
  return set
}

function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    if (e === 'node_modules' || e === 'dist' || e === '_tmp' || e === '_local' || e.startsWith('.')) continue
    const p = join(dir, e)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (e.endsWith('.jsx')) out.push(p)
  }
  return out
}

const inverted = (name, attrs) => name === 'Button' && (/\bvariant="primary"/.test(attrs) || /\btone="inverted"/.test(attrs))
if (!inverted('Button', ' variant="primary" size="md"') || !inverted('Button', ' tone="inverted"') || inverted('Button', ' variant="secondary"')) {
  console.error('variants: self-check failed — the inverted-fill test is wrong'); process.exit(1)
}
if (!allowed(COMPONENTS.Button).has('destructive') || allowed(COMPONENTS.Button).has('danger')) {
  console.error('variants: self-check failed — Button\'s LOOK could not be read'); process.exit(1)
}

const files = [...walk(join(ROOT, 'packages')), ...walk(join(ROOT, 'apps'))]
const errors = []
let seen = 0
for (const [name, file] of Object.entries(COMPONENTS)) {
  const ok = allowed(file)
  const tag = new RegExp(`<${name}\\b((?:[^>]|=>)*?)\\/?>`, 'gs')
  for (const f of files) {
    const src = readFileSync(f, 'utf8')
    for (const m of src.matchAll(tag)) {
      const file = relative(ROOT, f)
      if (inverted(name, m[1]) && !invertedAllowed(file)) {
        errors.push(`${file}:${src.slice(0, m.index).split('\n').length}  <Button ${m[1].match(/\b(variant="primary"|tone="inverted")/)[1]}> — the inverted fill; the grey fill is unset, or allowlist the file with a reason (V2)`)
      }
      const v = m[1].match(/\bvariant="([\w-]+)"/)
      if (!v) continue
      seen++
      const line = src.slice(0, m.index).split('\n').length
      if (!ok.has(v[1])) {
        errors.push(`${relative(ROOT, f)}:${line}  <${name} variant="${v[1]}"> — not a variant (has: ${[...ok].join(', ')}) (V1)`)
      }
    }
  }
}

if (errors.length) {
  console.error(`variants: ${errors.length} violation(s)\n`)
  for (const e of errors) console.error('  ' + e)
  process.exit(1)
}
console.log(`variants: clean (${seen} literal variants, all real)`)
