import { spawn } from 'node:child_process'
import { existsSync, openSync, readSync, closeSync, statSync } from 'node:fs'
import { devNull } from 'node:os'
import { basename, extname, resolve } from 'node:path'
import { nameOf } from '@kolkrabbi/kol-database/core'

/** The most rows the viewer reads of one answer. `--query` reads them all. */
export const MAX_READ = 10000

/** An error said in one line, with no stack. */
export class Refused extends Error {}

const firstBytes = (path) => {
  const file = openSync(path, 'r')
  try { const bytes = Buffer.alloc(16); readSync(file, bytes, 0, 16, 0); return bytes.toString('latin1') } finally { closeSync(file) }
}

/** What a file is, by its first bytes, or by its name for text: `sqlite`, `duckdb`, `parquet`, `csv`, or null. */
export function kindOfFile(path) {
  const head = firstBytes(path)
  if (head.startsWith('SQLite format 3\0')) return 'sqlite'
  if (head.slice(8, 12) === 'DUCK') return 'duckdb'
  if (head.startsWith('PAR1')) return 'parquet'
  return ['.csv', '.tsv'].includes(extname(path).toLowerCase()) ? 'csv' : null
}

const uncomment = (sql) => { let s = sql.trimStart(), was; do { was = s; s = s.replace(/^--.*(?:\n|$)/, '').replace(/^\/\*[\s\S]*?\*\//, '').trimStart() } while (s !== was); return s }
const READ_ONLY = 'This file is open read only. --write allows changes'
const timed = async (work) => { const start = performance.now(); const answer = await work(); return { ...answer, ms: Math.round(performance.now() - start) } }

async function sqliteModule() {
  const say = process.emitWarning
  process.emitWarning = () => {}
  try { return await import('node:sqlite') } finally { process.emitWarning = say }
}

const plain = (v) => {
  if (typeof v === 'bigint') return Number.isSafeInteger(Number(v)) ? Number(v) : v
  return v instanceof Uint8Array ? `${v.length} bytes` : v
}
const typeOf = (v) => (typeof v === 'bigint' ? 'INTEGER' : typeof v === 'number' ? 'REAL' : v instanceof Uint8Array ? 'BLOB' : v == null ? '' : 'TEXT')

async function sqlite(path, { write, max }) {
  const lib = await sqliteModule()
  const db = new (lib.DatabaseSync ?? lib.Database)(path, { readOnly: !write })
  const read = (sql) => {
    const s = db.prepare(sql)
    s.setReadBigInts(true)
    return s
  }
  return {
    name: basename(path),
    listTables: async () => read("SELECT name FROM sqlite_master WHERE type IN ('table', 'view') AND name NOT LIKE 'sqlite_%' ORDER BY name").all().map((r) => ({ name: r.name })),
    describeTable: async (name) => read(`PRAGMA table_info(${nameOf(name)})`).all().map((r) => ({ name: r.name, type: r.type })),
    runQuery: (sql) => timed(async () => {
      if (!write && /^VACUUM\b/i.test(uncomment(sql))) throw new Refused(READ_ONLY)
      try {
        const s = read(sql)
        if (uncomment(sql.trimStart().slice(s.sourceSQL.trimStart().length)).replace(/^;/, '').trim()) throw new Refused('One statement at a time')
        const rows = []
        let more = false
        const kinds = {}
        for (const row of s.iterate()) {
          if (rows.length >= max) { more = true; break }
          for (const k in row) { kinds[k] ||= typeOf(row[k]); row[k] = plain(row[k]) }
          rows.push(row)
        }
        const columns = s.columns?.().map((c) => ({ name: c.name, type: c.type })) ?? Object.keys(rows[0] ?? {}).map((name) => ({ name }))
        return { columns: columns.map((c) => c.name), types: columns.map((c) => c.type || kinds[c.name] || ''), rows, more }
      } catch (e) {
        throw /readonly database/i.test(e.message) ? new Refused(READ_ONLY) : e
      }
    }),
    close: () => db.close(),
  }
}

const NO_DUCKDB = 'This file needs the duckdb command, which is not installed. See https://duckdb.org/install'
const parse = (line) => JSON.parse(line, (key, v, at) => (typeof v === 'number' && !Number.isSafeInteger(v) && /^-?\d+$/.test(at?.source ?? '') ? BigInt(at.source) : v))
const said = (text) => {
  const line = text.split('\n').find((l) => l.startsWith('{"exception_type"'))
  if (line) { try { return JSON.parse(line).exception_message } catch { return line } }
  return text.replace(/\x1b\[[0-9;]*m/g, '').split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 2).join(' ') || 'duckdb stopped with no answer'
}

/** Runs duckdb once and reads its rows, one JSON line each; it is stopped after `max`. */
function duck(args, max = Infinity) {
  return new Promise((done, fail) => {
    const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'AI_AGENT'))
    const child = spawn('duckdb', ['-init', devNull, '-bail', '-jsonlines', ...args], { stdio: ['ignore', 'pipe', 'pipe'], env })
    const rows = []
    let rest = '', wrong = '', more = false, bad = null
    child.stdout.setEncoding('utf8').on('data', (text) => {
      if (more || bad) return
      const lines = (rest + text).split('\n')
      rest = lines.pop()
      for (const line of lines) {
        if (!line.trim()) continue
        if (rows.length >= max) { more = true; child.kill(); return }
        try { rows.push(parse(line)) } catch (e) { bad = e; child.kill(); return }
      }
    })
    child.stderr.setEncoding('utf8').on('data', (text) => { wrong += text })
    child.on('error', (e) => fail(e.code === 'ENOENT' ? new Refused(NO_DUCKDB) : e))
    child.on('close', (code) => {
      if (more) { done({ rows, more }); return }
      if (bad || code) { fail(bad ?? new Error(said(wrong))); return }
      if (rest.trim()) rows.push(parse(rest))
      done({ rows, more })
    })
  })
}

const READS = /^(SELECT|WITH|FROM|VALUES|TABLE|DESCRIBE|SHOW|SUMMARIZE|PIVOT|UNPIVOT|\()/i
const text = (value) => `'${String(value).replace(/'/g, "''")}'`

/** Whether COPY or EXPORT stands in a query outside a plain string. Anything it cannot read for sure counts as yes. */
const writesFile = (sql) => /\b(COPY|EXPORT)\b/i.test(/\$|--|\/\*|\bE'/i.test(sql) ? sql : sql.replace(/'[^']*'/g, "''"))

async function duckdb(path, kind, { write, max }) {
  const file = kind !== 'duckdb'
  const table = basename(path, extname(path))
  const onlyThisFile = file ? `CREATE VIEW ${nameOf(table)} AS SELECT * FROM ${kind === 'csv' ? 'read_csv' : 'read_parquet'}(${text(path)}); SET allowed_paths=[${text(path)}]; SET enable_external_access=false; SET lock_configuration=true;` : ''
  const at = (open) => (file ? [':memory:', '-c', onlyThisFile] : [...(open ? [] : ['-readonly', '-safe']), path])
  const ask = (sql, { open = false, most } = {}) => duck([...at(open), '-c', sql], most)
  const { rows: columns } = await ask("SELECT table_schema AS schema, table_name AS name, column_name AS col, data_type AS type FROM information_schema.columns WHERE table_schema NOT IN ('information_schema', 'pg_catalog') ORDER BY table_schema, table_name, ordinal_position")
  return {
    name: basename(path),
    listTables: async () => [...new Map(columns.map((c) => [`${c.schema}.${c.name}`, { name: c.name, schema: c.schema }])).values()],
    describeTable: async (name) => columns.filter((c) => c.name === name).map((c) => ({ name: c.col, type: c.type })),
    runQuery: (sql) => timed(async () => {
      const start = uncomment(sql)
      if (sql.trimStart().startsWith('.')) throw new Refused('SQL only: duckdb\'s own dot commands do not run here')
      if (!write && writesFile(sql)) throw new Refused(READ_ONLY)
      let about = []
      if (READS.test(start) && !/^(DESCRIBE|SHOW|SUMMARIZE)/i.test(start)) about = await ask(`DESCRIBE ${sql}`).then((a) => a.rows.filter((r) => r.column_name), () => [])
      try {
        const { rows, more } = await ask(sql, { open: write, most: max })
        const names = about.length ? about.map((c) => c.column_name) : Object.keys(rows[0] ?? {})
        return { columns: names, types: about.map((c) => c.column_type), rows, more }
      } catch (e) {
        throw !write && /read-only mode/i.test(e.message) ? new Refused(READ_ONLY) : e
      }
    }),
    close: () => {},
  }
}

/**
 * Opens a database file as an adapter the viewer reads. It is read only unless `write`.
 * @param {string} given  the path
 * @param {object} [o]
 * @param {boolean} [o.write=false]
 * @param {number} [o.max]  the most rows of one answer
 */
export async function openFile(given, { write = false, max = MAX_READ } = {}) {
  const path = resolve(given)
  if (!existsSync(path) || !statSync(path).isFile()) throw new Refused(`No file at ${given}`)
  const kind = kindOfFile(path)
  if (!kind) throw new Refused(`${given} is not a SQLite, DuckDB, Parquet or CSV file`)
  return kind === 'sqlite' ? sqlite(path, { write, max }) : duckdb(path, kind, { write, max })
}
