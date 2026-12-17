import ButtonBase from '../../atoms/ButtonBase.jsx'
import { toDate, addDays, sameDay, weekStart, WEEKDAYS } from '../../utilities/calendarDates.js'

export default function ScheduleWeek({ week, today, events = [], empty, running = [], runningLabel = 'Running this week', weekdays = WEEKDAYS, onSelect, className = '' }) {
  const ws = weekStart(toDate(week))
  const t = today ? toDate(today) : null
  const days = Array.from({ length: 7 }, (_, i) => addDays(ws, i))
  const evs = events.map((e) => ({ ...e, d: toDate(e.date) }))

  return (
    <div className={`overflow-hidden rounded-(--kol-radius-4) bg-surface-primary ${className}`.trim()}>
      <div className="relative grid min-h-[213px] grid-cols-7">
        {days.map((day, i) => {
          const isToday = sameDay(day, t)
          const list = evs.filter((e) => sameDay(e.d, day))
          const cell = `flex min-w-0 flex-col items-start gap-1.5 px-3 pb-4 pt-5 text-left ${i >= 5 ? 'bg-ui-field' : ''}`
          const body = (
            <>
              <span className="kol-mono-10 uppercase text-body">{weekdays[i]}</span>
              <span className={`kol-mono-16 inline-flex h-8 min-w-8 items-center justify-center rounded-(--kol-radius-4) tabular-nums ${isToday ? '-ml-[9px] bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)]' : 'justify-start text-fg-emphasis'}`}>
                {day.getDate()}
              </span>
              {list.map((e, k) => (
                <span key={k} className="kol-mono-10 flex w-full min-w-0 flex-col rounded-(--kol-radius-4) bg-ui-field-strong px-2 py-1 text-fg-emphasis">
                  {e.time && <span className="kol-mono-10 text-body">{e.time}</span>}
                  <span className="truncate">{e.label}</span>
                </span>
              ))}
            </>
          )
          return onSelect
            ? <ButtonBase key={i} onClick={() => onSelect(day)} className={`${cell} [--kol-press-focus-offset:-2px] [--kol-press-hover-bg:var(--kol-ui-field-hover)]`}>{body}</ButtonBase>
            : <div key={i} className={cell}>{body}</div>
        })}
        {empty && evs.length === 0 && <span className="kol-mono-12 pointer-events-none absolute bottom-5 left-6 text-body">{empty}</span>}
      </div>
      {running.length > 0 && (
        <div className="flex flex-col gap-4 px-6 pb-6 pt-8">
          <span className="kol-mono-10 uppercase text-body">{runningLabel}</span>
          {running.map((r, i) => (
            <div key={i} className="flex h-[92px] items-center gap-4 rounded-(--kol-radius-4) bg-surface-secondary px-5">
              <span className="h-[38px] w-[7px] shrink-0 rounded-[var(--kol-radius-4)] bg-fg-64" />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="kol-mono-16 truncate text-fg-emphasis">{r.label}</span>
                {r.meta && <span className="kol-mono-10 text-body">{r.meta}</span>}
              </span>
              {r.range && <span className="kol-mono-12 shrink-0 text-body">{r.range}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
