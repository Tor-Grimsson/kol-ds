#!/usr/bin/env node
/**
 * extract-sitemap.mjs: write public/sitemap.xml from the showcase's own page list (apps/showcase/src/catalog.js), so the
 * sitemap follows the site. Runs in `pnpm build:all`.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..')
const ORIGIN = 'https://ui.kolkrabbi.io'
const SITE = join(REPO, 'apps/showcase/src')

const content = Object.fromEntries(readdirSync(join(SITE, 'content')).map((f) => [`./content/${f}`, f]))
const catalog = readFileSync(join(SITE, 'catalog.js'), 'utf8').replace(/import\.meta\.glob\([^)]*\)/, () => JSON.stringify(content))
const { SECTIONS, pagesIn, hrefOf } = await import(`data:text/javascript,${encodeURIComponent(catalog)}`)

const paths = [...new Set(['/', ...SECTIONS.flatMap((s) => [s.path, ...pagesIn(s).map((p) => hrefOf(s, p.name))])])].sort()

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(join(REPO, 'public/sitemap.xml'), xml)
console.log(`sitemap: ${paths.length} urls → public/sitemap.xml`)
