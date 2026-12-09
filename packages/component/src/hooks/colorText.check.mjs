/* node colorText.check.mjs — PopoverPaint's format field: each format's text reads back as the colour */
import assert from 'node:assert/strict'
import { colorText, parseColor } from './colorText.js'
import { hexToHsva, hsvaToHex } from './colorMath.js'

const hexOf = (hsv) => hsvaToHex({ ...hsv, alpha: 1 }).toUpperCase()
assert.equal(colorText('RGB', '#FF8000', hexToHsva('#FF8000')), '255, 128, 0')
assert.equal(colorText('HSB', '#FF8000', hexToHsva('#FF8000')), '30, 100, 100')
assert.equal(colorText('HSL', '#FF8000', hexToHsva('#FF8000')), '30, 100, 50')
assert.equal(colorText('Hex', '#FF8000', hexToHsva('#FF8000')), 'FF8000')
for (const hex of ['#FF8000', '#3366FF', '#808080', '#000000', '#FFFFFF', '#13579B']) {
  for (const f of ['Hex', 'RGB', 'HSB', 'HSL']) {
    const back = hexOf(parseColor(f, colorText(f, hex, hexToHsva(hex))))
    const diff = Math.max(...[1, 3, 5].map((i) => Math.abs(parseInt(back.slice(i, i + 2), 16) - parseInt(hex.slice(i, i + 2), 16))))
    assert.ok(diff <= 3, `${f} ${hex} came back ${back}`)
  }
}
assert.equal(parseColor('RGB', '1, 2'), null)
console.log('colorText: ok')
