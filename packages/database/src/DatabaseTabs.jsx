import { TabsDocument } from '@kolkrabbi/kol-component'

/**
 * DatabaseTabs: The viewer's tab strip. A tab for each open table and query, and a plus.
 *
 * @param {object} db  what `useDatabase` returns
 */
export function DatabaseTabs({ db }) {
  const unsaved = (t) => t.kind === 'query' && !!t.text.trim() && !db.saved.some((s) => s.sql === t.text)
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
    />
  )
}
