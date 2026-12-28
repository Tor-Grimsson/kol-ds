import { createSearch } from '@kolkrabbi/kol-search'
import { KOL_ICON_ALIASES, KOL_ICON_META, getTags } from '@kolkrabbi/kol-icons'

export const words = (id) => `${id[0].toUpperCase()}${id.slice(1).replaceAll('-', ' ')}`
const aliases = Object.groupBy(Object.keys(KOL_ICON_ALIASES), (alias) => KOL_ICON_ALIASES[alias])

/** Every icon of the four sets. `tags` is what a word is looked for in: the icon's tags and its other names. */
export const ICONS = Object.entries(KOL_ICON_META).map(([name, { group, cut }]) => (
  { id: name, title: name, group, cut, tag: getTags(name), aliases: aliases[name] ?? [], tags: [...getTags(name), ...(aliases[name] ?? [])] }
)).sort((a, b) => a.id.localeCompare(b.id))

/** The groups, A to Z, with the brands last. */
export const ICON_GROUPS = Object.entries(Object.groupBy(ICONS, (i) => i.group))
  .map(([id, icons]) => ({ id, label: words(id), count: icons.length, own: icons.some((i) => i.cut === 'color') }))
  .sort((a, b) => (a.id === 'brands') - (b.id === 'brands') || a.id.localeCompare(b.id))
const OWN = new Set(ICON_GROUPS.filter((g) => g.own).map((g) => g.id))
/** All: every icon but the groups drawn in colours of their own, the flags and the brands. */
export const ICONS_ALL = ICONS.filter((i) => !OWN.has(i.group))

export const ICON_SEARCH = createSearch({
  given: 'Name',
  types: [{ id: 'icons', label: 'Icons', icon: 'grid', items: ICONS }],
  filters: [
    { id: 'group', label: 'Group', all: 'All groups', hint: 'Filter by group', single: true, field: 'group', labelOf: words },
    { id: 'cut', label: 'Cut', all: 'All cuts', hint: 'Filter by cut', field: 'cut', labelOf: words },
    { id: 'tag', label: 'Tag', all: 'All tags', hint: 'Filter by tag', field: 'tag' },
  ],
})
