export { TABS, CLIENT, tabPath } from './tabs.js'

export const DOC_MODULES = import.meta.glob('./docs/**/*.md', { query: '?raw', import: 'default', eager: true })
export const REVIEW_MODULES = import.meta.glob('./research/**/*.md', { query: '?raw', import: 'default', eager: true })
const ASSET_URLS = import.meta.glob('./docs/**/_assets/**/*', { query: '?url', import: 'default', eager: true })

export const docSource = (file) => DOC_MODULES[`./docs/${file}`]

const stem = (p) => p.replace(/\.[a-z0-9]+$/i, '')
const BY_STEM = Object.fromEntries(Object.entries(ASSET_URLS).map(([p, url]) => [stem(p), url]))
export const assetUrl = (docFile, name) => {
  const section = docFile.split('/')[0]
  return BY_STEM[stem(`./docs/${section}/_assets/${name}`)] ?? BY_STEM[stem(`./docs/_assets/${name}`)] ?? null
}
