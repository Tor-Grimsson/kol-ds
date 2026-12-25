import assert from 'node:assert/strict'
import { createShell } from '../core/shell.js'
import { createFs, homeProvider } from '../core/fs.js'
import { createHistory } from '../core/history.js'
import { KEYMAP, keyRows } from '../core/keymap.js'
import { makeBuiltins } from './builtins.js'
import { THEMES } from '../themes.js'

const m = new Map(); const store = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }
const fs = createFs({ home: homeProvider(store) })
const history = createHistory(store, 'h')
let al = {}
const builtins = makeBuiltins({ fs, history, aliases: () => al, saveAliases: (a) => { al = a }, keymap: () => KEYMAP })
const host = { hello: Object.assign(() => 0, { help: { line: 'say hello', usage: 'hello' } }) }
const shell = createShell({ programs: { ...builtins, ...host }, fs, aliases: () => al })
let theme = 'kol'
const run = async (line) => {
  const out = []
  const io = { out: (l) => out.push(typeof l === 'string' ? l : l.text), err: (l) => out.push(`ERR ${l}`), signal: new AbortController().signal, fs, env: { cwd: '/home/guest', theme }, shell, setTheme: (t) => { theme = t }, setDir: () => {}, edit: async () => null }
  const code = await shell.exec(line, io)
  return { code, out }
}

const help = await run('help')
const listed = help.out.slice(1).map((l) => l.trim().split(/\s+/)[0])
for (const n of shell.names()) if (!builtins[n]?.help?.hidden) assert.ok(listed.includes(n), `help lists ${n}`)
assert.ok(help.out.some((l) => /hello\s+say hello/.test(l)), 'the host program with its line')
const grep = await run('help grep')
assert.equal(grep.out[0], 'grep [-ivc] <pattern> [file]')
const keys = (await run('keys')).out.join('\n')
for (const [label] of keyRows(KEYMAP)) assert.ok(keys.includes(label), `keys lists ${label}`)
assert.equal((await run('theme')).out.length, THEMES.length + 1)
await run('theme tui'); assert.equal(theme, 'tui')
assert.equal((await run('theme nope')).code, 1)
await run('echo hi > a.md'); assert.deepEqual((await run('cat a.md')).out, ['hi'])
await run('cp a.md b.md'); assert.deepEqual((await run('cat b.md')).out, ['hi'])
{
  const out = []
  const io = { out: (l) => out.push(l), err: (l) => out.push(`ERR ${l}`), signal: new AbortController().signal, fs, env: { cwd: '/home/guest' }, shell, edit: async ({ text }) => `${text}edited\n` }
  await shell.exec('edit a.md', io)
  assert.deepEqual((await run('cat a.md')).out, ['hi', 'edited'])
}
console.log(`builtins ok: help lists ${listed.length}, keys lists ${keyRows(KEYMAP).length}, ${THEMES.length} themes`)
