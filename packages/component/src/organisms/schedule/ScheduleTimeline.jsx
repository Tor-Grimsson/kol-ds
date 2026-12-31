import ButtonBase from '../../atoms/ButtonBase.jsx'
import { toDate, eventName } from '../../utilities/calendarDates.js'
import { PRESS_ROW } from './scheduleBars.js'

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export default function ScheduleTimeline({ year, rows = [], today, label = 'Phase', months = MONTHS_SHORT, onEvent }) {
  const t = today ? toDate(today) : null
  const yr = year ?? (t ?? new Date()).getFullYear()
  const at = (d, end = false) => {
    if (d.getFullYear() < yr) return 0
    if (d.getFullYear() > yr) return 1
    const dim = new Date(yr, d.getMonth() + 1, 0).getDate()
    return (d.getMonth() + (d.getDate() - (end ? 0 : 1)) / dim) / 12
  }
  const pct = (f) => `${f * 100}%`

  return (
    <div className="pb-3">
      <div className="flex h-11 items-center">
        <span className="kol-mono-10 w-[172px] mobile:w-[92px] shrink-0 pl-4 mobile:pl-3 uppercase text-body">{label}</span>
        <div className="grid flex-1 grid-cols-12">
          {months.map((m, i) => <span key={i} className="kol-mono-10 pl-[11px] mobile:pl-0.5 text-body">{m}</span>)}
        </div>
      </div>
      <div className="relative flex flex-col">
        {rows.map((r, i) => {
          const a = at(toDate(r.start))
          const b = at(toDate(r.end ?? r.start), true)
          const Row = onEvent ? ButtonBase : 'div'
          const press = onEvent ? { onClick: () => onEvent(r.source ?? r), 'aria-label': eventName(r.label, toDate(r.start)) } : null
          return (
            <Row key={i} {...press} className={`flex h-[26px] items-center ${onEvent ? `text-left ${PRESS_ROW}` : ''}`.trim()}>
              <span className={`w-[172px] mobile:w-[92px] shrink-0 truncate pl-4 mobile:pl-3 ${r.emphasis ? 'kol-mono-12 text-fg-emphasis' : 'kol-mono-10 text-body'}`}>{r.label}</span>
              <div className="relative h-full flex-1">
                <span className={`absolute top-1/2 -translate-y-1/2 ${r.emphasis ? 'h-[7px] rounded-[var(--kol-radius-4)] bg-fg-64' : 'h-[18px] rounded-(--kol-radius-4) bg-(--kol-schedule-event)'}`}
                  style={{ left: `calc(${pct(a)} + 4px)`, width: `max(4px, calc(${pct(b - a)} - 8px))` }} />
              </div>
            </Row>
          )
        })}
        {t && t.getFullYear() === yr && (
          <span className="pointer-events-none absolute inset-y-0 left-[172px] mobile:left-[92px] right-0">
            <span className="absolute inset-y-0 w-px bg-[var(--kol-surface-on-primary)]" style={{ left: pct(at(t)) }} />
          </span>
        )}
      </div>
    </div>
  )
}
