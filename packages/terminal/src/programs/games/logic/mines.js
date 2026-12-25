export const MW = 16, MH = 12, MINES = 28
export const around = (x, y) => [-1, 0, 1].flatMap((dy) => [-1, 0, 1].map((dx) => [x + dx, y + dy])).filter(([a, b]) => (a !== x || b !== y) && a >= 0 && b >= 0 && a < MW && b < MH)
export const newMines = () => ({ mine: null, open: Array.from({ length: MH }, () => Array(MW).fill(false)), flag: Array.from({ length: MH }, () => Array(MW).fill(false)), cx: 0, cy: 0, state: 'play', start: null, end: null })
export const lay = (sx, sy) => {
  const m = Array.from({ length: MH }, () => Array(MW).fill(false))
  let n = 0
  while (n < MINES) {
    const x = Math.floor(Math.random() * MW), y = Math.floor(Math.random() * MH)
    if (m[y][x] || (Math.abs(x - sx) <= 1 && Math.abs(y - sy) <= 1)) continue
    m[y][x] = true; n++
  }
  return m
}
export const count = (m, x, y) => around(x, y).filter(([a, b]) => m[b][a]).length
export function reveal(s, x, y) {
  if (s.state !== 'play' || s.flag[y][x] || s.open[y][x]) return s
  const mine = s.mine ?? lay(x, y)
  const open = s.open.map((r) => r.slice())
  if (mine[y][x]) return { ...s, mine, open, state: 'lost', end: Date.now() }
  const todo = [[x, y]]
  while (todo.length) {
    const [a, b] = todo.pop()
    if (open[b][a]) continue
    open[b][a] = true
    if (!count(mine, a, b)) around(a, b).forEach(([c, d]) => { if (!open[d][c] && !s.flag[d][c]) todo.push([c, d]) })
  }
  const left = open.flat().filter((o) => !o).length
  const won = left === MINES
  return { ...s, mine, open, start: s.start ?? Date.now(), state: won ? 'won' : 'play', end: won ? Date.now() : null }
}
