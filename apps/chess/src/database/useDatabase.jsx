import { useCallback, useEffect, useRef, useState } from 'react'
import { getDb, runQuery, SCHEMA } from '../brains/duck.js'
import { addFilter, groupBy, orderBy } from './sqlClicks.js'

const SAVED_KEY = 'kol-chess-sql-saved'
const HISTORY_KEY = 'kol-chess-sql-history'
export const MAX_SHOWN = 200
export const BASE = SCHEMA.map(([name]) => name)
export const TYPE_OF = Object.fromEntries(SCHEMA)
export const TABLES = [{ name: 'games', columns: SCHEMA.map(([name, type]) => ({ name, type })) }]

const readStore = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? []
  } catch {
    return []
  }
}
const writeStore = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {   }
}

export const cellOf = (type) => (v) => {
  if (v === null || v === undefined) return '∅'
  if (/TIMESTAMP|DATE/.test(type)) return new Date(typeof v === 'bigint' ? Number(v) : v).toISOString().slice(0, 10)
  return String(v)
}

export const oneLine = (sql) => sql.replace(/\s+/g, ' ').trim()

export const compose = (base, { filters = [], group = null, sort = null } = {}) => {
  let sql = base
  for (const f of filters) if (f.column && f.value !== undefined) sql = addFilter(sql, f.column, f.value, TYPE_OF[f.column], BASE)
  if (group) sql = groupBy(sql, group, BASE)
  if (sort?.column) sql = orderBy(sql, sort.column, sort.dir)
  return sql
}

export function useDatabase() {
  const [status, setStatus] = useState('booting')
  const [rowCount, setRowCount] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)
  const [saved, setSaved] = useState(() => readStore(SAVED_KEY))
  const [history, setHistory] = useState(() => readStore(HISTORY_KEY))
  const seq = useRef(0)

  const run = useCallback(async (q) => {
    const mine = ++seq.current
    setBusy(true)
    setError(null)
    try {
      const res = await runQuery(q)
      if (mine !== seq.current) return
      setResult(res)
      setHistory((h) => {
        const next = [q, ...h.filter((x) => x !== q)].slice(0, 20)
        writeStore(HISTORY_KEY, next)
        return next
      })
    } catch (err) {
      if (mine !== seq.current) return
      setError(err.message)
      setResult(null)
    } finally {
      if (mine === seq.current) setBusy(false)
    }
  }, [])

  useEffect(() => {
    let alive = true
    getDb()
      .then(({ rowCount: n }) => {
        if (!alive) return
        setRowCount(n)
        setStatus('ready')
      })
      .catch((err) => alive && (setError(err.message), setStatus('error')))
    return () => {
      alive = false
    }
  }, [])

  const save = (sql, name) => {
    const label = name ?? (sql.trim().split('\n')[0].slice(0, 48) || 'untitled')
    const next = [{ name: label, sql }, ...saved.filter((s) => s.sql !== sql)].slice(0, 12)
    setSaved(next)
    writeStore(SAVED_KEY, next)
  }
  const remove = (sql) => {
    const next = saved.filter((s) => s.sql !== sql)
    setSaved(next)
    writeStore(SAVED_KEY, next)
  }

  const distinct = useCallback(async (column) => {
    const res = await runQuery(`SELECT DISTINCT ${column} AS v FROM games ORDER BY v`)
    return res.rows.map((r) => r.v)
  }, [])

  return { status, rowCount, busy, error, result, run, saved, save, remove, history, distinct, ready: status === 'ready' }
}

export const statusLine = ({ status, rowCount }) =>
  status === 'booting' ? 'loading the archive into DuckDB…'
    : status === 'ready' ? `games table, ${rowCount?.toLocaleString('en')} rows, DuckDB-WASM, in your browser, ⌘⏎ runs`
      : 'failed to boot'

export const countLine = (result) =>
  `${result.rows.length.toLocaleString('en')} rows, ${result.ms} ms${result.rows.length > MAX_SHOWN ? `, showing first ${MAX_SHOWN}` : ''}`

export const listOf = (result) => {
  if (!result) return { columns: [], rows: [] }
  const columns = result.columns.map((c, i) => {
    const cell = cellOf(result.types[i])
    return { header: c, sortKey: c, render: (row) => <span className="truncate">{cell(row.__raw[c])}</span> }
  })
  const rows = result.rows.slice(0, MAX_SHOWN).map((r, i) => ({ id: i, __raw: r }))
  return { columns, rows }
}
