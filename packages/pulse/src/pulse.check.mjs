import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { spark, ago, change, frame } from './draw.js'

assert.equal(spark([1, 2, 3], 10), '▁▅█')
assert.equal(spark([4, 4], 10), '▁▁')
assert.equal(spark([], 10), '')
assert.equal(ago(0, 30000), '30s')
assert.equal(ago(0, 7200000), '2h')
assert.equal(change({ visitors: 151, before: 15 }), '+907%')
assert.equal(change({ visitors: 5, before: 10 }), '-50%')
assert.equal(change({ visitors: 5 }), 'new')

const data = { today: 5, live: 0, week: { visitors: 151, before: 15 }, apps: [{ label: 'Media', visitors: 20 }, { label: 'Website', visitors: 118 }], deploys: [{ project: 'kol-metric', state: 'READY', created: 0, source: 'ws-1' }] }
const strip = (s) => s.replace(/\x1b\[[0-9;]*m/g, '')
for (const W of [60, 120]) {
  const f = strip(frame({ W, H: 30, data, history: [{ today: 1, live: 0 }], err: '', banner: [], host: 'x', every: 30 }))
  assert.ok(f.split('\n').every((l) => [...l].length <= W), `a line runs past ${W}`)
  assert.ok(f.indexOf('Website') < f.indexOf('Media'), 'apps biggest first')
  assert.equal(f.includes('deploys'), W >= 90)
}
assert.match(strip(frame({ W: 80, H: 30, data: null, history: [], err: 'offline: timeout', banner: [], host: 'x', every: 30 })), /offline: timeout/)

const server = createServer((req, res) => {
  if (req.headers.authorization !== 'Bearer good') { res.writeHead(401); res.end(); return }
  res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(data))
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const url = `http://127.0.0.1:${server.address().port}/api/pulse`
const bin = fileURLToPath(new URL('../bin/kol-pulse.mjs', import.meta.url))
const cli = (args) => new Promise((resolve) => {
  import('node:child_process').then(({ spawn }) => {
    const p = spawn(process.execPath, [bin, ...args], { env: { ...process.env, HOME: process.env.TMPDIR || '/tmp' } })
    let out = '', err = ''
    p.stdout.on('data', (d) => { out += d }); p.stderr.on('data', (d) => { err += d })
    p.on('close', (code) => resolve({ code, out, err }))
  })
})
const bad = await cli(['--url', url, '--key', 'nope', '--once'])
assert.equal(bad.code, 1); assert.match(bad.err, /that key is not valid/)
const good = await cli(['--url', url, '--key', 'good', '--once'])
assert.equal(good.code, 0); assert.match(strip(good.out), /Website/)
server.close()
assert.equal(spawnSync(process.execPath, [bin, '--help']).status, 0)
console.log('pulse: ok')
