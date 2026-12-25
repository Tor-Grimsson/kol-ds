/**
 * A right-edge rail's width after a drag ends: let go more than `snap` under `min` and it closes (null); otherwise clamped.
 * @param {number} width  the width the drag reached
 * @param {number} min    the smallest open width
 * @param {number} max    the largest width
 * @param {number} snap   how far under `min` closes it
 * @returns {number|null}
 */
export function settleWidth(width, min, max, snap) {
  if (width < min - snap) return null
  return Math.max(min, Math.min(max, width))
}

/**
 * The width a key on a right-edge grip gives: ArrowLeft grows, ArrowRight shrinks, by 16 or with Shift 64; null for any other key.
 * @param {string}  key    the event's key
 * @param {boolean} shift  Shift held
 * @param {number}  width  the width now
 * @param {number}  min    the smallest width
 * @param {number}  max    the largest width
 * @returns {number|null}
 */
export function keyWidth(key, shift, width, min, max) {
  const step = shift ? 64 : 16
  const d = key === 'ArrowLeft' ? step : key === 'ArrowRight' ? -step : null
  return d == null ? null : Math.max(min, Math.min(max, width + d))
}
