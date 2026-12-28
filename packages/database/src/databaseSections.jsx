import { TreeRow } from '@kolkrabbi/kol-component'
import { oneLine } from './core/sql.js'
import { entryTab } from './core/tabs.js'
import { DatabaseSchema } from './DatabaseSchema.jsx'

const Quiet = ({ children }) => <p className="kol-ui-help text-oq-64">{children}</p>

const entryRows = (db, group) => group.items.map((entry) => {
  const id = entryTab(entry, group).id
  return <TreeRow list key={id} size="xs" icon={group.icon} label={entry.title} active={db.tab?.id === id} onClick={() => db.openEntry(entry, group)} />
})

/** The viewer's rail as `LeftRail` sections: Schemas, the host's groups, Saved queries, History. `db` is what `useDatabase` returns. */
export function databaseSections(db) {
  const suggested = db.allGroups.find((g) => g.id === 'suggested')
  const isOpen = (sql) => db.tab?.kind === 'query' && db.tab.text === sql
  return [
    { id: 'schemas', label: 'Schemas', children: db.status === 'loading' ? <Quiet>Loading…</Quiet> : db.bootError ? <Quiet>{db.bootError}</Quiet> : <DatabaseSchema tables={db.tables} onTable={db.openTable} onColumn={db.insert} /> },
    ...db.groups.map((group) => ({ id: group.id, label: group.label, children: entryRows(db, group) })),
    { id: 'saved', label: 'Saved queries', children: suggested || db.saved.length ? [
      ...db.saved.map((s) => <TreeRow list key={`saved:${s.sql}`} size="xs" icon="bookmark" label={s.name} active={isOpen(s.sql)} onClick={() => db.openKept(s.sql, s.name)} />),
      ...(suggested ? entryRows(db, { icon: 'terminal', ...suggested }) : []),
    ] : <Quiet>Nothing saved yet.</Quiet> },
    { id: 'history', label: 'History', children: db.history.length
      ? db.history.map((sql) => <TreeRow list key={sql} size="xs" icon="history" label={oneLine(sql)} active={isOpen(sql)} onClick={() => db.openKept(sql)} />)
      : <Quiet>Nothing run yet.</Quiet> },
  ]
}
