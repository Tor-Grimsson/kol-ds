import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { openFile } from './open.js'

const here = mkdtempSync(join(tmpdir(), 'kol-database-'))
const at = (name) => join(here, name)
const hash = (path) => createHash('sha256').update(readFileSync(path)).digest('hex')
const bin = fileURLToPath(new URL('../bin/kol-database.mjs', import.meta.url))
const cli = (...args) => { const r = spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8' }); return { code: r.status, out: r.stdout, err: r.stderr } }
const refuses = async (path, db, list) => {
  const was = hash(path), files = readdirSync(here).length
  for (const sql of list) await assert.rejects(db.runQuery(sql), undefined, sql)
  assert.equal(hash(path), was, `${path} is unchanged`)
  assert.equal(readdirSync(here).length, files, `no new file beside ${path}`)
}

const say = process.emitWarning
process.emitWarning = () => {}
const lib = await import('node:sqlite')
process.emitWarning = say
const shop = at('shop.db')
const made = new (lib.DatabaseSync ?? lib.Database)(shop)
made.exec("CREATE TABLE books (id INTEGER, title TEXT, price REAL, cover BLOB); INSERT INTO books VALUES (1, 'Njála', 9.5, x'0102'), (9007199254740993, 'Egla', NULL, NULL); CREATE VIEW cheap AS SELECT * FROM books WHERE price < 10; CREATE TABLE many (n INTEGER); WITH RECURSIVE c(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM c WHERE n < 12000) INSERT INTO many SELECT n FROM c")
made.close()

const db = await openFile(shop)
assert.deepEqual((await db.listTables()).map((t) => t.name), ['books', 'cheap', 'many'])
assert.deepEqual((await db.describeTable('books')).map((c) => c.type), ['INTEGER', 'TEXT', 'REAL', 'BLOB'])
const books = await db.runQuery('SELECT * FROM books')
assert.deepEqual([books.rows[0].title, books.rows[0].cover, books.rows[1].id], ['Njála', '2 bytes', 9007199254740993n])
assert.deepEqual((await db.runQuery('SELECT * FROM books WHERE id = 5')).columns, ['id', 'title', 'price', 'cover'], 'no rows still has columns')
const many = await db.runQuery('SELECT * FROM many')
assert.deepEqual([many.rows.length, many.more], [10000, true])
await refuses(shop, db, ['DELETE FROM books', 'DROP TABLE books', `VACUUM INTO '${at('copy.db')}'`, `-- a\n/* b */ VACUUM INTO '${at('copy.db')}'`, `ATTACH '${at('new.db')}' AS n`, 'SELECT 1; DELETE FROM books'])
db.close()

assert.deepEqual(cli(shop, '--query', 'SELECT id, title FROM books'), { code: 0, out: 'id\ttitle\n1\tNjála\n9007199254740993\tEgla\n', err: '' })
assert.equal(cli(shop, '--query', 'SELECT * FROM many').out.split('\n').length, 12002, '--query prints every row')
const refused = cli(shop, '--query', 'DELETE FROM books')
assert.deepEqual([refused.code, refused.out, refused.err], [1, '', 'kol-database: This file is open read only. --write allows changes\n'])
assert.equal(cli(shop, '--write', '--query', 'DELETE FROM books WHERE id = 1').code, 0)
assert.equal(cli(shop, '--query', 'SELECT count(*) AS n FROM books').out, 'n\n1\n')
const missing = cli(at('none.db'))
assert.deepEqual([missing.code, missing.err.trim().split('\n').length], [1, 1])
writeFileSync(at('note.txt'), 'hello')
assert.match(cli(at('note.txt')).err, /is not a SQLite, DuckDB, Parquet or CSV file/)
assert.match(cli('--query', 'SELECT name FROM boats LIMIT 1').out, /^name\nSula\n$/)

let duckdb = true
try { execFileSync('duckdb', ['--version'], { stdio: 'ignore' }) } catch { duckdb = false }
if (duckdb) {
  const make = (path, sql) => execFileSync('duckdb', [path, '-c', sql], { stdio: 'ignore' })
  const trips = at('trips 2024.parquet'), store = at('store.duckdb'), csv = at('log.csv')
  make(':memory:', `COPY (SELECT range + 9007199254740993 AS id, 'boat ' || range AS name, DATE '2024-01-01' + range::INT AS day FROM range(12000)) TO '${trips}'`)
  make(store, "CREATE TABLE a (id INTEGER, name VARCHAR); INSERT INTO a VALUES (1, 'copy'), (2, NULL)")
  writeFileSync(csv, 'day,n\n2024-01-01,3\n')

  const p = await openFile(trips)
  assert.deepEqual((await p.listTables()).map((t) => t.name), ['trips 2024'])
  const first = await p.runQuery('SELECT * FROM "trips 2024"')
  assert.deepEqual([first.columns, first.types, first.rows.length, first.more, first.rows[0].id], [['id', 'name', 'day'], ['BIGINT', 'VARCHAR', 'DATE'], 10000, true, 9007199254740993n])
  assert.equal((await p.runQuery('SELECT * FROM "trips 2024" WHERE id = 0')).columns.length, 3)
  await refuses(trips, p, [
    'DELETE FROM "trips 2024"', `COPY (SELECT 1) TO '${trips}'`, `COPY (SELECT 1) TO '${trips}' (USE_TMP_FILE false)`, `SELECT 1; COPY (SELECT 1) TO '${trips}' (USE_TMP_FILE false)`,
    `EXPLAIN ANALYZE COPY (SELECT 1) TO '${trips}' (USE_TMP_FILE false)`, `SELECT $$ ' $$; COPY (SELECT 1) TO '${trips}' (USE_TMP_FILE false); -- '`, `SELECT E'\\''; COPY (SELECT 1) TO '${trips}' (USE_TMP_FILE false); --'`,
    `.shell touch ${at('ran')}`, `  \n.shell touch ${at('ran')}`, `SELECT * FROM read_csv('${csv}')`, `ATTACH '${at('new.duckdb')}'`, 'SELECT nope FROM "trips 2024"',
  ])

  const d = await openFile(store)
  assert.equal((await d.runQuery("SELECT * FROM a WHERE name = 'copy'")).rows.length, 1, 'copy in a string is only a word')
  await refuses(store, d, ['DELETE FROM a', `COPY a TO '${at('a.csv')}'`, `.shell touch ${at('ran')}`, `EXPORT DATABASE '${at('out')}'`])
  assert.equal(cli(store, '--write', '--query', 'SELECT 1; INSERT INTO a VALUES (3, NULL)').code, 0)
  assert.equal(cli(store, '--query', 'SELECT count(*) AS n FROM a').out, 'n\n3\n', 'a change runs once')
  assert.equal(cli(csv, '--query', 'SELECT * FROM log').out, 'day\tn\n2024-01-01\t3\n')
  const bare = spawnSync(process.execPath, [bin, trips], { encoding: 'utf8', env: { ...process.env, PATH: '' } })
  assert.deepEqual([bare.status, /needs the duckdb command/.test(bare.stderr)], [1, true])
}
console.log(`open: ok${duckdb ? '' : ', duckdb is not installed, so its files were not tested'}`)
