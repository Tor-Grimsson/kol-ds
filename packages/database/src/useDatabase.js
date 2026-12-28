import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react'
import { createSession } from './core/session.js'

const NONE = Object.freeze([])
const browserStore = () => (typeof localStorage !== 'undefined' ? localStorage : null)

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
  const first = useRef(adapter)
  first.current = adapter
  const session = useMemo(() => createSession({ adapter: first.current, store: browserStore(), storageKey }), [storageKey])
  const state = useSyncExternalStore(session.subscribe, session.state, session.state)
  const editor = useRef(null)

  useEffect(() => (active ? session.boot(adapter) : undefined), [session, adapter, active])

  return {
    ...session,
    ...state,
    adapter, groups, suggested, editor,
    allGroups: suggested.length ? [...groups, { id: 'suggested', label: 'Saved queries', items: suggested }] : groups,
    tab: session.tab(),
    isSaved: session.isSaved(),
    insert: (name) => { if (editor.current) editor.current.insert(name); else session.openQuery(name) },
  }
}
