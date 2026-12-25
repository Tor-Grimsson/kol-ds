export const SW = 32, SH = 16
export const DIRS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] }
export const SPEEDS = { 1: ['slow', 180], 2: ['normal', 130], 3: ['fast', 85] }
export const food = (body) => {
  for (;;) {
    const f = [Math.floor(Math.random() * SW), Math.floor(Math.random() * SH)]
    if (!body.some(([x, y]) => x === f[0] && y === f[1])) return f
  }
}
export const newSnake = () => {
  const body = [[8, 8], [7, 8], [6, 8]]
  return { body, dir: [1, 0], next: [1, 0], food: food(body), dead: false, score: 0 }
}
