import { useLayoutEffect, useRef, useState } from 'react'

const HANDLE = 20
const HEAD = 52
const TABS = 52
const FLING = 0.6
const CLOSE = 48
const ORDER = ['min', 'half', 'full']
const SIDE = 768

/**
 * PhoneRail: A phone screen's one rail. It lies over the stage and never beside it, so the picture never moves when the
 * rail does. Three rests: `min` (the handle and the head row, over the app's bottom bar), `half` (45% of the screen) and
 * `full` (up to `top`). A drag on the handle or the head row goes to the nearest rest, a fling to the end; a tap on the
 * handle steps min, half, full, min; a swipe down on the body at its top lowers it. While a ControlSlider in the body is dragged
 * by a finger, only that slider's row is drawn. Its body takes `data-density="phone"`.
 *
 * On a tablet held upright (a frame 768 or wider) it stands at the right side, 360 wide, from `top` to the foot, with no
 * handle and no drag: every rest is the same there, so a rail that comes and goes is drawn only while it is open.
 * `--kol-phone-rail-w` is its width there, else 0, so a stage, a page and the places bar end where it begins.
 *
 * @param {'min'|'half'|'full'} [rest='half']      the height
 * @param {Function}            [onRest]           `(rest) => void`, asked for by a drag, a fling, a swipe or the handle
 * @param {ReactNode}           [head]             the head row's controls, such as PhoneButton; unset, no head row, and the tabs show at `min`
 * @param {ReactNode}           [tabs]             the row under the head, not drawn while a catalog is open
 * @param {ReactNode}           [catalog=null]     takes the body and the full height, such as PhoneCatalog
 * @param {Function}            [onCloseCatalog]   a swipe down closes the catalog
 * @param {number|Object}       [top]              where `full` ends: px from the screen's top, or a ref (PhoneTopBar's)
 *                                                 `'safe'`, just under the status band, for a window over a list screen
 * @param {number|Object}       [half]             where `half` begins: px from the screen's top, or a ref to the part it rests under; unset, 45% of the screen
 * @param {boolean}             [fit=false]        a catalog's rail is as tall as what is in it, never over `full`
 * @param {number}              [bottomClear=91]   what `min` leaves for the app's bottom bar
 * @param {string}              [label='Settings'] the rail's name
 * @param {ReactNode}           [children]         the body
 */
export default function PhoneRail({ rest = 'half', onRest, head, tabs, catalog = null, onCloseCatalog, top, half, bottomClear = 91, fit = false, label = 'Settings', children }) {
  const MIN = HANDLE + (head != null ? HEAD : tabs ? TABS : 0)
  const [drag, setDrag] = useState(null)
  const [, setSize] = useState(0)
  const ref = useRef(null)
  const frameRef = useRef(null)
  const bodyRef = useRef(null)
  const safeRef = useRef(null)
  const safeTopRef = useRef(null)
  const d = useRef(null)

  const frame = () => frameRef.current?.getBoundingClientRect() ?? { top: 0, bottom: window.innerHeight, height: window.innerHeight, width: window.innerWidth }
  const side = frame().width >= SIDE
  const at = catalog ? 'full' : side && rest === 'min' ? 'half' : rest
  const page = side && !!catalog
  const hugs = fit && !!catalog && !side
  const topEdge = () => {
    const f = frame()
    if (page) return f.top
    if (top === 'safe') return f.top + (safeTopRef.current?.offsetHeight ?? 0)
    if (typeof top === 'number') return f.top + top
    return top?.current ? top.current.getBoundingClientRect().bottom : f.top + 64
  }
  const heightOf = (r) => {
    const f = frame()
    const halfTop = typeof half === 'number' ? f.top + half : half?.current ? half.current.getBoundingClientRect().bottom : null
    return r === 'min' ? MIN + bottomClear + (safeRef.current?.offsetHeight ?? 0) : r === 'half' && !side ? Math.round(halfTop != null ? f.bottom - halfTop : f.height * 0.45) : Math.round(f.bottom - topEdge())
  }

  useLayoutEffect(() => {
    const on = () => setSize((n) => n + 1)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])

  const d0 = useRef(0)
  const live = useRef({})
  live.current = { catalog, onRest, onCloseCatalog }

  const settle = (h, v) => {
    const { catalog: cat, onRest: set, onCloseCatalog: close } = live.current
    if (cat) { if (v > FLING || d0.current - h > CLOSE) close?.(); return }
    if (Math.abs(v) > FLING) { set?.(v < 0 ? 'full' : 'min'); return }
    set?.(ORDER.map((r) => [r, Math.abs(heightOf(r) - h)]).sort((a, b) => a[1] - b[1])[0][0])
  }
  const start = (y) => { d0.current = ref.current.getBoundingClientRect().height; d.current = { y, h0: d0.current, t: performance.now(), last: y, moved: false } }
  const move = (y) => {
    const s = d.current
    if (!s) return
    if (!s.moved && Math.abs(y - s.y) > 6) s.moved = true
    if (!s.moved) return
    const now = performance.now()
    s.v = (y - s.last) / Math.max(1, now - s.t)
    s.t = now
    s.last = y
    setDrag(Math.max(MIN, Math.min(hugs ? s.h0 : heightOf('full'), s.h0 - (y - s.y))))
  }
  const end = () => {
    const s = d.current
    d.current = null
    if (!s?.moved) return false
    settle(s.h0 - (s.last - s.y), s.v ?? 0)
    setDrag(null)
    return true
  }
  const grab = side ? {} : {
    onPointerDown: (e) => {
      const handle = !!e.target.closest('[data-phone-handle]')
      if (e.target.closest('button, input, select, [role=slider]') && !handle) return
      start(e.clientY)
      d.current.handle = handle
      e.currentTarget.setPointerCapture?.(e.pointerId)
    },
    onPointerMove: (e) => move(e.clientY),
    onPointerUp: () => {
      const was = d.current
      if (!end() && was?.handle && !catalog) onRest?.(at === 'min' ? 'half' : at === 'half' ? 'full' : 'min')
    },
    onPointerCancel: () => { d.current = null; setDrag(null) },
  }

  useLayoutEffect(() => {
    const el = bodyRef.current
    if (!el || side) return undefined
    let s = null
    const held = () => !!ref.current?.querySelector('[data-slider-drag]')
    const ts = (e) => { s = el.scrollTop <= 0 || e.target.closest?.('[data-catalog-head]') ? { y: e.touches[0].clientY, on: false } : null }
    const tm = (e) => {
      if (held()) { e.preventDefault(); s = null; return }
      if (!s) return
      const y = e.touches[0].clientY
      if (!s.on && y - s.y > 8) { s.on = true; start(s.y) }
      if (s.on) { e.preventDefault(); move(y) }
    }
    const te = () => { if (s?.on) end(); s = null }
    el.addEventListener('touchstart', ts, { passive: true })
    el.addEventListener('touchmove', tm, { passive: false })
    el.addEventListener('touchend', te)
    el.addEventListener('touchcancel', te)
    return () => {
      el.removeEventListener('touchstart', ts)
      el.removeEventListener('touchmove', tm)
      el.removeEventListener('touchend', te)
      el.removeEventListener('touchcancel', te)
    }
  }, [at, catalog, side])

  const shown = drag != null || at !== 'min'
  return (
    <>
      <span ref={frameRef} aria-hidden="true" className="pointer-events-none invisible fixed inset-0" />
      <span ref={safeRef} aria-hidden="true" className="pointer-events-none invisible fixed bottom-0 left-0 h-(--kol-safe-bottom) w-px" />
      <span ref={safeTopRef} aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 h-[calc(var(--kol-safe-top)+8px)] w-px" />
      <section
        ref={ref}
        aria-label={label}
        data-phone-rail={at}
        data-side={side ? (catalog ? 'over' : 'beside') : undefined}
        data-dragging={drag != null ? '' : undefined}
        className={`fixed right-0 bottom-0 flex flex-col overflow-hidden bg-surface-secondary shadow-(--kol-shadow-rail-up) ${side ? `w-[360px] ${page ? 'pt-[calc(var(--kol-safe-top)+8px)]' : 'rounded-tl-[16px]'}` : 'left-0 rounded-t-[16px]'} has-[[data-slider-drag]]:bg-transparent has-[[data-slider-drag]]:shadow-none ${catalog ? 'z-50' : 'z-30'}`}
        style={hugs && drag == null ? { maxHeight: heightOf('full') } : { height: drag ?? heightOf(at) }}
      >
        {!page && <div className={`shrink-0 ${side ? 'pt-2' : 'touch-none'}`} {...grab} data-phone-grab>
          {!side && <button type="button" aria-label={at === 'min' ? 'Raise the settings' : 'Lower the settings'} data-phone-handle
            className="flex h-5 w-full items-center justify-center outline-none">
            <span className="h-1 w-9 rounded-full bg-(--kol-fg-24)" />
          </button>}
          {head != null && <div data-density="phone" className="flex h-[52px] items-center gap-1 px-(--kol-phone-margin) [&_[data-phone-button]:first-child]:-ml-3 [&_[data-phone-button]:last-child]:-mr-3" data-phone-head>{head}</div>}
          {head == null && tabs && !catalog && <div data-density="phone" className="px-(--kol-phone-margin) pb-2" data-phone-tabs>{tabs}</div>}
        </div>}
        <div data-density="phone" className={`flex min-h-0 flex-1 flex-col ${shown ? '' : 'invisible'}`}>
          {head != null && tabs && !catalog && <div className="shrink-0 px-(--kol-phone-margin) pb-2" data-phone-tabs>{tabs}</div>}
          <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[max(16px,var(--kol-safe-bottom))]" data-phone-body>
            {catalog || children}
          </div>
        </div>
      </section>
    </>
  )
}
