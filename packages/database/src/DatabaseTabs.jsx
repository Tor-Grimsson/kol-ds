import { TabsDocument } from '@kolkrabbi/kol-component'

const STATE = { loading: 'loading', ready: 'ready', error: 'failed' }

/**
 * DatabaseTabs: The viewer's tab strip. A tab for each open table and query, a plus, and the engine's state with the last run's time.
 *
 * @param {object} db  what `useDatabase` returns
 */
export function DatabaseTabs({ db }) {
  const unsaved = (t) => t.kind === 'query' && !!t.text.trim() && !db.saved.some((s) => s.sql === t.text)
  const state = [db.adapter.name, STATE[db.status], db.lastMs != null && `last run ${db.lastMs} ms`].filter(Boolean).join(', ')
  return (
    <TabsDocument
      size="32"
      ariaLabel="Open tables and queries"
      tabs={db.tabs.list.map((t) => ({ value: t.id, label: t.label, icon: t.icon, dirty: unsaved(t) }))}
      value={db.tabs.at}
      onChange={db.goTo}
      onClose={db.close}
      onNew={() => db.openQuery()}
      newLabel="New query"
      trailing={<span className="kol-ui-meta text-oq-64" role="status" data-database-state>{state}</span>}
    />
  )
}
