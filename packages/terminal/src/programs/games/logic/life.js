export const LW = 48, LH = 22
export const empty = () => Array.from({ length: LH }, () => Array(LW).fill(false))
export const seed = () => Array.from({ length: LH }, () => Array.from({ length: LW }, () => Math.random() < 0.22))
export const step = (g) => g.map((row, y) => row.map((alive, x) => {
  let n = 0
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    if (dx || dy) n += g[(y + dy + LH) % LH][(x + dx + LW) % LW] ? 1 : 0
  }
  return n === 3 || (alive && n === 2)
}))
export const PATTERNS = {
  1: ['glider', ['.#.', '..#', '###']],
  2: ['pulsar', ['..###...###..', '.............', '#....#.#....#', '#....#.#....#', '#....#.#....#', '..###...###..', '.............', '..###...###..', '#....#.#....#', '#....#.#....#', '#....#.#....#', '.............', '..###...###..']],
  3: ['glider gun', ['........................#...........', '......................#.#...........', '............##......##............##', '...........#...#....##............##', '##........#.....#...##..............', '##........#...#.##....#.#...........', '..........#.....#.......#...........', '...........#...#....................', '............##......................']],
  4: ['r-pentomino', ['.##', '##.', '.#.']],
}
export const place = ([, rows]) => {
  const g = empty()
  const top = Math.floor((LH - rows.length) / 2), left = Math.floor((LW - rows[0].length) / 2)
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') g[top + y][left + x] = true }))
  return g
}
