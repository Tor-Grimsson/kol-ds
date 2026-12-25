import assert from 'node:assert/strict'
import { parseAnsi, cropRuns, plainOf, xterm256, PALETTE } from './ansi.js'
import { splitFrames, DEFAULT_FPS } from './frames.js'
import { ART_MOUNT } from './samples.js'
import { figlet, img } from './programs.js'

const ESC = '\x1b['
const known = `${ESC}31mred${ESC}0m plain ${ESC}1;34mbold blue${ESC}0m\n${ESC}38;5;196mx${ESC}38;2;1;2;3my${ESC}48;5;232mz${ESC}49m${ESC}97;41mw${ESC}0m${ESC}2Jgone?\x1aSAUCE`
const runs = parseAnsi(known)
assert.deepEqual(runs, [
  [{ text: 'red', fg: '#aa0000', bg: null, bold: false }, { text: ' plain ', fg: null, bg: null, bold: false }, { text: 'bold blue', fg: '#5555ff', bg: null, bold: true }],
  [{ text: 'x', fg: '#ff0000', bg: null, bold: false }, { text: 'y', fg: '#010203', bg: null, bold: false },
    { text: 'z', fg: '#010203', bg: '#080808', bold: false }, { text: 'w', fg: '#ffffff', bg: '#aa0000', bold: false },
    { text: 'gone?', fg: null, bg: null, bold: false }],
])
assert.equal(xterm256(16), '#000000'); assert.equal(xterm256(231), '#ffffff'); assert.equal(xterm256(9), PALETTE[9])
assert.deepEqual(plainOf(cropRuns(runs, 6)), ['red pl', 'xyzwgo'])
console.log('ansi    ', runs.map((l) => l.map((r) => `${JSON.stringify(r.text)}${r.fg ? ' ' + r.fg : ''}${r.bg ? ' on ' + r.bg : ''}${r.bold ? ' bold' : ''}`).join(' | ')).join('\n         '))

const f = splitFrames('fps 12\nA1\nA2\n---\nB1\n\n---\n\n---\nC1')
assert.deepEqual(f, { fps: 12, frames: [['A1', 'A2'], ['B1'], ['C1']] })
assert.equal(splitFrames('only\n').fps, DEFAULT_FPS)
const squid = splitFrames(await ART_MOUNT.read('squid.txt'))
assert.equal(squid.frames.length, 12)
console.log('frames  ', `fps ${f.fps}, ${f.frames.length} frames; squid.txt fps ${squid.fps}, ${squid.frames.length} frames`)

const files = ART_MOUNT.list('').map((e) => e.name)
assert.deepEqual(files, ['kolkrabbi.ans', 'testcard.ans', 'aurora.ans', 'squid.txt', 'octopus.txt'])
for (const name of files.filter((n) => n.endsWith('.ans'))) assert.ok(parseAnsi(ART_MOUNT.read(name)).length > 4)
assert.throws(() => ART_MOUNT.read('nope'))
console.log('mount   ', files.join(', '))

const run = async (prog, argv, env = {}) => {
  const out = [], err = []
  const code = await prog(argv, { out: (l) => out.push(l), err: (l) => err.push(l), env, signal: new AbortController().signal })
  return { code, out, err }
}
const list = await run(figlet, ['figlet', '-l'])
assert.equal(list.code, 0); assert.ok(list.out.includes('ANSI Shadow (default)')); assert.ok(list.out.includes('Standard'))
console.log('figlet -l', list.out.join(', '))
const std = await run(figlet, ['figlet', '-f', 'standard', 'KOL'], { cols: 80 })
assert.equal(std.code, 0)
assert.deepEqual(std.out, ['  _  _____  _', ' | |/ / _ \\| |', " | ' / | | | |", ' | . \\ |_| | |___', ' |_|\\_\\___/|_____|'])
console.log('figlet -f standard KOL\n' + std.out.join('\n'))
const narrow = await run(figlet, ['figlet', 'KOLKRABBI'], { cols: 30 })
assert.ok(narrow.out.every((l) => [...l].length <= 30))
console.log('figlet KOLKRABBI at 30 cols:', narrow.out.length, 'lines, widest', Math.max(...narrow.out.map((l) => [...l].length)))
assert.equal((await run(figlet, ['figlet', '-f', 'nope', 'x'])).code, 1)

for (const p of [figlet, img]) assert.ok(p.help.line.length <= 70 && p.help.usage)
assert.equal((await run(img, ['img', 'x.png'])).err[0], 'img: needs a browser')
console.log('help    ', `figlet: ${figlet.help.line}; img: ${img.help.line}`)
console.log('art.check: all good')
