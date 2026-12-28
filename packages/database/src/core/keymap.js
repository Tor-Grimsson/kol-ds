const mac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform ?? '')
const MOD = mac ? '⌘' : 'Ctrl+'
const ENTER = mac ? '↵' : 'Enter'

/** Where a key works. `page` is anywhere but the editor, so it holds in the result too. */
export const SCOPES = { any: 'Anywhere', page: 'Outside the editor', editor: 'Editor', grid: 'Result' }

export const KEYMAP = [
  { id: 'help', scope: 'any', key: 'F1', label: 'F1', about: 'Help' },
  { id: 'run', scope: 'any', mod: true, key: 'Enter', label: `${MOD}${ENTER}`, about: 'Run' },
  { id: 'save', scope: 'any', mod: true, key: 's', label: `${MOD}S`, about: 'Save query' },
  { id: 'search', scope: 'page', key: 'q', label: 'Q', about: 'Search queries' },
  { id: 'filter', scope: 'page', key: '/', label: '/', about: 'Filter' },
  { id: 'complete', scope: 'editor', label: 'Ctrl+Space', about: 'Complete a name' },
  { id: 'move', scope: 'grid', label: '↑↓←→', about: 'Move' },
  { id: 'peek', scope: 'grid', key: 'Enter', label: 'Enter', about: 'Peek row' },
  { id: 'sort', scope: 'grid', key: 's', label: 'S', about: 'Sort by column' },
]

const holds = (k, scope) => k.scope === 'any' || k.scope === scope || (k.scope === 'page' && scope === 'grid')

export const matches = (e, k) => !!k.key && !e.altKey && !!k.mod === (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === k.key.toLowerCase()
export const keyFor = (e, scope, table = KEYMAP) => table.find((k) => holds(k, scope) && matches(e, k))

/** The keys that work where the cursor is, as `[label, about]` rows. */
export const keyRows = (scope, table = KEYMAP) => table.filter((k) => holds(k, scope)).map((k) => [k.label, k.about])

/** Every key in its section, as the help window lists them. */
export const keySections = (table = KEYMAP) => Object.entries(SCOPES).map(([scope, section]) => ({
  section, items: table.filter((k) => k.scope === scope).map((k) => ({ id: k.id, label: k.about, combo: k.label })),
}))
