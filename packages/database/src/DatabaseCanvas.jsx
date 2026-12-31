import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, StatusBar } from '@kolkrabbi/kol-component'
import { MAX_SHOWN, gridOf } from './core/grid.js'
import { keyFor } from './core/keymap.js'
import { sortOf } from './core/sql.js'
import { DatabaseTabs } from './DatabaseTabs.jsx'
import { DatabaseEditor } from './DatabaseEditor.jsx'
import { DatabaseGrid } from './DatabaseGrid.jsx'
import { DatabasePeek } from './DatabasePeek.jsx'
import { DatabaseFilter } from './DatabaseFilter.jsx'
import { DatabaseHelp } from './DatabaseHelp.jsx'
import { DatabaseSearch } from './DatabaseSearch.jsx'

const STATE = { loading: 'loading', ready: 'ready', error: 'failed' }

const many = (n, word) => `${n.toLocaleString('en')} ${word}${n === 1 ? '' : 's'}`

const statusOf = (tab, grid) => {
  if (tab.busy) return `${tab.label}, running…`
  if (tab.error) return `${tab.label}, error`
  if (!tab.result) return `${tab.label}, not run yet`
  const rows = tab.filter.trim() ? `${grid.matched.toLocaleString('en')} of ${many(grid.total, 'row')}` : many(grid.total, 'row')
  return [tab.label, rows, `${tab.result.ms} ms`, grid.matched > MAX_SHOWN && `showing first ${MAX_SHOWN}`].filter(Boolean).join(', ')
}

const isTyping = (target) => !!target?.closest?.('input, textarea, [contenteditable="true"]')

/**
 * DatabaseCanvas: The viewer's working side. Its tabs, the open tab's query and result, and at its foot the engine's state with the last run's time.
 *
 * It owns the viewer's keys while it is on the page, and draws the help, peek and search windows they open.
 *
 * @param {object}   db            what `useDatabase` returns
 * @param {Function} [drawCell]    `(value, column) => string | { text, href } | undefined`, a host's own text for a value
 * @param {Function} [rowActions]  `(raw) => [{ label, icon, run }]`, buttons for a peeked row
 * @param {Function} [peekRow]     `(raw) => node`, a host's own picture of a peeked row
 * @param {Array}    [searchRows]  the host's own rows in the search window
 */
export function DatabaseCanvas({ db, drawCell, rowActions, peekRow, searchRows }) {
  const root = useRef(null)
  const [open, setOpen] = useState(null)
  const { tab } = db
  const grid = useMemo(() => gridOf(tab?.result, { filter: tab?.filter, draw: drawCell }), [tab?.result, tab?.filter, drawCell])
  const peeked = open?.id === 'peek' ? grid.rows[open.row] : undefined
  const state = [db.adapter.name, STATE[db.status], db.lastMs != null && `last run ${db.lastMs} ms`].filter(Boolean).join(', ')
  const focusGrid = () => root.current?.querySelector('[data-database-grid]')?.focus()

  const acts = {
    help: () => setOpen(open?.id === 'help' ? null : { id: 'help' }),
    search: () => setOpen({ id: 'search' }),
    run: db.run,
    save: db.save,
    filter: () => root.current?.querySelector('[data-database-filter] input')?.focus(),
  }
  const live = useRef(null)
  live.current = (e) => {
    const outside = !root.current?.contains(e.target) && e.target !== document.body && isTyping(e.target)
    const k = keyFor(e, isTyping(e.target) ? 'editor' : 'page')
    if (!k || !acts[k.id] || e.repeat) return
    if (open ? k.id !== open.id : outside && k.id !== 'help') return
    e.preventDefault()
    e.stopPropagation()
    acts[k.id]()
  }
  useEffect(() => {
    const down = (e) => live.current(e)
    window.addEventListener('keydown', down, true)
    return () => window.removeEventListener('keydown', down, true)
  }, [])

  const holdEscape = (e) => { if (e.key === 'Escape' && e.defaultPrevented) e.stopPropagation() }

  return (
    <div ref={root} className="kol-database flex h-full min-h-0 flex-col" onKeyDown={holdEscape} data-database>
      <DatabaseTabs db={db} />
      {tab ? (
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4">
          <div className="shrink-0"><DatabaseEditor key={tab.id} value={tab.text} onChange={db.setText} onRun={db.run} tables={db.tables} editorRef={db.editor} /></div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Button size="xs" variant="accent" iconLeft="play" onClick={db.run}>Run</Button>
            <Button size="xs" variant="primary" iconLeft={db.isSaved ? 'bookmark-solid' : 'bookmark'} onClick={db.isSaved ? db.unsave : db.save}>{db.isSaved ? 'Remove from saved' : 'Save query'}</Button>
            <span className="kol-ui-meta min-w-0 flex-1 text-oq-64" role="status" data-database-status>{statusOf(tab, grid)}</span>
            <DatabaseFilter key={`filter:${tab.id}`} db={db} columns={grid.columns} open={open?.id === 'filter'} onOpen={() => setOpen({ id: 'filter' })} onClose={() => { setOpen(null); focusGrid() }} />
          </div>
          {tab.error && <p className="whitespace-pre-wrap" role="alert">{tab.error}</p>}
          {tab.result && (
            <div className="flex min-h-48 flex-1 flex-col">
              <DatabaseGrid grid={grid} cell={tab.cell} onCell={db.setCell} onSort={db.sort} sort={sortOf(tab.text)} onPeek={(row) => setOpen({ id: 'peek', row })} />
            </div>
          )}
        </div>
      ) : (
        <p className="flex-1 p-4 text-oq-64">{db.bootError ?? (db.status === 'loading' ? 'Loading…' : 'Open a table or a query from the rail.')}</p>
      )}
      <StatusBar left={<span role="status" data-database-state>{state}</span>} />
      <DatabasePeek row={peeked} columns={grid.columns} title={`Row ${(open?.row ?? 0) + 1}`} onClose={() => { setOpen(null); focusGrid() }} actions={peeked && rowActions?.(peeked.raw)}>
        {peeked && peekRow?.(peeked.raw)}
      </DatabasePeek>
      <DatabaseHelp open={open?.id === 'help'} onClose={() => setOpen(null)} />
      <DatabaseSearch db={db} open={open?.id === 'search'} onClose={() => setOpen(null)} rows={searchRows} />
    </div>
  )
}
