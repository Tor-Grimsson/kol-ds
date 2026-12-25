export const DW = 10, DH = 18
export const PIECES = [
  [[0, 0], [1, 0]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 0], [0, 1], [1, 1]],
  [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
  [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]],
  [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]],
]
export const randomPiece = () => PIECES[Math.floor(Math.random() * PIECES.length)]
export const at = (cells) => ({ cells, x: 4, y: 0 })
export const rot = (cells) => {
  const r = cells.map(([x, y]) => [-y, x])
  const mx = Math.min(...r.map((c) => c[0])), my = Math.min(...r.map((c) => c[1]))
  return r.map(([x, y]) => [x - mx, y - my])
}
export const fits = (well, p) => p.cells.every(([cx, cy]) => {
  const x = p.x + cx, y = p.y + cy
  return x >= 0 && x < DW && y < DH && (y < 0 || !well[y][x])
})
export const newDrop = () => ({ well: Array.from({ length: DH }, () => Array(DW).fill(false)), p: at(randomPiece()), next: randomPiece(), held: null, swapped: false, lines: 0, score: 0, over: false })
export const levelOf = (lines) => Math.floor(lines / 10) + 1
export const POINTS = [0, 100, 300, 500, 800]
export const landing = (s) => { let p = s.p; while (fits(s.well, { ...p, y: p.y + 1 })) p = { ...p, y: p.y + 1 }; return p }

export const settle = (s) => {
  const well = s.well.map((r) => r.slice())
  s.p.cells.forEach(([cx, cy]) => { if (s.p.y + cy >= 0) well[s.p.y + cy][s.p.x + cx] = true })
  const kept = well.filter((r) => !r.every(Boolean))
  const cleared = DH - kept.length
  const rest = [...Array.from({ length: cleared }, () => Array(DW).fill(false)), ...kept]
  const p = at(s.next)
  return { ...s, well: rest, p, next: randomPiece(), swapped: false, lines: s.lines + cleared, score: s.score + POINTS[Math.min(cleared, 4)] * levelOf(s.lines), over: !fits(rest, p) }
}
export const fall = (s) => {
  if (s.over) return s
  const p = { ...s.p, y: s.p.y + 1 }
  return fits(s.well, p) ? { ...s, p } : settle(s)
}
export const mini = (cells) => {
  const rows = Array.from({ length: 3 }, () => Array(3).fill('  '))
  ;(cells ?? []).forEach(([x, y]) => { if (rows[y]) rows[y][x] = '<>' })
  return rows.map((r) => r.join(''))
}
