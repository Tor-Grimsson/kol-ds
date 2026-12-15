import { buildCorpus } from './corpus.js'

export const DOC_MODULES = import.meta.glob('./docs/**/*.md', { eager: true, query: '?raw', import: 'default' })

export const CORPUS = buildCorpus(DOC_MODULES)

export { SPACES, DEV_PAGES, docHref, docSpace, componentHref, buildCorpus } from './corpus.js'
export { COMPONENTS, BLOCKS, SETS } from './components.js'
