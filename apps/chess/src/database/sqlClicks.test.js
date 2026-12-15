import { test } from 'node:test'
import assert from 'node:assert/strict'
import { addFilter, groupBy, literal, orderBy, sortBy, sortOf } from './sqlClicks.js'

const BASE = ['color', 'result', 'opponent', 'played_at']

test('a value adds WHERE, then AND', () => {
  const one = addFilter('SELECT * FROM games LIMIT 10', 'result', 'win', 'VARCHAR', BASE)
  assert.equal(one, "SELECT * FROM games\nWHERE result = 'win'\nLIMIT 10")
  const two = addFilter(one, 'color', 'white', 'VARCHAR', BASE)
  assert.equal(two, "SELECT * FROM games\nWHERE result = 'win'\n  AND color = 'white'\nLIMIT 10")
})

test('a value outside the table wraps the query', () => {
  const sql = 'SELECT color, count(*) AS games FROM games GROUP BY color'
  assert.equal(addFilter(sql, 'games', 5n, 'BIGINT', BASE), `SELECT *\nFROM (\n  ${sql}\n) AS q\nWHERE games = 5`)
})

test('OR is kept apart from the new condition', () => {
  assert.match(addFilter("SELECT * FROM games WHERE color = 'white' OR color = 'black'", 'result', 'win', '', BASE), /WHERE \(color = 'white' OR color = 'black'\)\n {2}AND result = 'win'/)
})

test('a header sorts, then flips', () => {
  const asc = sortBy('SELECT * FROM games LIMIT 10', 'opponent')
  assert.equal(asc, 'SELECT * FROM games\nORDER BY opponent\nLIMIT 10')
  assert.deepEqual(sortOf(asc), { column: 'opponent', dir: 'asc' })
  const desc = sortBy(asc, 'opponent')
  assert.equal(desc, 'SELECT * FROM games\nORDER BY opponent DESC\nLIMIT 10')
  assert.equal(sortBy(desc, 'opponent'), 'SELECT * FROM games\nORDER BY opponent\nLIMIT 10')
})

test('a facet groups, keeping the filter', () => {
  const sql = "SELECT * FROM games\nWHERE result = 'win'\nLIMIT 10"
  assert.equal(groupBy(sql, 'color', BASE), "SELECT color, count(*) AS n\nFROM games\nWHERE result = 'win'\nGROUP BY color\nORDER BY n DESC")
})

test('keywords inside strings and brackets are not clauses', () => {
  const sql = "SELECT count(*) FILTER (WHERE result = 'win') AS w FROM games WHERE opponent = 'ORDER BY'"
  assert.equal(sortBy(sql, 'w'), `${sql}\nORDER BY w`)
})

test('literals', () => {
  assert.equal(literal("O'Brien"), "'O''Brien'")
  assert.equal(literal(true), 'true')
  assert.equal(literal(0, 'TIMESTAMP'), "TIMESTAMP '1970-01-01 00:00:00.000'")
})

test('orderBy sets the direction it is given', () => {
  assert.equal(orderBy('SELECT * FROM games LIMIT 5', 'opponent', 'desc'), 'SELECT * FROM games\nORDER BY opponent DESC\nLIMIT 5')
  assert.equal(orderBy('SELECT * FROM games ORDER BY result DESC', 'opponent'), 'SELECT * FROM games ORDER BY opponent')
})
