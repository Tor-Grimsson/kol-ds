import assert from 'node:assert/strict'
import { tokenize, parseLine, wordAt } from './parse.js'
import { createShell } from './shell.js'
import { createFs, homeProvider, resolve, MAX_FILE } from './fs.js'
import { createHistory, complete } from './history.js'

const memory = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) } }

assert.deepEqual(tokenize('echo "a b" c').map((t) => t.word), ['a b', 'c'].length ? ['echo', 'a b', 'c'] : [])
assert.deepEqual(parseLine('ls work | grep 2024 && echo hi').map((c) => [c.op, c.pipeline.map((s) => s.argv)]),
  [[null, [['ls', 'work'], ['grep', '2024']]], ['&&', [['echo', 'hi']]]])
assert.deepEqual(parseLine('echo "x y" > notes/a.md')[0].pipeline[0].out, { path: 'notes/a.md', append: false })
assert.deepEqual(parseLine('echo x >> a.md')[0].pipeline[0].out, { path: 'a.md', append: true })
assert.equal(parseLine('go("work")')[0].pipeline[0].raw, 'go("work")')
assert.equal(parseLine('ls work | wc -l')[0].pipeline[0].raw, 'ls work')
assert.deepEqual(wordAt('ls wo', 5), { word: 'wo', start: 3, first: false })
assert.deepEqual(wordAt('ls | gr', 7), { word: 'gr', start: 5, first: true })

assert.equal(resolve('../site/work', '/home/notes'), '/home/site/work')
assert.equal(resolve('', '/x'), '/x')
assert.equal(resolve('~'), '/home/guest')
assert.equal(resolve('/site/work/', '/home'), '/site/work')
assert.equal(resolve('~/a.md', '/site'), '/home/guest/a.md')
const store = memory()
const fs = createFs({ home: homeProvider(store), site: { about: 'the site', list: () => [{ name: 'work', dir: true }], read: () => 'x' } })
await fs.write('notes/a.md', 'one\n', { env: { cwd: '/home/guest' } })
await fs.write('notes/a.md', 'two\n', { append: true, env: { cwd: '/home/guest' } })
assert.equal(await fs.read('~/notes/a.md'), 'one\ntwo\n')
assert.deepEqual((await fs.list('~')).map((e) => [e.name, e.dir]), [['notes', true]])
assert.deepEqual((await fs.list('/home')).map((e) => e.name), ['guest'])
assert.deepEqual((await fs.list('/')).map((e) => e.name), ['home', 'site'])
await assert.rejects(fs.write('/site/x', 'y'), /read only/)
await assert.rejects(fs.write('~/big.txt', 'x'.repeat(MAX_FILE + 1)), /1 MB/)
await fs.remove('~/notes/a.md')
assert.equal(await fs.read('~/.trash/a.md'), 'one\ntwo\n')
assert.equal(await fs.isDir('~/.trash'), true)

const lines = []
const programs = { ls: (_, io) => { ['monitor 2026', 'flik 2024', 'canalix 2024'].forEach((l) => io.out(l)); return 0 },
  cat: async ([, p], io) => { (await io.fs.read(p, { env: io.env })).replace(/\n$/, '').split('\n').forEach((l) => io.out(l)); return 0 } }
const sh = createShell({ programs, fs })
const io = () => { lines.length = 0; return { out: (l) => lines.push(l), err: (l) => lines.push(`!${l}`), signal: new AbortController().signal, fs, env: { cwd: '/home/guest' } } }
await sh.exec('ls | grep 2024 | wc -l', io()); assert.deepEqual(lines, ['2'])
await sh.exec('ls | sort | head -n 1', io()); assert.deepEqual(lines, ['canalix 2024'])
await sh.exec('false && echo no; echo yes', io()); assert.deepEqual(lines, ['yes'])
await sh.exec('false || echo fallback', io()); assert.deepEqual(lines, ['fallback'])
await sh.exec('ls | grep 2024 > picks.txt && cat picks.txt', io()); assert.deepEqual(lines, ['flik 2024', 'canalix 2024'])
await sh.exec('echo "a b" >> picks.txt && cat picks.txt | tail -1', io()); assert.deepEqual(lines, ['a b'])
assert.equal(await sh.exec('nope', io()), 127)
assert.equal(lines[0], '!zsh: command not found: nope')

const ctl = new AbortController()
const t0 = Date.now()
setTimeout(() => ctl.abort(), 30)
const code = await sh.exec('sleep 5 && echo never', { ...io(), signal: ctl.signal })
assert.equal(code, 130)
assert.ok(Date.now() - t0 < 130, `stopped after ${Date.now() - t0} ms`)
assert.deepEqual(lines, ['!^C'])

const hs = memory()
const h = createHistory(hs)
h.push('ls work'); h.push('login hunter2'); h.push('secret', { secret: true }); h.push('ls work'); h.push('open flik')
assert.deepEqual(createHistory(hs).list(), ['open flik', 'ls work'])
assert.equal(h.search('work'), 1)
assert.ok(!hs.getItem('kol-cli-history').includes('hunter2'))

assert.deepEqual(complete('mo', ['monitor', 'motion-1', 'flik']), { common: 'mo', hits: ['monitor', 'motion-1'] })
assert.deepEqual(complete('fl', ['monitor', 'flik']), { common: 'flik', hits: ['flik'] })

const al = createShell({ programs, fs, aliases: () => ({ y: 'ls | grep 2024', loop: 'loop' }) })
await al.exec('y | wc -l', io()); assert.deepEqual(lines, ['2'])
assert.equal(await al.exec('loop', io()), 127)

import { readdirSync, readFileSync } from 'node:fs'
const here = new URL('.', import.meta.url)
for (const f of readdirSync(here).filter((n) => n.endsWith('.js'))) {
  const outside = [...readFileSync(new URL(f, here), 'utf8').matchAll(/from '([^']+)'/g)].map((m) => m[1]).filter((m) => !m.startsWith('./'))
  assert.deepEqual(outside, [], `${f} imports ${outside}`)
}

import { KEYMAP, keyFor, keyRows } from './keymap.js'
const key = (code, mods = {}) => ({ code, key: '', altKey: false, ctrlKey: false, metaKey: false, shiftKey: false, ...mods })
assert.equal(keyFor(key('KeyL', { altKey: true }), 'global').id, 'toggle')
assert.equal(keyFor(key('KeyC', { ctrlKey: true, shiftKey: true }), 'prompt'), undefined)
const extra = [...KEYMAP, { id: 'theme', scope: 'global', alt: true, code: 'KeyT', label: 'Alt+T', about: 'the theme' }]
assert.equal(keyFor(key('KeyT', { altKey: true }), 'global'), undefined)
assert.equal(keyFor(key('KeyT', { altKey: true }), 'global', extra).id, 'theme')
assert.deepEqual(keyRows(extra).at(-1), ['Alt+T', 'the theme'])

console.log('shell core: ok')
