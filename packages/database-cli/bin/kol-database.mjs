#!/usr/bin/env node
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { cellText } from '@kolkrabbi/kol-database/core'
import { adapter as sample, groups } from '@kolkrabbi/kol-database/sample'
import { run } from '@kolkrabbi/kol-terminal/run'
import { FLAGS, database, openFile } from '../src/index.js'
import { fileStore } from '../src/store.js'

const HELP = `kol-database: a database viewer in the terminal

  kol-database [file] [--query SQL] [--write]

  file     SQLite, or DuckDB, Parquet and CSV through the duckdb command. A small sample opens without one
${FLAGS.map((f) => `  ${f.flag.padEnd(8)} ${f.about}`).join('\n')}

  F1 lists the keys, Ctrl+C quits.`

let args
try {
  args = parseArgs({ allowPositionals: true, options: { query: { type: 'string' }, write: { type: 'boolean' }, help: { type: 'boolean', short: 'h' } } })
  if (args.positionals.length > 1) throw new Error('One file at a time')
} catch (e) { console.error(e.message); process.exit(2) }
const { values, positionals: [file] } = args
if (values.help) { console.log(HELP); process.exit(0) }

const cell = (value, type) => (value == null ? '' : cellText(value, type).replace(/[\t\r\n]+/g, ' '))
process.stdout.on('error', (e) => { if (e.code === 'EPIPE') process.exit(0); throw e })

let db
try {
  db = file ? await openFile(file, { write: values.write, ...(values.query && { max: Infinity }) }) : sample
  if (values.query) {
    const { columns, types, rows } = await db.runQuery(values.query)
    if (columns.length) process.stdout.write([columns, ...rows.map((r) => columns.map((c, i) => cell(r[c], types?.[i])))].map((r) => `${r.join('\t')}\n`).join(''))
  } else if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error('the viewer needs a terminal. --query prints a result for scripts')
  } else {
    process.exitCode = await run(database({ adapter: db, groups: file ? [] : groups, store: fileStore(), storageKey: file ? resolve(file) : 'sample' }))
  }
} catch (e) {
  console.error(`kol-database: ${e.message.replace(/\s+/g, ' ')}`)
  process.exitCode = 1
} finally {
  db?.close?.()
}
