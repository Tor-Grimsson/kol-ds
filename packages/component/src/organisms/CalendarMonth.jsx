import { toDate, addDays, sameDay, weekStart, daysBetween, WEEKDAYS } from './calendarDates.js'

/* taxonomy-ok: organism — a whole calendar region: weekday head, six week rows, event bars */

/**
 * CalendarMonth — A month as a grid of weeks. A month as a grid of weeks, with what runs across them. `MON … SUN` over six rows (float-everything
 * W11 row 159, 2026-11-04 — style-float--kol-ds-ui W2.11 `Month calendar`; redrawn on KOL's tokens 2026-12-13,
 * plan-2026-12-13-component-families 6.1). On the page ground (`bg-surface-primary`) at radius 4: a 40 head of weekdays
 * in `kol-mono-10` (fg-64), then one 60 row per week — the date in `kol-mono-12` at 16 in (fg-64; outside the month
 * fg-40), today on a 25 square of the ink (radius 4), Saturday and Sunday on fg-02. An event is a 16 bar on fg-16
 * (radius 4, 8 in from its cells) with its label in `kol-mono-10`, split at each week's edge and labelled
 * again where it resumes. No gridlines (the no-borders law): the columns read by alignment and the weekend tint.
 *
 * @param {string|Date} month      any day of the month to show (`2026-11` or `2026-11-03`)
 * @param {string|Date} [today]    lit on the disc
 * @param {Array}       [events]   `[{ start, end?, label }]` — dates as `YYYY-MM-DD`; `end` inclusive, default `start`
 * @param {string[]}    [weekdays] the head's words (default Mon … Sun)
 * @param {Function}    [onSelect] `(date: Date) => void` — a day pressed
 * @param {string}      [className]
 */
export default function CalendarMonth({ month, today, events = [], weekdays = WEEKDAYS, onSelect, className = '' }) {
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
        {weekdays.map((d) => <span key={d} className="kol-mono-10 px-4 uppercase text-body">{d}</span>)}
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
              const Cell = onSelect ? 'button' : 'div'
              return (
                <Cell key={i} {...(onSelect ? { type: 'button', onClick: () => onSelect(day) } : {})}
                  className={`flex items-start px-4 pt-[9px] text-left ${i >= 5 ? 'bg-ui-field' : ''} ${onSelect ? 'cursor-pointer hover:bg-ui-field focus-visible:outline-none focus-visible:[box-shadow:inset_0_0_0_2px_var(--kol-focus-ring)]' : ''}`.trim()}>
                  <span className={`kol-mono-12 inline-flex h-[25px] min-w-[25px] items-center justify-center rounded-(--kol-radius-4) tabular-nums ${isToday ? '-ml-[7px] bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)]' : out ? 'text-meta justify-start' : 'text-body justify-start'}`}>
                    {day.getDate()}
                  </span>
                </Cell>
              )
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
