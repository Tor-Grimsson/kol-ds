import assert from 'node:assert/strict'
import { moveSplit, startSizes, keyStep, settleRail } from './resizable.js'

const lim = (min, max = 100) => ({ min, max })
assert.deepEqual(moveSplit([50, 50], 0, 30, [lim(0), lim(30)]), [70, 30])
assert.deepEqual(moveSplit([50, 50], 0, -30, [lim(30), lim(0)]), [30, 70])
assert.deepEqual(moveSplit([30, 40, 30], 1, 10, [lim(0), lim(0, 45), lim(0)]), [30, 45, 25])
for (const d of [-80, -12.5, 0, 7.25, 90]) {
  const s = moveSplit([25, 25, 50], 1, d, [lim(10), lim(10), lim(10)])
  assert.ok(Math.abs(s.reduce((a, b) => a + b, 0) - 100) < 0.01, `sum ${d}`)
}
assert.deepEqual(startSizes([undefined, undefined]), [50, 50])
assert.deepEqual(startSizes([25, undefined, undefined]), [25, 37.5, 37.5])
assert.ok(Math.abs(startSizes([60, 60]).reduce((a, b) => a + b, 0) - 100) < 0.01)
assert.equal(keyStep('ArrowRight', false, true), 1)
assert.equal(keyStep('ArrowUp', true, false), -10)
assert.equal(keyStep('Home', false, true), 'min')
assert.equal(keyStep('a', false, true), null)
assert.equal(settleRail(150, 240, 600, 80), null)
assert.equal(settleRail(200, 240, 600, 80), 240)
assert.equal(settleRail(9000, 240, 600, 80), 600)
assert.equal(settleRail(100, 240, 600), 240)
console.log('resizable: ok')
