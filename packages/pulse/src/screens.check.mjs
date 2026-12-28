import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { parseFrame } from '@kolkrabbi/kol-terminal/screen'
import { COLOURS, KEYS, METRICS, RANGES, VIEWS, pulse } from './program.js'
import { place, tint } from './frame.js'
import { changeOf } from './views.js'

const DAY = 86400000, NOW = Date.now(), START = Math.floor(NOW / DAY) * DAY - 28 * DAY
const row = (key, n, o) => ({ key, label: key, n, before: 2, ...o })
const many = (type, n = 30) => ({ total: n, rows: Array.from({ length: n }, (_, i) => row(`${type}-${i}`, n - i)) })
const stats = { visitors: 239, visits: 291, pageviews: 12539, vpv: 1.85, bounce: 85, duration: 43 }
const deploys = Array.from({ length: 30 }, (_, i) => ({ id: `d${i}`, project: i % 2 ? 'kol-ds' : 'kol-metric', state: i % 9 ? 'READY' : 'ERROR', created: NOW - (i + 1.5) * 3600000, source: `ds-${i}`, duration: i * 9 }))
const LISTS = ['path', 'entry', 'exit', 'referrer', 'channel', 'utm', 'country', 'region', 'city', 'browser', 'os', 'device', 'language', 'screen']
const zero = Object.fromEntries(Object.keys(stats).map((k) => [k, 0]))
const answer = (view, q, emptySite) => {
  const line = Array.from({ length: 28 }, (_, i) => (emptySite ? 0 : (i * 7) % 50)), none = q.get('compare') === 'none'
  const list = (type, n) => (emptySite ? { total: 0, rows: [] } : many(type, n)), rows = (type) => list(type, 5).rows
  return {
    view, at: NOW, range: q.get('range'), compare: none ? 'none' : 'previous', period: { start: START, end: START + 28 * DAY - 1, unit: 'day' }, unit: 'day', app: q.get('app') ? { id: q.get('app'), label: 'Media' } : null,
    stats: { now: emptySite ? zero : stats, before: none ? null : emptySite ? zero : { ...stats, visitors: 93 } }, live: 0,
    chart: { unit: 'day', t: line.map((_, i) => START + i * DAY), now: line, before: none ? null : [...line].reverse() }, week: Array.from({ length: 7 }, (_, d) => Array.from({ length: 24 }, (_, h) => (emptySite ? 0 : (d * h) % 9))),
    sources: list('referrer', 9), apps: emptySite ? [] : ['website', 'media'].map((id, i) => ({ id, label: id, n: 90 - i, before: 40, line, visits: 5, pageviews: 6 })), lists: Object.fromEntries(LISTS.map((k) => [k, k === 'country' && !emptySite ? { total: 2, rows: [row('US', 200), row('SG', 15)] } : list(k)])),
    deploys: emptySite ? [] : deploys, days: emptySite ? {} : { '2026-12-28': 6 }, year: emptySite ? 0 : 170, month: { n: 0, failed: 0, build: 0 }, projects: emptySite ? [] : [{ name: 'kol-ds', n: 18, failed: 2, build: 60 }, { name: 'kol-metric', n: 15, failed: 0, build: 60 }],
    code: { measured: '2026-11-03', components: 5, routes: 5, lines: 515817, commits: 5, logs: 5, docs: 5, fonts: 5, repos: [{ name: 'kol-ds-ui', lines: 9, commits: null }], packages: [], apps: [] },
    storage: emptySite ? null : { bytes: 54e9, files: 10943, stores: [{ provider: 'R2', name: 'kol-media', bytes: 5e9, files: 9 }] }, content: emptySite ? null : { documents: 803, types: [{ name: 'project', n: 26 }] },
    minutes: { t: line, views: Array(30).fill(emptySite ? 0 : 2), visitors: Array(30).fill(0) }, half: { visitors: 1, views: 2 }, pages: rows('path'), places: rows('country'), sites: rows('site'),
  }
}
let mode = 'full', asked = []
const server = createServer((req, res) => {
  const q = new URL(req.url, 'http://x').searchParams
  asked.push(q)
  const send = (code, body) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(body)) }
  if (mode === 'down') return send(502, {})
  if (mode === 'old') return send(200, { at: 1, today: 5, live: 0, week: { visitors: 48, before: 151 }, apps: [{ id: 'w', label: 'Website', visitors: 26 }], deploys })
  if (q.get('app') === 'nope') return send(400, { error: 'unknown app: nope' })
  return send(200, answer(q.get('view'), q, mode === 'emptySite'))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const url = `http://127.0.0.1:${server.address().port}/api/pulse`
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const plain = (t) => parseFrame(t).map((r) => r.map((c) => c.ch || '').join(''))

function open(o = {}, cols = 120, rows = 40) {
  const w = { text: '', code: null, saved: null, count: 0 }
  w.app = pulse({ url, name: '', save: (s) => { w.saved = s }, ...o }).start({ cols, rows, draw: (t) => { w.text = t; w.count++ }, exit: (c) => { w.code = c; w.app?.stop() } })
  w.lines = () => plain(w.text)
  w.all = () => w.lines().join('\n')
  w.until = async (test, what) => { for (let i = 0; i < 100; i++) { if (test(w.all())) return; await wait(20) } assert.fail(`${what}\n${w.all()}`) }
  w.settle = () => w.until((t) => !t.split('\n')[0].includes('reading'), 'the reading ends')
  w.find = (text) => { const y = w.lines().findIndex((l) => l.includes(text)); assert.ok(y >= 0, `${text} is on the screen\n${w.all()}`); return [[...w.lines()[y].slice(0, w.lines()[y].indexOf(text))].length, y] }
  w.click = (text) => w.app.click(...w.find(text))
  return w
}

const FIRST = { overview: 'now', traffic: 'now', audience: 'pages', apps: 'apps', deploys: 'the last 30 days', studio: 'code, measured', live: 'on now' }
for (const kind of ['full', 'emptySite']) {
  mode = kind
  for (const { id } of VIEWS) for (const [cols, rows] of [[44, 32], [60, 24], [80, 24], [120, 40], [200, 50]]) {
    const w = open({ view: id }, cols, rows)
    await w.settle()
    const lines = w.lines()
    assert.ok(lines.length <= rows && lines.every((l) => [...l].length <= cols), `${id} stays in ${cols} by ${rows}`)
    const top = lines.findIndex((l) => l.startsWith(`┌─ ${FIRST[id]}`))
    assert.ok(top > 0 && lines.slice(top + 1, rows - 1).some((l) => l.startsWith('└')), `${id} shows its first box whole at ${cols} by ${rows}\n${lines.join('\n')}`)
    assert.ok(!/NaN|undefined|Infinity|null/.test(w.all()), `${id} ${kind}\n${w.all()}`)
    if (kind === 'full' && cols === 80) {
      const seen = new Set()
      for (let i = 0; i < 9; i++) { w.app.key('tab'); seen.add(w.lines().filter((l) => l.startsWith('┌')).join()); }
      assert.ok(!/NaN|undefined/.test(w.all()))
    }
    w.app.stop()
  }
}

mode = 'full'
const PRESS = [...KEYS.map((k) => k.key), 'p', 'T', 'V', '[', 'up', 'left', 'shift+tab', 'pageup', 'pagedown', 'home', 'end', 'backspace', 'f1', 'ctrl+a', 'é'].filter((k) => k !== 'q')
for (const { id } of VIEWS) {
  const w = open({ view: id }, 100, 30)
  await w.settle()
  for (const a of PRESS) for (const b of PRESS) { w.app.key(a); w.app.key(b) }
  for (let y = 0; y < 30; y += 2) for (let x = 0; x < 100; x += 9) w.app.click(x, y)
  assert.equal(w.code === null || w.code === 0, true)
  w.app.stop()
}

let w = open({}, 160, 50)
await w.settle()
const start = w.all().split('\n').slice(1).join('\n')
w.app.key('tab'); w.app.key('tab'); w.app.key('down')
w.app.key('enter')
await w.until((t) => t.includes('Media ×'), 'Enter filters by the lit app')
assert.equal(asked.at(-1).get('app'), 'media')
w.app.key('3'); await w.settle()
assert.equal(asked.at(-1).get('app'), 'media', 'the app goes with every screen')
w.click('path-3')
await w.until((t) => t.includes('path-3 ×'), 'a click filters by a page')
await w.settle()
assert.deepEqual(asked.at(-1).getAll('filter'), ['path:path-3'])
w.app.key('z'); assert.ok(!w.all().includes('sources ─'), 'zoom shows one box')
w.app.key('/'); for (const c of 'th-2') w.app.key(c)
assert.ok(w.all().includes('path-29') && !w.all().includes('path-13'), 'find narrows the list')
w.app.key('enter')
for (let i = 0; i < 4; i++) w.app.key('esc')
await w.settle()
assert.ok(!w.all().includes('×'), 'Esc takes every filter off')
w.app.key('1'); await w.settle()
w.app.key('tab'); w.app.key('shift+tab')
assert.equal(w.all().split('\n').slice(1).join('\n'), start, 'and the first screen is as it was')
w.app.key('right'); await w.settle()
assert.equal(asked.at(-1).get('metric'), METRICS[1].id)
w.app.key('v'); w.app.key('V'); w.app.key('t'); w.app.key('x'); await wait(250); await w.settle()
assert.equal(asked.at(-1).get('range'), RANGES[4].id)
assert.equal(asked.at(-1).get('compare'), 'year')
w.app.key('c')
assert.deepEqual(w.saved, { range: '91d', compare: 'year', metric: 'visits', colours: 'one' })
w.click('7d'); await w.settle(); assert.equal(asked.at(-1).get('range'), '7d')
w.click('5 Deploys'); await w.settle(); assert.equal(asked.at(-1).get('view'), 'deploys')
w.app.key('?'); assert.ok(w.all().includes('What it is set against'))
w.app.key('?'); w.app.key('q'); assert.equal(w.code, 0)

w = open({ load: () => ({ range: '7d', colours: 'none', metric: 'nope' }) })
await w.settle()
assert.equal(asked.at(-1).get('range'), '7d'); assert.equal(asked.at(-1).get('metric'), 'visitors')
assert.ok(!/\x1b\[(?:[0-9;]*;)?(?:3[0-7]|9[0-7])(?:;[0-9;]*)?m/.test(w.text), 'no colour is in the frame')
mode = 'down'; w.app.key('r')
await w.until((t) => t.includes('offline: HTTP 502'), 'a failed reading says so')
assert.ok(w.all().includes('239'), 'and the last numbers stay')
w.app.stop()
w = open(); await w.until((t) => t.includes('No numbers to show.'), 'nothing to show says so'); w.app.stop()
mode = 'full'
w = open({ app: 'nope' }); await w.until((t) => t.includes('unknown app: nope'), 'a refused question says why'); w.app.key('esc'); await w.until((t) => t.includes('239'), 'and Esc leaves it'); w.app.stop()
w = open({ name: 'x' })
await w.until((t) => /[█▀▄]/.test(t) && t.includes('Reading the feed.'), 'the name is on the load screen')
await w.until((t) => t.includes('239'), 'and the numbers follow')
assert.equal(w.lines()[3].slice(0, 6), '┌─ now', 'with the name gone')
w.app.stop()
mode = 'old'
w = open(); await w.until((t) => t.includes('an older feed') && t.includes('Website') && t.includes('this week by app'), 'an older feed draws its one screen')
mode = 'full'; w.app.key('r'); await w.until((t) => t.includes('Traffic'), 'and the screens come when it is new'); w.app.stop()

assert.deepEqual(changeOf(12, 10), ['+20%', 1]); assert.deepEqual(changeOf(12, 10, true), ['+20%', -1]); assert.deepEqual(changeOf(3, 0), ['new', 1]); assert.deepEqual(changeOf(3, null), ['', 0])
assert.equal(tint('\x1b[33;1ma\x1b[90mb\x1b[7mc\x1b[0m', 'none'), '\x1b[1mab\x1b[7mc\x1b[0m')
assert.deepEqual(COLOURS, ['terminal', 'one', 'none'])
const box = (id) => ({ id })
const at = place([{ min: 5, grow: 0, boxes: [box('a')] }, { min: 8, grow: 1, boxes: [box('b'), box('c')] }], 80, 12, 'c')
assert.ok(at.some((p) => p.box.id === 'c'), 'the lit box is always shown')
server.closeAllConnections(); server.close()
console.log('screens: ok')
