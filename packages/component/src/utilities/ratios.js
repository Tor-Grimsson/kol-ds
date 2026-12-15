export const RATIOS = [[9, 16], [3, 5], [4, 5], [1, 1], [5, 4], [5, 3], [16, 9]]

export function nearestRatio(w, h) {
  if (!w || !h) return '1 / 1'
  const target = Math.log(w / h)
  let best = { d: Infinity, css: '1 / 1' }
  for (const [a, b] of RATIOS) {
    const d = Math.abs(Math.log(a / b) - target)
    if (d < best.d) best = { d, css: `${a} / ${b}` }
  }
  return best.css
}
