import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CatalogHome } from '@kolkrabbi/kol-shell'
import { Button, CodeCell, Dropdown, HomeRail, Input, RailFile, Table } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import * as chessData from '../data/sample-games.js'
import { queueGame } from '../lib/gameHandoff'
import BrowserTopBar from '../lib/BrowserTopBar.jsx'
import { useGames } from '../lib/games.js'
import { useChessSearch } from '../lib/search.js'
import { SCREENS, useFrame } from '../screens/Frame.jsx'
import { CANNED, GROUPS } from './lessons.js'
import { sortOf } from './sqlClicks.js'
import { TYPE_OF, cellOf, compose, countLine, listOf, oneLine, statusLine, useDatabase } from './useDatabase.jsx'

const GAMES_SQL = 'SELECT * FROM games'
const FACETS = [
  { column: 'color', all: 'All colors' },
  { column: 'result', all: 'All results' },
  { column: 'time_class', all: 'All time classes' },
  { column: 'month', all: 'All months' },
]
const LISTS = { lessons: GROUPS[0], find: GROUPS[1], openings: GROUPS[2] }
const PLACES = [
  { id: 'games', icon: 'table', label: 'Games' },
  { id: 'history', icon: 'history', label: 'History' },
  { id: 'lessons', icon: 'book-open', label: GROUPS[0].label },
  { id: 'find', icon: 'search', label: GROUPS[1].label },
  { id: 'openings', icon: 'chess-knight', label: GROUPS[2].label },
]
const PLAYER = chessData.getSampleGames()[0]?.player?.username ?? 'kol-chess'
const MARK = (size) => <IconLoader name="terminal" size={size} />
const NAME = [{ header: 'Name', render: (row) => <span className="kol-table-name truncate">{row.label}</span> }]
const ALL = Object.fromEntries(FACETS.map((f) => [f.column, 'all']))

export default function DatabaseHome() {
  const navigate = useNavigate()
  const frame = useFrame()
  const db = useDatabase()
  const { games: archive } = useGames()
  const { find } = useChessSearch(archive, frame.path)
  const [trail, setTrail] = useState({ list: ['games'], at: 0 })
  const place = trail.list[trail.at]
  const go = (id) => setTrail((t) => (t.list[t.at] === id ? t : { list: [...t.list.slice(0, t.at + 1), id], at: t.at + 1 }))
  const step = (d) => setTrail((t) => ({ ...t, at: Math.min(t.list.length - 1, Math.max(0, t.at + d)) }))
  const [query, setQuery] = useState('')
  const [facets, setFacets] = useState(ALL)
  const [values, setValues] = useState({})
  const [sort, setSort] = useState(null)
  const [edit, setEdit] = useState(null)
  const [sel, setSel] = useState(() => new Set())
  const [railRow, setRailRow] = useState(null)

  const items = useMemo(() => ({
    history: db.history.map((h) => ({ id: `history:${h}`, label: oneLine(h), sql: h })),
    saved: db.saved.map((s) => ({ id: `saved:${s.sql}`, label: s.name, sql: s.sql })),
    canned: CANNED.map((c) => ({ id: `canned:${c.label}`, label: c.label, sql: c.sql })),
    ...Object.fromEntries(Object.entries(LISTS).map(([id, g]) => [id, g.items.map((it) => ({ id: `${id}:${it.n}`, label: `${it.n} ${it.title}`, sql: it.sql, lesson: it, from: id }))])),
  }), [db.history, db.saved])
  const all = Object.values(items).flat()
  const open = place === 'games' ? { id: 'games', label: 'Games', sql: GAMES_SQL } : all.find((i) => i.id === place)
  const listing = !open

  useEffect(() => { setFacets(ALL); setSort(null); setEdit(null); setSel(new Set()) }, [place])
  useEffect(() => {
    if (!db.ready) return
    let alive = true
    Promise.all(FACETS.map((f) => db.distinct(f.column))).then((lists) => alive && setValues(Object.fromEntries(FACETS.map((f, i) => [f.column, lists[i]]))))
    return () => { alive = false }
  }, [db.ready]) // eslint-disable-line react-hooks/exhaustive-deps

  const filters = FACETS.filter((f) => facets[f.column] !== 'all').map((f) => ({ column: f.column, value: values[f.column]?.[Number(facets[f.column])] }))
  const sql = open ? compose(edit ?? open.sql, { filters, sort }) : null
  useEffect(() => {
    if (!db.ready || !sql) return
    const t = setTimeout(() => db.run(sql), 400)
    return () => clearTimeout(t)
  }, [db.ready, sql]) // eslint-disable-line react-hooks/exhaustive-deps

  const loadOnBoard = (game) => { queueGame(game); navigate('../analysis', { relative: 'path' }) }
  const gameOf = (raw) => chessData.getSampleGames().find((g) => g.url === raw?.url)

  const q = query.trim().toLowerCase()
  const result = open && db.result
  const list = listOf(result)
  const games = result?.columns.includes('url')
  const shownRows = list.rows.filter((r) => !q || Object.values(r.__raw).some((v) => String(v).toLowerCase().includes(q)))
  const columns = games ? [...list.columns, { header: '', width: 48, render: (row) => <Button iconOnly="settings-01" aria-label="Settings" onClick={(e) => { e.stopPropagation(); setRailRow(row.__raw) }} /> }] : list.columns
  const placeRows = (items[place] ?? []).filter((i) => !q || i.label.toLowerCase().includes(q))
  const crumbs = open?.from ? [{ label: LISTS[open.from].label, onPress: () => go(open.from) }, open.label]
    : [open?.label ?? PLACES.find((p) => p.id === place)?.label]
  const at = sortOf(sql ?? '')

  const railFile = railRow && {
    id: railRow.url,
    name: `${PLAYER} vs ${railRow.opponent}`,
    details: Object.entries(railRow).map(([k, v]) => ({ label: k, value: cellOf(TYPE_OF[k] ?? '')(v) })),
  }

  return (
    <div className="h-dvh [&_.kol-home-rail-group]:-ml-1">
      <CatalogHome
        sidebar={(
          <HomeRail
            title="Database"
            mark={MARK}
            homeMenu={[
              SCREENS.filter((sc) => sc.at !== 'database').map((sc) => ({ label: sc.label, icon: sc.icon, run: () => navigate(frame.path(sc.at)) })),
              [{ label: 'Settings…', shortcut: '⌘,', run: () => frame.openSettings() }],
            ]}
            account={{ name: PLAYER, initial: PLAYER[0] }}
            {...find.field}
            items={PLACES.map((p) => ({ ...p, selected: p.id === place, onClick: () => go(p.id) }))}
            starredLabel="Saved queries"
            starred={items.saved.map((s) => ({ id: s.id, icon: 'bookmark', label: s.label, selected: s.id === place, onClick: () => go(s.id) }))}
          />
        )}
        topBar={(
          <BrowserTopBar
            nav={{ back: trail.at > 0 ? () => step(-1) : undefined, forward: trail.at < trail.list.length - 1 ? () => step(1) : undefined }}
            crumbs={crumbs}
            actions={(
              <>
                {items.canned.map((c) => <Button key={c.id} size="lg" radius="full" onClick={() => go(c.id)} className="max-md:hidden" data-suggestion>{c.label}</Button>)}
                <Input size="md" preset="rail" iconLeft="search" type="search" placeholder="Search Database" aria-label="Search Database" className="kol-search-field w-56 max-md:w-40" value={query} onChange={(e) => setQuery(e.target.value)} onClear={() => setQuery('')} />
              </>
            )}
          />
        )}
        listTop
        lead={<span className="kol-ui-meta truncate text-fg-64" data-count-line>{listing ? statusLine(db) : db.error ? 'Error' : result ? countLine(result) : statusLine(db)}</span>}
        filters={open && FACETS.map((f) => (
          <Dropdown key={f.column} fused={false} size="xs" ariaLabel={f.column} value={facets[f.column]}
            onChange={(v) => setFacets((s) => ({ ...s, [f.column]: v }))}
            options={[{ value: 'all', label: f.all }, ...(values[f.column] ?? []).map((v, i) => ({ value: String(i), label: cellOf(TYPE_OF[f.column])(v) }))]} />
        ))}
        view="list"
        selected={sel}
        onSelect={setSel}
        scope={place}
        list={() => (listing ? (
          <Table variant="list" columns={NAME} rows={placeRows} onOpen={(row) => go(row.id)} className="px-8" />
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="shrink-0 px-8 pt-5" data-sql-line>
              <CodeCell value={oneLine(sql)} onChange={(text) => { if (text !== oneLine(sql)) { setEdit(text); setFacets(ALL); setSort(null) } }} onRun={() => db.ready && db.run(sql)} minHeight="0" className="rounded-[var(--kol-radius-4)] bg-ui-field" />
              {open.lesson && <p className="kol-ui-help mt-2 truncate text-fg-64" data-lesson-line>{open.lesson.body}</p>}
              {db.error && <p className="kol-ui-help mt-2 truncate text-fg-64" data-error-line>{db.error}</p>}
            </div>
            {result && !db.error && (
              <Table variant="list" columns={columns} rows={shownRows} sort={at?.column} dir={at?.dir} className="px-8"
                onSort={(c) => setSort({ column: c, dir: at?.column === c && at.dir === 'asc' ? 'desc' : 'asc' })}
                onOpen={games ? (row) => { const g = gameOf(row.__raw); if (g) loadOnBoard(g) } : undefined} />
            )}
          </div>
        ))}
      >
        {railFile && (
          <RailFile
            key={railFile.id}
            title="Game"
            file={railFile}
            onClose={() => setRailRow(null)}
            verbs={[{ icon: 'chess-knight', label: 'Load on board', run: () => { const g = gameOf(railRow); if (g) loadOnBoard(g) } }]}
          />
        )}
      </CatalogHome>
    </div>
  )
}
