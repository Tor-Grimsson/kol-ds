import { slugOf } from '../catalog.js'
import { ABOUT, MOVED_VIEWS } from './about.js'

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
const FILES = import.meta.glob([
  './layouts/*.jsx',
  '../../../{docs,folio,media,metric}/src/**/*.{js,jsx,css}',
  '../../../layouts/src/*.{js,jsx,css}',
  '../../../layouts/src/{media,studio}/**/*.{js,jsx,css}',
  '!../../../**/{fixture,data}/**',
], { query: '?raw', import: 'default' })

const PEERS = {
  '@kolkrabbi/kol-database': ['@kolkrabbi/kol-component', '@kolkrabbi/kol-icons'],
  '@kolkrabbi/kol-component': ['@kolkrabbi/kol-icons'],
  '@kolkrabbi/kol-shell': ['@kolkrabbi/kol-component', '@kolkrabbi/kol-framework', '@kolkrabbi/kol-icons'],
}

const optionOf = (choice, value) => choice?.options.find((o) => o.value === value)

/** A block or a product by its slug: its words, its component page, its parts and what its bar switches between. */
export function blockOf(slug) {
  if (!LAYOUTS[`./layouts/${slug}.jsx`]) return null
  const { choice, ...about } = ABOUT[slug]
  return { slug, ...about, choices: choice ? [choice] : [] }
}

/** The sentence of a block, or of the value picked where that has its own. */
export const textOf = (slug, value) => optionOf(ABOUT[slug].choice, value)?.text ?? ABOUT[slug].text

/** The files behind a block with one value picked, `main` the one to open first, and the line that installs what it imports. */
export function codeOf(slug, value) {
  const { choice, code: whole, src } = ABOUT[slug]
  const app = optionOf(choice, value)?.code ?? whole
  const key = app ? `../../../${app}` : `./layouts/${slug}.jsx`
  const used = [...new Set([...RAW[key].matchAll(/from ['"](@kolkrabbi\/[a-z-]+)/g)].map((m) => m[1]))]
  const pkgs = [...new Set([...used, ...used.flatMap((p) => PEERS[p] ?? []), '@kolkrabbi/kol-theme'])]
  const folder = app && `../../../${src ?? app.slice(0, app.lastIndexOf('/'))}/`
  const flat = folder === '../../../layouts/src/'
  const names = app
    ? Object.keys(FILES).filter((k) => k.startsWith(folder) && !(flat && k.slice(folder.length).includes('/')))
    : [key, ...[...RAW[key].matchAll(/from '\.\/([a-z-]+\.jsx)'/g)].map((m) => `./layouts/${m[1]}`)]
  const nameOf = (k) => (app ? k.replace('../../../', '') : k.replace('./layouts/', 'blocks/'))
  return { files: names.map((k) => ({ path: nameOf(k), load: FILES[k] })), main: nameOf(key), install: `pnpm add ${pkgs.join(' ')}` }
}

/** The address a block stands at alone, with the picked value and the page it opens on. */
export function viewHref(slug, value) {
  const { choice, at } = ABOUT[slug]
  return `/view/${slug}${choice ? `/${value}${optionOf(choice, value).at ?? ''}` : ''}${at ?? ''}`
}

/** What a view address asks for: the layout to load, its props, where it stands, and the full address when the given one is short. */
export function viewAt(path) {
  const old = path.split('/')[2]
  if (MOVED_VIEWS[old]) return viewAt(path.replace(`/view/${old}`, `/view/${MOVED_VIEWS[old]}`))
  const [, , slug, value] = path.split('/')
  const about = ABOUT[slug]
  if (!about) return null
  const { choice, router = true } = about
  const picked = choice && (optionOf(choice, value) ? value : choice.default)
  const base = `/view/${slug}${choice ? `/${picked}` : ''}`
  const rest = path.slice(1).split('/').slice(choice ? 3 : 2).filter(Boolean)
  return { load: LAYOUTS[`./layouts/${slug}.jsx`], props: choice ? { [choice.name]: picked } : {}, base, router, href: rest.length ? path : viewHref(slug, picked) }
}
