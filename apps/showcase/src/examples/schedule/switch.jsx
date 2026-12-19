import { Schedule } from '@kolkrabbi/kol-component'

export const title = 'Switch'
export const text = 'With more than one view, a bar over the calendar switches between them, and the arrows move a day, a week, a month or a year.'
export const height = 480

const EVENTS = [
  { label: 'Studio year', start: '2026-01-05', end: '2026-12-23', emphasis: true },
  { label: 'Brand', start: '2026-03-02', end: '2026-05-15' },
  { label: 'Website', start: '2026-04-20', end: '2026-08-28' },
  { label: 'Type family', start: '2026-06-01', end: '2026-10-30' },
  { label: 'Spring catalogue', start: '2026-12-01', end: '2026-12-23', meta: 'Week 3 of 4' },
  { label: 'Kickoff', start: '2026-12-14T09:00' },
  { label: 'Set type', start: '2026-12-15T10:00', end: '2026-12-15T11:30' },
  { label: 'Plan the day', start: '2026-12-16T08:00' },
  { label: 'Printer', start: '2026-12-16T14:00', end: '2026-12-16T15:00' },
  { label: 'Cover review', start: '2026-12-16T15:30', end: '2026-12-16T17:00' },
  { label: 'Proof', start: '2026-12-17T09:30' },
  { label: 'Draft due', start: '2026-12-18' },
]

export default function ScheduleSwitch() {
  return <Schedule className="w-full" today="2026-12-16" now="14:20" events={EVENTS} />
}
