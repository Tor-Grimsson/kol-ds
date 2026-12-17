import { Schedule } from '@kolkrabbi/kol-component'

export const title = 'Fewer views'
export const text = 'Pass `views` to choose what the switch offers. With one view there is no bar, only the calendar.'
export const height = 480

const EVENTS = [
  { label: 'Spring catalogue', start: '2026-12-01', end: '2026-12-11' },
  { label: 'Cover shoot', start: '2026-12-08' },
  { label: 'Chapter two type', start: '2026-12-14', end: '2026-12-15' },
  { label: 'Print proof', start: '2026-12-17', end: '2026-12-19' },
]

export default function ScheduleViews() {
  return (
    <div className="flex w-full flex-col gap-6">
      <Schedule views={['week', 'month']} today="2026-12-16" events={EVENTS} />
      <Schedule views={['month']} today="2026-12-16" events={EVENTS} />
    </div>
  )
}
