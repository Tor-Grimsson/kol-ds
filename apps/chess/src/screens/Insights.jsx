import { useMemo, useState } from 'react'
import { EditorShell, LeftRail, RailResize, TreeRow } from '@kolkrabbi/kol-component'
import { EditorRightRail, RailTop, RightRailTop } from '@kolkrabbi/kol-shell'
import { INSIGHT_PARTS, InsightsBody, KIND } from '../insights/InsightsPage.jsx'
import { diagnose } from '../insights/diagnose.js'
import { NO_FILTER, downloadPgn, useFiltered, useGames } from '../lib/games.js'
import AccountChip from './AccountChip.jsx'
import FilterSections from './FilterSections.jsx'
import { scrollTo } from './Stats.jsx'

const KIND_WORD = { weakness: 'Weakness', strength: 'Strength', note: 'Note' }

export default function Insights() {
  const { games, error } = useGames()
  const [filter, setFilter] = useState(NO_FILTER)
  const filtered = useFiltered(games, filter)
  const result = useMemo(() => (filtered?.length ? diagnose(filtered) : null), [filtered])

  const left = (
    <RailResize token="kol-kolbox-rail-left" side="left">
      <LeftRail variant="editor"
        file={<span className="truncate">Insights</span>}
        place={result ? `${result.counts.weakness} to fix, ${result.counts.strength} working, ${filtered.length.toLocaleString()} games` : error ?? 'Reading the archive…'}
        sections={[
          { id: 'findings', label: 'Findings', children: (
            <div className="flex flex-col gap-1 px-2">
              {result?.findings.map((f) => (
                <TreeRow list key={f.id} icon={KIND[f.kind].icon} label={`${KIND_WORD[f.kind]}: ${f.title}`} onClick={() => scrollTo(`ins-${f.id}`)} />
              ))}
            </div>
          ) },
          { id: 'more', label: 'More', children: (
            <div className="flex flex-col gap-1 px-2">
              {INSIGHT_PARTS.map(([id, label]) => <TreeRow list key={id} label={label} onClick={() => scrollTo(id)} />)}
            </div>
          ) },
        ]}
      />
    </RailResize>
  )

  const right = (
    <RailResize token="kol-kolbox-rail-right" side="right">
      <RailTop.Provider value={<RightRailTop account={<AccountChip />} preview="Reset filters" onPreview={() => setFilter(NO_FILTER)} onExport={() => downloadPgn(filtered, 'insights.pgn')} />}>
        <EditorRightRail variant="editor">
          <FilterSections games={games} filter={filter} onChange={setFilter} rated={false} />
        </EditorRightRail>
      </RailTop.Provider>
    </RailResize>
  )

  return (
    <EditorShell docked left={left} right={right}>
      <div className="h-full overflow-y-auto p-6" data-b-region="insights">
        {error && <p className="kol-ui-help text-fg-64">{error}</p>}
        {!error && !games && <p className="kol-ui-help text-fg-64">Reading the archive…</p>}
        {filtered && !filtered.length && <p className="kol-ui-help text-fg-64">No games match.</p>}
        {result && <InsightsBody result={result} />}
      </div>
    </EditorShell>
  )
}
