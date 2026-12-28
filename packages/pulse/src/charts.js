import { C, cellsOf, fit } from '@kolkrabbi/kol-terminal/screen'
import { LAND, SMALL, WORLD } from './world.js'

const DOT = [[0x01, 0x02, 0x04, 0x40], [0x08, 0x10, 0x20, 0x80]]
const TICKS = '▁▂▃▄▅▆▇█'
const SHADE = '.░▒▓█'
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const DAY = 86400000

const level = (v, max) => (v > 0 ? Math.min(4, Math.max(1, Math.ceil((v / max) * 4))) : 0)
/** The largest value of an axis that four even steps read well on. */
export function niceMax(v) {
  if (!(v > 0)) return 4
  const p = 10 ** Math.floor(Math.log10(v))
  return [1, 2, 4, 5, 10].map((s) => s * p).find((s) => s >= v)
}

/**
 * Values as a braille line, two dots across and four down in every cell: `rows` arrays of `cols` dot masks.
 * @param {number[]} values
 * @param {number} max  the value at the top
 * @param {number} cols
 * @param {number} rows
 * @param {object} [o]
 * @param {boolean} [o.dashed]  every other pair of dots, for the line behind
 * @param {boolean} [o.fill]  a light grid from the line to the foot
 */
export function line(values, max, cols, rows, { dashed = false, fill = false } = {}) {
  const W = cols * 2, H = rows * 4, n = values.length
  const grid = Array.from({ length: rows }, () => new Uint8Array(cols))
  const set = (x, y) => { const r = H - 1 - y; grid[r >> 2][x >> 1] |= DOT[x & 1][r & 3] }
  let last = null
  for (let x = 0; x < W && n; x++) {
    const t = n === 1 ? 0 : (x / (W - 1)) * (n - 1), i = Math.min(n - 1, Math.floor(t))
    const v = values[i] + ((values[i + 1] ?? values[i]) - values[i]) * (t - i)
    const y = Math.min(H - 1, Math.max(0, Math.round((v / (max || 1)) * (H - 1))))
    if (!dashed || x % 4 < 2) for (let k = Math.min(y, last ?? y); k <= Math.max(y, last ?? y); k++) if (!dashed || k % 4 < 2 || k === y) set(x, k)
    if (fill) for (let k = 0; k < y; k += 2) if ((x + k / 2) % 2 === 0) set(x, k)
    last = y
  }
  return grid
}

/** A line of `width` ticks, zero at the foot; more values than cells are averaged. */
export function trend(values, width) {
  if (!values.length || width <= 0) return ''
  const w = Math.min(width, values.length)
  const v = Array.from({ length: w }, (_, i) => {
    const part = values.slice(Math.floor((i * values.length) / w), Math.max(Math.floor((i * values.length) / w) + 1, Math.floor(((i + 1) * values.length) / w)))
    return part.reduce((a, b) => a + b, 0) / part.length
  })
  const max = Math.max(...v)
  const wide = Math.floor(width / w)
  return v.map((x) => TICKS[max > 0 ? Math.round((x / max) * 7) : 0].repeat(wide)).join('')
}

/** A bar of `width` cells for a share of one, at least an eighth for anything above zero. */
export function bar(share, width) {
  if (!(share > 0) || width <= 0) return ''
  const e = Math.max(1, Math.round(Math.min(1, share) * width * 8))
  return '█'.repeat(e >> 3) + (e % 8 ? '▏▎▍▌▋▊▉'[(e % 8) - 1] : '')
}

/**
 * A chart over time in a rectangle, with its scale at the left and its dates at the foot.
 * @param {object} s  a `screen`
 * @param {{y: number, x: number, h: number, w: number}} at
 * @param {object} o
 * @param {number[]} o.now
 * @param {number[]|null} [o.before]  the period before, a dashed line behind
 * @param {string[]} o.ticks  a date for each value
 * @param {function} [o.format]  a value as text
 * @param {string} [o.ink]
 * @param {number|null} [o.cursor]  the value a mark stands on
 */
export function plot(s, { y, x, h, w }, { now, before = null, ticks, format = String, ink = C.b, cursor = null }) {
  if (h < 3 || w < 12 || !now.length) return null
  const max = niceMax(Math.max(...now, ...(before ?? [0])))
  const left = Math.max(...[max, max / 2, 0].map((v) => format(v).length)) + 1
  const cols = w - left, rows = h - 1
  const put = (r, c, text, a) => s.put(y + r, x + c, text, a, w - c)
  put(0, 0, fit(format(max), left - 1, true), C.dim)
  if (rows >= 5) put(Math.floor((rows - 1) / 2), 0, fit(format(max / 2), left - 1, true), C.dim)
  put(rows - 1, 0, fit(format(0), left - 1, true), C.dim)
  const front = line(now, max, cols, rows, { fill: !before }), back = before && line(before, max, cols, rows, { dashed: true })
  const mark = cursor == null ? -1 : now.length === 1 ? 0 : Math.round((cursor / (now.length - 1)) * (cols - 1))
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (c === mark && !front[r][c]) put(r, left + c, '│', C.dim)
    else if (front[r][c]) put(r, left + c, String.fromCodePoint(0x2800 + front[r][c]), c === mark ? C.bold : ink)
    else if (back?.[r][c]) put(r, left + c, String.fromCodePoint(0x2800 + back[r][c]), C.dim)
  }
  let free = 0
  ticks.forEach((t, i) => {
    const wide = t.length, c = Math.min(cols - wide, Math.max(0, Math.round((ticks.length === 1 ? 0 : i / (ticks.length - 1)) * (cols - 1) - (i ? wide / 2 : 0))))
    if (c < free || c < 0) return
    put(rows, left + c, t, C.dim)
    free = c + wide + 3
  })
  return { left, cols }
}

/** Seven days by 24 hours in a rectangle, Monday first: a shade for each hour, its hours under it. */
export function heat(s, { y, x, h, w }, grid, ink = C.b) {
  const cell = Math.floor((w - 4) / 24)
  if (cell < 1 || h < 8) return
  const max = Math.max(1, ...grid.flat()), tall = Math.max(1, Math.min(2, Math.floor((h - 1) / 7)))
  const sums = grid.map((r) => r.reduce((a, b) => a + b, 0)), end = 4 + cell * 24
  grid.forEach((row, d) => {
    s.put(y + d * tall, x, DAYS[d], C.dim, 4)
    row.forEach((v, c) => { for (let k = 0; k < tall; k++) { const n = level(v, max); s.put(y + d * tall + k, x + 4 + c * cell, n || !k ? SHADE[n].repeat(n ? cell : 1) : '', n ? ink : C.dim, cell) } })
    if (w >= end + 5) s.put(y + d * tall, x + end + 1, String(sums[d]), C.dim, w - end - 1)
  })
  for (let c = 0; c < 24; c += cell < 2 ? 6 : 3) s.put(y + 7 * tall, x + 4 + c * cell, String(c).padStart(2, '0'), C.dim, 3)
}

/** The last weeks as a grid of days in a rectangle, as many as fit up to a year; `days` is `{ '2026-12-28': 6 }`. */
export function calendar(s, { y, x, h, w }, days, now, ink = C.g) {
  if (h < 8 || w < 10) return
  const cell = w - 4 >= 106 ? 2 : 1, weeks = Math.min(53, Math.floor((w - 4) / cell))
  const today = Math.floor(now / DAY) * DAY, monday = today - ((new Date(today).getUTCDay() + 6) % 7) * DAY, start = monday - (weeks - 1) * 7 * DAY
  const max = Math.max(1, ...Object.values(days))
  let free = 0
  for (let k = 0; k < weeks; k++) {
    const t = start + k * 7 * DAY, d = new Date(t)
    if (d.getUTCDate() <= 7 && k * cell >= free && k * cell + 3 <= weeks * cell) { s.put(y, x + 4 + k * cell, MONTHS[d.getUTCMonth()], C.dim, 3); free = k * cell + 4 }
    for (let r = 0; r < 7; r++) {
      if (t + r * DAY > today) continue
      const n = level(days[new Date(t + r * DAY).toISOString().slice(0, 10)] ?? 0, max)
      s.put(y + 1 + r, x + 4 + k * cell, SHADE[n].repeat(n ? cell : 1), n ? ink : C.dim, cell)
    }
  }
  for (const r of [0, 2, 4]) s.put(y + 1 + r, x, DAYS[r], C.dim, 3)
}

const owners = new Map()
/** Which country each dot of a `W` by `H` grid is in, by scanning every ring a row of dots at a time. */
function ownersOf(W, H) {
  const key = `${W}x${H}`
  if (owners.has(key)) return owners.get(key)
  const grid = new Array(W * H).fill(null)
  for (const [id, rings] of Object.entries(LAND)) for (let r = 0; r < H; r++) {
    const y = ((r + 0.5) / H) * WORLD.h, cuts = []
    for (const ring of rings) for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const [ax, ay, bx, by] = [ring[j], ring[j + 1], ring[i], ring[i + 1]]
      if ((ay > y) !== (by > y)) cuts.push(ax + ((y - ay) / (by - ay)) * (bx - ax))
    }
    cuts.sort((a, b) => a - b)
    for (let i = 0; i + 1 < cuts.length; i += 2) for (let c = Math.max(0, Math.ceil((cuts[i] / WORLD.w) * W - 0.5)); c < W && ((c + 0.5) / W) * WORLD.w <= cuts[i + 1]; c++) grid[r * W + c] = id
  }
  if (owners.size > 8) owners.clear()
  owners.set(key, grid)
  return grid
}
const middle = (id) => {
  if (SMALL[id]) return SMALL[id]
  const n = LAND[id]?.flat()
  if (!n) return null
  const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2)
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]
}

/** The world in a rectangle: every country with a visit solid, the rest in light dots; one too small to draw is a full cell where it lies. `visits` is `{ IS: 13 }`. */
export function map(s, { y, x, h, w }, visits, { ink = C.b, hot = null } = {}) {
  const cols = Math.min(w, Math.floor(h * 2 * (WORLD.w / WORLD.h))), rows = Math.min(h, Math.round((cols * WORLD.h) / WORLD.w / 2))
  if (cols < 20 || rows < 4) return
  const x0 = x + Math.floor((w - cols) / 2), y0 = y + Math.floor((h - rows) / 2)
  const W = cols * 2, H = rows * 4, grid = ownersOf(W, H), drawn = new Set()
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    let land = 0, seen = 0, id = null
    for (let dx = 0; dx < 2; dx++) for (let dy = 0; dy < 4; dy++) {
      const own = grid[(r * 4 + dy) * W + c * 2 + dx]
      if (!own) continue
      if (visits[own]) { seen |= DOT[dx][dy]; id = own === hot ? own : id ?? own } else if ((c * 2 + dx + dy) % 2 === 0 && dy % 2 === 0) land |= DOT[dx][dy]
    }
    if (seen) { s.put(y0 + r, x0 + c, String.fromCodePoint(0x2800 + seen), id === hot ? C.y : ink, 1); drawn.add(id) } else if (land) s.put(y0 + r, x0 + c, String.fromCodePoint(0x2800 + land), C.dim, 1)
  }
  for (const id of Object.keys(visits)) {
    const at = !drawn.has(id) && visits[id] && middle(id)
    if (at) s.put(y0 + Math.min(rows - 1, Math.floor((at[1] / WORLD.h) * rows)), x0 + Math.min(cols - 1, Math.floor((at[0] / WORLD.w) * cols)), '⣿', id === hot ? C.y : ink, 1)
  }
}

/** A text's width in cells. */
export const widthOf = (text) => cellsOf(text).length
