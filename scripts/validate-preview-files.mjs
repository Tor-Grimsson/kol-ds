#!/usr/bin/env node
/**
 * validate-preview-files.mjs: the preview coverage gate (pnpm validate:preview-files).
 *
 * Sibling of validate-roster.mjs. Roster proves a part has a home; this proves the home DRAWS it.
 * Since plan-2026-12-16-small-kol-code 3.3 the showcase is apps/showcase (pages `src/content/<slug>.md`,
 * examples `src/examples/<slug>/<id>.jsx`).
 *
 *   UNDRAWN          a part a page lists in `parts:` that no example draws: imported by one, or drawn
 *                    inside a part that is (its own source renders `<Name`)
 *   NO EXAMPLE       a page names an example in `examples:` that has no file
 *   UNLISTED         an example file its page does not name, so the page never shows it
 *   NO PAGE          an examples folder with no page
 *   EXAMPLE NAME     an example's function is not called `Example`: the name shows in the code block only, so
 *                    every file has the same one (plan-2026-12-19-button-seven-looks 13.4)
 *   TYPED MONO       an example sets the mono face itself: a KOL type class follows the Style
 *   TYPED COLOUR     an example types a colour: a token, unless its page's content is colour (CONTENT_COLOUR)
 */
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { barrelExports, readShowcase, drawnParts, SHOWCASE } from './lib/new-showcase.mjs'

/** Pages whose examples are about colour: the colour typed in them is the content. */
const CONTENT_COLOUR = {
  'picker-fill': 'the colours picked and shown are the content',
  eyedropper: 'the picked colour is the content',
  output: 'the picture drawn in the box is the content',
  'rail-tweaks': 'the colours a row holds are the content',
  'window-frame': 'the picture drawn in the output is the content',
  'palette-generator': 'the palette built from a colour is the content',
  stroke: 'the stroke\'s colour is the content',
  swatch: 'the swatch\'s colour is the content',
  'swatch-stack': 'the swatches\' colours are the content',
}

const exports = barrelExports()
const { pages, exampleFiles, imported } = readShowcase()
const drawn = drawnParts(exports, imported)
const errors = []

for (const { slug, parts, examples } of pages) {
  for (const part of parts) if (!drawn.has(part)) errors.push(`UNDRAWN       ${slug.padEnd(20)} ${part}  (an example that draws it, or take it out of parts:)`)
  for (const id of examples) if (!existsSync(join(SHOWCASE, 'examples', slug, `${id}.jsx`))) errors.push(`NO EXAMPLE    ${slug.padEnd(20)} ${id}  (examples/${slug}/${id}.jsx)`)
}

const pageOf = new Map(pages.map((p) => [p.slug, p]))
const TYPED_COLOUR = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/
const TYPED_MONO = /\bfont-mono\b|--kol-font-family-mono|fontFamily[=:]\s*['"{][^'"}]*mono/i
for (const file of exampleFiles) {
  const [, slug, name] = file.split('/')
  const page = pageOf.get(slug)
  if (!page) { errors.push(`NO PAGE       ${slug.padEnd(20)} ${name}  (content/${slug}.md)`); continue }
  if (name?.endsWith('.jsx') && !page.examples.includes(name.replace(/\.jsx$/, ''))) errors.push(`UNLISTED      ${slug.padEnd(20)} ${name}  (name it in the page's examples:)`)
  const code = readFileSync(join(SHOWCASE, file), 'utf8').replace(/\/\*[\s\S]*?\*\/|(?<![:\w])\/\/[^\n]*/g, '')
  if (name?.endsWith('.jsx') && !/export default (async )?function Example\(/.test(code)) errors.push(`EXAMPLE NAME  ${slug.padEnd(20)} ${name}  (export default function Example())`)
  if (TYPED_MONO.test(code)) errors.push(`TYPED MONO    ${slug.padEnd(20)} ${name}  (a KOL type class that follows the Style)`)
  if (TYPED_COLOUR.test(code) && !CONTENT_COLOUR[slug]) errors.push(`TYPED COLOUR  ${slug.padEnd(20)} ${name}  (a token, or give the page a CONTENT_COLOUR reason)`)
}
for (const slug of Object.keys(CONTENT_COLOUR)) {
  if (!pageOf.has(slug)) errors.push(`DEAD KEY      ${'CONTENT_COLOUR'.padEnd(20)} ${slug}  (no such page)`)
}

if (errors.length) {
  console.error(`previews: ${errors.length} violation(s)\n`)
  for (const e of errors.sort()) console.error('  ' + e)
  process.exit(1)
}
console.log(`previews: clean (${pages.length} pages, ${exampleFiles.length} example files, every listed part drawn)`)
