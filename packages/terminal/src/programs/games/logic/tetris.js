export const TW = 10, TH = 20
export const KINDS = ['I', 'O', 'T', 'S', 'Z', 'J', 'L']

const SHAPES = {
  I: [4, [[0, 1], [1, 1], [2, 1], [3, 1]]],
  O: [2, [[0, 0], [1, 0], [0, 1], [1, 1]]],
  T: [3, [[1, 0], [0, 1], [1, 1], [2, 1]]],
  S: [3, [[1, 0], [2, 0], [0, 1], [1, 1]]],
  Z: [3, [[0, 0], [1, 0], [1, 1], [2, 1]]],
  J: [3, [[0, 0], [0, 1], [1, 1], [2, 1]]],
  L: [3, [[2, 0], [0, 1], [1, 1], [2, 1]]],
}
export const cellsOf = (t, r) => {
  const [n, cells] = SHAPES[t]
  let out = cells
  for (let i = 0; i < r % 4; i++) out = out.map(([x, y]) => [n - 1 - y, x])
  return out
}

const KICKS = [
  [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],
  [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],
  [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],
  [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
]
const KICKS_I = [
  [[0, 0], [-2, 0], [1, 0], [-2, 1], [1, -2]],
  [[0, 0], [-1, 0], [2, 0], [-1, -2], [2, 1]],
  [[0, 0], [2, 0], [-1, 0], [2, -1], [-1, 2]],
  [[0, 0], [1, 0], [-2, 0], [1, 2], [-2, -1]],
]

export const bag = (rand = Math.random) => {
  const b = KINDS.slice()
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  return b
}

export const spawn = (t) => ({ t, r: 0, x: t === 'O' ? 4 : 3, y: t === 'I' ? -1 : 0 })
export const emptyWell = () => Array.from({ length: TH }, () => Array(TW).fill(null))
export const fits = (well, p) => cellsOf(p.t, p.r).every(([cx, cy]) => {
  const x = p.x + cx, y = p.y + cy
  return x >= 0 && x < TW && y < TH && (y < 0 || !well[y][x])
})
const take = (s, rand) => {
  const queue = s.queue.length > 1 ? s.queue : [...s.queue, ...bag(rand)]
  return { t: queue[0], queue: queue.slice(1) }
}
export const newTetris = (rand = Math.random) => {
  const { t, queue } = take({ queue: [] }, rand)
  return { well: emptyWell(), p: spawn(t), queue, held: null, swapped: false, lines: 0, score: 0, over: false }
}
export const levelOf = (lines) => Math.floor(lines / 10) + 1
export const POINTS = [0, 100, 300, 500, 800]
export const speedOf = (level) => Math.max(16, Math.round(1000 * (0.8 - (level - 1) * 0.007) ** (level - 1)))

export const move = (s, dx) => {
  if (s.over) return s
  const p = { ...s.p, x: s.p.x + dx }
  return fits(s.well, p) ? { ...s, p } : s
}
export const turn = (s) => {
  if (s.over || s.p.t === 'O') return s
  const kicks = (s.p.t === 'I' ? KICKS_I : KICKS)[s.p.r]
  for (const [kx, ky] of kicks) {
    const p = { ...s.p, r: (s.p.r + 1) % 4, x: s.p.x + kx, y: s.p.y + ky }
    if (fits(s.well, p)) return { ...s, p }
  }
  return s
}
export const landing = (s) => { let p = s.p; while (fits(s.well, { ...p, y: p.y + 1 })) p = { ...p, y: p.y + 1 }; return p }

export const settle = (s, rand = Math.random) => {
  const well = s.well.map((r) => r.slice())
  cellsOf(s.p.t, s.p.r).forEach(([cx, cy]) => { if (s.p.y + cy >= 0) well[s.p.y + cy][s.p.x + cx] = s.p.t })
  const kept = well.filter((r) => !r.every(Boolean))
  const cleared = TH - kept.length
  const rest = [...Array.from({ length: cleared }, () => Array(TW).fill(null)), ...kept]
  const { t, queue } = take(s, rand)
  const p = spawn(t)
  return { ...s, well: rest, p, queue, swapped: false, lines: s.lines + cleared, score: s.score + POINTS[Math.min(cleared, 4)] * levelOf(s.lines), over: !fits(rest, p) }
}
export const fall = (s, rand) => {
  if (s.over) return s
  const p = { ...s.p, y: s.p.y + 1 }
  return fits(s.well, p) ? { ...s, p } : settle(s, rand)
}
export const hardDrop = (s, rand) => (s.over ? s : settle({ ...s, p: landing(s) }, rand))
export const hold = (s, rand = Math.random) => {
  if (s.over || s.swapped) return s
  if (s.held) return { ...s, p: spawn(s.held), held: s.p.t, swapped: true }
  const { t, queue } = take(s, rand)
  return { ...s, p: spawn(t), queue, held: s.p.t, swapped: true }
}
export const mini = (t) => {
  const rows = Array.from({ length: 2 }, () => Array(4).fill('  '))
  if (t) {
    const cells = cellsOf(t, 0)
    const my = Math.min(...cells.map(([, y]) => y))
    cells.forEach(([x, y]) => { rows[y - my][x] = '██' })
  }
  return rows.map((r) => r.join(''))
}
