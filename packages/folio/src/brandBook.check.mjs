import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { isBrandBook, brandBlocks } from './brandBook.js'

const dir = new URL('../../../.kol/llm-context/lobby-history/_assets/2026-12-09-folio-brand-book/brand/', import.meta.url)
const pages = readdirSync(dir).filter((f) => /^\d\d-.+\.md$/.test(f))
const body = (s) => s.replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/^\s*# .*\n/, '')
const read = (f) => readFileSync(new URL(f, dir), 'utf8')
const blocks = (f) => brandBlocks(body(read(f)))
const count = (f, kind, of) => blocks(f).filter((b) => b.kind === kind).reduce((n, b) => n + b[of].length, 0)

assert.equal(pages.length, 8)
assert.ok(pages.every((f) => isBrandBook(read(f))), 'every page reads in brand-book mode')
assert.equal(isBrandBook('---\ntype: brand\n---\n'), true)
assert.equal(isBrandBook('---\ntype: reference\n---\n'), false)

const rampHex = (read('05-colour.md').split('## Ramps')[1].match(/`#[0-9A-F]{6}`/gi) ?? []).length
const embeds = (f) => (read(f).match(/^!\[\[.+\]\]$/gm) ?? []).length
const families = (read('06-typography.md').match(/^\| `--kol-font-family/gm) ?? []).length
const got = {
  swatches: count('05-colour.md', 'ramp', 'stops'), rampHex,
  logoCells: count('04-logos.md', 'images', 'items'), logoEmbeds: embeds('04-logos.md'),
  assetCells: count('07-assets.md', 'images', 'items'), assetEmbeds: embeds('07-assets.md'),
  specimens: count('06-typography.md', 'families', 'rows'), families,
  scale: count('06-typography.md', 'scale', 'rows'),
}
console.log(got)
assert.equal(got.swatches, got.rampHex)
assert.equal(got.logoCells, got.logoEmbeds)
assert.equal(got.assetCells, got.assetEmbeds)
assert.equal(got.specimens, got.families)
assert.ok(blocks('04-logos.md').some((b) => b.kind === 'md' && b.text.includes('| Mark | Id |')), 'the logo table stays a table')
assert.ok(blocks('05-colour.md').some((b) => b.kind === 'md' && b.text.includes('| Token | Resolves to |')), 'the anchors stay a table')
console.log('brandBook: ok')
