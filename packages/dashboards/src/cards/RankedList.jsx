import { ButtonBase, useMediaQuery } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import useChartEntry from '../shared/useChartEntry.js'

const GROW = { hold: 'origin-left scale-x-0', start: 'origin-left scale-x-0', run: 'origin-left [transition:scale_var(--kol-motion-open)]' }

const fmtNum = (n) => {
  if (n == null || Number.isNaN(n)) return '0'
  const a = Math.abs(n)
  if (a >= 1e6) return `${+(n / 1e6).toFixed(1)}M`
  if (a >= 1e5) return `${Math.round(n / 1e3)}k`
  if (a >= 1e3) return `${+(n / 1e3).toFixed(1)}k`
  return `${Math.round(n * 100) / 100}`
}

/**
 * RankedList: Rows with a bar behind each name. Longest first, and the number at the right.
 *
 * @param {Array}     rows                  `[{ key, label, value, icon, prev, display, disabled }]`; `value` sets the bar
 * @param {string}    column                the words over the names
 * @param {string}    [valueLabel='Visitors']  the words over the numbers
 * @param {Array}     [columns]             several numbers in place of one: `[{ label, value: (row) => node, width }]`, `width` a CSS size for a long one; every row is then drawn
 * @param {number}    [total]               a share of it shows on hover
 * @param {Function}  [onPick]              `(row) => void`
 * @param {boolean}   [loading]             the words while there is nothing yet
 * @param {ReactNode} [empty='No data yet'] the words when there is nothing
 * @param {number}    [limit=9]             how many rows
 * @param {Function}  [format]              the number as text
 * @param {boolean}   [play]                grow the bars once
 * @param {boolean}   [hidden]              hold at nothing before it plays
 */
export default function RankedList({ columns, play = false, hidden = false, ...props }) {
  const entry = useChartEntry(play, hidden)
  return columns ? <ColumnList columns={columns} entry={entry} {...props} /> : <OneNumber entry={entry} {...props} />
}

function ColumnList({ rows = [], column, columns, onPick, loading, entry }) {
  const max = Math.max(1, ...rows.map((r) => r.value))
  const tracks = { '--cols': `minmax(0, 1fr) ${columns.map((c, i) => c.width ?? (i ? '6ch' : '8ch')).join(' ')}`, '--cols-sm': `minmax(0, 1fr) ${columns.map((c) => c.width ?? '8ch').join(' ')}` }
  const grid = 'grid grid-cols-(--cols) sm:grid-cols-(--cols-sm) gap-2 sm:gap-4 kol-dash-text'
  return (
    <div className={`pt-4 ${entry.phase === 'hold' ? 'invisible' : ''}`.trim()} {...entry.attr} style={tracks}>
      <div className={`${grid} text-[var(--kol-ui-meta-ink,var(--kol-fg-48))] pb-2`}>
        <span>{column}</span>{columns.map((c) => <span key={c.label} className="text-right">{c.label}</span>)}
      </div>
      {loading && <div className="py-10 text-center kol-helper-12 text-fg-48">Loading…</div>}
      <div className="flex flex-col" style={{ gap: 'var(--kol-gap-wall-list)' }}>
        {rows.map((r) => (
          <div key={r.key ?? r.label} className={`group items-center ${grid}`}>
            <ButtonBase hover={false} disabled={!onPick} onClick={() => onPick?.(r)} className={`relative min-h-8 sm:h-8 text-left ${onPick ? '' : 'cursor-default'}`.trim()}>
              <span className={`absolute inset-y-0 left-0 rounded bg-[var(--kol-kolbox-field,var(--kol-fg-08))] group-hover:bg-fg-12 ${GROW[entry.phase] ?? ''}`.trim()} style={{ width: `${Math.max(1.5, (r.value / max) * 100)}%` }} />
              <span className="relative block px-2 py-1.5 sm:py-0 text-[var(--kol-ui-row-ink,var(--kol-fg-88))] sm:truncate">{r.label}</span>
            </ButtonBase>
            {columns.map((c) => <span key={c.label} className="text-right text-fg-96 tabular-nums">{c.value(r)}</span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

function OneNumber({ rows, total, column, valueLabel = 'Visitors', onPick, loading, empty = 'No data yet', limit = 9, format = fmtNum, entry }) {
  const shown = (rows || []).slice(0, limit)
  const max = Math.max(1, ...shown.map((r) => r.value))
  const md = useMediaQuery('(min-width: 768px)')
  const type = md ? 'kol-dash-text' : 'kol-dash-text kol-dash-text--lg'
  const head = 'kol-dash-text text-[var(--kol-ui-meta-ink,var(--kol-fg-48))]'
  return (
    <div className={`flex flex-col flex-1 pt-4 min-h-0 ${entry.phase === 'hold' ? 'invisible' : ''}`.trim()} {...entry.attr}>
      <div className={`flex items-center justify-between ${head} pb-2`}>
        <span>{column}</span>
        <span>{valueLabel}</span>
      </div>
      {loading && !rows ? (
        <div className={`flex-1 flex items-center justify-center ${head} py-16`}>Loading…</div>
      ) : !shown.length ? (
        <div className={`flex-1 flex items-center justify-center ${head} py-16`}>{empty}</div>
      ) : (
        <div className="flex flex-col gap-1 md:gap-[var(--kol-gap-wall-list)]">
          {shown.map((r) => (
            <Row key={r.key ?? r.label} r={r} max={max} total={total} type={type} format={format} grow={GROW[entry.phase]} onPick={onPick && !r.disabled ? () => onPick(r) : null} />
          ))}
        </div>
      )}
    </div>
  )
}

function Row({ r, max, total, type, format, grow, onPick }) {
  const pct = total ? Math.round((r.value / total) * 1000) / 10 : null
  return (
    <div className="group grid items-center gap-4" style={{ gridTemplateColumns: 'minmax(0, 1fr) auto' }}>
      <ButtonBase
        hover={false}
        disabled={!onPick}
        onClick={onPick || undefined}
        className={`relative min-h-8 min-w-0 text-left ${onPick ? 'cursor-pointer' : 'cursor-default'}`}
      >
        <span
          className={`absolute inset-y-0 left-0 ${grow ?? 'transition-colors'} rounded bg-[var(--kol-kolbox-field,var(--kol-fg-08))] group-hover:bg-fg-12`}
          style={{ width: `${Math.max(1.5, (r.value / max) * 100)}%` }}
        />
        <span className={`relative flex items-center gap-2 min-h-8 py-1.5 px-2 ${type} text-[var(--kol-ui-row-ink,var(--kol-fg-88))] min-w-0`}>
          {r.icon}
          <span className="min-w-0 [overflow-wrap:anywhere] line-clamp-2">{r.label}</span>
        </span>
      </ButtonBase>
      <span className={`flex items-center gap-1.5 kol-dash-text text-[var(--kol-ui-row-ink,var(--kol-fg-96))] tabular-nums justify-end`} style={{ minWidth: '7ch' }}>
        {pct != null && <span className="text-fg-56 pr-2 opacity-0 group-hover:opacity-100 transition-opacity">{pct}%</span>}
        {r.display ?? format(r.value)}
        {r.prev !== undefined && <Trend now={r.value} then={r.prev} />}
      </span>
    </div>
  )
}

const Trend = ({ now, then }) => {
  if (!then && !now) return null
  const up = now >= (then || 0)
  if (now === then) return <span className="w-3" />
  return <IconLoader name={up ? 'arrow-upright' : 'arrow-downright'} size={12} style={{ color: up ? 'var(--ui-success)' : 'var(--ui-error)' }} />
}
