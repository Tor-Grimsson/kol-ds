import assert from 'node:assert/strict'
import { gridOf } from '@kolkrabbi/kol-database/core'
import { adapter, groups } from '@kolkrabbi/kol-database/sample'
import { parseFrame } from '@kolkrabbi/kol-terminal/screen'
import { KEYS, database } from './program.js'

const soon = () => new Promise((r) => setTimeout(r, 2))
const open = async (cols = 120, rows = 32) => {
  let frame = '', code = null
  const app = database({ adapter, groups }).start({ cols, rows, draw: (f) => { frame = f }, exit: (c) => { code = c; app.stop() } })
  await soon()
  const send = async (...keys) => { for (const k of keys) { app.key(k); await soon() } }
  const lines = () => parseFrame(frame).map((r) => r.map((c) => c.ch).join(''))
  return { app, send, lines, text: () => lines().join('\n'), cells: () => parseFrame(frame), code: () => code }
}
/** The result's rows on screen are the rows the web viewer's grid gives, in its order. */
const holds = async (at, sql, filter) => {
  const grid = gridOf(await adapter.runQuery(sql), { filter })
  const lines = at.lines(), top = lines.findIndex((l) => l.includes('[3] Result')), left = lines[top].indexOf('[3] Result') - 2
  const shown = lines.slice(top + 3).map((l) => l.slice(left)).filter((l) => /^ *\d+ /.test(l))
  assert.ok(grid.rows.length > 0 && shown.length === Math.min(grid.rows.length, lines.length - top - 5), `${sql}: ${shown.length} of ${grid.rows.length} rows`)
  shown.forEach((line, i) => {
    let from = 0
    for (const cell of grid.rows[i].cells.slice(0, 4)) {
      const found = line.indexOf(cell.text, from)
      assert.ok(found >= 0, `${sql} / ${filter}: row ${i + 1} holds ${cell.text}: ${line}`)
      from = found + cell.text.length
    }
  })
}

const at = await open()
await holds(at, 'SELECT * FROM boats')
await at.send('1', 'down', 'enter')
await holds(at, 'SELECT * FROM trips')
assert.match(at.text(), /48 rows/)

await at.send('n', ...'SELECT name, length FROM boats', 'esc')
await at.send('ctrl+r')
await holds(at, 'SELECT name, length FROM boats')
await at.send('right', 's')
await holds(at, 'SELECT name, length FROM boats ORDER BY length')
await at.send('s')
await holds(at, 'SELECT name, length FROM boats ORDER BY length DESC')
assert.match(at.text(), /length ↓/)
await at.send('/', ...'length:>12', 'enter')
await holds(at, 'SELECT name, length FROM boats ORDER BY length DESC', 'length:>12')
assert.match(at.text(), /5 of 8 rows/)
await at.send('home', 'enter')
assert.match(at.text(), /Row 1[\s\S]*Kolla/)
await at.send('esc', 'esc')
assert.match(at.text(), /8 rows/)

await at.send('n', ...'SELECT na')
assert.match(at.text(), /name +varchar/)
await at.send('enter', ...' FROM ')
assert.match(at.text(), /SELECT name FROM/)
await at.send('esc', 'esc', 'n')
at.app.paste('SELECT harbour,\nname FROM boats')
await at.send('ctrl+r')
await holds(at, 'SELECT harbour, name FROM boats')
await at.send('ctrl+s')
assert.match(at.text(), /saved/)
await at.send('esc', 'q', ...'some rows', 'enter')
await holds(at, "SELECT name, length FROM boats WHERE harbour = 'Husavik'")
await at.send('q')
assert.match(at.text(), /Saved queries/)
assert.match(at.text(), /History/)
await at.send('esc', 'n', ...'SELECT nope FROM boats', 'esc', 'ctrl+r')
assert.match(at.text(), /No column called "nope"/)
assert.ok(at.cells().flat().some((c) => c.fg === 'red'))
await at.send('f1')
for (const k of KEYS.filter((k) => k.about && k.scope === 'any')) assert.ok(at.text().includes(k.about), k.about)
await at.send('esc', 'ctrl+c')
assert.equal(at.code(), 0)

const clicked = await open()
const row = clicked.lines().findIndex((l) => l.includes('▸ trips'))
clicked.app.click(6, row)
await soon()
await holds(clicked, 'SELECT * FROM trips')

const steps = [[], ['1'], ['right'], ['enter'], ['2'], ['end', ' '], ['esc', 'esc', '3'], ['enter'], ['esc', '/', 'a'], ['enter', 'q', 'b'], ['esc', 'f1'], ['esc', 'x', 'x', 'x']]
let frames = 0
for (const [cols, rows] of [[40, 16], [40, 60], [60, 20], [89, 24], [90, 24], [120, 32], [200, 16], [200, 60]]) {
  const one = await open(cols, rows)
  for (const keys of steps) {
    await one.send(...keys)
    const cells = one.cells()
    assert.equal(cells.length, rows, `${cols}×${rows} after ${keys}`)
    for (const r of cells) assert.ok(r.length <= cols, `${cols}×${rows} after ${keys}: ${r.length} wide`)
    frames++
  }
  one.app.stop()
}
console.log(`program: ok, ${frames} frames measured`)
