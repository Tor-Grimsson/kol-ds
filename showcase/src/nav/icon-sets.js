import { KOL_ICON_SET_INTERFACE, KOL_ICON_SET_EDITOR, KOL_ICON_SET_SIGNAL, KOL_ICON_SET_EXTERNAL } from '@kolkrabbi/kol-icons'
import { ICON_CATEGORIES } from './icon-categories.js'

export const ICON_SETS = {
  'kol-icon-set-interface': {
    label: 'kol-icon-set-interface',
    title: 'Interface',
    groups: KOL_ICON_SET_INTERFACE,
  },
  'kol-icon-set-editor': {
    label: 'kol-icon-set-editor',
    title: 'Editor',
    groups: KOL_ICON_SET_EDITOR,
  },
  'kol-icon-set-signal': {
    label: 'kol-icon-set-signal',
    title: 'Signal',
    groups: KOL_ICON_SET_SIGNAL,
  },
  'kol-icon-set-external': {
    label: 'kol-icon-set-external',
    title: 'External',
    groups: KOL_ICON_SET_EXTERNAL,
  },
}

const ORDER = ['arrows', 'pages', 'square', 'circle', 'lines', 'dots', 'triangle', 'nodes', 'objects', 'direction', 'actions', 'navigation', 'status', 'layout', 'files', 'charts', 'flow', 'design', 'shapes',
  'typography', 'media', 'devices', 'code', 'people', 'games', 'communication', 'commerce', 'places', 'planning']
const LABELS = {}
export const label = (f) => LABELS[f] ?? f.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())
export const byOrder = (a, b) => {
  const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b)
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.localeCompare(b)
}
export const iconGroups = (setKey) => Object.keys(ICON_SETS[setKey]?.groups ?? {}).sort(byOrder).map((folder) => ({ folder, label: label(folder), count: ICON_SETS[setKey].groups[folder].length }))
export const iconCategories = (setKey) => {
  const groups = iconGroups(setKey)
  const cats = (ICON_CATEGORIES[setKey] ?? []).map((c) => ({ ...c, groups: groups.filter((g) => c.groups.includes(g.folder)) }))
  const placed = new Set(cats.flatMap((c) => c.groups.map((g) => g.folder)))
  return [...cats, ...groups.filter((g) => !placed.has(g.folder))]
}

