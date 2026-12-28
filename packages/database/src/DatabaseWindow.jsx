import { useEffect, useRef, useState } from 'react'
import { LeftRail, ModalDialog } from '@kolkrabbi/kol-component'
import { DatabaseCanvas } from './DatabaseCanvas.jsx'
import { databaseSections } from './databaseSections.jsx'
import { useDatabase } from './useDatabase.js'

const OPEN_EVENT = 'kol-database-open'
const RUN_EVENT = 'kol-database-run'

/** Open (no argument or `true`) or close (`false`) every DatabaseWindow on the page. */
export const openDatabase = (open = true) => window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: open }))

/** Open the viewer and run a query in a tab of its own. */
export const runInDatabase = (sql) => window.dispatchEvent(new CustomEvent(RUN_EVENT, { detail: sql }))

/**
 * DatabaseWindow: The viewer in a window over the page. Mount it once; `openDatabase()` and `runInDatabase(sql)` open it from anywhere.
 *
 * `adapter`, `groups`, `suggested` and `storageKey` go to `useDatabase`; `drawCell`, `rowActions`, `peekRow` and
 * `searchRows` go to `DatabaseCanvas`. The adapter is not called before the window first opens.
 *
 * @param {object} adapter          the engine, as `useDatabase` takes it
 * @param {Array}  [groups]         lists for the rail
 * @param {Array}  [suggested]      ready queries under Saved queries
 * @param {string} [storageKey]     the prefix saved queries and history are kept under
 * @param {string} [title='Database']  the heading
 * @param {string} [place]          the line under the rail's heading
 */
export function DatabaseWindow({ adapter, groups, suggested, storageKey, title = 'Database', place, ...canvas }) {
  const [open, setOpen] = useState(false)
  const [opened, setOpened] = useState(false)
  const db = useDatabase({ adapter, groups, suggested, storageKey, active: opened })
  const act = useRef(null)
  act.current = db
  useEffect(() => {
    const show = (on) => { setOpen(on); if (on) setOpened(true) }
    const onOpen = (e) => show(e.detail !== false)
    const onRun = (e) => { show(true); act.current.openQuery(e.detail) }
    window.addEventListener(OPEN_EVENT, onOpen)
    window.addEventListener(RUN_EVENT, onRun)
    return () => { window.removeEventListener(OPEN_EVENT, onOpen); window.removeEventListener(RUN_EVENT, onRun) }
  }, [])
  return (
    <ModalDialog open={open} onClose={() => setOpen(false)} title={title} width="var(--kol-content-canvas)">
      <div className="flex h-[var(--kol-settings-window-h,656px)] min-h-0 max-md:flex-col">
        <LeftRail file={title} place={place} sections={databaseSections(db)} />
        <div className="min-h-0 min-w-0 flex-1 bg-surface-secondary"><DatabaseCanvas db={db} {...canvas} /></div>
      </div>
    </ModalDialog>
  )
}
