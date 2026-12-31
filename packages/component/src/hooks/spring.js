/**
 * spring: A spring's curve from its bounce.
 *
 * `springAt(t, bounce)` is how far it has gone at `t` from 0 to 1: 0 at the start, 1 at rest, past 1 as it overshoots.
 * `bounce` is 0 for none, to 1 for a spring that never rests. `springBounce(y)` is the bounce whose spring stands at `y`
 * when `t` is a quarter; there the curve rises with the bounce all the way.
 */
const RATE = 4 * Math.PI

export function springAt(t, bounce = 0) {
  const damp = 1 - Math.min(1, Math.max(0, bounce))
  const fall = Math.exp(-damp * RATE * t)
  const turn = Math.sqrt(1 - damp * damp)
  if (turn < 1e-4) return 1 - fall * (1 + RATE * t)
  return 1 - fall * (Math.cos(turn * RATE * t) + (damp / turn) * Math.sin(turn * RATE * t))
}

export function springBounce(y) {
  let low = 0, high = 1
  for (let i = 0; i < 24; i++) {
    const mid = (low + high) / 2
    if (springAt(0.25, mid) < y) low = mid
    else high = mid
  }
  return (low + high) / 2
}
