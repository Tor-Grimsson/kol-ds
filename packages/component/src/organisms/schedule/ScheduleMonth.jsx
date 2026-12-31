import ButtonBase from '../../atoms/ButtonBase.jsx'
import { addDays, sameDay, weekStart, eventName, WEEKDAYS } from '../../utilities/calendarDates.js'
import { barsIn, byDate, PRESS_BAR } from './scheduleBars.js'

const DATE = 38
const BAR = 20

export default function ScheduleMonth({ month, today, events = [], weekdays = WEEKDAYS, onSelect, onEvent }) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const last = new Date(month.getFullYear(), month.getMonth() + 1, 0)
  const weeks = []
  for (let ws = weekStart(first); ws <= last; ws = addDays(ws, 7)) weeks.push(ws)
  const line = (i) => (i > 0 ? 'border-l border-ui-line' : '')
  const weekend = (i) => (i >= 5 ? 'bg-(--kol-schedule-weekend)' : '')

  return (
    <div data-schedule-month>
      <div className="grid grid-cols-7">
        {weekdays.map((d, i) => <span key={i} className={`kol-mono-10 flex h-8 items-center pl-4 uppercase text-body mobile:pl-3 ${line(i)} ${weekend(i)}`} data-schedule-weekday>{d}</span>)}
      </div>
      {weeks.map((ws) => {
        const { bars, lanes } = barsIn(events, ws, 7)
        return (
          <div key={ws.toISOString()} className="relative grid min-h-24 grid-cols-7 border-t border-ui-line mobile:min-h-16" style={{ gridTemplateRows: `minmax(${DATE + lanes * BAR + 6}px, 1fr)` }} data-schedule-week>
            {Array.from({ length: 7 }, (_, i) => {
              const day = addDays(ws, i)
              const isToday = sameDay(day, today)
              const out = day.getMonth() !== month.getMonth()
              const cell = `flex min-w-0 items-start pl-4 pt-2 text-left mobile:pl-3 ${line(i)} ${weekend(i)}`
              const date = (
                <span className={`kol-mono-12 inline-flex h-[25px] min-w-[25px] items-center justify-center rounded-(--kol-radius-4) tabular-nums ${isToday ? '-ml-[5px] bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)]' : out ? 'text-meta justify-start' : 'text-body justify-start'}`} data-schedule-today={isToday ? '' : undefined}>
                  {day.getDate()}
                </span>
              )
              return onSelect
                ? <ButtonBase key={i} onClick={() => onSelect(day)} className={`${cell} [--kol-press-focus-offset:-2px] [--kol-press-hover-bg:var(--kol-ui-field-hover)]`}>{date}</ButtonBase>
                : <div key={i} className={cell}>{date}</div>
            })}
            {(onEvent ? byDate(bars) : bars).map((b, i) => {
              const Bar = onEvent ? ButtonBase : 'span'
              const press = onEvent ? { onClick: () => onEvent(b.source), 'aria-label': eventName(b.label, b.first) } : null
              return (
                <Bar key={i} {...press} className={`kol-mono-10 ${onEvent ? PRESS_BAR : 'pointer-events-none'} absolute flex h-4 items-center rounded-(--kol-radius-4) bg-(--kol-schedule-event) px-[11px] text-fg-emphasis mobile:px-[7px]`}
                  style={{ top: DATE + b.lane * BAR, left: `calc(${(b.a / 7) * 100}% + ${b.a > 0 ? 6 : 5}px)`, width: `calc(${((b.b - b.a + 1) / 7) * 100}% - ${b.a > 0 ? 10 : 9}px)` }}>
                  <span className="truncate">{b.label}</span>
                </Bar>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}
