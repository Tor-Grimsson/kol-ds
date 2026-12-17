import { useState } from 'react'
import FolioDashboard from '@kolkrabbi/kol-folio/dashboard'

const LANES = [
  { id: 'lobby', title: 'Lobby', tasks: [
    { id: 1, title: 'Draft the spring catalogue', group: 'Brief', date: '2026-12-18' },
    { id: 2, title: 'Collect cover references', group: 'Todo' },
    { id: 3, title: 'Book the print proof', group: 'Other', date: '2026-12-20' },
  ] },
  { id: 'doing', title: 'Doing', tasks: [
    { id: 4, title: 'Set the type for chapter two', group: 'Brief', date: '2026-12-15' },
    { id: 5, title: 'Index the image library', group: 'Todo' },
  ] },
  { id: 'done', title: 'Done', tasks: [
    { id: 6, title: 'Pick the paper stock', group: 'Other', date: '2026-12-10' },
    { id: 7, title: 'Write the colophon', group: 'Todo', date: '2026-12-09' },
  ] },
]

export default function FixtureDashboard() {
  const [done, setDone] = useState(() => new Set([6, 7]))
  const toggle = (_lane, id) => setDone((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const lanes = LANES.map((l) => ({ ...l, tasks: l.tasks.map((t) => ({ ...t, chip: t.date ? undefined : 'S', done: done.has(t.id) })) }))
  const open = LANES.flatMap((l) => l.tasks).filter((t) => !done.has(t.id)).length
  return (
    <FolioDashboard
      name="Studio / Dashboard"
      status={{ label: 'Saved', icon: 'check' }}
      menuItems={[{ label: 'Rename', onPress: () => {} }, { label: 'Duplicate', onPress: () => {} }]}
      lanes={lanes}
      onToggle={toggle}
      project={{ eyebrow: 'Project', status: 'Active', title: 'Spring catalogue', description: "The season's prints, set and proofed.",
        progress: { label: 'Completion', pct: 40, note: '2 / 5 done' }, action: 'Details', onAction: () => {} }}
      today="2026-12-15"
      events={[{ date: '2026-12-15', label: 'Chapter two type', time: '10:00' }, { date: '2026-12-18', label: 'Catalogue draft due' }]}
      running={[{ label: 'Spring catalogue', meta: 'Week 3 of 6', range: '1 Dec – 12 Jan' }]}
      footer={{ start: `${open} open tasks`, end: ['Briefs', 'Todos', 'Other'] }}
      action={{ label: 'New task', onPress: () => {} }}
    />
  )
}
