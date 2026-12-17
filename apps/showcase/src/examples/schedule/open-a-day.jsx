import { useState } from 'react'
import { Schedule } from '@kolkrabbi/kol-component'

export const title = 'Open a day'
export const text = 'With `onSelect` every day of the week and the month is a button. Here it opens that day.'
export const height = 480

const EVENTS = [
  { label: 'Print week', start: '2026-12-14', end: '2026-12-18' },
  { label: 'Cover shoot', start: '2026-12-08T10:00', end: '2026-12-08T13:00' },
  { label: 'Printer', start: '2026-12-16T14:00' },
  { label: 'Studio closed', start: '2026-12-24', end: '2027-01-01' },
]

export default function ScheduleOpenADay() {
  const [view, setView] = useState('month')
  const [date, setDate] = useState('2026-12-16')
  const open = (day) => { setDate(day); setView('day') }
  return (
    <Schedule className="w-full" today="2026-12-16" events={EVENTS}
      view={view} onView={setView} date={date} onDate={setDate} onSelect={open} />
  )
}
