import { createKept } from './kept.js'
import { NO_TABS, activeTab, closeTab, entryTab, keepFilter, openTab, patchTab, queryTab, tableTab } from './tabs.js'
import { oneLine, sortBy } from './sql.js'

const NONE = Object.freeze([])
const nextQuery = (tabs) => 1 + Math.max(0, ...tabs.list.filter((t) => t.kind === 'query').map((t) => Number(t.id.split(':')[1])))

/**
 * The viewer's state over one adapter, with no React: its tables, the open tabs, the runs, what is saved and the history.
 * `state()` is one frozen picture that is replaced on every change; `subscribe(fn)` says when. `boot()` reads the tables,
 * opens the first, and answers with a function that drops the reading.
 * @param {object} o
 * @param {object} o.adapter     `{ name, listTables(), describeTable(name), runQuery(sql) }`, each answering with a promise
 * @param {object} [o.store]     `{ getItem, setItem }`, where saved queries and history are kept
 * @param {string} [o.storageKey='kol-database']  the prefix they are kept under
 */
export function createSession({ adapter: first, store = null, storageKey = 'kol-database' }) {
  const kept = { saved: createKept(store, `${storageKey}-saved`, 12), history: createKept(store, `${storageKey}-history`, 20) }
  const listeners = new Set()
  const runs = new Map()
  let adapter = first
  let boots = 0
  let now = Object.freeze({ status: 'loading', bootError: null, tables: NONE, tabs: NO_TABS, lastMs: null, saved: kept.saved.read(), history: kept.history.read() })

  const set = (change) => {
    now = Object.freeze({ ...now, ...change })
    const tab = activeTab(now.tabs)
    if (tab?.auto) {
      now = Object.freeze({ ...now, tabs: patchTab(now.tabs, tab.id, { auto: false }) })
      run(tab.id, tab.text)
      return
    }
    for (const fn of [...listeners]) fn()
  }
  const setTabs = (next) => set({ tabs: next(now.tabs) })
  const tab = () => activeTab(now.tabs)
  const patch = (change) => { const t = tab(); if (t) setTabs((all) => patchTab(all, t.id, change)) }

  async function run(id, sql) {
    const text = sql.trim()
    if (!text) { set({}); return }
    const mine = (runs.get(id) ?? 0) + 1
    runs.set(id, mine)
    setTabs((t) => patchTab(t, id, { busy: true, error: null }))
    const latest = () => runs.get(id) === mine
    try {
      const result = await adapter.runQuery(text)
      set({
        ...(latest() && { tabs: patchTab(now.tabs, id, { busy: false, result, cell: { row: 0, col: 0 } }) }),
        lastMs: result.ms,
        history: kept.history.write([sql, ...now.history.filter((x) => x !== sql)]),
      })
    } catch (error) {
      if (latest()) setTabs((t) => patchTab(t, id, { busy: false, error: error.message, result: null }))
    }
  }

  const openQuery = (sql = '', label) => setTabs((t) => openTab(t, queryTab(nextQuery(t), sql, label)))

  return {
    state: () => now,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
    boot(next = adapter) {
      adapter = next
      const mine = ++boots
      const read = async () => {
        const list = await adapter.listTables()
        return Promise.all(list.map(async (t) => ({ ...t, columns: await adapter.describeTable(t.name) })))
      }
      read().then((all) => {
        if (mine !== boots) return
        set({ tables: all, status: 'ready', ...(all[0] && !now.tabs.list.length && { tabs: openTab(now.tabs, tableTab(all[0])) }) })
      }, (error) => { if (mine === boots) set({ bootError: error.message, status: 'error' }) })
      return () => { if (mine === boots) boots++ }
    },
    tab,
    openTable: (table) => setTabs((t) => openTab(t, tableTab(table, new Set(now.tables.map((x) => x.schema)).size > 1))),
    openEntry: (entry, group) => setTabs((t) => openTab(t, entryTab(entry, group))),
    openKept: (sql, label = oneLine(sql)) => {
      const same = now.tabs.list.find((t) => t.kind === 'query' && t.text === sql)
      if (same) setTabs((t) => ({ ...t, at: same.id }))
      else openQuery(sql, label)
    },
    openQuery,
    goTo: (id) => setTabs((t) => ({ ...t, at: id })),
    close: (id) => setTabs((t) => closeTab(t, id)),
    setText: (text) => patch({ text }),
    setFilter: (filter) => patch({ filter, cell: { row: 0, col: 0 } }),
    keepFilter: () => { const t = tab(); if (t) setTabs((all) => keepFilter(all, t.id)) },
    setCell: (cell) => patch({ cell }),
    run: () => { const t = tab(); if (t) run(t.id, t.text) },
    sort: (column) => {
      const t = tab()
      if (!t) return
      const text = sortBy(t.text, column)
      patch({ text })
      run(t.id, text)
    },
    isSaved: () => { const t = tab(); return !!t && now.saved.some((s) => s.sql === t.text) },
    save: () => {
      const t = tab()
      if (!t?.text.trim()) return
      const name = t.text.trim().split('\n')[0].slice(0, 48)
      set({ saved: kept.saved.write([{ name, sql: t.text }, ...now.saved.filter((s) => s.sql !== t.text)]) })
    },
    unsave: () => { const t = tab(); if (t) set({ saved: kept.saved.write(now.saved.filter((s) => s.sql !== t.text)) }) },
  }
}
