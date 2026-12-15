import { useMemo, useState } from 'react'
import { EditorShell, LeftRail, RailResize, TreeRow } from '@kolkrabbi/kol-component'
import { EditorRightRail, RailTop, RightRailTop } from '@kolkrabbi/kol-shell'
import { STAT_SECTIONS, StatsDashboard, statsSpan } from '../stats/StatsPage.jsx'
import { computeStats } from '../stats/aggregate'
import { NO_FILTER, downloadPgn, useFiltered, useGames } from '../lib/games.js'
import AccountChip from './AccountChip.jsx'
import FilterSections from './FilterSections.jsx'

export const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export default function Stats() {
  const { games, error } = useGames()
  const [filter, setFilter] = useState(NO_FILTER)
  const filtered = useFiltered(games, filter)
  const stats = useMemo(() => (filtered?.length ? computeStats(filtered) : null), [filtered])

  const left = (
    <RailResize token="kol-kolbox-rail-left" side="left">
      <LeftRail variant="editor"
        file={<span className="truncate">Statistics</span>}
        place={stats ? statsSpan(stats) : error ?? 'Loading the full archive…'}
        sections={[{ id: 'sections', label: 'Sections', children: (
          <div className="flex flex-col gap-1 px-2">
            {STAT_SECTIONS.map(([id, label]) => <TreeRow list key={id} label={label} onClick={() => scrollTo(id)} />)}
          </div>
        ) }]}
      />
    </RailResize>
  )

  const right = (
    <RailResize token="kol-kolbox-rail-right" side="right">
      <RailTop.Provider value={<RightRailTop account={<AccountChip />} preview="Reset filters" onPreview={() => setFilter(NO_FILTER)} onExport={() => downloadPgn(filtered, 'statistics.pgn')} />}>
        <EditorRightRail variant="editor">
          <FilterSections games={games} filter={filter} onChange={setFilter} />
        </EditorRightRail>
      </RailTop.Provider>
    </RailResize>
  )

  return (
    <EditorShell docked left={left} right={right}>
      <div className="h-full overflow-y-auto p-6" data-b-region="stats">
        {error && <p className="kol-ui-help text-fg-64">{error}</p>}
        {!error && !games && <p className="kol-ui-help text-fg-64">Loading the full archive…</p>}
        {filtered && !filtered.length && <p className="kol-ui-help text-fg-64">No games match.</p>}
        {stats && <StatsDashboard stats={stats} />}
      </div>
    </EditorShell>
  )
}
