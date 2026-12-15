import { createSearch, dateFilter } from '@kolkrabbi/kol-search'

const WORDS = ['Harbour', 'Signal', 'Knowledge', 'Lantern', 'Atlas', 'Meridian', 'Bingo', 'Compass', 'Tide', 'Orchard', 'Beacon', 'Quarry', 'Ledger', 'Voyage', 'Summit', 'Archive']
const KINDS = ['notes', 'manual', 'report', 'sketch', 'index']
const PEOPLE = ['Ada Voyager', 'Þórunn Æsudóttir', 'Max Reyes', 'Íris Öfjörð', 'Noor Haddad']
const FOLDERS = ['Field work', 'Library', 'Studio', 'Archive']
const NOW = Date.parse('2026-12-15')
const day = (n) => new Date(NOW - n * 864e5).toISOString().slice(0, 10)

const make = (type, n, extra = () => ({})) => Array.from({ length: n }, (_, i) => ({
  id: `${type}-${i}`, title: `${WORDS[i % WORDS.length]} ${KINDS[(i * 7) % KINDS.length]}${i >= WORDS.length ? ` ${i}` : ''}`,
  folder: FOLDERS[i % FOLDERS.length], by: PEOPLE[i % PEOPLE.length], tags: [`tag ${i % 6}`], date: day((i * 13) % 900), icon: 'file-text', ...extra(i),
}))

const FILTERS = [
  { id: 'by', label: 'By', all: 'Anyone', hint: 'Filter by file creator', field: 'by' },
  { id: 'in', label: 'In', all: 'All folders', hint: 'Filter by folder', field: 'folder' },
  { id: 'tag', label: 'Tag', all: 'All tags', hint: 'Filter by tag', field: 'tags' },
  dateFilter({ hint: 'Filter by last edit', now: () => NOW }),
]
const SORTS = [
  { id: 'title', label: 'Name', by: (a, b) => a.title.localeCompare(b.title) },
  { id: 'date', label: 'Last edit', orders: [['desc', 'Newest first'], ['asc', 'Oldest first']], by: (a, b) => a.date.localeCompare(b.date) },
]
const PLUGINS = [{ id: 'plugins', label: 'Plugins', icon: 'grid', items: make('plugin', 30, () => ({ icon: 'grid' })) }]
const SCOPES = [{ id: 'library', label: 'Library', test: (i) => i.folder === 'Library' }, { id: 'community', label: 'Community', types: PLUGINS }]

const base = () => [
  { id: 'files', label: 'Files', icon: 'file-text', items: make('file', 48) },
  { id: 'folders', label: 'Folders', icon: 'folder', items: make('folder', 12, () => ({ icon: 'folder' })) },
  { id: 'people', label: 'People', icon: 'user', items: PEOPLE.map((title, i) => ({ id: `p${i}`, title, icon: 'user', date: day(i) })) },
]
const model = (types, more = {}) => createSearch({ types, filters: FILTERS, sorts: SORTS, scopes: SCOPES, ...more })

const LONG = [
  'The complete and unabridged harbour survey of the northern coast, with every sounding, chart, tide table and appendix from 1911',
  '🗺️ Atlas of maps 🧭 with emoji 🐙 in its name',
  'Þórður Æsuson og ferðin að Öxarfirði', 'Ævintýri á gönguför', 'Ðrangey',
]

export const CASES = {
  usual: { label: 'Usual', model: () => model(base()) },
  many: { label: '10 000 items', model: () => model([{ id: 'files', label: 'Files', icon: 'file-text', items: make('file', 10000) }, ...base().slice(1)]) },
  none: { label: '0 items', model: () => model([{ id: 'files', label: 'Files', items: [] }, { id: 'folders', label: 'Folders', items: [] }]) },
  capped: { label: 'Over 100, a server', model: () => model(base()), server: { wait: 120, cap: 100 } },
  tabs: { label: '8 tabs, 8 filters', model: () => {
    const extra = ['Status', 'Client', 'Region', 'Format']
    const kinds = ['Files', 'Folders', 'People', 'Decks', 'Sketches', 'Reports', 'Plugins', 'Connectors']
    return createSearch({
      types: kinds.map((label, t) => ({ id: label.toLowerCase(), label, items: t === 7 ? [] : make(label, 40 - t * 4, (i) => Object.fromEntries(extra.map((e, k) => [e.toLowerCase(), `${e} ${(i + k) % 4}`]))) })),
      filters: [...FILTERS, ...extra.map((e) => ({ id: e.toLowerCase(), label: e, all: `Any ${e.toLowerCase()}`, hint: `Filter by ${e.toLowerCase()}`, field: e.toLowerCase() }))], sorts: SORTS,
    })
  } },
  values: { label: '500 values in a filter', model: () => model([{ id: 'files', label: 'Files', items: make('file', 1000, (i) => ({ tags: [`tag ${i % 500}`] })) }]) },
  names: { label: 'Long and odd names', model: () => model([{ id: 'files', label: 'Files', items: [...LONG.map((title, i) => ({ id: `l${i}`, title, icon: 'file-text', date: day(i), folder: 'Library', by: PEOPLE[1] })), ...make('file', 12)] }]) },
  slow: { label: 'A slow server', model: () => model(base()), server: { wait: 1500 } },
  failed: { label: 'A failed server', model: () => model(base()), server: { wait: 120, fails: true } },
  gone: { label: 'Locked, deleted, moved', model: () => model([{ id: 'files', label: 'Files', items: make('file', 24, (i) => ({ state: [null, 'locked', 'deleted', 'moved'][i % 4] })) }]) },
  plain: { label: 'One type, no filters', model: () => createSearch({ types: [{ id: 'files', label: 'Files', items: make('file', 30) }] }) },
}

export const STATE_NOTE = { locked: 'Password protected', deleted: 'Deleted', moved: 'Moved to Archive' }
export const closed = (item) => item.state === 'locked' || item.state === 'deleted'

export const serverOf = ({ wait, cap, fails }, m) => {
  let asked = 0
  return (state, { signal }) => new Promise((resolve, reject) => {
    asked += 1
    const late = asked % 2 ? wait : wait / 3
    const t = setTimeout(() => {
      if (fails && !window.__searchAnswers) return reject(new Error('503'))
      const big = cap ? Array.from({ length: cap }, (_, i) => ({ id: `s${i}`, title: `${state.q || 'File'} ${i}`, icon: 'file-text', date: day(i) })) : null
      return resolve(Object.fromEntries(m.run(state).tabs.map((tab, i) => [tab.id, big && i === 0 ? { items: big, total: cap, more: true } : { items: tab.results.map((r) => r.item), total: tab.count }])))
    }, late)
    signal.addEventListener('abort', () => clearTimeout(t))
  })
}
