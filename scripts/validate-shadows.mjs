#!/usr/bin/env node
/**
 * validate-shadows.mjs — every shadow reads the shadow set or a role (plan-2026-12-13-shadows-and-effects W2), in the
 * packages and apps/chess/src (plan-2026-12-13-effects-page-and-rails 5.3).
 *
 *   node scripts/validate-shadows.mjs           the list of typed shadows
 *   node scripts/validate-shadows.mjs --check   exit 1 when one is outside ALLOWED (pnpm validate:shadows)
 *
 * Typed: a Tailwind size shadow (`shadow-lg`), a `shadow-[…]` with a literal colour, a JS shadow string with a literal
 * colour, a read of the old size scale (`--kol-shadow-sm` to `-xl`, `-inner`, aliases since 2026-12-13), and a kol-theme
 * `box-shadow` with a literal colour and no var(). The set is `--kol-shadow-float`, `--kol-menu-shadow`,
 * `--kol-modal-shadow`, `--kol-tooltip-shadow` and `--kol-shadow-rail-up` (docs/documentation/01-foundations/20-effects.md).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')

export const ALLOWED = [
  ['packages/component/src/utilities/OverlayShapeHandles.jsx', 'drop-shadow(', 'a gradient line drawn over the canvas, haloed black so it reads on any picture'],
  ['packages/print/src/PrintStudio.jsx', '.sheet{', 'CSS written into the print preview frame, which loads no theme'],
  ['packages/theme/kol-components-atoms.css:.kol-play-disc', '', 'the play disc sits on media, so its halo is black on any page'],
  ['packages/theme/kol-components-organisms.css:.kol-a4-sheet', '', 'a sheet of paper on the desk, white with a black shadow in either mode, as kol-styleguide drew it'],
  ['packages/folio/src/resume/pages/Cover.jsx', 'shadow-lg', 'the resume\'s cover, a sheet of paper on the desk, as .kol-a4-sheet (moved from kol-resume 2026-12-21)'],
  ['packages/folio/src/resume/pages/Backside.jsx', 'shadow-lg', 'the resume\'s back page, a sheet of paper on the desk, as .kol-a4-sheet (moved from kol-resume 2026-12-21)'],
  ['packages/folio/src/resume/styles/kol-kit-preview.css:.kol-kit-preview', '', 'the kit preview\'s continuous sheet, paper on the desk, as .kol-a4-sheet (moved from kol-resume 2026-12-21)'],
]

const LITERAL = /rgba?\(\s*\d|hsla?\(\s*\d|#[0-9a-fA-F]{3,8}\b/
const OLD_SCALE = /var\(--kol-shadow-(sm|md|lg|xl|inner)\)|shadow-\(--kol-shadow-(sm|md|lg|xl|inner)\)/

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    if (n === 'node_modules' || n === 'dist' || n.startsWith('.')) continue
    const p = join(dir, n)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (/\.(jsx?|mjs|css)$/.test(n)) out.push(p)
  }
  return out
}

export function typedShadows() {
  const found = []
  for (const root of [...readdirSync(join(REPO, 'packages')).map((pkg) => join(REPO, 'packages', pkg)), join(REPO, 'apps/chess/src')]) {
    if (!statSync(root).isDirectory()) continue
    for (const f of walk(root)) {
      const rel = relative(REPO, f)
      const lines = readFileSync(f, 'utf8').split('\n')
      if (f.endsWith('.css')) {
        let sel = ''
        lines.forEach((l, i) => {
          const m = l.match(/^([^{}@][^{]*)\{/)
          if (m) sel = m[1].trim().split(/[\s,]/)[0]
          if (/^\s*box-shadow\s*:/.test(l) && !l.includes('var(') && LITERAL.test(l)) found.push({ at: `${rel}:${i + 1}`, key: `${rel}:${sel}`, text: l.trim() })
          else if (/box-shadow\s*:/.test(l) && OLD_SCALE.test(l)) found.push({ at: `${rel}:${i + 1}`, key: `${rel}:${sel}`, text: l.trim() })
        })
        continue
      }
      lines.forEach((l, i) => {
        const hit = /\bshadow-(sm|md|lg|xl|2xl)\b/.test(l)
          || /shadow-\[[^\]]*(rgba?\(|#[0-9a-fA-F]{3})/.test(l)
          || OLD_SCALE.test(l)
          || (/[sS]hadow|SHADOW/.test(l) && /['"`][^'"`]*\dpx[^'"`]*(rgba?\(\s*\d|#[0-9a-fA-F]{3,8}\b)/.test(l))
        if (hit) found.push({ at: `${rel}:${i + 1}`, key: rel, text: l.trim().slice(0, 160) })
      })
    }
  }
  return found.map((x) => ({ ...x, allowed: ALLOWED.find(([k, sub]) => k === x.key && x.text.includes(sub))?.[2] ?? null }))
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const all = typedShadows()
  const bad = all.filter((x) => !x.allowed)
  for (const x of process.argv.includes('--check') ? bad : all) console.log(`  ${x.at}  ${x.allowed ? '(allowed) ' : ''}${x.text}`)
  const summary = `shadows: ${bad.length} typed, ${all.length - bad.length} allowed`
  if (process.argv.includes('--check') && bad.length) { console.log(`\n${summary} — read the shadow set or a role (20-effects.md)`); process.exit(1) }
  console.log(summary)
}
