import { tableSql } from './sql.js'

export const NO_TABS = Object.freeze({ list: [], at: null })

export const activeTab = ({ list, at }) => list.find((t) => t.id === at) ?? null

/** Opens a tab, or goes to it when it is open already. */
export const openTab = (tabs, tab) => (tabs.list.some((t) => t.id === tab.id) ? { ...tabs, at: tab.id } : { list: [...tabs.list, tab], at: tab.id })

/** Closes a tab; the one after it, or before it, is next. */
export const closeTab = (tabs, id) => {
  const i = tabs.list.findIndex((t) => t.id === id)
  if (i < 0) return tabs
  const list = tabs.list.filter((t) => t.id !== id)
  return { list, at: tabs.at === id ? (list[i] ?? list[i - 1])?.id ?? null : tabs.at }
}

export const patchTab = (tabs, id, patch) => ({ ...tabs, list: tabs.list.map((t) => (t.id === id ? { ...t, ...patch } : t)) })

/** Puts a tab's filter first in its last five, once. */
export const keepFilter = (tabs, id) => {
  const { filter, filters } = tabs.list.find((t) => t.id === id)
  const said = filter.trim()
  return said ? patchTab(tabs, id, { filters: [said, ...filters.filter((f) => f !== said)].slice(0, 5) }) : tabs
}

const fresh = (sql, auto) => ({ text: sql, auto, filter: '', filters: [], cell: { row: 0, col: 0 }, busy: false, error: null, result: null })

export const tableTab = (table, qualified) => ({
  id: `table:${table.schema ?? ''}.${table.name}`, kind: 'table', icon: 'table', label: table.name, ...fresh(tableSql(table, qualified), true),
})

export const queryTab = (n, sql = '', label = `Query ${n}`) => ({ id: `query:${n}`, kind: 'query', icon: 'terminal', label, ...fresh(sql, !!sql) })

/** An entry of a group, a ready query: `{ title, sql }`. */
export const entryTab = (entry, group) => ({
  id: `entry:${group.id}:${entry.title}`, kind: 'entry', icon: group.icon ?? 'terminal', label: entry.title, ...fresh(entry.sql, true),
})
