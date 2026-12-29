import { useMemo, useState } from 'react'
import { Schedule } from '@kolkrabbi/kol-component'
import { KanbanColumn, TaskCard } from '@kolkrabbi/kol-dashboards'
import FolioDashboard from '@kolkrabbi/kol-folio/dashboard'

const pad = (n) => String(n).padStart(2, '0')
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const TODAY = new Date()
const MONDAY = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - ((TODAY.getDay() + 6) % 7))
const day = (i) => iso(new Date(MONDAY.getFullYear(), MONDAY.getMonth(), MONDAY.getDate() + i))
const T = (TODAY.getDay() + 6) % 7
const HOUR = 36e5

const LANES = [
  { id: 'backlog', title: 'Backlog', tasks: [
    { id: 1, title: 'Order paper samples for the winter prints', source: 'Backlog' },
    { id: 2, title: 'Write the case study for the bakery identity', source: 'Backlog' },
  ] },
  { id: 'todo', title: 'Todo', tasks: [
    { id: 3, title: 'Reply to the gallery about the spring show', source: 'Todoist' },
    { id: 4, title: 'Test the new grid on a phone', source: 'Todoist' },
    { id: 5, title: 'Renew the font licence', source: 'Other' },
  ] },
  { id: 'doing', title: 'Doing', tasks: [
    { id: 6, title: 'Draw the bakery logo in three weights', source: 'Ferrow Works' },
    { id: 7, title: 'Set the winter catalogue, all sixteen pages', source: 'Ferrow Works' },
    { id: 8, title: 'Fix the shop checkout', source: 'Ferrow Works' },
  ] },
  { id: 'done', title: 'Done', tasks: [
    { id: 9, title: 'Send the invoice', source: 'Other' },
    { id: 10, title: 'Back up the archive', source: 'Other' },
  ] },
]

const EVENTS = [
  { id: 'e1', date: day(0), time: '10:00', end: '11:00', label: 'Planning' },
  { id: 'e2', date: day(1), time: '12:00', end: '13:00', label: 'Lunch' },
  { id: 'e3', date: day(2), time: '09:00', end: '10:00', label: 'Print check' },
  { id: 'e4', date: day(T), time: '10:00', end: '11:00', label: 'Stand-up' },
  { id: 'e5', date: day(T), time: '13:00', end: '15:00', label: 'Client review' },
  { id: 'e6', date: day(4), time: '14:00', end: '15:00', label: 'Type crit' },
  { id: 'e7', date: day(5), time: '11:00', end: '12:00', label: 'Market' },
]

const PULSE = {
  week: { visitors: 412, before: 365 },
  today: 58,
  apps: [
    { label: 'Website', visitors: 240, before: 198 },
    { label: 'Shop', visitors: 96, before: 104 },
    { label: 'Docs', visitors: 48, before: 41 },
    { label: 'Journal', visitors: 20, before: 17 },
    { label: 'Labs', visitors: 8, before: 5 },
  ],
  deploys: [
    { project: 'website', source: 'v2.14', state: 'READY', created: TODAY - HOUR },
    { project: 'shop', source: 'v1.8', state: 'ERROR', created: TODAY - 3 * HOUR },
    { project: 'docs', source: 'v0.31', state: 'READY', created: TODAY - 7 * HOUR },
    { project: 'journal', source: 'v1.2', state: 'READY', created: TODAY - 25 * HOUR },
    { project: 'labs', source: 'v0.9', state: 'READY', created: TODAY - 48 * HOUR },
  ],
}

const PROJECTS = [{ id: 'p1', title: 'Winter prints', done: 5, all: 8 }, { id: 'p2', title: 'Bakery identity', done: 2, all: 6 }]

let nextId = 100

function Lanes({ lanes }) {
  return (
    <div className="grid grid-cols-4 gap-4 items-start p-6 max-md:grid-cols-1 max-md:p-0">
      {lanes.map((l) => (
        <KanbanColumn key={l.id} title={l.title} count={l.tasks.length}>
          {l.tasks.map((t) => <TaskCard key={t.id} size="sm" title={t.title} done={!!t.done} />)}
        </KanbanColumn>
      ))}
    </div>
  )
}

export default function FixtureDashboard() {
  const [tasks, setTasks] = useState(() => LANES.flatMap((l) => l.tasks.map((t) => ({ ...t, lane: l.id }))))
  const [events, setEvents] = useState(EVENTS)
  const [projects, setProjects] = useState(PROJECTS)
  const lanes = useMemo(() => LANES.map((l) => ({ ...l, tasks: tasks.filter((t) => t.lane === l.id) })), [tasks])

  const lists = { task: [tasks, setTasks], event: [events, setEvents], project: [projects, setProjects] }
  const put = (kind, next, prev) => {
    const set = lists[kind][1]
    if (kind === 'project' && next.index !== prev.index) {
      set((ps) => { const rest = ps.filter((p) => p.id !== prev.id); const { index, ...p } = next; rest.splice(index, 0, p); return rest })
      return
    }
    set((xs) => xs.map((x) => (x.id === prev.id ? { ...next, index: undefined } : x)))
  }
  const add = (kind, item) => lists[kind][1]((xs) => [...xs, { ...item, id: nextId++ }])
  const remove = (kind, item) => lists[kind][1]((xs) => xs.filter((x) => x.id !== item.id))

  const tabs = [
    { value: 'wall', label: 'Wall', icon: 'layout-dashboard' },
    { value: 'projects', label: 'Projects', icon: 'folder', element: <Lanes lanes={lanes} /> },
    { value: 'calendar', label: 'Calendar', icon: 'calendar', element: <div className="p-6 max-md:p-0"><Schedule date={TODAY} today={iso(TODAY)} events={events.map((e) => ({ date: e.date, label: e.label, time: e.time }))} /></div> },
  ]

  return (
    <FolioDashboard
      wall
      name="Ferrow Works / Dashboard"
      status={{ label: 'Saved', icon: 'check' }}
      tabs={tabs}
      lanes={lanes}
      events={events}
      pulse={PULSE}
      projects={projects}
      onAdd={add}
      onEdit={put}
      onMove={put}
      onToggle={put}
      onRemove={remove}
    />
  )
}
