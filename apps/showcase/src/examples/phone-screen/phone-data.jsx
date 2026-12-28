import { useState } from 'react'
import { PhoneCaption, PhoneCard, PhoneChips, PhoneFigures, PhoneScreen, PhoneStepper, PhoneTable, PhoneTabs, PhoneValueRow } from '@kolkrabbi/kol-shell'

export const title = 'A data screen'
export const text = 'The title bar, text tabs, a row of pills, then cards: figures in one box, a table whose first column holds its place, and value rows.'
export const fill = true
export const height = 640

const TEAMS = [
  { name: 'Harbour', played: 12, record: '8–3–1', score: '71%' },
  { name: 'Lighthouse', played: 12, record: '7–4–1', score: '63%' },
  { name: 'Breakwater', played: 11, record: '5–5–1', score: '50%' },
  { name: 'Tidewater', played: 12, record: '3–8–1', score: '29%' },
]
const COLUMNS = [
  { key: 'name', header: 'Team', render: (t) => t.name },
  { key: 'played', header: 'Played', width: 64, render: (t) => String(t.played) },
  { key: 'record', header: 'W–L–D', width: 80, render: (t) => t.record },
  { key: 'score', header: 'Score', width: 64, render: (t) => t.score },
]

export default function Example() {
  const [tab, setTab] = useState('table')
  const [chip, setChip] = useState('all')
  const [week, setWeek] = useState(4)
  return (
    <div className="mx-auto h-full w-[390px] max-w-full overflow-hidden bg-surface-primary [contain:paint]">
      <PhoneScreen bar={{ title: 'League', start: 'back', onStart: () => {} }}
        foot={[{ icon: 'list-bullet', label: 'Options', onClick: () => {} }, { icon: 'chevron-left', label: 'Back', onClick: () => setWeek((w) => w - 1) }, { icon: 'chevron-right', label: 'Forward', onClick: () => setWeek((w) => w + 1) }]}>
        <PhoneTabs tabs={[{ value: 'table', label: 'Standings' }, { value: 'info', label: 'Info' }]} value={tab} onChange={setTab} />
        <PhoneChips value={chip} onChange={setChip} actions={[{ icon: 'search', label: 'Search', onClick: () => {} }]}
          chips={[{ value: 'all', label: 'All' }, { value: 'home', label: 'Home' }, { value: 'away', label: 'Away' }]} />
        {tab === 'table' && (
          <>
            <PhoneCard><PhoneFigures items={[{ label: 'Played', value: '47' }, { label: 'Win rate', value: '52%' }, { label: 'Best', value: '8–3–1', note: 'Harbour' }]} /></PhoneCard>
            <PhoneCard title="Standings" flush><PhoneTable dense rowKey={(t) => t.name} rows={TEAMS} columns={COLUMNS} /></PhoneCard>
          </>
        )}
        {tab === 'info' && (
          <>
            <PhoneCaption>Week</PhoneCaption>
            <PhoneCard>
              <PhoneStepper label={`Week ${week}`} onPrev={week > 1 ? () => setWeek(week - 1) : undefined} onNext={() => setWeek(week + 1)} />
              <PhoneValueRow label="Teams" value="4" />
              <PhoneValueRow label="Format" value="Round robin" onClick={() => {}} />
            </PhoneCard>
          </>
        )}
      </PhoneScreen>
    </div>
  )
}
