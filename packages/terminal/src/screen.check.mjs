import assert from 'node:assert/strict'
import { C, cellsOf, fit, parseFrame, screen } from './screen.js'
import { keyOfEvent, keysOf } from './keys.js'

assert.deepEqual(cellsOf('a\x1b[2Jb'), ['a', ' ', '[', '2', 'J', 'b'], 'an escape in a value is a space')
assert.deepEqual(cellsOf('日a'), ['日', '', 'a'])
assert.equal(cellsOf('e\u0301x').length, 2)
assert.equal(fit('Husavik', 5), 'Husa…')
assert.equal(fit('12', 5, true), '   12')
assert.equal(cellsOf(fit('日日日', 4)).length, 4)

const s = screen(20, 4)
s.box(0, 0, 4, 20, 'one', { corners: 'round', line: C.b })
s.put(1, 2, 'lit   ', C.lit)
s.put(2, 2, 'far too long for this box', '', 16)
const cells = parseFrame(s.toString())
assert.equal(cells.length, 4)
assert.ok(cells.every((r) => r.length <= 20))
assert.equal(cells[0][0].ch + cells[0][0].fg, '╭blue')
assert.ok(cells[1][5].lit && cells[1][7].lit && !cells[1][8].lit)
assert.equal(cells[2][19].ch, '│')

assert.deepEqual(keysOf('\x1b[A\x1bOB\x1b[1;5Cq\r\x7f\x13\x1b'), ['up', 'down', 'ctrl+right', 'q', 'enter', 'backspace', 'ctrl+s', 'esc'])
assert.deepEqual(keysOf('\x1b[Z\x1bz\0\x1dþ\x1b[5~\x1bOP'), ['shift+tab', 'alt+z', 'ctrl+space', 'ctrl+]', 'þ', 'pageup', 'f1'])
assert.deepEqual(keysOf('\x1b[200~a\r\nb\x1b[201~'), ['a', 'enter', 'b'])
const press = (key, more) => keyOfEvent({ key, code: '', ...more })
assert.deepEqual([press('ArrowUp'), press('q'), press('S', { ctrlKey: true }), press('Tab', { shiftKey: true }), press('Enter', { metaKey: true }), press('c', { metaKey: true }), press('Shift')], ['up', 'q', 'ctrl+s', 'shift+tab', 'ctrl+enter', null, null])
console.log('screen: ok')
