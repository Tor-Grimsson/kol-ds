import { IconLoader } from '@kolkrabbi/kol-icons'
import { Tooltip } from '../utilities/Popover.jsx'

const keyOf = (v) => (typeof v === 'bigint' ? v.toString() : v instanceof Date ? v.getTime() : v)
const isNumber = (v) => typeof v === 'number' || typeof v === 'bigint' || v instanceof Date

/**
 * summarizeColumn — what a column holds, for TableColumnSummary: `distinct` (nulls not counted, as SQL's
 * count(DISTINCT)), `nulls`, and either `bins` (a histogram, numbers and dates with more than three values, with
 * `min` and `max`) or `top` (the three commonest values, `{ value, count }`).
 *
 * @param {Array}  values  one column's values, every row
 * @param {number} [bins=8]
 */
export function summarizeColumn(values, bins = 8) {
  const present = values.filter((v) => v !== null && v !== undefined)
  const counts = new Map()
  for (const v of present) {
    const k = keyOf(v)
    const seen = counts.get(k)
    counts.set(k, seen ? { value: seen.value, count: seen.count + 1 } : { value: v, count: 1 })
  }
  const out = { distinct: counts.size, nulls: values.length - present.length }
  if (counts.size > 3 && present.every(isNumber)) {
    const nums = present.map((v) => Number(keyOf(v)))
    const min = nums.reduce((a, b) => (a < b ? a : b))
    const max = nums.reduce((a, b) => (a > b ? a : b))
    const step = (max - min) / bins || 1
    const hist = Array(bins).fill(0)
    for (const n of nums) hist[Math.min(bins - 1, Math.floor((n - min) / step))]++
    return { ...out, bins: hist, min, max }
  }
  return { ...out, top: [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 3) }
}

/**
 * TableColumnSummary — A result column's head with its summary. The column's name (a click sorts it, the arrow
 * says which way), its type, how many distinct values it has, and a small histogram (numbers, dates) or its commonest
 * values (a click on one filters by it). The group button groups by the column. Built for a SQL result whose clicks
 * write the query (DuckDB's column summary, Datasette's facets); it goes in a Table or CollectionTable column's `header`.
 *
 * @param {string}    name
 * @param {string}    [type]        the column's type as the engine names it (`VARCHAR`, `BIGINT`)
 * @param {object}    [summary]     summarizeColumn's result
 * @param {'asc'|'desc'|null} [sort] the column's sort now
 * @param {Function}  [onSort]      the name's press
 * @param {Function}  [onGroup]     the group button's press; no button without it
 * @param {Function}  [onValue]     (value) a top value's press; plain text without it
 * @param {Function}  [format]      (value) → text for a top value and the histogram's ends
 * @param {string}    [className]
 */
export default function TableColumnSummary({ name, type, summary, sort = null, onSort, onGroup, onValue, format = String, className = '' }) {
  const peak = summary?.bins ? Math.max(...summary.bins, 1) : 1
  return (
    <span className={`flex min-w-28 flex-col gap-1 font-normal normal-case ${className}`.trim()}>
      <span className="flex items-center gap-1">
        {onSort ? (
          <button type="button" onClick={onSort} aria-label={`Sort by ${name}`} className="kol-ui-label flex min-w-0 cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-left text-surface-on-primary">
            <span className="truncate">{name}</span>
            {sort && <IconLoader name={sort === 'desc' ? 'arrow-down' : 'arrow-up'} size={12} className="shrink-0 text-oq-64" />}
          </button>
        ) : <span className="kol-ui-label truncate text-surface-on-primary">{name}</span>}
        {onGroup && (
          <Tooltip label={`Group by ${name}`} triggerClassName="ml-auto inline-flex">
            <button type="button" aria-label={`Group by ${name}`} onClick={onGroup} className="inline-flex cursor-pointer border-0 bg-transparent p-0 text-oq-48 hover:text-oq-96">
              <IconLoader name="rows-stacked" size={16} />
            </button>
          </Tooltip>
        )}
      </span>
      {(type || summary) && (
        <span className="kol-ui-meta text-body">
          {[type, summary && `${summary.distinct} distinct`, summary?.nulls > 0 && `${summary.nulls} empty`].filter(Boolean).join(', ')}
        </span>
      )}
      {summary?.bins && (
        <span className="flex flex-col gap-0.5" aria-label={`${format(summary.min)} to ${format(summary.max)}`}>
          <span className="flex h-6 items-end gap-px">
            {summary.bins.map((n, i) => (
              <span key={i} className="flex-1 rounded-xs bg-ui-field-deep" style={{ height: `${Math.max(n ? 12 : 0, (n / peak) * 100)}%` }} />
            ))}
          </span>
          <span className="kol-ui-meta flex justify-between gap-2 text-meta">
            <span className="truncate">{format(summary.min)}</span>
            <span className="truncate">{format(summary.max)}</span>
          </span>
        </span>
      )}
      {summary?.top && (
        <span className="flex flex-col">
          {summary.top.map(({ value, count }) => {
            const text = <><span className="min-w-0 truncate">{format(value)}</span><span className="shrink-0 tabular-nums text-meta">{count}</span></>
            return onValue ? (
              <button key={String(keyOf(value))} type="button" onClick={() => onValue(value)} className="kol-ui-meta flex cursor-pointer items-center justify-between gap-2 rounded-xs border-0 bg-transparent px-1 -mx-1 text-left text-body hover:bg-ui-field hover:text-surface-on-primary">{text}</button>
            ) : <span key={String(keyOf(value))} className="kol-ui-meta flex items-center justify-between gap-2 text-body">{text}</span>
          })}
        </span>
      )}
    </span>
  )
}
