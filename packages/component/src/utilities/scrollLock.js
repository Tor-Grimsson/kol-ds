const FLOAT = '.kol-popover-float'
let locks = 0

const movable = (el, dx, dy) => {
  const cs = getComputedStyle(el)
  const y = /(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight
  const x = /(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth
  if (y && dy < 0 && el.scrollTop > 0) return true
  if (y && dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true
  if (x && dx < 0 && el.scrollLeft > 0) return true
  if (x && dx > 0 && el.scrollLeft + el.clientWidth < el.scrollWidth - 1) return true
  return false
}

const wheel = (e) => {
  const float = e.target.closest?.(FLOAT)
  if (float) for (let el = e.target; el; el = el === float ? null : el.parentElement) if (movable(el, e.deltaX, e.deltaY)) return
  if (e.cancelable) e.preventDefault()
}
const touch = (e) => { if (!e.target.closest?.(FLOAT) && e.cancelable) e.preventDefault() }

/** Holds the page still while a menu is open: a wheel or a touch moves only a list inside an open float, never what is behind it.
 *  Counted, so nested menus hold it once. Returns the release. */
export function lockScroll() {
  if (locks++ === 0) {
    window.addEventListener('wheel', wheel, { capture: true, passive: false })
    window.addEventListener('touchmove', touch, { capture: true, passive: false })
  }
  let held = true
  return () => {
    if (!held) return
    held = false
    if (--locks === 0) {
      window.removeEventListener('wheel', wheel, { capture: true })
      window.removeEventListener('touchmove', touch, { capture: true })
    }
  }
}
