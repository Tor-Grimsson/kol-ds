import { hexToHsva } from './colorMath.js'

const CHECKER = 'repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%) 0 0 / 8px 8px'
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const paint = ({ color, opacity = 1 }) => (opacity >= 1 || !/^#[0-9a-f]{6}$/i.test(color) ? color : `rgb(${channels(color).join(' ')} / ${opacity})`)
const line = (stops, scale = 100) => [...stops].sort((a, b) => a.pos - b.pos).map((s) => `${paint(s)} ${+(s.pos * scale).toFixed(2)}%`).join(', ')

/** The ramp of a gradient's stops from left to right, over a checkerboard where a stop is see-through. */
export function gradientRamp(stops = []) {
  return `linear-gradient(90deg, ${line(stops)})${stops.some((s) => (s.opacity ?? 1) < 1) ? `, ${CHECKER}` : ''}`
}

/**
 * A gradient as a CSS `background`. `stops` are `{ pos, color, opacity }`, `pos` and `opacity` from 0 to 1.
 * `angle` turns `linear` (90 runs left to right) and `angular`. CSS has no diamond: it is four corners, each linear.
 */
export function gradientCss({ kind = 'linear', stops = [], angle = 90 }) {
  if (kind === 'radial') return `radial-gradient(closest-side, ${line(stops)})`
  if (kind === 'angular') return `conic-gradient(from ${angle}deg, ${line(stops)})`
  if (kind === 'diamond') return ['left top', 'right top', 'left bottom', 'right bottom'].map((at) => `linear-gradient(to ${at}, ${line(stops, 50)}) ${at} / 50% 50% no-repeat`).join(', ')
  return `linear-gradient(${angle}deg, ${line(stops)})`
}

/** The color and opacity a gradient has at `pos`, as `{ color, opacity }`. */
export function gradientAt(stops, pos) {
  const all = [...stops].sort((a, b) => a.pos - b.pos)
  const to = all.find((s) => s.pos >= pos) ?? all[all.length - 1]
  const from = [...all].reverse().find((s) => s.pos <= pos) ?? all[0]
  if (!hexToHsva(from.color) || !hexToHsva(to.color)) return { color: from.color, opacity: from.opacity ?? 1 }
  const t = to.pos === from.pos ? 0 : (pos - from.pos) / (to.pos - from.pos)
  const mix = (a, b) => a + (b - a) * t
  const b = channels(to.color)
  return {
    color: '#' + channels(from.color).map((a, i) => Math.round(mix(a, b[i])).toString(16).padStart(2, '0')).join('').toUpperCase(),
    opacity: +mix(from.opacity ?? 1, to.opacity ?? 1).toFixed(2),
  }
}

/** One stop as a CSS `background`: its color, and on the left half how see-through it is. */
export function stopFill({ color, opacity = 1 }) {
  return opacity >= 1 ? color : `linear-gradient(90deg, ${paint({ color, opacity })} 50%, ${color} 50%), ${CHECKER}`
}

/** Where a gradient of this type sits at first: `{ start, end, side }`, each `[x, y]` from 0 to 1 across the object. */
export function gradientPoints(kind = 'linear') {
  return kind === 'linear' ? { start: [0.5, 0], end: [0.5, 1], side: [0, 0] } : { start: [0.5, 0.5], end: [0.5, 1], side: [0, 0.5] }
}

/** The points turned a quarter to the right, around the middle of the object. */
export function gradientTurn(points) {
  return Object.fromEntries(Object.entries(points).map(([k, [x, y]]) => [k, [1 - y, x]]))
}

/**
 * The points with `which` (`start`, `end` or `side`) moved to `[x, y]`. The side stays square to the line. The start of
 * any type but `linear` takes the rest with it. `aspect` is the object's width over its height.
 */
export function gradientMove(points, which, to, aspect = 1, kind = 'linear') {
  const { start, end, side } = points
  if (which === 'start' && kind !== 'linear') {
    const d = [to[0] - start[0], to[1] - start[1]], by = ([x, y]) => [x + d[0], y + d[1]]
    return { start: to, end: by(end), side: by(side) }
  }
  const from = which === 'start' ? to : start, till = which === 'end' ? to : end
  const u = [(till[0] - from[0]) * aspect, till[1] - from[1]], long = Math.hypot(...u)
  if (long < 0.02) return points
  const square = [-u[1] / long, u[0] / long]
  const wide = which === 'side'
    ? Math.max(0.02, (to[0] - start[0]) * aspect * square[0] + (to[1] - start[1]) * square[1])
    : Math.hypot((side[0] - start[0]) * aspect, side[1] - start[1])
  return { start: from, end: till, side: [from[0] + (square[0] * wide) / aspect, from[1] + square[1] * wide] }
}

const STEPS = 1024
function ramp(stops) {
  const all = [...stops].sort((a, b) => a.pos - b.pos).map((s) => ({ pos: s.pos, a: s.opacity ?? 1, c: /^#[0-9a-f]{6}$/i.test(s.color) ? channels(s.color) : [0, 0, 0] }))
  const out = new Uint8ClampedArray((STEPS + 1) * 4)
  for (let i = 0, k = 0; i <= STEPS; i++) {
    const pos = i / STEPS
    while (k < all.length - 1 && all[k + 1].pos <= pos) k++
    const from = all[k], to = all[k + 1] ?? from
    const t = to.pos > from.pos ? Math.min(1, Math.max(0, (pos - from.pos) / (to.pos - from.pos))) : 0
    const a = from.a + (to.a - from.a) * t
    for (let n = 0; n < 3; n++) out[i * 4 + n] = a ? (from.c[n] * from.a * (1 - t) + to.c[n] * to.a * t) / a : from.c[n]
    out[i * 4 + 3] = a * 255
  }
  return out
}

/** Draws a gradient on a canvas at the size it has on the page. `points` are `gradientPoints(kind)` when unset. */
export function drawGradient(canvas, { kind = 'linear', stops = [], points = gradientPoints(kind) }) {
  if (!canvas?.clientWidth || !canvas.clientHeight || !stops.length) return
  const scale = Math.min(window.devicePixelRatio || 1, 1024 / Math.max(canvas.clientWidth, canvas.clientHeight))
  const w = Math.max(1, Math.round(canvas.clientWidth * scale)), h = Math.max(1, Math.round(canvas.clientHeight * scale))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(w, h), data = image.data, colors = ramp(stops)
  const at = ([x, y]) => [x * w, y * h]
  const [sx, sy] = at(points.start), [ex, ey] = at(points.end), [vx, vy] = at(points.side)
  const ux = ex - sx, uy = ey - sy, wx = vx - sx, wy = vy - sy
  const uu = ux * ux + uy * uy || 1, ww = wx * wx + wy * wy || 1
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i += 4) {
      const dx = x + 0.5 - sx, dy = y + 0.5 - sy
      const a = (dx * ux + dy * uy) / uu
      let t = a, blend = 0
      if (kind !== 'linear') {
        const b = (dx * wx + dy * wy) / ww
        if (kind === 'radial') t = Math.hypot(a, b)
        else if (kind === 'diamond') t = Math.abs(a) + Math.abs(b)
        else {
          t = Math.atan2(b, a) / (2 * Math.PI)
          if (t < 0) t += 1
          const off = (t > 0.5 ? t - 1 : t) * 2 * Math.PI * Math.hypot(dx, dy)
          if (Math.abs(off) < 0.5) blend = 0.5 - Math.abs(off)
        }
      }
      const k = Math.round(Math.min(1, Math.max(0, t)) * STEPS) * 4
      if (blend) {
        const o = t > 0.5 ? 0 : STEPS * 4
        const p = colors[k + 3] * (1 - blend), q = colors[o + 3] * blend, sum = p + q
        for (let n = 0; n < 3; n++) data[i + n] = sum ? (colors[k + n] * p + colors[o + n] * q) / sum : 0
        data[i + 3] = sum
      } else {
        data[i] = colors[k]; data[i + 1] = colors[k + 1]; data[i + 2] = colors[k + 2]; data[i + 3] = colors[k + 3]
      }
    }
  }
  ctx.putImageData(image, 0, 0)
}
