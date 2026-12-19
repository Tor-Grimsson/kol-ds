import assert from 'node:assert/strict'
import { readSum } from './sum.js'

const cases = [['100*2', 200], ['10+5', 15], ['80/2', 40], ['(4+4)*3', 24], ['-12', -12], ['-(2+3)', -5], ['10 - -3', 13],
  ['2+3*4', 14], ['58', 58], ['12.5', 12.5], ['.5*4', 2], ['100*2px', 200], ['50%', 50], ['45°', 45], [' 7 ', 7], ['3-1-1', 1], ['8/2/2', 2]]
for (const [text, want] of cases) assert.equal(readSum(text), want, text)
for (const bad of ['', 'abc', '1+', '(1+2', '1+2)', '1/0', '2**3', 'x2', '1 2', 'alert(1)', '1e999']) assert.equal(readSum(bad), null, bad)
console.log('sum: ok')
