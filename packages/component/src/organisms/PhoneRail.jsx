import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useSlideOut from '../hooks/useSlideOut.js'
import { pushLayer, popLayer, isTopLayer } from '../utilities/layerStack.js'

const HANDLE = 20
const HEAD = 48
const TABS = 52
const EDGE = 8
const FLING = 0.6
const CLOSE = 48
const ORDER = ['min', 'half', 'full']
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function Scrim({ onClose }) {
  const ref = useRef(null)
  useSlideOut(ref, 'fade')
  return <button ref={ref} type="button" tabIndex={-1} aria-label="Close" data-phone-rail-scrim className="kol-overlay-scrim fixed inset-0 z-[100]" onClick={onClose} />
}

/**
 * PhoneRail: A mobile screen's one rail from the foot. It lies over the stage and never beside it, so the picture never moves when the
 * rail does. 8 round it at the sides and the foot. Three rests: `min` (the handle and the head row, over the app's bottom bar), `half` (45% of the screen) and
 * `full` (up to `top`). A drag on the handle or the head row goes to the nearest rest, a fling to the end; a tap on the
 * handle steps min, half, full, min; a swipe down on the body at its top lowers it. While a ControlSlider in the body is dragged
 * by a finger, only that slider's row is drawn. Its body takes `data-density="phone"`.
 * It rises from the foot when it is first drawn and goes down when it is no longer drawn; reduced motion shows and hides it at once.
 * A tablet held upright gets the same rail, as wide as the screen.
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
 * @param {boolean}             [modal=false]      a scrim behind it, which closes the catalog on a press, as Escape does; the focus goes in and comes back
 * @param {string}              [label='Settings'] the rail's name
 * @param {ReactNode}           [children]         the body
 */
export default function PhoneRail({ rest = 'half', onRest, head, tabs, catalog = null, onCloseCatalog, top, half, bottomClear = 91, fit = false, modal = false, label = 'Settings', children }) {
  const MIN = HANDLE + (head != null ? HEAD : tabs ? TABS : 0)
  const [, setSize] = useState(0)
  const ref = useRef(null)
  const frameRef = useRef(null)
  const bodyRef = useRef(null)
  const safeRef = useRef(null)
  const safeTopRef = useRef(null)
  const d = useRef(null)
  useSlideOut(ref)

  const frame = () => frameRef.current?.getBoundingClientRect() ?? { top: 0, bottom: window.innerHeight, height: window.innerHeight }
  const at = catalog ? 'full' : rest
  const hugs = fit && !!catalog
  const topEdge = () => {
    const f = frame()
    if (top === 'safe') return f.top + (safeTopRef.current?.offsetHeight ?? 0)
    if (typeof top === 'number') return f.top + top
    return top?.current ? top.current.getBoundingClientRect().bottom : f.top + 64
  }
  const heightOf = (r) => {
    const f = frame()
    const halfTop = typeof half === 'number' ? f.top + half : half?.current ? half.current.getBoundingClientRect().bottom : null
    return r === 'min' ? MIN + Math.max(0, bottomClear + (safeRef.current?.offsetHeight ?? 0) - EDGE) : Math.round((r === 'half' ? (halfTop != null ? f.bottom - halfTop : f.height * 0.45) : f.bottom - topEdge()) - EDGE)
  }

  useLayoutEffect(() => {
    const on = () => setSize((n) => n + 1)
    on()
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])

  const live = useRef({})
  live.current = { catalog, at, hugs, modal, onRest, onCloseCatalog, heightOf }

  const back = () => {
    const node = ref.current
    if (!node) return
    node.style.transform = ''
    if (!live.current.hugs) node.style.height = `${live.current.heightOf(live.current.at)}px`
  }
  const settle = (h, h0, v) => {
    const { catalog: cat, onRest: set, onCloseCatalog: close, heightOf: tall } = live.current
    if (cat) {
      if (v > FLING || h0 - h > CLOSE) { close?.(); requestAnimationFrame(() => requestAnimationFrame(back)) } else back()
      return
    }
    back()
    if (Math.abs(v) > FLING) { set?.(v < 0 ? 'full' : 'min'); return }
    set?.(ORDER.map((r) => [r, Math.abs(tall(r) - h)]).sort((a, b) => a[1] - b[1])[0][0])
  }
  const start = (y) => { d.current = { y, h0: ref.current.getBoundingClientRect().height, full: live.current.heightOf('full'), t: performance.now(), last: y, moved: false } }
  const move = (y) => {
    const s = d.current
    const node = ref.current
    if (!s || !node) return
    if (!s.moved && Math.abs(y - s.y) > 6) { s.moved = true; node.setAttribute('data-dragging', '') }
    if (!s.moved) return
    const now = performance.now()
    s.v = (y - s.last) / Math.max(1, now - s.t)
    s.t = now
    s.last = y
    if (live.current.catalog) node.style.transform = `translateY(${Math.max(0, y - s.y)}px)`
    else node.style.height = `${Math.max(MIN, Math.min(s.full, s.h0 - (y - s.y)))}px`
  }
  const end = () => {
    const s = d.current
    d.current = null
    if (!s?.moved) return false
    ref.current?.removeAttribute('data-dragging')
    settle(s.h0 - (s.last - s.y), s.h0, s.v ?? 0)
    return true
  }
  const grab = {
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
    onPointerCancel: () => { if (d.current?.moved) { ref.current?.removeAttribute('data-dragging'); back() } d.current = null },
  }

  useLayoutEffect(() => {
    const el = bodyRef.current
    if (!el) return undefined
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
  }, [at, catalog])

  useEffect(() => {
    if (!modal) return undefined
    const layer = pushLayer()
    const before = document.activeElement
    ref.current?.focus({ preventScroll: true })
    const onKey = (e) => {
      if (!isTopLayer(layer)) return
      if (e.key === 'Escape') { live.current.onCloseCatalog?.(); return }
      if (e.key !== 'Tab') return
      const nodes = [...(ref.current?.querySelectorAll(FOCUSABLE) ?? [])]
      const now = document.activeElement
      const to = !nodes.length ? ref.current : !ref.current.contains(now) ? nodes[0] : e.shiftKey && (now === nodes[0] || now === ref.current) ? nodes.at(-1) : !e.shiftKey && now === nodes.at(-1) ? nodes[0] : null
      if (to) { e.preventDefault(); to.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      popLayer(layer)
      document.removeEventListener('keydown', onKey)
      if (before instanceof HTMLElement) before.focus({ preventScroll: true })
    }
  }, [modal])

  return (
    <>
      <span ref={frameRef} aria-hidden="true" className="pointer-events-none invisible fixed inset-0" />
      <span ref={safeRef} aria-hidden="true" className="pointer-events-none invisible fixed bottom-0 left-0 h-(--kol-safe-bottom) w-px" />
      <span ref={safeTopRef} aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 h-[calc(var(--kol-safe-top)+8px)] w-px" />
      {modal && <Scrim onClose={onCloseCatalog} />}
      <section
        ref={ref}
        aria-label={label}
        {...(modal ? { role: 'dialog', 'aria-modal': true, tabIndex: -1 } : {})}
        data-phone-rail={at}
        className={`fixed inset-x-2 bottom-2 flex flex-col overflow-hidden bg-surface-secondary shadow-(--kol-shadow-rail-up) outline-none has-[[data-slider-drag]]:bg-transparent has-[[data-slider-drag]]:shadow-none ${modal ? 'z-[200]' : catalog ? 'z-50' : 'z-30'}`}
        style={hugs ? { maxHeight: heightOf('full') } : { height: heightOf(at) }}
      >
        <div className="shrink-0 touch-none" {...grab} data-phone-grab>
          <button type="button" aria-label={at === 'min' ? 'Raise the settings' : 'Lower the settings'} data-phone-handle
            className="flex h-5 w-full items-center justify-center outline-none">
            <span className="h-1 w-9 rounded-full bg-(--kol-fg-24)" />
          </button>
          {head != null && <div data-density="phone" className="flex h-12 items-center gap-2 px-(--kol-phone-margin)" data-phone-head>{head}</div>}
          {head == null && tabs && !catalog && <div data-density="phone" className="px-(--kol-phone-margin) pb-2" data-phone-tabs>{tabs}</div>}
        </div>
        <div data-density="phone" className="flex min-h-0 flex-1 flex-col" data-phone-fold>
          {head != null && tabs && !catalog && <div className="shrink-0 px-(--kol-phone-margin) pb-2" data-phone-tabs>{tabs}</div>}
          <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[max(16px,calc(var(--kol-safe-bottom)-8px))]" data-phone-body>
            {catalog || children}
          </div>
        </div>
      </section>
    </>
  )
}
