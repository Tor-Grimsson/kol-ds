import { gradientAt } from './gradient.js'

const STEPS = 16
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const side = (points) => Math.round(Math.sqrt(points.length))
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

function curve(values, t, knots = values.map((_, i) => i)) {
  const last = values.length - 1
  let i = 0
  while (i < last - 1 && t >= knots[i + 1]) i++
  const h = knots[i + 1] - knots[i], s = (t - knots[i]) / h
  const slope = (k) => (values[k + 1] - values[k]) / (knots[k + 1] - knots[k])
  const tangent = (k) => {
    if (k === 0) return slope(0)
    if (k === last) return slope(last - 1)
    const before = knots[k] - knots[k - 1], after = knots[k + 1] - knots[k]
    return (slope(k - 1) * after + slope(k) * before) / (before + after)
  }
  const s2 = s * s, s3 = s2 * s
  return (2 * s3 - 3 * s2 + 1) * values[i] + (s3 - 2 * s2 + s) * h * tangent(i) + (3 * s2 - 2 * s3) * values[i + 1] + (s3 - s2) * h * tangent(i + 1)
}
const knotsOf = (points, n) => [
  Array.from({ length: n }, (_, c) => points[c].u ?? c),
  Array.from({ length: n }, (_, r) => points[r * n].v ?? r),
]
function surface(points) {
  const n = side(points), [us, vs] = knotsOf(points, n)
  const channels = points.map((p) => [p.x, p.y, ...rgb(p.color), p.opacity ?? 1])
  const at = (u, v) => [0, 1, 2, 3, 4, 5].map((k) => curve(Array.from({ length: n }, (_, r) => curve(channels.slice(r * n, r * n + n).map((ch) => ch[k]), u, us)), v, vs))
  return { n, us, vs, at }
}
const hex = (c) => `#${c.map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('')}`.toUpperCase()

/** The mesh with a row and a column more, crossing at x and y. Returns `{ points, at }`, `at` the new point. */
export function meshAdd(points, x, y) {
  const { n, us, vs, at } = surface(points)
  let best = { d: Infinity, u: 0, v: 0 }, reachU = us.at(-1) / 2, reachV = vs.at(-1) / 2, cu = reachU, cv = reachV
  for (let round = 0; round < 7; round++) {
    for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) {
      const u = clamp(cu + (i / 8) * reachU, 0, us.at(-1)), v = clamp(cv + (j / 8) * reachV, 0, vs.at(-1)), p = at(u, v)
      const d = Math.hypot(p[0] - x, p[1] - y)
      if (d < best.d) best = { d, u, v }
    }
    cu = best.u; cv = best.v; reachU /= 4; reachV /= 4
  }
  const gap = 0.04
  if ([...us].some((u) => Math.abs(u - best.u) < gap) || [...vs].some((v) => Math.abs(v - best.v) < gap)) return null
  const nextU = [...us, best.u].sort((a, b) => a - b), nextV = [...vs, best.v].sort((a, b) => a - b)
  const next = nextV.flatMap((v) => nextU.map((u) => {
    const c = us.indexOf(u), r = vs.indexOf(v)
    if (c >= 0 && r >= 0) return { ...points[r * n + c], u, v }
    const p = at(u, v)
    return { x: p[0], y: p[1], color: hex(p.slice(2, 5)), opacity: clamp(p[5], 0, 1), u, v }
  }))
  return { points: next, at: nextV.indexOf(best.v) * (n + 1) + nextU.indexOf(best.u) }
}

/** The mesh without the row and the column of one of its inner points. Never under 3 by 3. */
export function meshRemove(points, i) {
  const n = side(points), col = i % n, row = Math.floor(i / n)
  if (n <= 3 || [col, row].some((k) => k === 0 || k === n - 1)) return points
  return points.filter((_, j) => j % n !== col && Math.floor(j / n) !== row)
}

/** A 3 by 3 mesh from a gradient's stops, running corner to corner. A point is `{ x, y, color, opacity }`, x and y from 0 to 1, row by row. */
export function meshFromStops(stops) {
  return [0, 0.5, 1].flatMap((y) => [0, 0.5, 1].map((x) => ({ x, y, ...gradientAt(stops, (x + y) / 2) })))
}

/** The mesh with one point moved. A corner stays, a point on an edge slides along it. */
export function meshMove(points, i, x, y) {
  const n = side(points), col = i % n, row = Math.floor(i / n)
  const edgeX = col === 0 || col === n - 1, edgeY = row === 0 || row === n - 1
  const next = {
    x: edgeX ? points[i].x : edgeY ? clamp(x, points[i - 1].x + 0.04, points[i + 1].x - 0.04) : clamp(x, 0.04, 0.96),
    y: edgeY ? points[i].y : edgeX ? clamp(y, points[i - n].y + 0.04, points[i + n].y - 0.04) : clamp(y, 0.04, 0.96),
  }
  return points.map((p, j) => (j === i ? { ...p, ...next } : p))
}

/** The mesh mirrored left to right. */
export function meshFlip(points) {
  const n = side(points)
  return points.map((_, i) => { const p = points[Math.floor(i / n) * n + n - 1 - (i % n)]; return { ...p, x: 1 - p.x, ...(p.u != null && { u: points[n - 1].u - p.u }) } })
}

/** The mesh turned a quarter to the right. */
export function meshRotate(points) {
  const n = side(points)
  return points.map((_, i) => { const p = points[(n - 1 - (i % n)) * n + Math.floor(i / n)]; return { ...p, x: 1 - p.y, y: p.x, ...(p.u != null && { u: points.at(-1).v - p.v, v: p.u }) } })
}

function triangle(data, width, height, a, b, c) {
  const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
  if (!area) return
  const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]) - 0.5)), x1 = Math.min(width - 1, Math.ceil(Math.max(a[0], b[0], c[0])))
  const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]) - 0.5)), y1 = Math.min(height - 1, Math.ceil(Math.max(a[1], b[1], c[1])))
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const px = x + 0.5, py = y + 0.5
      const v = ((px - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (py - a[1])) / area
      const w = ((b[0] - a[0]) * (py - a[1]) - (px - a[0]) * (b[1] - a[1])) / area
      const u = 1 - v - w
      if (u < -1e-6 || v < -1e-6 || w < -1e-6) continue
      const at = (y * width + x) * 4
      for (let k = 0; k < 4; k++) data[at + k] = u * a[2 + k] + v * b[2 + k] + w * c[2 + k]
    }
  }
}

/** Draws the mesh over the whole canvas, at the size the canvas has on the page. */
export function drawMesh(canvas, points) {
  if (!canvas || !points?.length) return
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  const width = Math.max(1, Math.round(canvas.clientWidth * ratio)), height = Math.max(1, Math.round(canvas.clientHeight * ratio))
  if (canvas.width !== width) canvas.width = width
  if (canvas.height !== height) canvas.height = height
  const n = side(points), count = (n - 1) * STEPS, [us, vs] = knotsOf(points, n)
  const knot = (ks, c) => { const i = Math.min(Math.floor(c / STEPS), n - 2); return ks[i] + (ks[i + 1] - ks[i]) * (c / STEPS - i) }
  const channels = points.map((p) => [p.x * width, p.y * height, ...rgb(p.color), (p.opacity ?? 1) * 255])
  const grid = []
  for (let c = 0; c <= count; c++) {
    const across = Array.from({ length: n }, (_, row) => [0, 1, 2, 3, 4, 5].map((k) => curve(channels.slice(row * n, row * n + n).map((ch) => ch[k]), knot(us, c), us)))
    for (let r = 0; r <= count; r++) (grid[r] ??= [])[c] = [0, 1, 2, 3, 4, 5].map((k) => curve(across.map((ch) => ch[k]), knot(vs, r), vs))
  }
  const image = new ImageData(width, height)
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      triangle(image.data, width, height, grid[r][c], grid[r][c + 1], grid[r + 1][c])
      triangle(image.data, width, height, grid[r][c + 1], grid[r + 1][c + 1], grid[r + 1][c])
    }
  }
  canvas.getContext('2d').putImageData(image, 0, 0)
}
