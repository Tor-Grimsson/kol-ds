import { compares, parseQuery } from '@kolkrabbi/kol-search'
import { cellOf, cellText, kindOf } from './values.js'

export const MAX_SHOWN = 200

/** The word that names each column in the filter: its name in small letters, `_` for what a prefix cannot hold. */
const prefixesOf = (names) => {
  const taken = new Set(['after', 'before'])
  return names.map((name) => {
    const word = name.toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^[^a-z]+|_+$/g, '') || 'column'
    let prefix = word
    for (let n = 2; taken.has(prefix); n++) prefix = `${word}_${n}`
    taken.add(prefix)
    return prefix
  })
}

const same = (have, value) => compares(have, { op: '..', value, to: value })

/** A filter read against a result's columns: the words for any cell, and a test for each column it names. */
const readFilter = (filter, columns) => {
  const at = new Map(columns.map((c, i) => [`column:${c.prefix}`, i]))
  const said = parseQuery(filter, { fields: Object.fromEntries(columns.map((c) => [c.prefix, `column:${c.prefix}`])), vocabulary: new Map() })
  const waiting = new Set(columns.flatMap((c) => [`${c.prefix}:`, `-${c.prefix}:`]))
  const rest = said.tokens.filter((t) => !at.has(t.field) && !waiting.has(t.raw.toLowerCase()))
  const words = (rest.length === said.tokens.length ? filter : rest.map((t) => t.raw).join(' ')).trim().toLowerCase()

  const valueOf = (raw, c) => (c.kind === 'time' && raw[c.name] != null ? cellText(raw[c.name], c.type) : raw[c.name])
  const holds = (field, value) => {
    const i = at.get(field), c = columns[i], text = value.toLowerCase()
    if (c.kind === 'number' && value !== '' && !Number.isNaN(Number(value))) return (raw) => same(raw[c.name], value)
    return (raw, cells) => cells[i].text.toLowerCase().includes(text) || cellText(raw[c.name], c.type).toLowerCase().includes(text)
  }
  const each = (bag, test) => Object.entries(bag).filter(([field]) => at.has(field)).map(([field, all]) => test(field, all))
  const tests = [
    ...each(said.filters, (field, all) => { const any = all.map((v) => holds(field, v)); return (raw, cells) => any.some((t) => t(raw, cells)) }),
    ...each(said.exclude, (field, all) => { const any = all.map((v) => holds(field, v)); return (raw, cells) => !any.some((t) => t(raw, cells)) }),
    ...each(said.compare, (field, all) => (raw) => all.every((c) => compares(valueOf(raw, columns[at.get(field)]), c))),
  ]
  if (words) tests.push((raw, cells) => cells.some((c) => c.text.toLowerCase().includes(words)))
  return tests
}

/**
 * A result as the grid draws it: `{ columns: [{ name, type, kind, prefix }], rows: [{ raw, cells }], total, matched }`.
 * `filter` keeps the rows with those words in any cell, and `prefix:value` the rows with it in that column (`eco:sicilian`,
 * `rating:>1800`, `rating:1800..2000`, `-eco:french`); at most `limit` rows come back.
 */
export const gridOf = (result, { filter = '', limit = MAX_SHOWN, draw } = {}) => {
  if (!result) return { columns: [], rows: [], total: 0, matched: 0 }
  const named = result.columns
    .map((name, i) => ({ name, type: result.types?.[i] ?? '', kind: kindOf(result.types?.[i]) }))
    .filter((c, i, all) => all.findIndex((o) => o.name === c.name) === i)
  const prefixes = prefixesOf(named.map((c) => c.name))
  const columns = named.map((c, i) => ({ ...c, prefix: prefixes[i] }))
  const tests = readFilter(filter, columns)
  const rows = []
  let matched = 0
  for (const raw of result.rows) {
    if (!tests.length && matched >= limit) { matched = result.rows.length; break }
    const cells = columns.map((c) => cellOf(raw[c.name], c, draw))
    if (!tests.every((t) => t(raw, cells))) continue
    matched += 1
    if (rows.length < limit) rows.push({ raw, cells })
  }
  return { columns, rows, total: result.rows.length, matched }
}

const clamp = (v, max) => Math.max(0, Math.min(max, v))

/** The cell a key moves to, or null when the key does not move. `size` is `{ rows, cols }`. */
export const moveCell = ({ row, col }, key, { rows, cols }) => {
  const to = {
    ArrowUp: [row - 1, col], ArrowDown: [row + 1, col], ArrowLeft: [row, col - 1], ArrowRight: [row, col + 1],
    PageUp: [row - 20, col], PageDown: [row + 20, col], Home: [row, 0], End: [row, cols - 1],
  }[key]
  return to && rows && cols ? { row: clamp(to[0], rows - 1), col: clamp(to[1], cols - 1) } : null
}
