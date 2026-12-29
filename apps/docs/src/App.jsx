import { DocsSite } from '@kolkrabbi/kol-shell'
import { headingId } from '@kolkrabbi/kol-framework'
import mark from '../../../public/identity/kol-ds/kol-ds-logomark.svg?raw'
import { PAGES, SECTIONS } from './docs/pages.js'

const PICTURES = Object.fromEntries(Object.entries(import.meta.glob('./docs/_assets/*', { query: '?url', import: 'default', eager: true })).map(([file, url]) => [file.split('/').at(-1), url]))
const resolve = ({ name, heading, embed, page }) => {
  if (embed) return PICTURES[name]
  const to = name ? PAGES.find((p) => p.name === name) : page
  return to && `${to.href}${heading ? `#${headingId(heading)}` : ''}`
}

/** Docs by itself: the docs site form (docs/documentation/04-compositions/27-docs-set.md), over the markdown in `docs/`. */
export default function App() {
  return <DocsSite name="KOL" markSvg={mark} line="Set KOL up, write a page, and look up its parts." sections={SECTIONS} resolve={resolve} />
}
