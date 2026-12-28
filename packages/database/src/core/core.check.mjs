import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import {
  KEYMAP, NO_TABS, activeTab, cellOf, cellText, closeTab, completionsOf, createKept, entryTab, gridOf, keepFilter, keyFor, keyRows, keySections, kindOf, matchRows,
  moveCell, opensList, openTab, orderBy, patchTab, queryTab, sortBy, sortOf, tableSql, tableTab, createSession,
} from './index.js'

const asc = sortBy('SELECT * FROM books LIMIT 10', 'title')
assert.equal(asc, 'SELECT * FROM books\nORDER BY title\nLIMIT 10')
assert.deepEqual(sortOf(asc), { column: 'title', dir: 'asc' })
assert.equal(sortBy(asc, 'title'), 'SELECT * FROM books\nORDER BY title DESC\nLIMIT 10')
const filtered = "SELECT count(*) FILTER (WHERE a = 'x') AS w FROM books WHERE b = 'ORDER BY'"
assert.equal(orderBy(filtered, 'w'), `${filtered}\nORDER BY w`)
assert.deepEqual(sortOf(orderBy('SELECT 1', 'count_star()', 'desc')), { column: 'count_star()', dir: 'desc' })
assert.equal(tableSql({ name: 'my table', schema: 'main' }, true), 'SELECT * FROM main."my table"')

assert.deepEqual(['BIGINT', 'VARCHAR', 'TIMESTAMP', 'BOOLEAN', 'STRUCT'].map(kindOf), ['number', 'text', 'time', 'boolean', 'other'])
assert.equal(cellText(null), '∅')
assert.equal(cellText(0, 'TIMESTAMP'), '1970-01-01 00:00')
assert.equal(cellText(12n, 'BIGINT'), '12')
assert.deepEqual(cellOf('https://example.com/a/b-c', { name: 'link', type: 'VARCHAR' }), { text: 'b-c', href: 'https://example.com/a/b-c' })
assert.deepEqual(cellOf('x', { name: 'n', type: '' }, () => 'mine'), { text: 'mine' })

const result = { columns: ['id', 'name', 'id'], types: ['BIGINT', 'VARCHAR', 'BIGINT'], rows: Array.from({ length: 300 }, (_, i) => ({ id: i, name: i % 2 ? 'odd' : 'even' })) }
const grid = gridOf(result)
assert.deepEqual([grid.columns.length, grid.rows.length, grid.total, grid.matched], [2, 200, 300, 300])
assert.equal(gridOf(result, { filter: 'odd' }).matched, 150)

const played = {
  columns: ['eco', 'opponent_rating', 'played_at', 'count_star()', 'COUNT_STAR', 'before'],
  types: ['VARCHAR', 'INTEGER', 'TIMESTAMP', 'BIGINT', 'BIGINT', 'VARCHAR'],
  rows: [
    ['https://example.com/openings/Kings-Gambit-2.exd5', 1750, '2025-12-31 23:00', 1n, 0n, 'a'],
    ['https://example.com/openings/Sicilian-Defense', 1800, '2026-09-01 14:00', 2n, 0n, 'b'],
    ['https://example.com/openings/Kings-Gambit', 1850, '2026-09-02 08:00', 3n, 0n, 'c'],
    [null, 2000, null, 4n, 0n, 'sicilian defense'],
    ['https://example.com/openings/French-Defense', null, '2027-01-01 00:00', 12n, 0n, 'e'],
  ].map(([eco, opponent_rating, played_at, n, m, before]) => ({ eco, opponent_rating, played_at, 'count_star()': n, COUNT_STAR: m, before })),
}
const draw = (value) => (typeof value === 'string' && value.includes('/openings/') ? value.split('/').pop().replace(/-/g, ' ') : undefined)
const kept5 = (filter) => gridOf(played, { filter, draw }).rows.map((r) => played.rows.indexOf(r.raw))
assert.deepEqual(gridOf(played).columns.map((c) => c.prefix), ['eco', 'opponent_rating', 'played_at', 'count_star', 'count_star_2', 'before_2'])
for (const [filter, rows] of [
  ['sicilian defense', [1, 3]], ['SICILIAN', [1, 3]], ['nothing:here', []], ['-sicilian', []],
  ['eco:Kings-Gambit', [0, 2]], ['eco:"kings gambit"', [0, 2]], ['ECO:sicilian', [1]], ['-eco:defense', [0, 2, 3]], ['eco:french eco:sicilian', [1, 4]],
  ['opponent_rating:>1800', [2, 3]], ['opponent_rating:>=1800', [1, 2, 3]], ['opponent_rating:<1800', [0]], ['opponent_rating:<=1800', [0, 1]],
  ['opponent_rating:1800..2000', [1, 2, 3]], ['opponent_rating:1800', [1]], ['opponent_rating:180', []], ['count_star:>3', [3, 4]], ['count_star:2', [1]],
  ['played_at:>2026-09-01', [2, 4]], ['played_at:<=2026-09-01', [0, 1]], ['played_at:2026', [1, 2]], ['played_at:2025..2026', [0, 1, 2]],
  ['eco:gambit opponent_rating:>1800', [2]], ['opponent_rating:>1700 defense', [1, 3]], ['eco:', [0, 1, 2, 3, 4]], ['eco: sicilian', [1, 3]],
]) assert.deepEqual(kept5(filter), rows, filter)
assert.deepEqual(moveCell({ row: 0, col: 0 }, 'ArrowUp', { rows: 3, cols: 2 }), { row: 0, col: 0 })
assert.deepEqual(moveCell({ row: 0, col: 0 }, 'End', { rows: 3, cols: 2 }), { row: 0, col: 1 })
assert.equal(moveCell({ row: 0, col: 0 }, 'x', { rows: 3, cols: 2 }), null)

const group = { id: 'ready', items: [{ title: 'One', sql: 'SELECT 1' }] }
let tabs = openTab(NO_TABS, tableTab({ name: 'books' }))
tabs = openTab(tabs, queryTab(1))
tabs = openTab(tabs, tableTab({ name: 'books' }))
assert.deepEqual([tabs.list.length, activeTab(tabs).label], [2, 'books'])
tabs = openTab(tabs, entryTab(group.items[0], group))
assert.deepEqual([tabs.at, activeTab(tabs).text, activeTab(tabs).auto], ['entry:ready:One', 'SELECT 1', true])
assert.deepEqual(tabs.list.map((t) => t.label), ['books', 'Query 1', 'One'])
assert.equal(closeTab(tabs, tabs.at).at, 'query:1')

const typed = (list, words) => keepFilter(patchTab(list, 'query:1', { filter: words }), 'query:1')
let filtering = openTab(NO_TABS, queryTab(1))
for (const words of ['a', 'b', ' a ', '', 'c', 'd', 'e', 'f']) filtering = typed(filtering, words)
assert.deepEqual(activeTab(filtering).filters, ['f', 'e', 'd', 'c', 'a'], 'the last five, each once')

const map = new Map()
const kept = createKept({ getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) }, 'k', 2)
kept.write(['a', 'b', 'c'])
assert.deepEqual(kept.read(), ['a', 'b'])

assert.deepEqual(completionsOf([{ name: 'books', columns: [{ name: 'id', type: 'BIGINT' }] }]).slice(0, 2).map((o) => [o.label, o.detail]), [['id', 'bigint'], ['books', 'table']])
assert.deepEqual(['SELECT ', 'SELECT a, ', 'SELECT a,', 'a FROM ', 'GROUP BY ', 'where '].map(opensList), Array(6).fill(true))
assert.deepEqual(['SELECT', 'SELECT a ', '', 'basefrom '].map(opensList), Array(4).fill(false))
assert.deepEqual(matchRows([{ label: 'a title' }, { label: 'title' }, { label: 'x' }], 'title').map((r) => r.label), ['title', 'a title'])
const press = (key, mods) => ({ key, altKey: false, metaKey: false, ctrlKey: false, ...mods })
assert.equal(keyFor(press('F1'), 'any').id, 'help')
assert.equal(keyFor(press('k', { metaKey: true }), 'page'), undefined)
assert.equal(keyFor(press('q'), 'page').id, 'search')
assert.equal(keyFor(press('q'), 'editor'), undefined)
assert.equal(keySections().flatMap((s) => s.items).length, KEYMAP.length)
assert.equal(keyFor(press('/'), 'editor'), undefined)
assert.equal(keyFor(press('/'), 'grid').id, 'filter')
assert.ok(keyRows('grid').some(([, about]) => about === 'Peek row') && !keyRows('editor').some(([, about]) => about === 'Peek row'))

const waits = []
const shop = {
  name: 'test',
  listTables: async () => [{ name: 'books', schema: 'main' }, { name: 'authors', schema: 'main' }],
  describeTable: async () => [{ name: 'id', type: 'BIGINT' }],
  runQuery: (sql) => new Promise((resolve, reject) => waits.push({ sql, answer: (id) => resolve({ columns: ['id'], types: ['BIGINT'], rows: [{ id }], ms: 1 }), fail: (m) => reject(new Error(m)) })),
}
const soon = () => new Promise((r) => setTimeout(r))
const memory = new Map()
const session = createSession({ adapter: shop, store: { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) } })
let heard = 0
session.subscribe(() => { heard += 1 })
session.boot()
await soon()
assert.deepEqual([session.state().status, session.tab().label, waits.length, session.tab().busy], ['ready', 'books', 1, true])
waits[0].answer(1)
await soon()
assert.deepEqual([session.tab().result.rows[0].id, session.tab().busy, session.state().history], [1, false, ['SELECT * FROM books']])
session.sort('id')
session.sort('id')
waits[2].answer('second')
await soon()
waits[1].answer('first, late')
await soon()
assert.deepEqual([session.tab().text, session.tab().result.rows[0].id], ['SELECT * FROM books\nORDER BY id DESC', 'second'])
session.save()
assert.ok(session.isSaved() && JSON.parse(memory.get('kol-database-saved')).length === 1)
session.unsave()
assert.ok(!session.isSaved())
session.openTable({ name: 'authors', schema: 'main' })
waits[3].fail('no such table')
await soon()
assert.deepEqual([session.tab().error, session.state().tabs.list.length], ['no such table', 2])
session.openKept('SELECT 9')
session.openKept('SELECT 9')
assert.equal(session.state().tabs.list.length, 3)
session.close(session.tab().id)
assert.deepEqual([session.tab().label, heard > 0], ['authors', true])

const here = new URL('.', import.meta.url)
for (const f of readdirSync(here).filter((n) => n.endsWith('.js'))) {
  for (const [, from] of readFileSync(new URL(f, here), 'utf8').matchAll(/from '([^']+)'/g)) assert.ok(from.startsWith('./') || from === '@kolkrabbi/kol-search', `${f} imports ${from}`)
}
console.log('core: ok')
