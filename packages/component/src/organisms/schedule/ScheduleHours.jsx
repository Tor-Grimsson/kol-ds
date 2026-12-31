import ButtonBase from '../../atoms/ButtonBase.jsx'
import { addDays, sameDay, toHours, eventName, WEEKDAYS } from '../../utilities/calendarDates.js'
import { barsIn, byDate, sideBySide, PRESS_BAR } from './scheduleBars.js'

const HOUR = 40
const TOP = 12
const BAR = 24
const GUTTER = 'w-14 shrink-0 mobile:w-11'

export default function ScheduleHours({ start, count, today, now, allDay = [], events = [], empty, from = 7, to = 19, allDayLabel = 'All day', weekdays = WEEKDAYS, onSelect, onEvent }) {
  const days = Array.from({ length: count }, (_, i) => addDays(start, i))
  const lit = days.findIndex((d) => sameDay(d, today))
  const at = now != null && lit >= 0 ? toHours(now) : null
  const timed = events.map((e) => {
    const a = toHours(e.from)
    const b = e.to ? toHours(e.to) : a + 1
    return { ...e, time: e.from, from: a, to: Math.min(24, b > a ? b : a + 1) }
  }).filter((e) => days.some((d) => sameDay(d, e.first)))
  const first = Math.min(from, ...timed.map((e) => Math.floor(e.from)), at == null ? from : Math.floor(at))
  const last = Math.max(to, ...timed.map((e) => Math.ceil(e.to)), at == null ? to : Math.ceil(at))
  const hours = Array.from({ length: last - first + 1 }, (_, i) => first + i)
  const y = (h) => (h - first) * HOUR + TOP
  const { bars, lanes } = barsIn(allDay, start, count)
  const weekend = (d) => (d.getDay() % 6 === 0 ? 'bg-(--kol-schedule-weekend)' : '')
  const column = 'min-w-0 border-l border-ui-line'
  const grid = { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }
  const Event = onEvent ? ButtonBase : 'span'
  const press = (label, e) => (onEvent ? { onClick: () => onEvent(e.source), 'aria-label': eventName(label, e.first) } : null)

  return (
    <div data-schedule-hours>
      <div className="flex">
        <div className={GUTTER} />
        <div className="grid min-w-0 flex-1" style={grid}>
          {days.map((d, i) => {
            const cell = `${column} flex flex-col items-start gap-1 pb-2 pl-4 pt-3 text-left mobile:pl-3 ${weekend(d)}`
            const body = (
              <>
                <span className="kol-mono-10 uppercase text-body" data-schedule-weekday>{weekdays[(d.getDay() + 6) % 7]}</span>
                <span className={`kol-mono-16 inline-flex h-8 min-w-8 items-center justify-center rounded-(--kol-radius-4) tabular-nums ${i === lit ? '-ml-[6px] bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)]' : 'justify-start text-fg-emphasis'}`} data-schedule-today={i === lit ? '' : undefined}>{d.getDate()}</span>
              </>
            )
            return onSelect
              ? <ButtonBase key={i} onClick={() => onSelect(d)} className={`${cell} [--kol-press-focus-offset:-2px] [--kol-press-hover-bg:var(--kol-ui-field-hover)]`}>{body}</ButtonBase>
              : <div key={i} className={cell}>{body}</div>
          })}
        </div>
      </div>
      <div className="flex border-y border-ui-line" data-schedule-allday>
        <span className={`${GUTTER} kol-mono-10 pr-2 pt-2 text-right text-body`}>{allDayLabel}</span>
        <div className="relative grid min-w-0 flex-1" style={{ ...grid, minHeight: Math.max(1, lanes) * BAR + 4 }}>
          {days.map((d, i) => <div key={i} className={`${column} ${weekend(d)}`} />)}
          {(onEvent ? byDate(bars) : bars).map((b, i) => (
            <Event key={i} {...press(b.label, b)} className={`kol-mono-10 absolute flex h-5 items-center rounded-(--kol-radius-4) bg-(--kol-schedule-event) px-3 text-fg-emphasis mobile:px-2 ${onEvent ? PRESS_BAR : ''}`.trim()}
              style={{ top: 4 + b.lane * BAR, left: `calc(${(b.a / count) * 100}% + 5px)`, width: `calc(${((b.b - b.a + 1) / count) * 100}% - 9px)` }}>
              <span className="truncate">{b.label}</span>
            </Event>
          ))}
        </div>
      </div>
      {empty && timed.length === 0 && (
        <div className="flex border-b border-ui-line">
          <div className={GUTTER} />
          <span className="kol-mono-12 min-w-0 flex-1 py-3 pl-[17px] pr-4 text-body mobile:pl-[13px]">{empty}</span>
        </div>
      )}
      <div className="flex" style={{ height: y(last) + TOP }}>
        <div className={`${GUTTER} relative`}>
          {hours.map((h) => (at == null || Math.abs(h - at) > 0.35) && (
            <span key={h} className="kol-mono-10 absolute right-2 -translate-y-1/2 tabular-nums text-body" style={{ top: y(h) }}>{String(h).padStart(2, '0')}:00</span>
          ))}
          {at != null && <span className="kol-mono-10 absolute right-1 -translate-y-1/2 rounded-(--kol-radius-4) bg-[var(--kol-surface-on-primary)] px-1 py-0.5 tabular-nums text-[var(--kol-surface-primary)]" style={{ top: y(at) }}>{now}</span>}
        </div>
        <div className="relative grid min-w-0 flex-1" style={grid}>
          {days.map((d, i) => <div key={i} className={`${column} ${weekend(d)}`} data-schedule-day />)}
          {hours.map((h) => <span key={h} className="absolute inset-x-0 border-t border-ui-line" style={{ top: y(h) }} data-schedule-hour />)}
          {at != null && (
            <>
              <span className="absolute inset-x-0 border-t border-ui-line-strong" style={{ top: y(at) }} />
              <span className="absolute h-0.5 -translate-y-1/2 bg-[var(--kol-surface-on-primary)]" style={{ top: y(at), left: `${(lit / count) * 100}%`, width: `${100 / count}%` }} data-schedule-now />
            </>
          )}
          {days.map((d, i) => sideBySide(timed.filter((e) => sameDay(e.first, d))).map((e, k) => {
            const w = 100 / count / e.lanes
            const height = Math.max(20, (e.to - e.from) * HOUR - 3)
            return (
              <Event key={`${i}-${k}`} {...press(e.label, e)} className={`kol-mono-10 absolute flex flex-col overflow-hidden rounded-(--kol-radius-4) bg-(--kol-schedule-event) py-1 text-fg-emphasis ${count > 1 ? 'px-[13px]' : 'px-3'} ${count > 1 ? 'mobile:px-0.5' : 'mobile:px-2'} ${onEvent ? `text-left ${PRESS_BAR}` : ''}`.trim()}
                style={{ top: y(e.from) + 2, height, left: `calc(${(i / count) * 100 + e.lane * w}% + ${count > 1 ? 4 : 5}px)`, width: `calc(${w}% - ${count > 1 ? 7 : 13}px)` }}>
                <span className={count > 1 ? 'truncate mobile:whitespace-normal mobile:wrap-anywhere' : 'truncate'}>{e.label}</span>
                {height >= 34 && <span className={`truncate text-body ${count > 1 ? 'mobile:hidden' : ''}`.trim()}>{e.time}</span>}
              </Event>
            )
          }))}
        </div>
      </div>
    </div>
  )
}
