
const HOLD_MS = 500
const SLOP_PX = 6

export function armLongPress(e, fire) {
  if (e.pointerType !== 'touch') return { move: () => {}, cancel: () => {} }
  const x = e.clientX, y = e.clientY
  let t = setTimeout(() => { t = null; fire() }, HOLD_MS)
  const cancel = () => { if (t) { clearTimeout(t); t = null } }
  const move = (ev) => { if (t && Math.hypot(ev.clientX - x, ev.clientY - y) > SLOP_PX) cancel() }
  return { move, cancel }
}
