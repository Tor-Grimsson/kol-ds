import { useState } from 'react'
import { RailSwitcher, Schedule, useMobile } from '@kolkrabbi/kol-component'
import { BrowserTopBar, PhoneLayout, PhoneRow } from '@kolkrabbi/kol-shell'

const EVENTS = [
  { label: 'Spring catalogue', start: '2026-12-01', end: '2026-12-23' },
  { label: 'Cover shoot', start: '2026-12-15', end: '2026-12-17' },
  { label: 'Printer', start: '2026-12-16T14:00', end: '2026-12-16T15:00' },
  { label: 'Proof reading', start: '2026-12-18T10:00', end: '2026-12-18T12:00' },
]

const PLACES = [
  { path: '/tasks', icon: 'list-bullet', label: 'Tasks' },
  { path: '/schedule', icon: 'calendar', label: 'Schedule' },
]

const Tasks = () => EVENTS.map((e) => <PhoneRow key={e.label} title={e.label} sub={e.start.slice(0, 10)} />)
const Calendar = ({ page }) => <Schedule page={page} today="2026-12-16" now="11:20" events={EVENTS} />

function InChassis() {
  const phone = useMobile()
  const [path, setPath] = useState('/schedule')
  const { label } = PLACES.find((p) => p.path === path)
  if (phone) return <PhoneLayout places={PLACES} currentPath={path} onNavigate={setPath} title={label}>{path === '/schedule' ? <Calendar /> : <Tasks />}</PhoneLayout>
  return (
    <div className="flex h-dvh overflow-hidden">
      <RailSwitcher markLabel="Schedule" onMark={() => setPath('/schedule')} value={path} onSelect={(r) => setPath(r.value)}
        items={PLACES.map((p) => ({ value: p.path, icon: p.icon, label: p.label }))} />
      <main className="flex min-w-0 flex-1 flex-col">
        <BrowserTopBar crumbs={[label]} />
        <div className="min-h-0 flex-1 overflow-y-auto">{path === '/schedule' ? <Calendar page /> : <div className="px-6 py-5"><Tasks /></div>}</div>
      </main>
    </div>
  )
}

export default function ScheduleShapes({ variant = 'alone' }) {
  return variant === 'chassis' ? <InChassis /> : <Calendar page />
}
