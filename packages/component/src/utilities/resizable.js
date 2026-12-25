const round = (v) => Math.round(v * 1000) / 1000

/**
 * Moves `delta` percent across the handle between panel `i` and panel `i + 1`, as far as both panels' limits allow.
 * @param {number[]} sizes    the panels' sizes in percent, summing to 100
 * @param {number}   i        the panel before the handle
 * @param {number}   delta    percent to give the panel before the handle (negative takes it away)
 * @param {{min:number,max:number}[]} limits  each panel's smallest and largest size in percent
 * @returns {number[]} the new sizes
 */
export function moveSplit(sizes, i, delta, limits) {
  const a = sizes[i], b = sizes[i + 1]
  const la = limits[i] ?? { min: 0, max: 100 }, lb = limits[i + 1] ?? { min: 0, max: 100 }
  const lo = Math.max(la.min - a, b - lb.max)
  const hi = Math.min(la.max - a, b - lb.min)
  const d = Math.max(lo, Math.min(hi, delta))
  const next = sizes.slice()
  next[i] = round(a + d)
  next[i + 1] = round(b - d)
  return next
}

/**
 * The starting sizes: panels with a `defaultSize` keep it, the rest share what is left equally.
 * @param {(number|undefined)[]} defaults  each panel's default size in percent, or undefined
 * @returns {number[]} sizes summing to 100
 */
export function startSizes(defaults) {
  const given = defaults.reduce((s, d) => s + (d ?? 0), 0)
  const free = defaults.filter((d) => d == null).length
  const share = free ? Math.max(0, 100 - given) / free : 0
  const sizes = defaults.map((d) => (d == null ? share : d))
  const total = sizes.reduce((s, v) => s + v, 0) || 1
  return sizes.map((v) => round((v * 100) / total))
}

/**
 * The key a handle steps by: arrows 1, Shift 10, Home and End to the limits; null for any other key.
 * @param {string}  key         the event's key
 * @param {boolean} shift       Shift held
 * @param {boolean} horizontal  the group lays out left to right
 * @returns {number|'min'|'max'|null} percent to move, or a limit
 */
export function keyStep(key, shift, horizontal) {
  const step = shift ? 10 : 1
  const fwd = horizontal ? 'ArrowRight' : 'ArrowDown'
  const back = horizontal ? 'ArrowLeft' : 'ArrowUp'
  if (key === fwd) return step
  if (key === back) return -step
  if (key === 'Home') return 'min'
  if (key === 'End') return 'max'
  return null
}

/**
 * A Rail's size after a drag ends: below `min` by more than `snap` it closes (null); otherwise clamped.
 * @param {number} size  the size the drag reached, before clamping
 * @param {number} min   the smallest open size
 * @param {number} max   the largest size
 * @param {number} [snap]  how far past `min` closes it; no snap, never closes
 * @returns {number|null} the size, or null to close
 */
export function settleRail(size, min, max, snap) {
  if (snap != null && size < min - snap) return null
  return Math.max(min, Math.min(max, size))
}
