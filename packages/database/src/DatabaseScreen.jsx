import { useEffect, useRef, useState } from 'react'
import { ChassisEditor, LeftRail, RailPill, RailResize } from '@kolkrabbi/kol-component'
import { DatabaseCanvas } from './DatabaseCanvas.jsx'
import { databaseSections } from './databaseSections.jsx'
import { useDatabase } from './useDatabase.js'

/**
 * DatabaseScreen: The viewer as a whole screen. Its rail at the left, the tabs, the query and the result beside it.
 *
 * `adapter`, `groups`, `suggested` and `storageKey` go to `useDatabase`; `drawCell`, `rowActions`, `peekRow` and
 * `searchRows` go to `DatabaseCanvas`. An app with its own frame places the two parts itself: `databaseSections(db)` in
 * its rail and `<DatabaseCanvas db={db} />` in its canvas.
 *
 * @param {object} adapter          the engine, as `useDatabase` takes it
 * @param {Array}  [groups]         lists for the rail
 * @param {Array}  [suggested]      ready queries under Saved queries
 * @param {string} [storageKey]     the prefix saved queries and history are kept under
 * @param {string} [title='Database']  the rail's heading
 * @param {string} [place]          the line under it
 * @param {object} [run]            `{ sql, at }`, a query from outside, run in a tab of its own. Each new `at` opens it once; the same `at` again opens nothing. It may be there before the engine is ready
 */
export function DatabaseScreen({ adapter, groups, suggested, storageKey, title = 'Database', place, run, ...canvas }) {
  const db = useDatabase({ adapter, groups, suggested, storageKey })
  const [collapsed, setCollapsed] = useState(false)
  const ran = useRef(null)
  const { openQuery } = db
  useEffect(() => {
    if (!run || ran.current === run.at) return
    ran.current = run.at
    openQuery(run.sql)
  }, [run, openQuery])
  return (
    <ChassisEditor docked left={collapsed ? null : (
      <RailResize token="kol-kolbox-rail-left" side="left">
        <LeftRail file={title} place={place} onCollapse={() => setCollapsed(true)} sections={databaseSections(db)} />
      </RailResize>
    )}>
      <div className={`h-full bg-surface-secondary ${collapsed ? 'pt-16' : ''}`}><DatabaseCanvas db={db} {...canvas} /></div>
      {collapsed && <RailPill name={title} onExpand={() => setCollapsed(false)} />}
    </ChassisEditor>
  )
}
