import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createKept } from './core/kept.js'
import { NO_TABS, activeTab, closeTab, entryTab, keepFilter, openTab, patchTab, queryTab, tableTab } from './core/tabs.js'
import { oneLine, sortBy } from './core/sql.js'

const NONE = Object.freeze([])
const browserStore = () => (typeof localStorage !== 'undefined' ? localStorage : null)
const nextQuery = (tabs) => 1 + Math.max(0, ...tabs.list.filter((t) => t.kind === 'query').map((t) => Number(t.id.split(':')[1])))

/**
 * useDatabase: The viewer's state over one adapter: its tables, the open tabs, the runs, what is saved and the history.
 *
 * @param {object}   options
 * @param {object}   options.adapter      `{ name, listTables(), describeTable(name), runQuery(sql) }`, each answering with a promise: tables as `[{ name, schema }]`, columns as `[{ name, type }]`, a run as `{ columns, types, rows, ms }`
 * @param {Array}    [options.groups]     lists for the rail: `[{ id, label, icon, items: [{ title, sql }] }]`
 * @param {Array}    [options.suggested]  ready queries listed under Saved queries: `[{ title, sql }]`
 * @param {string}   [options.storageKey='kol-database']  the prefix saved queries and history are kept under
 * @param {boolean}  [options.active=true]  false waits with the first call to the adapter
 */
export function useDatabase({ adapter, groups = NONE, suggested = NONE, storageKey = 'kol-database', active = true }) {
  const [status, setStatus] = useState('loading')
  const [bootError, setBootError] = useState(null)
  const [tables, setTables] = useState(NONE)
  const [tabs, setTabs] = useState(NO_TABS)
  const [lastMs, setLastMs] = useState(null)
  const kept = useMemo(() => ({ saved: createKept(browserStore(), `${storageKey}-saved`, 12), history: createKept(browserStore(), `${storageKey}-history`, 20) }), [storageKey])
  const [saved, setSaved] = useState(() => kept.saved.read())
  const [history, setHistory] = useState(() => kept.history.read())
  const editor = useRef(null)
  const runs = useRef(new Map())
  const tab = activeTab(tabs)
  const qualified = new Set(tables.map((t) => t.schema)).size > 1

  useEffect(() => {
    if (!active) return undefined
    let alive = true
    const boot = async () => {
      const list = await adapter.listTables()
      return Promise.all(list.map(async (t) => ({ ...t, columns: await adapter.describeTable(t.name) })))
    }
    boot().then((all) => {
      if (!alive) return
      setTables(all)
      setStatus('ready')
      if (all[0]) setTabs((now) => (now.list.length ? now : openTab(now, tableTab(all[0]))))
    }, (error) => {
      if (!alive) return
      setBootError(error.message)
      setStatus('error')
    })
    return () => { alive = false }
  }, [adapter, active])

  const run = useCallback(async (id, sql) => {
    const text = sql.trim()
    if (!text) return
    const mine = (runs.current.get(id) ?? 0) + 1
    runs.current.set(id, mine)
    setTabs((t) => patchTab(t, id, { busy: true, error: null }))
    const done = (patch) => { if (runs.current.get(id) === mine) setTabs((t) => patchTab(t, id, { busy: false, ...patch })) }
    try {
      const result = await adapter.runQuery(text)
      done({ result, cell: { row: 0, col: 0 } })
      setLastMs(result.ms)
      setHistory((h) => kept.history.write([sql, ...h.filter((x) => x !== sql)]))
    } catch (error) {
      done({ error: error.message, result: null })
    }
  }, [adapter, kept])

  useEffect(() => {
    if (!tab?.auto) return
    setTabs((t) => patchTab(t, tab.id, { auto: false }))
    run(tab.id, tab.text)
  }, [tab, run])

  const patch = (change) => tab && setTabs((t) => patchTab(t, tab.id, change))
  const openQuery = (sql = '', label) => setTabs((t) => openTab(t, queryTab(nextQuery(t), sql, label)))
  const allGroups = suggested.length ? [...groups, { id: 'suggested', label: 'Saved queries', items: suggested }] : groups

  return {
    adapter, status, bootError, tables, groups, suggested, allGroups, tabs, tab, saved, history, lastMs, editor,
    openTable: (table) => setTabs((t) => openTab(t, tableTab(table, qualified))),
    openEntry: (entry, group) => setTabs((t) => openTab(t, entryTab(entry, group))),
    openKept: (sql, label = oneLine(sql)) => {
      const same = tabs.list.find((t) => t.kind === 'query' && t.text === sql)
      if (same) setTabs((t) => ({ ...t, at: same.id }))
      else openQuery(sql, label)
    },
    openQuery,
    goTo: (id) => setTabs((t) => ({ ...t, at: id })),
    close: (id) => setTabs((t) => closeTab(t, id)),
    setText: (text) => patch({ text }),
    setFilter: (filter) => patch({ filter, cell: { row: 0, col: 0 } }),
    keepFilter: () => tab && setTabs((t) => keepFilter(t, tab.id)),
    setCell: (cell) => patch({ cell }),
    run: () => tab && run(tab.id, tab.text),
    sort: (column) => {
      if (!tab) return
      const text = sortBy(tab.text, column)
      patch({ text })
      run(tab.id, text)
    },
    insert: (name) => { if (editor.current) editor.current.insert(name); else openQuery(name) },
    isSaved: !!tab && saved.some((s) => s.sql === tab.text),
    save: () => {
      if (!tab?.text.trim()) return
      const name = tab.text.trim().split('\n')[0].slice(0, 48)
      setSaved(kept.saved.write([{ name, sql: tab.text }, ...saved.filter((s) => s.sql !== tab.text)]))
    },
    unsave: () => tab && setSaved(kept.saved.write(saved.filter((s) => s.sql !== tab.text))),
  }
}
