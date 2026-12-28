import { DatabaseScreen, clauses } from '@kolkrabbi/kol-database'

export const text = 'A database viewer: the tables and their columns on a rail, a query editor and the result.'

export const TABLES = {
  boats: {
    columns: [['id', 'INTEGER'], ['name', 'VARCHAR'], ['harbour', 'VARCHAR'], ['length', 'DOUBLE'], ['built', 'DATE'], ['afloat', 'BOOLEAN'], ['page', 'VARCHAR']],
    rows: [
      [1, 'Sula', 'Husavik', 12.4, '1974-05-02', true], [2, 'Hrefna', 'Husavik', 18.9, '1981-09-14', true], [3, 'Lundi', 'Grindavik', 9.2, '1990-03-21', false],
      [4, 'Kolla', 'Akureyri', 22.7, '1968-11-30', true], [5, 'Alda', 'Grindavik', 14.1, '2003-06-08', true], [6, 'Teista', 'Akureyri', 8.6, '1999-01-17', false],
      [7, 'Bara', 'Husavik', 11.3, '2011-08-25', true], [8, 'Skarfur', 'Hofn', 16.0, null, true],
    ].map((r) => [...r, `https://example.com/boats/${r[1].toLowerCase()}`]),
  },
  trips: {
    columns: [['id', 'INTEGER'], ['boat', 'VARCHAR'], ['left_at', 'DATE'], ['hours', 'INTEGER'], ['catch_kg', 'INTEGER']],
    rows: Array.from({ length: 48 }, (_, i) => [i + 1, ['Sula', 'Hrefna', 'Kolla', 'Alda', 'Bara'][i % 5], `2024-${String((i % 12) + 1).padStart(2, '0')}-${String((i * 7) % 27 + 1).padStart(2, '0')}`, 4 + (i * 5) % 9, 120 + (i * 137) % 900]),
  },
}

const bare = (name) => name.trim().replace(/^"|"$/g, '')
const typed = (text) => (/^'.*'$/s.test(text) ? text.slice(1, -1) : /^(true|false)$/i.test(text) ? text.toLowerCase() === 'true' : Number(text))
const TESTS = { '=': (a, b) => a === b, '<>': (a, b) => a !== b, '>': (a, b) => a > b, '<': (a, b) => a < b, '>=': (a, b) => a >= b, '<=': (a, b) => a <= b }
const compare = (a, b) => (a === b ? 0 : a === null ? 1 : b === null ? -1 : a > b ? 1 : -1)

function answer(sql) {
  const text = sql.trim().replace(/;$/, '')
  const list = clauses(text)
  const part = (key) => { const i = list.findIndex((c) => c.key === key); return i < 0 ? '' : text.slice(list[i].at + list[i].len, list[i + 1]?.at).trim() }
  const table = TABLES[bare(part('FROM').split('.').pop())]
  if (!table) throw new Error(`No table called "${part('FROM')}". There are boats and trips.`)
  const types = Object.fromEntries(table.columns)
  const known = (name) => { if (!(name in types)) throw new Error(`No column called "${name}".`); return name }

  let rows = table.rows.map((r) => Object.fromEntries(table.columns.map(([name], i) => [name, r[i]])))
  if (part('WHERE')) {
    for (const test of part('WHERE').split(/\s+AND\s+/i)) {
      const m = test.match(/^("?\w+"?)\s*(<>|>=|<=|=|>|<)\s*('.*'|[\w.]+)$/s)
      if (!m) throw new Error(`This example reads WHERE as column = value, not "${test}".`)
      const name = known(bare(m[1])), value = typed(m[3])
      rows = rows.filter((r) => r[name] !== null && TESTS[m[2]](r[name], value))
    }
  }
  const wanted = part('SELECT') === '*' ? table.columns.map(([name]) => ({ name, column: name })) : part('SELECT').split(',').map((item) => {
    const [, what, as] = item.trim().match(/^(.*?)(?:\s+AS\s+(\w+))?$/is)
    const sum = what.match(/^(count|sum|max|min)\((\*|\w+)\)$/i)
    return sum ? { name: as ?? what, sum: sum[1].toLowerCase(), column: sum[2] === '*' ? null : known(sum[2]) } : { name: as ?? bare(what), column: known(bare(what)) }
  })
  if (part('GROUP BY') || wanted.some((w) => w.sum)) {
    const by = part('GROUP BY') && known(bare(part('GROUP BY')))
    const groups = by ? [...new Set(rows.map((r) => r[by]))].map((v) => rows.filter((r) => r[by] === v)) : [rows]
    const total = { count: (v) => v.length, sum: (v) => v.reduce((n, x) => n + x, 0), max: (v) => v.reduce((n, x) => (x > n ? x : n)), min: (v) => v.reduce((n, x) => (x < n ? x : n)) }
    rows = groups.map((g) => Object.fromEntries(wanted.map((w) => [w.name, w.sum ? total[w.sum](g.map((r) => (w.column ? r[w.column] : 1))) : g[0]?.[w.column]])))
  } else {
    rows = rows.map((r) => ({ ...r, ...Object.fromEntries(wanted.map((w) => [w.name, r[w.column]])) }))
  }
  if (part('ORDER BY')) {
    const [name, dir] = part('ORDER BY').split(/\s+(?=(?:asc|desc)$)/i)
    rows = [...rows].sort((a, b) => compare(a[bare(name)], b[bare(name)]) * (/desc/i.test(dir) ? -1 : 1))
  }
  if (part('LIMIT')) rows = rows.slice(0, Number(part('LIMIT')))
  return { columns: wanted.map((w) => w.name), types: wanted.map((w) => (w.sum ? 'INTEGER' : types[w.column])), rows }
}

export const adapter = {
  name: 'In memory',
  listTables: async () => Object.keys(TABLES).map((name) => ({ name, schema: 'harbour' })),
  describeTable: async (name) => TABLES[name].columns.map(([column, type]) => ({ name: column, type })),
  runQuery: async (sql) => {
    const start = performance.now()
    return { ...answer(sql), ms: Math.round(performance.now() - start) }
  },
}

export const BIG_CATCHES = 'SELECT boat, sum(catch_kg) AS catch\nFROM trips\nGROUP BY boat\nORDER BY catch DESC'

export const groups = [{
  id: 'queries', label: 'Queries', icon: 'terminal',
  items: [
    { title: 'Every row', sql: 'SELECT * FROM boats' },
    { title: 'Some rows', sql: "SELECT name, length FROM boats\nWHERE harbour = 'Husavik'" },
    { title: 'Rows in groups', sql: BIG_CATCHES },
  ],
}]

export default function Database() {
  return (
    <div className="h-screen">
      <DatabaseScreen adapter={adapter} groups={groups} suggested={[{ title: 'Catch per boat', sql: BIG_CATCHES }]} storageKey="kol-showcase-database" />
    </div>
  )
}
