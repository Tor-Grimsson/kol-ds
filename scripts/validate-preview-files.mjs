#!/usr/bin/env node
/**
 * validate-preview-files.mjs — the preview coverage gate (pnpm validate:preview-files).
 *
 * Sibling of validate-roster.mjs. Roster proves a component is REGISTERED;
 * this proves it is RENDERED. Registration without a preview is how the showcase
 * drifted: 26 classified components had no page anyone could look at, all of
 * kol-shell and the exhibit system among them (2026-08-15).
 *
 * THE invariant: every barrel export that the roster gate holds to a tier +
 * function must also have showcase/src/previews/<Name>.jsx — previews-registry.js
 * globs that folder, so the filename IS the registration — or appear on the
 * written NO_PREVIEW exemption with a reason. Preview files matching no live export
 * fail too: rot is caught in both directions, as in roster.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseBarrelExports, isComponentName, folderOf } from './lib/parse-barrel.mjs'
import { EXEMPT, DOCS_ONLY, DEPRECATED, NO_PREVIEW, SHOWN_IN } from '../showcase/src/nav/classification.js'
import { FAMILY_BY_NAME } from '../showcase/src/nav/families.js'
import { kindOf } from '../showcase/src/nav/kinds.js'
import { stackedReturns } from './lib/preview-stack.mjs'
import { MEMBER_OF } from '../showcase/src/lib/component-groups.js'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const PKGS = join(REPO, 'packages')
const PREVIEWS = join(REPO, 'showcase/src/previews')

function collectBarrels(pkgDir) {
  const src = join(PKGS, pkgDir, 'src')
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

const previewFiles = new Set(
  readdirSync(PREVIEWS).filter((f) => f.endsWith('.jsx')).map((f) => f.replace('.jsx', ''))
)

const errors = []
const liveNames = new Set()
let gated = 0

for (const dir of readdirSync(PKGS)) {
  const files = collectBarrels(dir)
  if (!files) continue
  for (const { name, src } of parseBarrelExports(files)) {
    if (!isComponentName(name) && !/^use[A-Z]/.test(name)) continue
    liveNames.add(name)
    if (EXEMPT[name] || DOCS_ONLY.includes(name) || DEPRECATED.includes(name) || MEMBER_OF[name]) continue
    if (dir === 'component' && folderOf(src) === 'graphics') continue
    if (/^use[A-Z]/.test(name)) continue
    if (NO_PREVIEW[name]) continue

    gated++
    if (!previewFiles.has(name))
      errors.push(`NO PREVIEW      ${dir.padEnd(14)} ${name}  (add showcase/src/previews/${name}.jsx, or a NO_PREVIEW reason)`)
  }
}

for (const name of Object.keys(FAMILY_BY_NAME)) {
  if (kindOf(name) !== 'component' || previewFiles.has(name) || NO_PREVIEW[name]) continue
  const host = SHOWN_IN[name]
  if (!host) errors.push(`UNDRAWN         ${'family'.padEnd(14)} ${name}  (a preview, a SHOWN_IN host, or a NO_PREVIEW reason)`)
  else if (!previewFiles.has(host)) errors.push(`HOST UNDRAWN    ${'SHOWN_IN'.padEnd(14)} ${name}  (its host ${host} has no preview)`)
}

const CONTENT_COLOUR = {
  picked: ['Button', 'ColorField', 'ColorInputRow', 'ColorPickerPopover', 'ColorRamp', 'ColorSwatch', 'JackSocket',
    'KineticPanel', 'LabeledJack', 'MediaTile', 'OverlayGradientHandles', 'PageControls', 'PopoverPaint', 'PopoverSolid',
    'PopoverStyles', 'RailTweaks', 'ReadingSettings', 'SearchPopover', 'SliderStops', 'SpectrumControls', 'StepList',
    'SwatchCaption', 'SwatchControls', 'SwatchGrid', 'SwatchTile', 'Table', 'WindowColor', 'WindowSwatches'],
  picture: ['AppFloatNav', 'ArticleHeader', 'BackgroundVideo', 'BentoCard', 'CaptureCard', 'CardFeatureItem', 'CatalogPage',
    'CategoryPage', 'CloseButton', 'ColumnBrowser', 'ContentCard', 'ContinueCard', 'DiagonalMarqueeRiver', 'FeaturedCarousel',
    'FeaturesCardSection', 'FieldRow', 'Figure', 'FullBleedHero', 'GalleryCarousel', 'HubHome', 'ImageBlock', 'KanbanColumn',
    'MediaPlayer', 'ParallaxShelf', 'PlaybackBar', 'SectionCardItem', 'SectionCards', 'SectionHero', 'SiteHero', 'StackHero',
    'TiltBento', 'TiltCard', 'ToggleCheckbox', 'VideoBlock', 'WindowAssets', 'WindowVersions'],
}
const contentColour = new Set(Object.values(CONTENT_COLOUR).flat())
const TYPED_COLOUR = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/
const TYPED_MONO = /\bfont-mono\b|--kol-font-family-mono|fontFamily[=:]\s*['"{][^'"}]*mono/i
for (const file of previewFiles) {
  const code = readFileSync(join(PREVIEWS, `${file}.jsx`), 'utf8').replace(/\/\*[\s\S]*?\*\/|(?<![:\w])\/\/[^\n]*/g, '')
  if (TYPED_MONO.test(code)) errors.push(`TYPED MONO      ${'preview'.padEnd(14)} ${file}  (a KOL type class that follows the Style)`)
  if (stackedReturns(file, readFileSync(join(PREVIEWS, `${file}.jsx`), 'utf8')).length)
    errors.push(`STACKED         ${'preview'.padEnd(14)} ${file}  (default draws it more than once: one in default, the rest in examples)`)
  const typed = TYPED_COLOUR.test(code)
  if (typed && !contentColour.has(file)) errors.push(`TYPED COLOUR    ${'preview'.padEnd(14)} ${file}  (a token, or list it in CONTENT_COLOUR with its kind)`)
  if (!typed && contentColour.has(file)) errors.push(`STALE CONTENT   ${'preview'.padEnd(14)} ${file}  (types no colour now: drop it from CONTENT_COLOUR)`)
}

for (const name of Object.keys(NO_PREVIEW)) {
  if (!liveNames.has(name)) errors.push(`DEAD KEY     ${'NO_PREVIEW'.padEnd(14)} ${name}  (no barrel exports it)`)
  else if (previewFiles.has(name)) errors.push(`STALE EXEMPT ${'NO_PREVIEW'.padEnd(14)} ${name}  (it has a preview now — drop the exemption)`)
}

if (errors.length) {
  console.error(`previews: ${errors.length} violation(s)\n`)
  for (const e of errors.sort()) console.error('  ' + e)
  process.exit(1)
}
console.log(`previews: clean (${gated} components rendered, ${Object.keys(NO_PREVIEW).length} exempt)`)
