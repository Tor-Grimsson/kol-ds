import { toHours } from '../../utilities/calendarDates.js'

const HOUR = 25

export default function ScheduleDay({ allDay = [], events = [], from = 7, to = 19, now, nowLabel = 'Today', allDayLabel = 'All day', className = '' }) {
  const hours = Array.from({ length: to - from + 1 }, (_, i) => from + i)
  const y = (t) => (toHours(t) - from) * HOUR + 4
  const nowY = now != null ? y(now) : null

  return (
    <div className={`overflow-hidden rounded-(--kol-radius-4) bg-surface-primary pb-1 ${className}`.trim()}>
      <div className="flex min-h-[62px] items-center gap-4 pl-[18px] pr-[18px]">
        <span className="kol-mono-10 w-[76px] shrink-0 text-body">{allDayLabel}</span>
        <div className="flex min-w-0 flex-1 flex-col gap-1 py-[15px]">
          {allDay.map((a, i) => (
            <span key={i} className="kol-mono-12 flex h-8 items-center truncate rounded-(--kol-radius-4) bg-ui-field-strong px-4 text-fg-emphasis">{a.label}</span>
          ))}
        </div>
      </div>
      <div className="relative" style={{ height: hours.length * HOUR + 4 }}>
        {hours.map((h, i) => (
          <span key={h} className="kol-mono-10 absolute left-[18px] tabular-nums text-body" style={{ top: i * HOUR + 5 }}>
            {String(h).padStart(2, '0')}:00
          </span>
        ))}
        {nowY != null && <span className="absolute left-[110px] right-[18px] h-px bg-[var(--kol-surface-on-primary)]" style={{ top: nowY }} />}
        {events.map((e, i) => (
          <span key={i} className="kol-mono-10 absolute left-[110px] right-[18px] flex items-start overflow-hidden rounded-(--kol-radius-4) [background:linear-gradient(var(--kol-ui-field-strong),var(--kol-ui-field-strong)),var(--kol-surface-primary)] px-3 py-1 text-fg-emphasis"
            style={{ top: y(e.start), height: Math.max(HOUR - 2, y(e.end) - y(e.start) - 2) }}>
            <span className="truncate">{e.label}</span>
          </span>
        ))}
        {nowY != null && <span className="kol-mono-10 absolute right-[30px] text-fg-emphasis" style={{ top: nowY - 18 }}>{nowLabel}</span>}
      </div>
    </div>
  )
}
