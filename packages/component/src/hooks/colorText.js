import { hexToHsva } from './colorMath.js'

/* PopoverPaint's format field: the colour as text in the chosen format (Hex, RGB, HSL, HSB), and back. From kol-fxr's
   editor/ui/colorText.js (plan-2026-12-09-fxr-forks-home 3.2). Check: node colorText.check.mjs */
const toHsv = (hex) => hexToHsva(hex) ?? { hue: 0, sat: 0, val: 0 }
/* the colour as text in the chosen format, and back (the format's dropdown changes the field). `hsv` is
   { hue 0..360, sat 0..100, val 0..100 } */
const clamp100 = (v) => Math.max(0, Math.min(100, v))
export function colorText(format, hex, hsv) {
  if (format === 'RGB') return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')
  if (format === 'HSB') return [hsv.hue, hsv.sat, hsv.val].map(Math.round).join(', ')
  if (format === 'HSL') {
    const v = hsv.val / 100, l = v * (1 - hsv.sat / 200), s = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l)
    return [hsv.hue, s * 100, l * 100].map(Math.round).join(', ')
  }
  return hex.slice(1)
}
export function parseColor(format, text) {
  if (format === 'Hex') return /^[0-9a-f]{6}$/i.test(text) ? toHsv(text) : null
  const n = String(text).split(/[^\d.]+/).filter(Boolean).map(Number)
  if (n.length !== 3 || n.some((v) => !Number.isFinite(v))) return null
  if (format === 'RGB') return toHsv(`#${n.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`)
  if (format === 'HSB') return { hue: n[0] % 360, sat: clamp100(n[1]), val: clamp100(n[2]) }
  const l = clamp100(n[2]) / 100, s = clamp100(n[1]) / 100, v = l + s * Math.min(l, 1 - l)
  return { hue: n[0] % 360, sat: v === 0 ? 0 : 200 * (1 - l / v), val: v * 100 }
}

