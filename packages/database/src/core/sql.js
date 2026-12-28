const KEYS = ['SELECT', 'FROM', 'WHERE', 'GROUP BY', 'HAVING', 'QUALIFY', 'ORDER BY', 'LIMIT']
const PATTERNS = KEYS.map((k) => [k, new RegExp(`^${k.replace(' ', '\\s+')}\\b`)])

const clean = (sql) => sql.trim().replace(/;\s*$/, '').trimEnd()

/** The clauses of a query's outer level: `[{ key, at, len }]`. Words in strings, comments and brackets are not clauses. */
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

const clause = (sql, key) => {
  const list = clauses(sql)
  const i = list.findIndex((c) => c.key === key)
  if (i < 0) return null
  const end = list[i + 1]?.at ?? sql.length
  return { at: list[i].at, end, body: sql.slice(list[i].at + list[i].len, end).trim() }
}

/** A name as SQL takes it: quoted only when it has to be. */
export const nameOf = (name) => (/^[A-Za-z_]\w*$/.test(name) ? name : `"${String(name).replace(/"/g, '""')}"`)

/** The query that opens a table: `{ name, schema }`; the schema is written when `qualified`. */
export const tableSql = ({ name, schema }, qualified = false) => `SELECT * FROM ${qualified && schema ? `${nameOf(schema)}.` : ''}${nameOf(name)}`

/** What a query is sorted by, `{ column, dir }`, or null when it is not one plain column. */
export const sortOf = (sql) => {
  const m = clause(clean(sql), 'ORDER BY')?.body.match(/^(?:"((?:[^"]|"")+)"|(\w+))(?:\s+(ASC|DESC))?$/i)
  return m ? { column: m[1]?.replace(/""/g, '"') ?? m[2], dir: (m[3] ?? 'ASC').toUpperCase() === 'DESC' ? 'desc' : 'asc' } : null
}

/** The query sorted by a column, its own ORDER BY replaced. */
export const orderBy = (input, column, dir = 'asc') => {
  const sql = clean(input)
  const line = `ORDER BY ${nameOf(column)}${dir === 'desc' ? ' DESC' : ''}`
  const now = clause(sql, 'ORDER BY')
  if (now) return `${sql.slice(0, now.at)}${line}${now.end < sql.length ? `\n${sql.slice(now.end)}` : ''}`
  const limit = clause(sql, 'LIMIT')
  return limit ? `${sql.slice(0, limit.at).trimEnd()}\n${line}\n${sql.slice(limit.at)}` : `${sql}\n${line}`
}

/** The query sorted by a column, up first, then down. */
export const sortBy = (sql, column) => {
  const now = sortOf(sql)
  return orderBy(sql, column, now?.column === column && now.dir === 'asc' ? 'desc' : 'asc')
}

export const oneLine = (sql) => sql.replace(/\s+/g, ' ').trim()
