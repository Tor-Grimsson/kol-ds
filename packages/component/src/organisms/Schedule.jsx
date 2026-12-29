import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import ScheduleDay from './schedule/ScheduleDay.jsx'
import ScheduleWeek from './schedule/ScheduleWeek.jsx'
import ScheduleMonth from './schedule/ScheduleMonth.jsx'
import ScheduleTimeline from './schedule/ScheduleTimeline.jsx'
import { toDate, addDays, sameDay, weekStart, readEvent, MONTHS } from '../utilities/calendarDates.js'

const LABELS = { day: 'Day', week: 'Week', month: 'Month', timeline: 'Timeline' }
const SHORT = MONTHS.map((m) => m.slice(0, 3))
const short = (d) => `${d.getDate()} ${SHORT[d.getMonth()]}`
const plusHour = (t) => { const [h, m] = t.split(':').map(Number); return `${String(Math.min(h + 1, 23)).padStart(2, '0')}:${String(m).padStart(2, '0')}` }

const step = {
  day: (d, n) => addDays(d, n),
  week: (d, n) => addDays(d, 7 * n),
  month: (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1),
  timeline: (d, n) => new Date(d.getFullYear() + n, 0, 1),
}

const titleOf = (view, d) => {
  if (view === 'day') return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`
  if (view === 'week') {
    const a = weekStart(d)
    const b = addDays(a, 6)
    return `${short(a)} – ${short(b)} ${b.getFullYear()}`
  }
  if (view === 'month') return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
  return String(d.getFullYear())
}

const drawn = {
  day: (d, evs, rest) => {
    const on = evs.filter((e) => e.first <= d && e.last >= d)
    const timed = on.filter((e) => e.from && !e.long)
    return <ScheduleDay {...rest} allDay={on.filter((e) => !timed.includes(e))} events={timed.map((e) => ({ label: e.label, start: e.from, end: e.to ?? plusHour(e.from) }))} />
  },
  week: (d, evs, { running = [], ...rest }) => {
    const ws = weekStart(d)
    const we = addDays(ws, 6)
    const long = evs.filter((e) => e.long && e.first <= we && e.last >= ws)
    return (
      <ScheduleWeek {...rest} week={d}
        events={evs.filter((e) => !e.long).map((e) => ({ date: e.first, label: e.label, time: e.time ?? e.from }))}
        running={[...running, ...long.map((e) => ({ label: e.label, meta: e.meta, range: `${short(e.first)} – ${short(e.last)}` }))]} />
    )
  },
  month: (d, evs, rest) => <ScheduleMonth {...rest} month={d} events={evs.map((e) => ({ label: e.label, start: e.first, end: e.last }))} />,
  timeline: (d, evs, rest) => <ScheduleTimeline {...rest} year={d.getFullYear()} rows={evs.map((e) => ({ label: e.label, start: e.first, end: e.last, emphasis: e.emphasis }))} />,
}

/**
 * Schedule: A calendar with four views. Day, week, month and timeline, and a switch between them.
 *
 * Every view draws the same events. One that runs over several days is a bar in the month and the timeline, and runs
 * through the week under its days.
 *
 * @param {Array}       [events=[]]     `[{ label, start, end?, time?, meta?, emphasis? }]`; `start` and `end` as `YYYY-MM-DD`, `YYYY-MM-DDTHH:MM`, or `HH:MM` on the shown day
 * @param {string}      [view='week']   the view shown: `day`, `week`, `month` or `timeline`
 * @param {Function}    [onView]        `(view) => void`; set with `view`, the view is yours
 * @param {string[]}    [views]         the views the switch offers; with one, there is no bar over it
 * @param {Date|string} [date]          any day in the shown period; unset, today
 * @param {Function}    [onDate]        `(date) => void`; set with `date`, the period is yours
 * @param {Date|string} [today]         the day drawn lit; unset, the real one
 * @param {string}      [now]           `HH:MM`, a line across the day's hours
 * @param {Array}       [running]       `[{ label, meta?, range? }]`, more things under the week
 * @param {Function}    [onSelect]      `(date) => void`; set, every day of the week and the month is a button
 * @param {string}      [className]     extra classes
 */
export default function Schedule({ events = [], view, onView, views = ['day', 'week', 'month', 'timeline'], date, onDate, today, className = '', ...rest }) {
  const [ownView, setOwnView] = useState(views.includes('week') ? 'week' : views[0])
  const [ownDate, setOwnDate] = useState(() => toDate(date ?? today ?? new Date()))
  const shown = view ?? ownView
  const d = toDate(date ?? ownDate)
  const t = today ? toDate(today) : toDate(new Date())
  const go = (next) => { if (date === undefined) setOwnDate(next); onDate?.(next) }
  const pick = (v) => { if (view === undefined) setOwnView(v); onView?.(v) }
  const evs = events.map((e) => readEvent(e, d))
  const body = drawn[shown](d, evs, { ...rest, today: today || views.length > 1 ? t : undefined })
  if (views.length < 2) return <div className={className}>{body}</div>

  return (
    <div className={`flex min-w-0 flex-col gap-3 ${className}`.trim()}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="xs" iconOnly="chevron-left" aria-label="Before" onClick={() => go(step[shown](d, -1))} />
          <Button variant="ghost" size="xs" iconOnly="chevron-right" aria-label="After" onClick={() => go(step[shown](d, 1))} />
          <span className="kol-field-label px-2" aria-live="polite">{titleOf(shown, d)}</span>
        </div>
        <div className="flex items-center gap-2 mobile:w-full">
          <Button size="xs" disabled={sameDay(d, t)} onClick={() => go(t)}>Today</Button>
          <ToggleGroup size="xs" className="mobile:min-w-0 mobile:flex-1! mobile:*:min-w-0 mobile:*:flex-1 mobile:*:px-1!" ariaLabel="View" options={views.map((v) => ({ value: v, label: LABELS[v] }))} value={shown} onChange={pick} />
        </div>
      </div>
      {body}
    </div>
  )
}
