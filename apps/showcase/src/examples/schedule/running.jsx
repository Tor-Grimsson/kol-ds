import { Schedule } from '@kolkrabbi/kol-component'

export const title = 'Running this week'
export const text = 'What lasts longer than a day runs under the week, with its dates. Add more with `running`; `empty` is the line for a week with nothing in it.'
export const height = 480

export default function ScheduleRunning() {
  return (
    <Schedule className="w-full" views={['week']} date="2026-12-21" today="2026-12-16" empty="Nothing this week"
      events={[{ label: 'Studio closed', start: '2026-12-24', end: '2027-01-01', meta: 'Back on the 2nd' }]}
      running={[{ label: 'Spring catalogue', meta: 'Week 4 of 6', range: '1 Dec – 12 Jan' }]} />
  )
}
