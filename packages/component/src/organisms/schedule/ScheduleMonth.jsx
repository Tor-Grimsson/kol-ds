import ButtonBase from '../../atoms/ButtonBase.jsx'
import { toDate, addDays, sameDay, weekStart, daysBetween, WEEKDAYS } from '../../utilities/calendarDates.js'

export default function ScheduleMonth({ month, today, events = [], weekdays = WEEKDAYS, onSelect, className = '' }) {
  const m = toDate(String(month).length === 7 ? `${month}-01` : month)
  const first = new Date(m.getFullYear(), m.getMonth(), 1)
  const last = new Date(m.getFullYear(), m.getMonth() + 1, 0)
  const t = today ? toDate(today) : null
  const weeks = []
  for (let ws = weekStart(first); ws <= last; ws = addDays(ws, 7)) weeks.push(ws)
  const evs = events.map((e) => ({ ...e, s: toDate(e.start), e: toDate(e.end ?? e.start) }))

  return (
    <div className={`overflow-hidden rounded-(--kol-radius-4) bg-surface-primary ${className}`.trim()}>
      <div className="grid h-10 grid-cols-7 items-center">
        {weekdays.map((d, i) => <span key={i} className="kol-mono-10 px-4 uppercase text-body">{d}</span>)}
      </div>
      {weeks.map((ws) => {
        const we = addDays(ws, 6)
        const bars = evs.filter((e) => e.s <= we && e.e >= ws).map((e) => {
          const a = Math.max(0, daysBetween(ws, e.s))
          const b = Math.min(6, daysBetween(ws, e.e))
          return { label: e.label, a, b }
        })
        const ends = []
        for (const bar of bars) {
          bar.lane = ends.findIndex((end) => end < bar.a)
          if (bar.lane < 0) bar.lane = ends.length
          ends[bar.lane] = bar.b
        }
        return (
          <div key={ws.toISOString()} className="relative grid grid-cols-7" style={{ minHeight: Math.max(60, 38 + ends.length * 20 + 2) }}>
            {Array.from({ length: 7 }, (_, i) => {
              const day = addDays(ws, i)
              const isToday = sameDay(day, t)
              const out = day.getMonth() !== m.getMonth()
              const cell = `flex items-start px-4 pt-[9px] text-left ${i >= 5 ? 'bg-ui-field' : ''}`
              const date = (
                <span className={`kol-mono-12 inline-flex h-[25px] min-w-[25px] items-center justify-center rounded-(--kol-radius-4) tabular-nums ${isToday ? '-ml-[7px] bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)]' : out ? 'text-meta justify-start' : 'text-body justify-start'}`}>
                  {day.getDate()}
                </span>
              )
              return onSelect
                ? <ButtonBase key={i} onClick={() => onSelect(day)} className={`${cell} [--kol-press-focus-offset:-2px] [--kol-press-hover-bg:var(--kol-ui-field-hover)]`}>{date}</ButtonBase>
                : <div key={i} className={cell}>{date}</div>
            })}
            {bars.map((b, i) => (
              <span key={i} className="kol-mono-10 pointer-events-none absolute flex h-4 items-center truncate rounded-(--kol-radius-4) bg-ui-field-strong px-2 leading-none text-fg-emphasis"
                style={{ top: 38 + b.lane * 20, left: `calc(${(b.a / 7) * 100}% + 8px)`, width: `calc(${((b.b - b.a + 1) / 7) * 100}% - 16px)` }}>
                {b.label}
              </span>
            ))}
          </div>
        )
      })}
    </div>
  )
}
