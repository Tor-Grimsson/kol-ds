import { lazy } from 'react'

const Print = lazy(() => import('./Print.jsx'))
const PRINT = { id: 'print', icon: 'file-text', label: 'Print', path: '/print', element: Print, frame: false }

let own = [PRINT]
let listed = []
let moved = new Set()
let print = {}
let account = null
let bar = null
let pictures = []
let hero = false
let media = null

export const setPrintConfig = (p) => { print = p ?? {} }
export const printConfig = () => print
export const setMediaConfig = (m) => { media = m ?? null }
export const mediaConfig = () => media
export const setAccount = (a) => { account = a ?? null }
export const accountOf = () => account
export const setPhonePlaces = (places) => { bar = places ?? null }
export const phonePlaces = () => bar ?? [{ icon: 'library', label: 'Library', path: '/' }, ...switcherPlaces().map((p) => ({ icon: p.icon ?? 'file', label: p.label, path: addressOf(p) }))]
export const setShelfPictures = (list) => { pictures = list ?? [] }
export const setHero = (on) => { hero = !!on }
export const hasHero = () => hero
export const shelfPicture = () => pictures[Math.floor(Math.random() * pictures.length)]

export function setPlaces(features, pages = [], shelves = []) {
  own = [...features, PRINT]
  moved = new Set()
  listed = pages.map((p) => {
    const feature = own.find((f) => f.id === (typeof p === 'string' ? p : !p.path && p.id))
    if (feature) {
      moved.add(feature)
      return p.children ? { ...feature, children: [...(feature.children ?? []), ...p.children] } : feature
    }
    if (typeof p !== 'string') return p
    const shelf = shelves.find((s) => s.id === p)
    return shelf ? { id: shelf.id, icon: 'folder', label: shelf.label, shelf: shelf.id } : null
  }).filter(Boolean)
}

export const ownPlaces = () => own.filter((f) => !moved.has(f))
export const listedPlaces = () => listed
export const switcherPlaces = () => [...listed.filter((p) => !p.shelf), ...ownPlaces()]
export const isHome = (pathname) => ['/', '/landing', '/library'].includes(pathname)
export const isListedShelf = (id) => listed.some((p) => p.shelf === id)

const flatten = (list) => list.flatMap((p) => [p, ...flatten(p.children ?? [])])
export const routedPlaces = () => [...new Map([...ownPlaces(), ...listed].flatMap((p) => flatten([p])).filter((p) => p.path && p.element).map((p) => [p.path, p])).values()]

export const addressOf = (p) => (p.shelf ? `/?shelf=${p.shelf}` : p.element || !p.children?.length ? p.path : addressOf(p.children[0]))

const under = (pathname, path) => pathname === path || pathname.startsWith(`${path}/`)

export function trailOf(pathname, list = [...ownPlaces(), ...listed], parent) {
  let best = []
  let depth = -1
  for (const p of list) {
    const deeper = p.children ? trailOf(pathname, p.children, p) : []
    const here = p.path && (p.path === parent?.path ? pathname === p.path : under(pathname, p.path))
    if (!deeper.length && !here) continue
    const reach = Math.max(here ? p.path.length : 0, ...deeper.map((d) => d.path?.length ?? 0))
    if (reach > depth) { best = [p, ...deeper]; depth = reach }
  }
  return best
}
