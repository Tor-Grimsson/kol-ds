import useChartLabel from '../shared/useChartLabel.jsx'
import useChartEntry from '../shared/useChartEntry.js'
import Legend from './Legend.jsx'

const SIZE = 640
const OUTER = SIZE / 2
const INNER = OUTER * 0.3
const number = new Intl.NumberFormat('en-GB')

const GROW = { hold: 'origin-[0_0] scale-y-0', start: 'origin-[0_0] scale-y-0', run: 'origin-[0_0] [transition:scale_var(--kol-motion-open)]' }
const RING = 'fill-none stroke-(--kol-focus-ring) [stroke-width:var(--kol-focus-w,2px)] opacity-0 group-focus-visible:opacity-100'

function slice(from, to, n) {
  const at = (position, r) => {
    const a = (position / n) * Math.PI * 2
    return `${(OUTER + Math.sin(a) * r).toFixed(2)} ${(OUTER - Math.cos(a) * r).toFixed(2)}`
  }
  const large = (to - from) / n > 0.5 ? 1 : 0
  return `M${at(from, INNER)}L${at(from, OUTER)}A${OUTER} ${OUTER} 0 ${large} 1 ${at(to, OUTER)}L${at(to, INNER)}A${INNER} ${INNER} 0 ${large} 0 ${at(from, INNER)}Z`
}

/**
 * RadialBars: Counts around a dial. A bar a row, clockwise from the top, growing outward by its share of the busiest.
 *
 * A bar stands in the middle of its slot, so a tick marks the line between two slots. The dial knows positions only:
 * 24 rows are the hours of a day, 7 the days of a week, 12 the months of a year.
 *
 * @param {Array}           data        `[{ key, label, value }]`, a bar each
 * @param {Function}        [colorOf]   `(row, i) => string`, a bar's colour; the accent without it
 * @param {Array}           [shade]     `[from, to]`, the shaded span, in positions
 * @param {Array}           [ticks]     which positions carry their number outside the dial; every quarter without it
 * @param {string|Function} [label]     the unit after a bar's count, or `(row) => string` for the whole label
 * @param {Array}           [legend]    `Legend`'s items, drawn under the dial
 * @param {Function}        [onPick]    `(row) => void`; a bar's whole slot is the button
 * @param {boolean}         [play]      grow the bars from the ring once
 * @param {boolean}         [hidden]    hold at nothing before it plays
 */
export default function RadialBars({ data = [], colorOf, shade, ticks, label, legend, onPick, play = false, hidden = false }) {
  const { markProps, chartLabel } = useChartLabel()
  const entry = useChartEntry(play, hidden)
  const n = Math.max(1, data.length)
  const thick = ((INNER * Math.PI * 2) / n) * 0.7
  const busiest = Math.max(1, ...data.map((row) => row.value ?? 0))
  const marks = ticks ?? (data.length && data.length % 4 === 0 ? [0, 1, 2, 3].map((q) => (q * n) / 4) : [])
  const grow = GROW[entry.phase] ?? ''

  return (
    <div className={`flex w-full flex-col gap-4 ${entry.phase === 'hold' ? 'invisible' : ''}`.trim()} {...entry.attr}>
      <div className="relative mx-auto aspect-square w-full max-w-[min(640px,80svh)] p-6">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="block size-full overflow-visible">
          {shade && <path d={slice(shade[0], shade[1], n)} className="fill-current text-fg-06" />}
          <circle cx={OUTER} cy={OUTER} r={INNER} vectorEffect="non-scaling-stroke" className="fill-none stroke-current text-fg-24" />
          {data.map((row, i) => {
            const length = ((row.value ?? 0) / busiest) * (OUTER - INNER)
            const text = typeof label === 'function' ? label(row) : `${row.label}, ${number.format(row.value ?? 0)}${label ? ` ${label}` : ''}`
            const area = slice(i, i + 1, n)
            const press = onPick && {
              role: 'button',
              tabIndex: 0,
              'aria-label': text,
              onClick: () => onPick(row),
              onKeyDown: (e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                e.stopPropagation()
                onPick(row)
              },
            }
            return (
              <g key={row.key ?? i} className={`group outline-none ${onPick ? 'cursor-pointer' : ''}`.trim()} {...press} {...markProps(text)}>
                <path d={area} pointerEvents="all" className="fill-none" />
                <g transform={`translate(${OUTER} ${OUTER}) rotate(${(i + 0.5) * (360 / n)}) translate(0 ${-INNER})`}>
                  <rect
                    x={-thick / 2}
                    y={-length}
                    width={thick}
                    height={length}
                    className={`opacity-80 group-hover:opacity-100 ${grow}`.trim()}
                    style={{ fill: colorOf ? colorOf(row, i) : 'var(--kol-accent-primary)' }}
                  />
                </g>
                {onPick && <path d={area} vectorEffect="non-scaling-stroke" className={RING} />}
              </g>
            )
          })}
        </svg>
        {marks.map((position) => {
          const a = (position / n) * Math.PI * 2
          return (
            <span
              key={position}
              className="kol-dash-text absolute -translate-1/2 text-fg-64"
              style={{ left: `calc(50% + ${Math.sin(a).toFixed(4)} * (50% - 12px))`, top: `calc(50% - ${Math.cos(a).toFixed(4)} * (50% - 12px))` }}
            >
              {position}
            </span>
          )
        })}
      </div>
      {legend && <Legend variant="dots" items={legend} className="kol-dash-text justify-center text-fg-64" />}
      {chartLabel}
    </div>
  )
}
