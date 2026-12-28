const KINDS = [
  ['boolean', /BOOL/i],
  ['time', /TIME|DATE|INTERVAL/i],
  ['number', /INT|DOUBLE|FLOAT|DECIMAL|NUMERIC|REAL|NUMBER/i],
  ['text', /CHAR|TEXT|STRING|UTF8|UUID/i],
]

/** What a SQL type holds: `number`, `text`, `time`, `boolean` or `other`. */
export const kindOf = (type = '') => KINDS.find(([, re]) => re.test(type))?.[0] ?? 'other'

/** The mark a column's head carries for its kind. */
export const KIND_MARK = { number: '123', text: 'Aa', time: 'date', boolean: 'y/n', other: '{}' }

const timeText = (value, type) => {
  if (typeof value === 'string') return value
  const at = new Date(typeof value === 'bigint' ? Number(value) : value)
  if (Number.isNaN(at.getTime())) return String(value)
  const iso = at.toISOString()
  return /TIMESTAMP|DATETIME/i.test(type) ? `${iso.slice(0, 10)} ${iso.slice(11, 16)}` : iso.slice(0, 10)
}

/** A value as the grid writes it. Nothing reads `∅`. */
export const cellText = (value, type = '') => {
  if (value === null || value === undefined) return '∅'
  if (kindOf(type) === 'time' && !/INTERVAL/i.test(type)) return timeText(value, type)
  if (typeof value === 'object' && !(value instanceof Date)) return JSON.stringify(value, (key, v) => (typeof v === 'bigint' ? String(v) : v))
  return value instanceof Date ? timeText(value, 'TIMESTAMP') : String(value)
}

/** An address as `{ text, href }`, its text the last part of its path; null for anything else. */
export const linkOf = (value) => {
  if (typeof value !== 'string' || !/^https?:\/\/\S+$/i.test(value)) return null
  try {
    const url = new URL(value)
    const last = url.pathname.split('/').filter(Boolean).pop()
    return { text: last ? decodeURIComponent(last) : url.hostname, href: value }
  } catch {
    return null
  }
}

/** One cell, `{ text, href, empty }`. `draw(value, column)` is the host's own: a string, `{ text, href }`, or nothing to leave it. */
export const cellOf = (value, column, draw) => {
  const own = draw?.(value, column)
  if (own != null) return typeof own === 'string' ? { text: own } : own
  return linkOf(value) ?? { text: cellText(value, column.type), empty: value === null || value === undefined }
}
