import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { toDate, addDays, sameDay, weekStart, WEEKDAYS, MONTHS } from '../utilities/calendarDates.js'

const SHORT = WEEKDAYS.map((d) => d.slice(0, 2))
const firstOf = (d) => new Date(d.getFullYear(), d.getMonth(), 1)
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1)
const asDate = (d) => (d == null || d === '' ? null : toDate(d))

/**
 * Calendar — A small month to pick dates from. A small month to pick one date, or a range of dates, from.
 *
 * @param {Date|string|Object}  [value]           the picked date; with `range`, `{ from, to }`
 * @param {Function}            [onChange]        `(next) => void`, a Date, or `{ from, to }` with `range`
 * @param {boolean}             [range=false]     picks a first and a last day
 * @param {Date|string}         [defaultMonth]    the month shown first; unset, the picked one or today's
 * @param {Date|string}         [today]           the day marked as today; unset, the real one
 * @param {Date|string}         [min]             the first day that can be picked
 * @param {Date|string}         [max]             the last day that can be picked
 * @param {boolean|Function}    [disabled=false]  `true` locks it all; `(date) => boolean` locks single days
 * @param {string[]}            [weekdays]        the words over the columns, Mo to Su
 * @param {string[]}            [months]          the month names, January to December
 * @param {boolean}             [autoFocus=false] puts the keys on the picked day when it shows
 * @param {string}              [className]       extra classes
 */
export default function Calendar({
  value, onChange, range = false, defaultMonth, today, min, max, disabled = false,
  weekdays = SHORT, months = MONTHS, autoFocus = false, className = '',
}) {
  const from = asDate(range ? value?.from : value)
  const to = range ? asDate(value?.to) : null
  const now = asDate(today) ?? asDate(new Date())
  const lo = asDate(min)
  const hi = asDate(max)
  const [shown, setShown] = useState(() => firstOf(asDate(defaultMonth) ?? from ?? now))
  const [dir, setDir] = useState(0)
  const [focus, setFocus] = useState(() => from ?? now)
  const keyed = useRef(autoFocus)
  const grid = useRef(null)

  const locked = disabled === true
  const off = (d) => locked || (lo && d < lo) || (hi && d > hi) || (typeof disabled === 'function' && disabled(d))

  const go = (n) => { setDir(n); setShown(addMonths(shown, n)) }
  const canBack = !locked && (!lo || addMonths(shown, 0) > lo)
  const canNext = !locked && (!hi || addMonths(shown, 1) <= hi)

  const pick = (d) => {
    if (off(d)) return
    setFocus(d)
    if (!range) return onChange?.(d)
    if (!from || to) return onChange?.({ from: d, to: null })
    onChange?.(d < from ? { from: d, to: from } : { from, to: d })
  }

  const moveTo = (d) => {
    keyed.current = true
    setFocus(d)
    if (d.getMonth() !== shown.getMonth() || d.getFullYear() !== shown.getFullYear()) {
      setDir(d < shown ? -1 : 1)
      setShown(firstOf(d))
    }
  }

  const onKeyDown = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
    let next = null
    if (step) next = addDays(focus, step)
    else if (e.key === 'Home') next = weekStart(focus)
    else if (e.key === 'End') next = addDays(weekStart(focus), 6)
    else if (e.key === 'PageUp' || e.key === 'PageDown') {
      const m = addMonths(focus, e.key === 'PageUp' ? -1 : 1)
      next = new Date(m.getFullYear(), m.getMonth(), Math.min(focus.getDate(), new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate()))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); e.stopPropagation(); pick(focus); return
    } else return
    e.preventDefault()
    e.stopPropagation()
    moveTo(next)
  }

  useEffect(() => {
    if (!keyed.current) return
    const id = requestAnimationFrame(() => grid.current?.querySelector('[data-focus]')?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(id)
  }, [focus, shown])

  const last = new Date(shown.getFullYear(), shown.getMonth() + 1, 0)
  const weeks = []
  for (let ws = weekStart(shown); ws <= last; ws = addDays(ws, 7)) weeks.push(ws)
  const inShown = focus.getMonth() === shown.getMonth() && focus.getFullYear() === shown.getFullYear()
  const tabDay = inShown ? focus : (from && from.getMonth() === shown.getMonth() ? from : shown)
  const span = range && from && to && !sameDay(from, to)

  return (
    <div className={`inline-flex flex-col gap-2 ${locked ? 'opacity-50' : ''} ${className}`.trim()}>
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="md" iconOnly="chevron-left" aria-label="Previous month" disabled={!canBack} onClick={() => go(-1)} />
        <span className="kol-field-label" aria-live="polite">{months[shown.getMonth()]} {shown.getFullYear()}</span>
        <Button variant="ghost" size="md" iconOnly="chevron-right" aria-label="Next month" disabled={!canNext} onClick={() => go(1)} />
      </div>
      <div className="grid grid-cols-7">
        {weekdays.map((d, i) => <span key={i} className="kol-helper-12 flex h-8 items-center justify-center text-meta">{d}</span>)}
      </div>
      <div ref={grid} role="grid" key={shown.toISOString()} onKeyDown={onKeyDown}
        className={`flex flex-col transition-[opacity,translate] duration-200 ease-(--kol-ease-house) starting:opacity-0 motion-reduce:transition-none ${dir < 0 ? 'starting:-translate-x-2' : dir > 0 ? 'starting:translate-x-2' : ''}`}>
        {weeks.map((ws) => (
          <div key={ws.toISOString()} role="row" className="grid grid-cols-7">
            {Array.from({ length: 7 }, (_, i) => {
              const d = addDays(ws, i)
              const out = d.getMonth() !== shown.getMonth()
              const end = sameDay(d, from) || sameDay(d, to)
              const between = span && d > from && d < to
              const lit = end || (!range && sameDay(d, from))
              const isToday = sameDay(d, now)
              const no = off(d)
              const half = span && end ? (sameDay(d, from) ? 'bg-[linear-gradient(to_right,transparent_50%,var(--kol-ui-field)_50%)]' : 'bg-[linear-gradient(to_left,transparent_50%,var(--kol-ui-field)_50%)]') : between ? 'bg-ui-field' : ''
              return (
                <div key={i} role="gridcell" aria-selected={lit || between || undefined} className={`flex w-8 justify-center bg-clip-content py-0.5 ${half}`}>
                  <ButtonBase as="button" type="button" tabIndex={sameDay(d, tabDay) ? 0 : -1} data-focus={sameDay(d, focus) || undefined}
                    disabled={no} hover={!lit && !between && !isToday} aria-current={isToday ? 'date' : undefined}
                    aria-label={d.toDateString()} onClick={() => pick(d)}
                    className={`kol-helper-14 flex size-7 items-center justify-center rounded-(--kol-radius-8) tabular-nums transition-colors duration-150 motion-reduce:transition-none [--kol-press-focus-offset:0px] [--kol-press-hover-bg:var(--kol-ui-field-hover)] aria-disabled:cursor-default ${
                      lit ? 'bg-[var(--kol-surface-on-primary)] text-[var(--kol-surface-primary)]'
                        : between ? 'rounded-none text-fg-emphasis'
                          : isToday ? 'bg-ui-field text-fg-emphasis'
                            : out ? 'text-meta' : 'text-fg-emphasis'}`}>
                    {d.getDate()}
                  </ButtonBase>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
