import { useLayoutEffect, useRef, useState } from 'react'
import { ButtonBase } from '@kolkrabbi/kol-component'
import useChartLabel from '../shared/useChartLabel.jsx'
import useChartEntry from '../shared/useChartEntry.js'

const Heatmap = ({
  data = [],
  rows = [],
  cols = [],
  colTick = 1,
  colorScale = ['var(--kol-palette-blue)', 'var(--kol-palette-yellow)'],
  cellSize = 32,
  fill = false,
  variant = 'cells',
  play = false,
  hidden = false,
}) => {
  const entry = useChartEntry(play, hidden)
  const { markProps, chartLabel } = useChartLabel()
  const dots = variant === 'dots'
  const label = dots ? 'kol-dash-text kol-dash-text--sm text-[var(--kol-ui-meta-ink,var(--kol-fg-48))]' : 'dash-caption text-fg-64'

  const cells = Array.isArray(data[0])
    ? data.flatMap((row, r) => row.map((value, c) => ({ row: r, col: c, value })))
    : data

  const maxValue = Math.max(...cells.map(c => c.value), 1)
  const colCount = cols.length || (Array.isArray(data[0]) ? data[0].length : Math.max(...cells.map(c => c.col)) + 1)

  return (
    <div className={`flex gap-2 min-w-0${fill ? ' flex-1 min-h-0' : ''} ${entry.uncover}`.trim()} {...entry.attr}>
      {rows.length > 0 && (
        <div
          className="grid shrink-0 items-center"
          style={{ gridTemplateRows: `repeat(${rows.length}, ${fill ? '1fr' : `${cellSize}px`})`, gap: '4px', paddingBottom: dots && cols.length ? 24 : 0 }}
        >
          {rows.map((l, i) => (
            <span key={i} className={`${label} text-right`}>{l}</span>
          ))}
        </div>
      )}

      <div className="flex-1 flex flex-col gap-2 min-w-0 min-h-0">
        <div
          className={`grid gap-1${fill ? ' flex-1 min-h-0' : ''}`}
          style={{
            gridTemplateColumns: `repeat(${colCount}, 1fr)`,
            gridAutoRows: fill ? '1fr' : `${cellSize}px`
          }}
        >
          {cells.map((cell, idx) => {
            const tip = `${rows[cell.row] ?? `R${cell.row}`}, ${cols[cell.col] || `C${cell.col}`}: ${cell.value}`
            if (dots) {
              const d = cell.value ? 4 + Math.sqrt(cell.value / maxValue) * 7 : 2
              return (
                <div key={idx} className="flex items-center justify-center" {...markProps(tip)}>
                  <span className="rounded-full" style={{ width: d, height: d, background: cell.value ? colorScale[0] : 'var(--kol-fg-24)' }} />
                </div>
              )
            }
            const pct = Math.round((cell.value / maxValue) * 100)
            return (
              <div
                key={idx}
                className="dash-heatmap-cell rounded-sm hover:brightness-120"
                style={{
                  backgroundColor: `color-mix(in srgb, ${colorScale[1]} ${pct}%, ${colorScale[0]})`
                }}
                {...markProps(tip)}
              />
            )
          })}
          {chartLabel}
        </div>

        {cols.length > 0 && (dots ? (
          <div className="grid gap-1 h-4 items-center" style={{ gridTemplateColumns: `repeat(${colCount}, 1fr)` }}>
            {cols.map((l, i) => (
              <span key={i} className={`${label} text-center leading-none`}>{i % colTick === 0 ? l : ''}</span>
            ))}
          </div>
        ) : (
          <div className="flex justify-around">
            {cols.map((l, i) => (
              <span key={i} className={`${label} text-center`}>{i % colTick === 0 ? l : ''}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Heatmap

const STEP = (v, max) => (!v ? 0 : Math.min(4, 1 + Math.floor((v / max) * 3.999)))
const STEP_BG = (k, color) => (k ? `color-mix(in srgb, ${color} ${[0, 30, 55, 78, 100][k]}%, var(--kol-surface-secondary))` : 'var(--kol-oq-08)')

export function CalendarScale({ color = 'var(--kol-palette-blue)' }) {
  return (
    <span className="flex items-center gap-1">
      Less{[0, 1, 2, 3, 4].map((k) => <span key={k} className="w-2.5 h-2.5 rounded-[2px]" style={{ background: STEP_BG(k, color) }} />)}More
    </span>
  )
}

const WEEKDAYS = ['Mon', '', 'Wed', '', 'Fri', '', '']
const META = 'kol-dash-text kol-dash-text--sm text-[var(--kol-ui-meta-ink,var(--kol-fg-48))]'
const RING = 'cursor-pointer hover:outline-solid hover:outline-(--kol-focus-ring) hover:outline-[length:var(--kol-focus-w,2px)] hover:outline-offset-[var(--kol-focus-offset,2px)]'
const FADE = { hold: 'opacity-0', start: 'opacity-0', run: 'kol-btn-animate [transition:opacity_var(--kol-motion-swap)]' }
const keyOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/**
 * CalendarHeatmap: Days as tiles, weeks as columns. Monday is on top. A day's depth is its count.
 *
 * @param {Map}             days          the count of each day, by `YYYY-MM-DD`
 * @param {Date}            [end]         the last day drawn; `weeks` run back from it
 * @param {number}          [weeks=53]    how many weeks
 * @param {number}          [year]        draws 1 January to 31 December of that year in place of `weeks` back from `end`
 * @param {number|'auto'}   [bands=1]     breaks the weeks into rows; `auto` takes two under 800 wide and three under 480
 * @param {string}          [color]       the one colour of the counted days
 * @param {Function}        [colorOf]     `(key) => string`, the colour of one day in place of `color`
 * @param {string|Function} [label]       the unit after a day's count, or `({ key, date, value }) => string` for the whole label
 * @param {Function}        [onPick]      `(key) => void`; a counted day becomes a button
 * @param {boolean}         [play]        run the entry once
 * @param {boolean}         [hidden]      hold at nothing before it plays
 */
export function CalendarHeatmap({ days = new Map(), end = new Date(), weeks = 53, year, bands = 1, color = 'var(--kol-palette-blue)', colorOf, label = 'deploys', onPick, play = false, hidden = false }) {
  const { markProps, chartLabel } = useChartLabel()
  const entry = useChartEntry(play, hidden, '--kol-motion-swap')
  const box = useRef(null)
  const [width, setWidth] = useState(null)
  const auto = bands === 'auto'
  useLayoutEffect(() => {
    if (!auto) return undefined
    setWidth(box.current.clientWidth)
    const watch = new ResizeObserver(([e]) => setWidth(e.contentRect.width))
    watch.observe(box.current)
    return () => watch.disconnect()
  }, [auto])
  const rows = auto ? (width == null || width >= 800 ? 1 : width >= 480 ? 2 : 3) : Math.max(1, bands)

  const last = new Date(end.getFullYear(), end.getMonth(), end.getDate())
  const back = (weeks - 1) * 7 + ((last.getDay() + 6) % 7)
  const first = year != null ? new Date(year, 0, 1) : new Date(last.getFullYear(), last.getMonth(), last.getDate() - back)
  const count = year != null ? Math.round((Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / 86400000) : back + 1
  const lead = (first.getDay() + 6) % 7
  const cells = Array.from({ length: Math.max(0, count) }, (_, i) => {
    const date = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i)
    const key = keyOf(date)
    return { i, key, date, value: days.get(key) || 0, week: Math.floor((i + lead) / 7), row: (i + lead) % 7 }
  })
  const weekCount = cells.length ? cells.at(-1).week + 1 : 0
  const perBand = Math.max(1, Math.ceil(weekCount / rows))
  const max = Math.max(1, ...cells.map((c) => c.value))
  const fmt = new Intl.DateTimeFormat('en-GB', { month: 'short' })
  const opens = Array.from({ length: weekCount }, (_, w) => cells.find((c) => c.week === w))
  const starts = opens.flatMap((c, w) => (c && (!w || c.date.getMonth() !== opens[w - 1].date.getMonth()) ? [w] : []))

  const tile = (c) => {
    const text = typeof label === 'function' ? label({ key: c.key, date: c.date, value: c.value }) : `${c.key}: ${c.value} ${label}`
    const fade = c.value > 0 ? FADE[entry.phase] ?? '' : ''
    const style = { gridColumn: (c.week % perBand) + 1, gridRow: c.row + 1, background: STEP_BG(STEP(c.value, max), colorOf?.(c.key) ?? color) }
    if (fade && entry.phase === 'run') style.transitionDelay = `${Math.round((c.i / count) * entry.spread)}ms`
    return onPick && c.value > 0
      ? <ButtonBase key={c.key} hover={false} aria-label={text} onClick={() => onPick(c.key)} className={`aspect-square rounded-[2px] ${RING} ${fade}`.trim()} style={style} {...markProps(text)} />
      : <span key={c.key} className={`aspect-square rounded-[2px] ${fade}`.trim()} style={style} {...markProps(text)} />
  }

  return (
    <div ref={box} className={`flex flex-col gap-3 min-w-0 ${entry.phase === 'hold' ? 'invisible' : ''}`.trim()} {...entry.attr}>
      {Array.from({ length: rows }, (_, band) => {
        const columns = { gridTemplateColumns: `repeat(${perBand}, 1fr)`, gap: 3 }
        return (
          <div key={band} className="flex gap-2 min-w-0">
            <div className="grid shrink-0 pt-5" style={{ gridTemplateRows: 'repeat(7, 1fr)', gap: 3 }}>
              {WEEKDAYS.map((d, i) => <span key={i} className={`${META} leading-none flex items-center`}>{d}</span>)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="grid" style={columns}>
                {Array.from({ length: perBand }, (_, k) => {
                  const w = band * perBand + k
                  const m = starts.includes(w) && !starts.some((j) => j > w && j - w <= 2) ? fmt.format(opens[w].date) : ''
                  return <span key={w} className={`${META} h-4 whitespace-nowrap overflow-visible`}>{m}</span>
                })}
              </div>
              <div className="grid mt-1" style={{ ...columns, gridTemplateRows: 'repeat(7, auto)' }}>
                {cells.filter((c) => Math.floor(c.week / perBand) === band).map(tile)}
              </div>
            </div>
          </div>
        )
      })}
      {chartLabel}
    </div>
  )
}
