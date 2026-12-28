import { useMemo, useState } from 'react'
import { CommandOverlay } from '@kolkrabbi/kol-component'
import { matchRows } from './core/search.js'
import { oneLine } from './core/sql.js'

const NONE = Object.freeze([])

/**
 * DatabaseSearch: The viewer's search window. It looks through tables, columns, ready and saved queries and the history.
 *
 * @param {object}   db       what `useDatabase` returns
 * @param {boolean}  open     shows it
 * @param {Function} onClose  closes it
 * @param {Array}    [rows]   the host's own rows, `{ id, label, group, icon, run }`, such as its pages
 */
export function DatabaseSearch({ db, open, onClose, rows = NONE }) {
  const [query, setQuery] = useState('')
  const own = useMemo(() => {
    if (!open) return NONE
    return [
      ...db.tables.map((t) => ({ id: `table:${t.schema ?? ''}.${t.name}`, label: t.name, hint: t.schema, icon: 'table', group: 'Tables', run: () => db.openTable(t) })),
      ...db.allGroups.flatMap((g) => g.items.map((e) => ({ id: `${g.id}:${e.title}`, label: e.title, icon: g.icon ?? 'terminal', group: g.label, run: () => db.openEntry(e, g) }))),
      ...db.saved.map((s) => ({ id: `saved:${s.sql}`, label: s.name, icon: 'bookmark', group: 'Saved queries', about: s.sql, run: () => db.openKept(s.sql, s.name) })),
    ]
  }, [open, db.tables, db.allGroups, db.saved, db.tabs]) // eslint-disable-line react-hooks/exhaustive-deps
  const columns = db.tables.flatMap((t) => t.columns.map((c) => ({ id: `column:${t.name}.${c.name}`, label: c.name, hint: `${t.name}, ${String(c.type).toLowerCase()}`, icon: 'hash', group: 'Columns', run: () => db.insert(c.name) })))
  const history = db.history.map((sql) => ({ id: `history:${sql}`, label: oneLine(sql), icon: 'history', group: 'History', run: () => db.openKept(sql) }))
  const close = () => { setQuery(''); onClose() }
  return (
    <CommandOverlay open={open} onClose={close} query={query} onQueryChange={setQuery} placeholder="Search tables, columns and queries…" selectLabel="Open"
      suggestions={[...own, ...rows]} results={open ? matchRows([...own, ...columns, ...history, ...rows], query) : NONE} onSelect={(row) => row.run?.()} />
  )
}
