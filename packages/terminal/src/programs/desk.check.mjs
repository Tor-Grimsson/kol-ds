import assert from 'node:assert/strict'
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { createFs } from '../core/fs.js'
import { DESK, deskMount, render } from './desk.js'

const dot = `${homedir()}/.dotfiles`
const files = {}
const DASH = String.fromCharCode(0x2014)
if (existsSync(`${dot}/ref`)) {
  for (const k of ['ref', 'note']) for (const f of readdirSync(`${dot}/${k}`).filter((n) => n.endsWith('.md'))) files[`${k}/${f}`] = readFileSync(`${dot}/${k}/${f}`, 'utf8')
} else {
  files['ref/tmux.md'] = '# tmux ' + DASH + ' quick reference\n\n## bookmark\n\n| keys | does |\n|---|---|\n| pfx b | bookmark picker |\n\n## pane\n\nx\n'
  files['note/shell.md'] = '# shell ' + DASH + ' what it means\n\n## history\n\ntext\n'
}
const fs = createFs({ desk: deskMount(files) })
const run = async (prog, argv) => { const out = []; const code = await DESK[prog](argv, { out: (l) => out.push(l), err: (l) => out.push(`E:${l}`), fs, env: { cwd: '/' } }); return { code, out } }

const list = await run('ref', ['ref'])
assert.equal(list.code, 0)
assert.ok(list.out.some((l) => /^\s+tmux\s/.test(l)), 'ref lists tmux')
const bm = await run('ref', ['ref', 'tmux', 'bookmark'])
assert.equal(bm.code, 0)
assert.ok(bm.out.some((l) => l === '## bookmark'), 'the bookmark section')
assert.ok(!bm.out.some((l) => l === '## pane'), 'only the asked section')
assert.ok(bm.out.some((l) => l.startsWith('┌')), 'tables drawn')
const help = await run('ref', ['ref', 'tmux', '--help'])
assert.ok(help.out.includes('  bookmark'))
const notes = await run('note', ['note'])
assert.equal(notes.code, 0); assert.ok(notes.out.length > 1)
assert.deepEqual(render('| a | b |\n|---|---|\n|  |  |\n| 1 | 22 |'), ['┌───┬────┐', '│ a │ b  │', '├───┼────┤', '│ 1 │ 22 │', '└───┴────┘'])
console.log(`desk ok: ${Object.keys(files).length} cards, ref tmux bookmark ${bm.out.length} lines`)
