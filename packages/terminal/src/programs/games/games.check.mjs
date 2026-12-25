import assert from 'node:assert/strict'
import { LW, LH, empty, step } from './logic/life.js'
import { KINDS, TW, TH, cellsOf, bag, spawn, emptyWell, newTetris, turn, move, hardDrop, hold, settle, speedOf } from './logic/tetris.js'
import { MW, MH, MINES, newMines, reveal } from './logic/mines.js'
import { rot } from './logic/drop.js'

const sorted = (cells) => cells.map(([x, y]) => `${x},${y}`).sort().join(' ')

const g = empty(); g[5][4] = g[5][5] = g[5][6] = true
const g1 = step(g)
assert.equal(LW * LH, 48 * 22)
assert.deepEqual([g1[4][5], g1[5][5], g1[6][5], g1[5][4], g1[5][6]], [true, true, true, false, false])
assert.deepEqual(step(g1), g)
console.log('life: blinker flips and returns')

for (const t of KINDS) assert.equal(sorted(cellsOf(t, 4)), sorted(cellsOf(t, 0)), `${t} four turns`)
assert.equal(sorted(cellsOf('T', 1)), sorted([[1, 0], [1, 1], [1, 2], [2, 1]]))
assert.equal(sorted(cellsOf('I', 1)), sorted([[2, 0], [2, 1], [2, 2], [2, 3]]))
assert.equal(sorted(cellsOf('S', 1)), sorted([[1, 0], [1, 1], [2, 1], [2, 2]]))
const at = (t, extra = {}) => ({ ...newTetris(() => 0), p: { ...spawn(t), ...extra } })
assert.equal(turn(at('O')).p.r, 0)
assert.equal(turn(at('T')).p.r, 1)
const iLeft = { ...at('I', { r: 3, x: -1, y: 5 }) }
const kicked = turn(iLeft)
assert.equal(kicked.p.r, 0)
assert.ok(cellsOf('I', 0).every(([cx]) => kicked.p.x + cx >= 0), 'kicked inside the well')
assert.equal(move(at('T', { x: 0 }), -1).p.x, 0, 'the wall stops a move')
console.log('tetris: seven pieces turn in SRS, O stays, I kicks off the wall')

let s = newTetris()
const seen = [s.p.t]
for (let i = 0; i < 27; i++) { s = { ...hardDrop({ ...s, well: emptyWell() }), well: emptyWell() }; seen.push(s.p.t) }
for (let i = 0; i < 28; i += 7) assert.equal(seen.slice(i, i + 7).sort().join(''), KINDS.slice().sort().join(''), `bag ${i / 7}`)
assert.equal(bag().length, 7)
console.log(`tetris: 7-bag gave ${seen.slice(0, 14).join('')}... each piece once per seven`)

const fill = (rows) => { const w = emptyWell(); rows.forEach((y) => { for (let x = 0; x < TW; x++) if (x < 3 || x > 6) w[y][x] = 'Z' }); return w }
let one = { ...at('I', { x: 3 }), well: fill([TH - 1]) }
one = hardDrop(one)
assert.equal(one.lines, 1); assert.equal(one.score, 100)
assert.ok(one.well[TH - 1].every((c) => !c), 'the cleared row is gone')
const quad = () => { const w = emptyWell(); for (let y = TH - 4; y < TH; y++) for (let x = 1; x < TW; x++) w[y][x] = 'Z'; return w }
let four = hardDrop({ ...at('I', { r: 1, x: -2, y: 0 }), well: quad() })
assert.equal(four.lines, 4); assert.equal(four.score, 800)
four = hardDrop({ ...at('I', { r: 1, x: -2, y: 0 }), well: quad(), lines: 10, score: 0 })
assert.equal(four.score, 1600, 'level 2 doubles')
assert.ok(speedOf(1) === 1000 && speedOf(2) < speedOf(1) && speedOf(10) < speedOf(5))
console.log(`tetris: one line 100, four lines 800, at level 2 1600; speed ${speedOf(1)}ms, ${speedOf(5)}ms, ${speedOf(10)}ms`)

const h0 = newTetris()
const h1 = hold(h0)
assert.equal(h1.held, h0.p.t); assert.equal(hold(h1), h1, 'second hold waits for the next piece')
const h2 = hold(settle({ ...h1, p: { ...h1.p, y: 10 } }))
assert.equal(h2.p.t, h0.p.t, 'held piece comes back')
console.log('tetris: hold works once per piece')

const full = emptyWell().map((r, y) => (y < 2 ? r.map((_, x) => (x === 0 ? null : 'Z')) : r))
assert.equal(settle({ ...at('O', { y: 10 }), well: full }).over, true)
console.log('tetris: a blocked spawn ends the game')

const m = reveal(newMines(), 5, 5)
assert.equal(m.state, 'play'); assert.equal(m.mine.flat().filter(Boolean).length, MINES); assert.equal(m.mine[5][5], false)
assert.equal(MW * MH, 192)
assert.equal(sorted(rot([[0, 0], [1, 0]])), sorted([[0, 0], [0, 1]]))
console.log('mines: first open is never a mine; drop: pieces turn')
console.log('all game checks pass')
