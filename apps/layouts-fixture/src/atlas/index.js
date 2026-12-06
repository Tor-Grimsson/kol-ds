/* kol-atlas's documents as Vite modules (carried from document-fixture 2026-12-05, when it left with the brand side): the
 * markdown of every client page and research review, kol-atlas's tab table, and the two images the previews show. The
 * other embedded images stayed behind, so `assetUrl` answers null for them. Vite-only: the files arrive through
 * import.meta.glob. */
export { TABS, CLIENT, tabPath } from './tabs.js'

/* the documents' source, by their path under ./docs (TABS[n].file) */
export const DOC_MODULES = import.meta.glob('./docs/**/*.md', { query: '?raw', import: 'default', eager: true })
/* the research reviews, by their path under ./research */
export const REVIEW_MODULES = import.meta.glob('./research/**/*.md', { query: '?raw', import: 'default', eager: true })
/* the embedded images carried, by their path under ./docs */
const ASSET_URLS = import.meta.glob('./docs/**/_assets/**/*', { query: '?url', import: 'default', eager: true })

export const docSource = (file) => DOC_MODULES[`./docs/${file}`]

/* `![[name]]` → the file beside the document (its section's _assets) or the shared _assets, by STEM (a raster over
 * 150 KB was carried as a 1200px JPEG, so its extension may differ from the embed's) */
const stem = (p) => p.replace(/\.[a-z0-9]+$/i, '')
const BY_STEM = Object.fromEntries(Object.entries(ASSET_URLS).map(([p, url]) => [stem(p), url]))
export const assetUrl = (docFile, name) => {
  const section = docFile.split('/')[0]
  return BY_STEM[stem(`./docs/${section}/_assets/${name}`)] ?? BY_STEM[stem(`./docs/_assets/${name}`)] ?? null
}
