import assert from 'node:assert/strict'
import { settleWidth, keyWidth } from './width.js'

assert.equal(settleWidth(150, 320, 1600, 120), null)
assert.equal(settleWidth(250, 320, 1600, 120), 320)
assert.equal(settleWidth(9000, 320, 1600, 120), 1600)
assert.equal(keyWidth('ArrowLeft', false, 576, 320, 1600), 592)
assert.equal(keyWidth('ArrowRight', true, 576, 320, 1600), 512)
assert.equal(keyWidth('ArrowLeft', true, 1590, 320, 1600), 1600)
assert.equal(keyWidth('Enter', false, 576, 320, 1600), null)
console.log('width: ok')
