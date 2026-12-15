import { toDate, addDays, sameDay, weekStart, WEEKDAYS } from './calendarDates.js'

/* taxonomy-ok: organism — a whole calendar region: seven day columns and the running list */

/**
 * CalendarWeek — A week as seven day columns. A week as seven columns, and what runs through it. `MON 2 … SUN 8` (float-everything W11 row 160,
 * 2026-11-04 — style-float--kol-ds-ui W2.11 `Week calendar`; redrawn on KOL's tokens 2026-12-13,
 * plan-2026-12-13-component-families 6.1). On the page ground at radius 4: each column 20 in, the weekday in
 * `kol-mono-10` (fg-64), the date in `kol-mono-16` under it (today on a 32 square of the ink, radius 4), the day's
 * events as fg-16 chips at radius 4; Saturday and Sunday on fg-02. With no events, `empty` sits along the columns'
 * foot. Under them, `running` — the phases that span the week — under its label: each a 92 card on
 * `surface-secondary` (radius 4) with a 7 × 38 marker in fg-64, the name in `kol-mono-16`, its meta in `kol-mono-10`,
 * the range at the end (`kol-mono-12`). No gridlines (no-borders law).
 *
 * @param {string|Date} week          any day of the week to show
 * @param {string|Date} [today]
 * @param {Array}       [events]      `[{ date, label, time? }]`
 * @param {ReactNode}   [empty]       the line when no event shows
 * @param {Array}       [running]     `[{ label, meta?, range? }]`
 * @param {string}      [runningLabel]  default `Running this week`
 * @param {string[]}    [weekdays]
 * @param {Function}    [onSelect]    `(date: Date) => void`
 * @param {string}      [className]
 */
export default function CalendarWeek({ week, today, events = [], empty, running = [], runningLabel = 'Running this week', weekdays = WEEKDAYS, onSelect, className = '' }) {
  const ws = weekStart(toDate(week))
  const t = today ? toDate(today) : null
  const days = Array.from({ length: 7 }, (_, i) => addDays(ws, i))
  const evs = events.map((e) => ({ ...e, d: toDate(e.date) }))

  return (
    <div className={`overflow-hidden rounded-(--kol-radius-4) bg-surface-primary ${className}`.trim()}>
      <div className="relative grid h-[213px] grid-cols-7">
        {days.map((day, i) => {
          const isToday = sameDay(day, t)
          const list = evs.filter((e) => sameDay(e.d, day))
          const Cell = onSelect ? 'button' : 'div'
          return (
            <Cell key={i} {...(onSelect ? { type: 'button', onClick: () => onSelect(day) } : {})}
              className={`flex min-w-0 flex-col items-start gap-1.5 px-5 pt-5 text-left ${i >= 5 ? 'bg-ui-field' : ''} ${onSelect ? 'cursor-pointer focus-visible:outline-none focus-visible:[box-shadow:inset_0_0_0_2px_var(--kol-focus-ring)]' : ''}`.trim()}>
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
            </Cell>
          )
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
