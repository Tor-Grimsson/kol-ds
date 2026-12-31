import { useEffect, useState } from 'react'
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
const clock = () => { const n = new Date(); return `${String(n.getHours()).padStart(2, '0')}:${String(n.getMinutes()).padStart(2, '0')}` }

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
    return <ScheduleDay {...rest} day={d} allDay={on.filter((e) => !timed.includes(e))} events={timed} />
  },
  week: (d, evs, { running = [], ...rest }) => {
    const ws = weekStart(d)
    const we = addDays(ws, 6)
    const long = evs.filter((e) => e.long && e.first <= we && e.last >= ws)
    return (
      <ScheduleWeek {...rest} week={d}
        allDay={evs.filter((e) => e.long || !e.from)}
        events={evs.filter((e) => e.from && !e.long)}
        running={[...running, ...long.map((e) => ({ label: e.label, meta: e.meta, range: `${short(e.first)} – ${short(e.last)}`, first: e.first, source: e.source }))]} />
    )
  },
  month: (d, evs, rest) => <ScheduleMonth {...rest} month={d} events={evs} />,
  timeline: (d, evs, rest) => <ScheduleTimeline {...rest} year={d.getFullYear()} rows={evs.map((e) => ({ label: e.label, start: e.first, end: e.last, emphasis: e.emphasis, source: e.source }))} />,
}

/**
 * Schedule: A calendar with four views. Day, week, month and timeline, and a switch between them.
 *
 * It is one card, with its bar in it. The day and the week are an hour grid with what lasts all day over it and a line
 * at the time now. Every view draws the same events. One that runs over several days is a bar, and is listed with its
 * dates under the week.
 *
 * An event is pressed, never a link: `href` on an event is not read. Open it from `onEvent`, by its `id`.
 *
 * @param {Array}       [events=[]]     `[{ label, start, end?, time?, meta?, emphasis?, id? }]`; `id` is yours and is handed back untouched; `start` and `end` as `YYYY-MM-DD`, `YYYY-MM-DDTHH:MM`, or `HH:MM` on the shown day
 * @param {string}      [view='week']   the view shown: `day`, `week`, `month` or `timeline`
 * @param {Function}    [onView]        `(view) => void`; set with `view`, the view is yours
 * @param {string[]}    [views]         the views the switch offers; with one, there is no bar over it
 * @param {Date|string} [date]          any day in the shown period; unset, today
 * @param {Function}    [onDate]        `(date) => void`; set with `date`, the period is yours
 * @param {Date|string} [today]         the day drawn lit; unset, the real one
 * @param {string}      [now]           `HH:MM`, the line across today's hours; unset, the real time when today is the real day
 * @param {Array}       [running]       `[{ label, meta?, range? }]`, more things under the week
 * @param {Function}    [onSelect]      `(date) => void`; set, every day of the month and every day's head in the week is a button
 * @param {Function}    [onEvent]       `(event) => void`, with the event as you gave it; set, every event in all four views is a button, and pressing one does not select its day
 * @param {boolean}     [page=false]    it is the whole page: the page's ground and margins come with it
 * @param {string}      [className]     extra classes
 */
export default function Schedule({ events = [], view, onView, views = ['day', 'week', 'month', 'timeline'], date, onDate, today, now, page = false, className = '', ...rest }) {
  const [ownView, setOwnView] = useState(views.includes('week') ? 'week' : views[0])
  const [ownDate, setOwnDate] = useState(() => toDate(date ?? today ?? new Date()))
  const shown = view ?? ownView
  const d = toDate(date ?? ownDate)
  const t = today ? toDate(today) : toDate(new Date())
  const go = (next) => { if (date === undefined) setOwnDate(next); onDate?.(next) }
  const pick = (v) => { if (view === undefined) setOwnView(v); onView?.(v) }
  const real = now == null && sameDay(t, new Date())
  const [time, setTime] = useState(clock)
  useEffect(() => {
    if (!real) return undefined
    setTime(clock())
    const id = setInterval(() => setTime(clock()), 30000)
    return () => clearInterval(id)
  }, [real])
  const evs = events.map((e) => readEvent(e, d))
  const body = drawn[shown](d, evs, { ...rest, today: t, now: now ?? (real ? time : undefined) })
  const inset = shown === 'day' || shown === 'week' ? 'pl-[73px] mobile:pl-[57px]' : 'pl-4 mobile:pl-3'
  const card = (
    <div className={`min-w-0 overflow-hidden rounded-(--kol-radius-12) bg-(--kol-schedule-card) [--kol-schedule-card:var(--kol-ui-card,var(--kol-surface-secondary))] [--kol-schedule-weekend:var(--kol-fg-04)] [--kol-schedule-event:color-mix(in_srgb,var(--kol-surface-on-primary)_16%,var(--kol-schedule-card))] [--kol-schedule-event-hover:color-mix(in_srgb,var(--kol-surface-on-primary)_24%,var(--kol-schedule-card))] ${page ? '' : className}`.trim()} data-schedule={shown}>
      {views.length > 1 && (
        <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ui-line py-3 pr-4 mobile:pr-3 ${inset}`}>
          <span className="kol-field-label grow whitespace-nowrap" aria-live="polite" data-schedule-title>{titleOf(shown, d)}</span>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="xs" iconOnly="chevron-left" aria-label="Before" onClick={() => go(step[shown](d, -1))} />
            <Button size="xs" disabled={sameDay(d, t)} onClick={() => go(t)}>Today</Button>
            <Button variant="ghost" size="xs" iconOnly="chevron-right" aria-label="After" onClick={() => go(step[shown](d, 1))} />
          </div>
          <ToggleGroup size="xs" className="mobile:w-full mobile:*:min-w-0 mobile:*:flex-1 mobile:*:px-1!" ariaLabel="View" options={views.map((v) => ({ value: v, label: LABELS[v] }))} value={shown} onChange={pick} />
        </div>
      )}
      {body}
    </div>
  )
  return page ? <div className={`min-h-full bg-surface-primary px-8 py-6 mobile:px-(--kol-phone-margin) mobile:py-4 ${className}`.trim()}>{card}</div> : card
}
