import { useEffect, useRef, useState } from 'react'
import { pushLayer, popLayer, isTopLayer } from '../utilities/layerStack.js'
import { createPortal } from 'react-dom'
import { IconLoader } from '@kolkrabbi/kol-icons'
import CloseButton from '../molecules/CloseButton.jsx'
import Divider from '../atoms/Divider.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import useGrabEdge from '../hooks/useGrabEdge.js'

/* taxonomy-ok: nests kol-icons's Icon (a package import the relative-import
 * check can't see). */

let locks = 0
let savedOverflow = ''
const lockScroll = () => { if (locks++ === 0) { savedOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden' } }
const unlockScroll = () => { if (--locks === 0) document.body.style.overflow = savedOverflow }

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Rail — A surface docked to an edge. A surface docked to an edge (RailOverlay, kol-monitor 2026-10-17 — user ruling: *"rail and overlay"*).
 * Anything docked to an edge — left, right, top or bottom — that collapses and expands is a rail; anything
 * floating over the page that closes is an overlay. Drawer, shelf, panel and sheet are retired as names
 * (`ShellDrawer` is this component's old name, an alias).
 *
 *   mode="over" (default) — the rail slides over the page on a scrim, with focus trap, Escape and scroll lock:
 *                           what ShellDrawer always was.
 *   mode="push"           — the rail sits in the layout and pushes it: inline, no scrim, no trap; `open`
 *                           expands it, closed it collapses to nothing. Its parent owns the flex row/column.
 *   resizable             — a grab line on the inner edge (the edge facing the page) drags the rail's size
 *                           between `minSize` and `maxSize`; on a bottom rail that is its TOP edge.
 *
 * Formerly — the edge drawer: a portalled panel that slides in from the
 * left, right or BOTTOM viewport edge over a dimming backdrop. Distinct from Modal
 * (centered prompt/confirm) and FullscreenOverlay (fills the whole viewport,
 * not an edge sheet). Escape, backdrop click and the built-in close button
 * all call `onClose`; body scroll locks while open; focus moves into the
 * panel on open, is trapped there, and returns to the opener on close.
 *
 * The slide transition is gated on prefers-reduced-motion: reduced users get
 * an instant mount/unmount with no transform animation.
 *
 * Presentational shell — the parent owns the open state and supplies the
 * header slot and body; no navigation or routing logic lives here.
 *
 * @param {'patch'|'page'|'settings'|'bottom'} role  THE JOB (RailRoles, 2026-10-25): the side, tier, scrim and key of one of
 *                                  the four rails every tool has (`RAIL_ROLES` above), and the phone rule under 768 — the patch
 *                                  rail turns bottom, a settings-shaped rail fills the screen. Explicit props win; `useRailKey`
 *                                  binds the key. Unset = the rail as before
 * @param {Object}        style     on the panel, last
 * @param {ReactNode}     nav       A RAIL INSIDE THE RAIL (review 2, 2026-10-25 — *"like a siderail in the bottom rail"*): `RailNav`, the
 *                                  collapsed nav rail's 48 icon column, stood at the panel's edge with the header, body and foot
 *                                  padded beside it — so a bottom rail over the nav rail carries its views as glyphs under it
 * @param {'app'|'site'}  variant   THE TIER (RailKit, kol-monitor 2026-10-24): its width when `width` / `height` is not given
 *                                  (`--kol-rail-w-app` 320 · `--kol-rail-w-site` 380) and its padding (`--kol-pad-rail-app` ·
 *                                  `--kol-pad-rail-site`), kol-theme's tokens — so the settings rail and a page rail of one
 *                                  app are one size. Unset = the rail as before (`--kol-pad-overlay`, the width yours)
 * @param {ReactNode}     footer    a FOOT pinned below the scrolling body (fxr's transport dock; `RailFoot` is its shape) —
 *                                  the body scrolls, the foot does not; the Rail draws it as a band with a full-width rule
 *                                  (2026-10-25), so nothing inside it draws a rule
 * @param {'over'|'push'|'docked'} mode  over the page (default), in the layout pushing it, or `docked`: a frame always at its edge (below)
 * @param {boolean}       open      drawer visible (drives slide in/out)
 * @param {Function}      onClose   close request (Esc / backdrop / close button)
 * @param {string}        side      'left' | 'right' | 'bottom' — edge the panel slides from.
 *                                  `bottom` (ShellDrawerBottomSide, kol-mirror 2026-09-01) is the
 *                                  phone's sheet: full viewport width, slides up from +100% on Y,
 *                                  takes `height` where the sides take `width`, and pads its foot by
 *                                  `env(safe-area-inset-bottom)` so the last row clears the home bar.
 *                                  ONE DETENT — open or closed. A collapsed bar that grows on tap is
 *                                  a second height the consumer owns (mirror's 56px → 68dvh); this
 *                                  sheet does not carry it, and says so rather than half-build it.
 * @param {number|string} width     panel width (px number or CSS length); omit for full-width sheet — sides only
 * @param {number|string} height    panel height (px number or CSS length); omit for a content-sized sheet — `bottom` only
 * @param {ReactNode}     header    header-row content beside the close button (replaces the source's baked-in wordmark)
 * @param {boolean}       grabber   THE PHONE'S BOTTOM RAIL (kol-fxr's BottomRail, RailGrabber and RailTitle, lifted 2026-12-09):
 *                                  with `side="bottom"`, the header is the 36 by 6 handle on oq-64 and, 32 under it, `header`
 *                                  as the title (17 / 21 semibold), centred, 8 from the top, with no close and no hairline;
 *                                  the panel is the page's secondary ground with its top corners at 38 and no padding, the
 *                                  body scrolls under the pinned header, and a drag down on the header by more than 80 closes
 *                                  it (`onClose`), as a tap on the scrim does. fxr stood it 118 from the screen's top:
 *                                  `height="calc(100% - 118px)"`
 * @param {boolean}       backdrop  render the dimming scrim (default true); false = panel alone, no darken/blur, close via × / Esc
 * @param {'xs'|'sm'|'md'|'lg'} closeSize  the close control's step (default 'sm' — match the controls in the panel)
 * @param {boolean}       closeHover  the close's hover wash (default true); `false` keeps its box, drops the wash (CloseButton `hover`)
 * @param {ReactNode}     children  scrollable panel body
 * @param {string}        className extra classes on the panel
 */
export const RAIL_ROLES = {
  patch: { key: 'p', side: 'right', variant: 'app', backdrop: false, edge: false, shadow: false, closeHover: false, phone: { side: 'bottom', height: '70dvh' } },
  page: { key: 'h', side: 'right', variant: 'app', backdrop: false, edge: false, shadow: false, closeHover: false, phone: { width: '100%' } },
  settings: { key: ',', side: 'right', variant: 'app', backdrop: true, edge: false, shadow: false, closeHover: false, phone: { width: '100%' } },
  bottom: { key: 'e', side: 'bottom', variant: 'app', resizable: true, height: '30dvh', minSize: 80, maxSize: 600, backdrop: false, edge: false, shadow: false, closeHover: false, phone: { height: '50dvh', resizable: false } },
}
const CODES = { ',': 'Comma' }
const typingIn = (t) => t instanceof HTMLElement && (t.isContentEditable || !!t.closest('input, textarea, select'))

/**
 * useRailKey — a role's key toggles its rail: `useRailKey('patch', () => setOpen((v) => !v))`. One bare key (P · H · ,
 * · E), never with ⌘ / Ctrl / Alt, never while typing, never on a held repeat. `enabled` false unbinds it (a route
 * without that rail). Apps that bind the key themselves (AppHub's `,`) keep doing so — this is the same rule, shipped.
 */
export function useRailKey(role, onToggle, enabled = true) {
  const ref = useRef(onToggle)
  ref.current = onToggle
  useEffect(() => {
    const key = RAIL_ROLES[role]?.key
    if (!enabled || !key) return undefined
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || typingIn(e.target)) return
      if (e.key.toLowerCase() !== key && e.code !== CODES[key]) return
      e.preventDefault()
      ref.current?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [role, enabled])
}

function RailDocked({ side = 'left', 'aria-label': ariaLabel, header, footer, collapsed = false, children, className = '' }) {
  return (
    <aside
      aria-label={ariaLabel}
      data-rail={side}
      data-collapsed={collapsed || undefined}
      className={`kol-rail--docked${collapsed ? ' is-collapsed' : ''} relative flex h-full shrink-0 flex-col overflow-hidden max-md:h-auto before:absolute before:inset-y-0 before:z-10 before:w-px ${side === 'left' ? 'before:right-0' : 'before:left-0'} max-md:before:inset-x-0 max-md:before:top-0 max-md:before:bottom-auto max-md:before:h-px max-md:before:w-auto ${className}`.trim()}
    >
      {header && <div className="shrink-0">{header}</div>}
      <div className="min-h-0 flex-1 overflow-y-auto" data-rail-body>{children}</div>
      {footer && <div className="shrink-0">{footer}</div>}
    </aside>
  )
}

export default function Rail({ role, ...props }) {
  if (props.mode === 'docked') return <RailDocked {...props} />
  const phone = useMediaQuery('(max-width: 767px)')
  const r = role ? RAIL_ROLES[role] : null
  if (role && !r && import.meta.env?.DEV) console.warn(`Rail: no role "${role}" — patch · page · settings · bottom`)
  if (!r) return <RailShell {...props} />
  const { key: _k, phone: phoneRule, ...shell } = r
  const passed = Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined))
  const merged = { ...shell, ...passed }
  if (phone) Object.assign(merged, phoneRule, phoneRule.side === 'bottom' ? { width: undefined, resizable: false } : {})
  return <RailShell {...merged} data-rail-role={role} />
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))
const px = (v) => (v == null ? undefined : typeof v === 'number' ? `${v}px` : v)

function RailShell({
  'data-rail-role': roleAttr,
  style,
  nav,
  open,
  onClose,
  variant,
  footer,
  side = 'left',
  mode = 'over',
  resizable = false,
  minSize = 120,
  maxSize = 960,
  onResize,
  width,
  height,
  header,
  closeSide = 'end',
  backdrop = true,
  closeSize = 'sm',
  closeHover = true,
  grabber = false,
  children,
  className = '',
  edge = true,
  shadow = true,
}) {
  const reduced = usePrefersReducedMotion()
  const pull = useRef(null)
  const [dy, setDy] = useState(0)
  const panelRef = useRef(null)
  const vertical = side === 'top' || side === 'bottom'
  const [dragged, setDragged] = useState(null)
  const [resizing, setResizing] = useState(false)
  const grabRef = useRef(null)
  useGrabEdge(grabRef, { axis: vertical ? 'x' : 'y' })
  const startResize = (e) => {
    if (!resizable) return
    e.preventDefault()
    const box = panelRef.current?.getBoundingClientRect()
    const start = { x: e.clientX, y: e.clientY, size: vertical ? box?.height ?? 0 : box?.width ?? 0 }
    const sign = side === 'left' || side === 'top' ? 1 : -1
    const move = (ev) => {
      const d = vertical ? ev.clientY - start.y : ev.clientX - start.x
      const next = clamp(start.size + d * sign, minSize, maxSize)
      setDragged(next)
      onResize?.(next)
    }
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); document.body.style.cursor = ''; document.body.style.userSelect = ''; setResizing(false) }
    document.body.style.cursor = vertical ? 'row-resize' : 'col-resize'
    document.body.style.userSelect = 'none'
    setResizing(true)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  const grab = resizable && (
    <span
      ref={grabRef}
      role="separator"
      aria-orientation={vertical ? 'horizontal' : 'vertical'}
      aria-label="Resize"
      onPointerDown={startResize}
      className={`kol-rail-grab z-10 touch-none ${side === 'bottom' ? 'kol-rail-grab--top' : side === 'top' ? 'kol-rail-grab--bottom' : side === 'right' ? 'kol-rail-grab--right' : ''} ${resizing ? 'is-dragging' : ''}`.replace(/\s+/g, ' ').trim()}
    />
  )
  const push = mode === 'push'

  const [present, setPresent] = useState(open)
  const [shown, setShown] = useState(open)

  useEffect(() => {
    if (reduced) {
      setPresent(open)
      setShown(open)
      return undefined
    }
    if (open) {
      setPresent(true)
      let raf2
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setShown(true))
      })
      return () => {
        cancelAnimationFrame(raf1)
        if (raf2) cancelAnimationFrame(raf2)
      }
    }
    setShown(false)
    const t = setTimeout(() => setPresent(false), 200)
    return () => clearTimeout(t)
  }, [open, reduced])

  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  useEffect(() => {
    if (!open || push) return undefined
    const layer = pushLayer()
    const onKey = (e) => {
      if (!isTopLayer(layer)) return
      if (e.key === 'Escape') {
        onCloseRef.current?.()
        return
      }
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const nodes = panel.querySelectorAll(FOCUSABLE)
      if (!nodes.length) {
        e.preventDefault()
        panel.focus()
        return
      }
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const active = document.activeElement
      if (!panel.contains(active)) {
        e.preventDefault()
        first.focus()
      } else if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { popLayer(layer); document.removeEventListener('keydown', onKey) }
  }, [open])

  useEffect(() => {
    if (!(open && present) || push) return undefined
    lockScroll()
    const prevFocus = document.activeElement
    panelRef.current?.focus()
    return () => {
      unlockScroll()
      if (prevFocus instanceof HTMLElement) prevFocus.focus()
    }
  }, [open, present, push])

  const tierWidth = variant && !vertical && width == null ? `var(--kol-rail-w-${variant})` : undefined
  const extent = dragged ?? (vertical ? height : width ?? tierWidth)
  const pad = { '--kol-pad-rail': variant ? `var(--kol-pad-rail-${variant})` : 'var(--kol-pad-overlay)' }
  const edgeCls = edge ? ({ left: 'border-r', right: 'border-l', top: 'border-b', bottom: 'border-t' })[side] : ''
  const lineCls = ({ left: 'border-r-[length:var(--kol-rail-line-w,0px)]', right: 'border-l-[length:var(--kol-rail-line-w,0px)]', top: 'border-b-[length:var(--kol-rail-line-w,0px)]', bottom: 'border-t-[length:var(--kol-rail-line-w,0px)]' })[side]

  if (push) {
    const sizeStyle = vertical ? { height: open ? px(extent) ?? 'auto' : 0 } : { width: open ? px(extent) ?? 'auto' : 0 }
    return (
      <div
        ref={panelRef}
        data-rail-role={roleAttr}
        aria-hidden={!open || undefined}
        className={`relative shrink-0 overflow-hidden bg-surface-primary border-ui-line ${open ? edgeCls : ''} ${reduced ? '' : 'transition-[width,height] duration-200 ease-out'} ${className}`}
        style={{ ...sizeStyle, ...pad, ...style }}
      >
        {grab}
        <div className="flex h-full flex-col p-[var(--kol-pad-rail)]">
          {header != null && <div className="mb-3 min-w-0">{header}</div>}
          {header != null && <Divider className="mb-6" color="var(--kol-rail-rule, var(--kol-fg-08))" />}
          <div className="flex-1 overflow-auto" style={{ overflowAnchor: 'none' }}>{children}</div>
          {footer != null && <div className="kol-rail-foot shrink-0 -mx-[var(--kol-pad-rail)] border-t border-[color:var(--kol-rail-rule,var(--kol-oq-08))] px-[var(--kol-pad-rail)] pt-4">{footer}</div>}
        </div>
      </div>
    )
  }

  if (!present || typeof document === 'undefined') return null

  const slideOut = { bottom: 'translate-y-full', top: '-translate-y-full', right: 'translate-x-full', left: '-translate-x-full' }[side] ?? '-translate-x-full'
  const motionPanel = reduced
    ? ''
    : `transition-transform duration-200 ease-out ${shown ? (vertical ? 'translate-y-0' : 'translate-x-0') : slideOut}`
  const place = vertical
    ? `inset-x-0 ${side === 'bottom' ? 'bottom-0' : 'top-0'} max-h-full ${edgeCls}`
    : `inset-y-0 max-w-full ${side === 'right' ? 'right-0' : 'left-0'} ${edgeCls} ${extent == null ? 'w-full' : ''}`
  const safe = vertical
    ? (side === 'bottom' ? { paddingBottom: 'calc(var(--kol-pad-rail) + env(safe-area-inset-bottom, 0px))' } : { paddingTop: 'calc(var(--kol-pad-rail) + env(safe-area-inset-top, 0px))' })
    : undefined
  const size = vertical
    ? { ...(extent != null ? { height: px(extent) } : {}), ...(nav != null || grabber ? {} : safe) }
    : extent != null ? { width: px(extent) } : undefined
  const motionBackdrop = reduced
    ? ''
    : `transition-opacity duration-200 ease-out ${shown ? 'opacity-100' : 'opacity-0'}`

  return createPortal(
    <>
      {backdrop && (
        <button
          type="button"
          aria-label="Close"
          className={`fixed inset-0 z-[100] kol-overlay-scrim [--kol-overlay-scrim:var(--kol-rail-scrim)] ${motionBackdrop}`}
          onClick={onClose}
        />
      )}
      <div
        ref={panelRef}
        data-rail-role={roleAttr}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className={`fixed z-[200] flex ${grabber ? 'flex-col overflow-hidden rounded-t-[38px] bg-surface-secondary font-[family-name:var(--kol-font-family-sans)]' : `${nav != null ? 'flex-row' : 'flex-col p-[var(--kol-pad-rail)]'} bg-[var(--kol-rail-fill,var(--kol-surface-primary))]`} outline-none ${backdrop && shadow ? 'shadow-[var(--kol-modal-shadow)]' : ''} ${place} ${edge ? '' : lineCls} border-[color:var(--kol-rail-line,var(--kol-oq-08))] ${motionPanel} ${className}`}
        style={{ ...size, ...pad, ...(grabber && dy ? { transform: `translateY(${dy}px)` } : {}), ...style }}
        data-bottom-rail={grabber || undefined}
      >
        {grab}
        {nav}
        {grabber && (
          <header className="flex shrink-0 touch-none flex-col items-center gap-8 pt-2"
            onPointerDown={(e) => { pull.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId) }}
            onPointerMove={(e) => { if (pull.current != null) setDy(Math.max(0, e.clientY - pull.current)) }}
            onPointerUp={() => { const d = dy; pull.current = null; setDy(0); if (d > 80) onClose?.() }}
            onPointerCancel={() => { const d = dy; pull.current = null; setDy(0); if (d > 80) onClose?.() }}>
            <span aria-hidden className="block h-[6px] w-9 shrink-0 rounded-full bg-(--kol-oq-64)" data-rail-grabber />
            {header != null && <p className="m-0 text-[17px] leading-[21px] font-semibold whitespace-nowrap text-surface-on-primary" data-rail-title>{header}</p>}
          </header>
        )}
        {grabber && <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>}
        {!grabber && (
        <div className={nav != null ? 'flex min-h-0 min-w-0 flex-1 flex-col p-[var(--kol-pad-rail)]' : 'contents'} style={nav != null ? safe : undefined}>
        <div className={`mb-3 flex items-center gap-4${closeSide === 'start' ? ' pt-3 pl-2' : ''}`}>
          {closeSide === 'start' && (
            <CloseButton onClick={onClose} size={closeSize} hover={closeHover} className="shrink-0" />
          )}
          {header != null && <div className="min-w-0 flex-1">{header}</div>}
          {closeSide !== 'start' && (
            <CloseButton onClick={onClose} size={closeSize} hover={closeHover} className="ml-auto shrink-0" />
          )}
        </div>
        {header != null && <Divider className="mb-6" color="var(--kol-rail-rule, var(--kol-fg-08))" />}
        <div className="flex-1 overflow-y-auto pr-1" style={{ overflowAnchor: 'none' }}>
          {children}
        </div>
        {footer != null && <div className="kol-rail-foot shrink-0 -mx-[var(--kol-pad-rail)] border-t border-[color:var(--kol-rail-rule,var(--kol-oq-08))] px-[var(--kol-pad-rail)] pt-4">{footer}</div>}
        </div>
        )}
      </div>
    </>,
    document.body,
  )
}
