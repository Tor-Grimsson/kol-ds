import assert from 'node:assert/strict'
import { C, parseFrame, screen } from '@kolkrabbi/kol-terminal/screen'
import { bar, calendar, heat, line, map, niceMax, plot, trend } from './charts.js'

const text = (s) => parseFrame(s.toString()).map((r) => r.map((c) => c.ch).join(''))
const bits = (rows) => rows.map((r) => [...r].map((b) => String.fromCodePoint(0x2800 + b)).join(''))

assert.deepEqual([0, 1, 3, 7, 49, 120, 2000].map(niceMax), [4, 1, 4, 10, 50, 200, 2000])
assert.deepEqual(bits(line([0, 0], 4, 2, 1)), ['⣀⣀'])
assert.deepEqual(bits(line([4, 4], 4, 2, 1)), ['⠉⠉'])
assert.notDeepEqual(bits(line([1, 3, 2], 4, 6, 2)), bits(line([1, 3, 2], 4, 6, 2, { dashed: true })), 'the line behind differs with no colour')
assert.equal(trend([0, 1, 2, 4], 4), '▁▃▅█')
assert.equal(trend([0, 0], 4), '▁▁▁▁')
assert.equal(trend([], 4), '')
assert.equal([...trend(Array(100).fill(3), 7)].length, 7)
assert.equal(bar(1, 4), '████')
assert.equal(bar(0.0001, 4), '▏')
assert.equal(bar(0, 4), '')

const week = Array.from({ length: 7 }, (_, d) => Array.from({ length: 24 }, (_, h) => (d === 0 && h === 7 ? 18 : h % 3 ? 0 : 1)))
let s = screen(60, 8)
heat(s, { y: 0, x: 0, h: 8, w: 60 }, week)
assert.equal(text(s)[0].slice(4 + 7 * 2, 4 + 8 * 2), '██', 'Monday at seven')
const NOW = Date.UTC(2026, 11, 28, 5)
s = screen(60, 8)
calendar(s, { y: 0, x: 0, h: 8, w: 60 }, { '2026-12-28': 6 }, NOW)
assert.equal(text(s)[1][4 + 52], '█', 'today is the last Monday')
s = screen(120, 28)
map(s, { y: 0, x: 0, h: 28, w: 120 }, { US: 200, SG: 15 })
const seen = parseFrame(s.toString()).flat().filter((c) => c.fg === 'blue')
assert.ok(seen.length > 80 && seen.some((c) => c.ch === '⣿'), 'the States as land, Singapore as a cell')

const now = Array.from({ length: 28 }, (_, i) => (i * 7) % 50)
const PAD = 3
for (let w = 20; w <= 200; w += 3) for (const h of [3, 8, 14, 30]) {
  const at = { y: PAD, x: PAD, h, w }
  const ticks = now.map((_, i) => `${i + 1} Dec`)
  const draws = {
    plot: (t) => plot(t, at, { now, before: [...now].reverse(), ticks, cursor: 27 }), fill: (t) => plot(t, at, { now, ticks }), one: (t) => plot(t, at, { now: [3], ticks: ['1 Dec'], cursor: 0 }),
    heat: (t) => heat(t, at, week), calendar: (t) => calendar(t, at, { '2026-12-28': 6, '2026-01-01': 1 }, NOW), map: (t) => map(t, at, { US: 1, SG: 1, IS: 1, FJ: 1, NZ: 1 }),
  }
  for (const [name, draw] of Object.entries(draws)) {
    const t = screen(w + PAD * 2, h + PAD * 2)
    draw(t)
    text(t).forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== ' ') assert.ok(r >= PAD && r < PAD + h && c >= PAD && c < PAD + w, `${name} at ${w} by ${h} draws outside its box, row ${r} column ${c}`) }))
  }
}
assert.equal(C.dim, '90')
console.log('charts: ok')
