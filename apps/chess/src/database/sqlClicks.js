const KEYS = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'QUALIFY', 'ORDER BY', 'LIMIT']
const PATTERNS = KEYS.map((k) => [k, new RegExp(`^${k.replace(' ', '\\s+')}\\b`)])
const AFTER_WHERE = ['GROUP BY', 'HAVING', 'QUALIFY', 'ORDER BY', 'LIMIT']

const clean = (sql) => sql.trim().replace(/;\s*$/, '').trimEnd()

export const clauses = (sql) => {
  const out = []
  const up = sql.toUpperCase()
  let depth = 0
  let quote = null
  for (let i = 0; i < sql.length; i++) {
    const c = sql[i]
    if (quote) { if (c === quote) quote = null; continue }
    if (c === "'" || c === '"') { quote = c; continue }
    if (c === '-' && sql[i + 1] === '-') { const nl = sql.indexOf('\n', i); i = nl < 0 ? sql.length : nl; continue }
    if (c === '(') depth++
    else if (c === ')') depth--
    else if (depth === 0 && /\w/.test(c) && (i === 0 || !/\w/.test(sql[i - 1]))) {
      const rest = up.slice(i)
      const hit = PATTERNS.find(([, re]) => re.test(rest))
      if (hit) {
        const len = rest.match(hit[1])[0].length
        out.push({ key: hit[0], at: i, len })
        i += len - 1
      }
    }
  }
  return out
}

const parts = (sql) => {
  const list = clauses(sql)
  const get = (key) => {
    const i = list.findIndex((c) => c.key === key)
    if (i < 0) return null
    const c = list[i]
    const end = list[i + 1]?.at ?? sql.length
    return { ...c, end, body: sql.slice(c.at + c.len, end).trim() }
  }
  const firstOf = (keys) => list.find((c) => keys.includes(c.key))?.at ?? sql.length
  return { get, firstOf }
}

const insertAt = (sql, at, text) => `${sql.slice(0, at).trimEnd()}\n${text}${at < sql.length ? `\n${sql.slice(at)}` : ''}`
const indent = (sql) => sql.split('\n').map((l) => `  ${l}`).join('\n')
const fromSubquery = (p) => (p.get('FROM')?.body ?? '').startsWith('(')

export const literal = (value, type = '') => {
  if (value === null || value === undefined) return 'NULL'
  if (typeof value === 'boolean') return value ? 'true' : 'false'
  if (/TIMESTAMP|DATE/.test(type)) {
    const iso = new Date(typeof value === 'bigint' ? Number(value) : value).toISOString().replace('T', ' ').replace('Z', '')
    return `TIMESTAMP '${iso}'`
  }
  if (typeof value === 'number' || typeof value === 'bigint') return String(value)
  return `'${String(value).replace(/'/g, "''")}'`
}

export const addFilter = (input, column, value, type = '', base = []) => {
  const sql = clean(input)
  const p = parts(sql)
  const cond = value === null || value === undefined ? `${column} IS NULL` : `${column} = ${literal(value, type)}`
  if (!base.includes(column) && !fromSubquery(p)) return `SELECT *\nFROM (\n${indent(sql)}\n) AS q\nWHERE ${cond}`
  const where = p.get('WHERE')
  if (where) {
    const body = /\bOR\b/i.test(where.body) ? `(${where.body})` : where.body
    return `${sql.slice(0, where.at)}WHERE ${body}\n  AND ${cond}${where.end < sql.length ? `\n${sql.slice(where.end)}` : ''}`
  }
  return insertAt(sql, p.firstOf(AFTER_WHERE), `WHERE ${cond}`)
}

export const sortOf = (input) => {
  const order = parts(clean(input)).get('ORDER BY')
  const m = order?.body.match(/^(\w+)(?:\s+(ASC|DESC))?$/i)
  return m ? { column: m[1], dir: (m[2] ?? 'ASC').toUpperCase() === 'DESC' ? 'desc' : 'asc' } : null
}

export const orderBy = (input, column, dir = 'asc') => {
  const sql = clean(input)
  const p = parts(sql)
  const order = p.get('ORDER BY')
  const next = dir === 'desc' ? `${column} DESC` : column
  if (order) return `${sql.slice(0, order.at)}ORDER BY ${next}${order.end < sql.length ? `\n${sql.slice(order.end)}` : ''}`
  return insertAt(sql, p.firstOf(['LIMIT']), `ORDER BY ${next}`)
}

export const sortBy = (input, column) => {
  const now = sortOf(input)
  return orderBy(input, column, now?.column === column && now.dir === 'asc' ? 'desc' : 'asc')
}

export const groupBy = (input, column, base = []) => {
  const sql = clean(input)
  const p = parts(sql)
  if (base.includes(column) && !fromSubquery(p) && !/^\s*WITH\b/i.test(sql)) {
    const from = p.get('FROM')?.body ?? 'games'
    const where = p.get('WHERE')
    return `SELECT ${column}, count(*) AS n\nFROM ${from}\n${where ? `WHERE ${where.body}\n` : ''}GROUP BY ${column}\nORDER BY n DESC`
  }
  return `SELECT ${column}, count(*) AS n\nFROM (\n${indent(sql)}\n) AS q\nGROUP BY ${column}\nORDER BY n DESC`
}
