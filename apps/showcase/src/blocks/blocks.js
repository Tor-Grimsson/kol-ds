import { slugOf } from '../catalog.js'
import { ABOUT } from './about.js'

const LAYOUTS = import.meta.glob('./layouts/*.jsx', { import: 'default' })
const RAW = import.meta.glob([
  './layouts/*.jsx',
  '../../../docs/src/App.jsx',
  '../../../folio/src/App.jsx',
  '../../../folio/src/docs/Docs.jsx',
  '../../../layouts/src/App.jsx',
  '../../../layouts/src/media/App.jsx',
  '../../../layouts/src/studio/App.jsx',
  '../../../media/src/App.jsx',
  '../../../metric/src/demo7/DemoSeven.jsx',
], { query: '?raw', import: 'default', eager: true })

const PEERS = {
  '@kolkrabbi/kol-database': ['@kolkrabbi/kol-component', '@kolkrabbi/kol-icons'],
  '@kolkrabbi/kol-component': ['@kolkrabbi/kol-icons'],
  '@kolkrabbi/kol-shell': ['@kolkrabbi/kol-component', '@kolkrabbi/kol-framework', '@kolkrabbi/kol-icons'],
}

/** A block or a product by its name on the site: its sentence, its component page and what its bar switches between. */
export function blockOf(name) {
  const slug = slugOf(name)
  if (!LAYOUTS[`./layouts/${slug}.jsx`]) return null
  const { text, choice, component, frames } = ABOUT[slug]
  return { slug, text, component, frames, choices: choice ? [choice] : [] }
}

const optionOf = (choice, value) => choice?.options.find((o) => o.value === value)

/** The code of a block with one value picked, its file's name, and the line that installs what it imports. */
export function codeOf(slug, value) {
  const { choice, code: whole } = ABOUT[slug]
  const app = optionOf(choice, value)?.code ?? whole
  const code = RAW[app ? `../../../${app}` : `./layouts/${slug}.jsx`].trim()
  const used = [...new Set([...code.matchAll(/from '(@kolkrabbi\/[a-z-]+)/g)].map((m) => m[1]))]
  const pkgs = [...new Set([...used, ...used.flatMap((p) => PEERS[p] ?? []), '@kolkrabbi/kol-theme'])]
  return { code, file: app ? `apps/${app}` : `${slug}.jsx`, install: `pnpm add ${pkgs.join(' ')}` }
}

/** The address a block stands at alone, with the picked value and the page it opens on. */
export function viewHref(slug, value) {
  const { choice, at } = ABOUT[slug]
  return `/view/${slug}${choice ? `/${value}${optionOf(choice, value).at ?? ''}` : ''}${at ?? ''}`
}

/** What a view address asks for: the layout to load, its props, where it stands, and the full address when the given one is short. */
export function viewAt(path) {
  const [, , slug, value] = path.split('/')
  const about = ABOUT[slug]
  if (!about) return null
  const { choice, router = true } = about
  const picked = choice && (optionOf(choice, value) ? value : choice.default)
  const base = `/view/${slug}${choice ? `/${picked}` : ''}`
  const rest = path.slice(1).split('/').slice(choice ? 3 : 2).filter(Boolean)
  return { load: LAYOUTS[`./layouts/${slug}.jsx`], props: choice ? { [choice.name]: picked } : {}, base, router, href: rest.length ? path : viewHref(slug, picked) }
}
