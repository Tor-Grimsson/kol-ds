import Button from '../atoms/Button.jsx'
import { useEffect, useRef, useState } from 'react'
import { pushLayer, popLayer, isTopLayer } from '../utilities/layerStack.js'
import { createPortal } from 'react-dom'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Divider from '../atoms/Divider.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import { ResizableHandle } from '../molecules/Resizable.jsx'
import { settleRail } from '../utilities/resizable.js'

let locks = 0
let savedOverflow = ''
const lockScroll = () => { if (locks++ === 0) { savedOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden' } }
const unlockScroll = () => { if (--locks === 0) document.body.style.overflow = savedOverflow }

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Rail — A surface along an edge of the screen. It slides over the page, pushes it aside, or stays docked.
 *
 * @param {boolean}       open                 shown or not
 * @param {Function}      [onClose]            called by the close button, Escape and a press on the scrim
 * @param {'left'|'right'|'top'|'bottom'} [side='left']  the edge it enters from
 * @param {'over'|'push'|'docked'} [mode='over']  over the page on a scrim; in the layout, pushing it; or docked, always at its edge
 * @param {ReactNode}     [header]             the title row beside the close button
 * @param {ReactNode}     [footer]             a row pinned under the body
 * @param {ReactNode}     children             the body, which scrolls
 * @param {number|string} [width]              the size of a left or right rail
 * @param {number|string} [height]             the size of a top or bottom rail
 * @param {'app'|'site'}  [variant]            the width and padding of an app's or a site's rail, when no size is given
 * @param {'patch'|'page'|'settings'|'bottom'} [role]  one of the four rails every tool has, with its side, scrim and key
 * @param {boolean}       [resizable=false]    a line on the inner edge drags its size
 * @param {number}        [minSize=120]        the smallest size a drag gives
 * @param {number}        [maxSize=960]        the largest size a drag gives
 * @param {Function}      [onResize]           `(size) => void` while dragging
 * @param {number}        [snapClose]          let go more than this many pixels under `minSize` and it closes
 * @param {string}        [storageKey]         keeps the dragged size in this browser under this key
 * @param {boolean|'blur'|'dim'} [backdrop=true]  the scrim behind it: true or 'blur' blurs the page, 'dim' darkens it, false none
 * @param {boolean}       [edge=true]          a line on its inner edge
 * @param {boolean}       [shadow=true]        its shadow over the scrim
 * @param {'start'|'end'} [closeSide='end']    where the close button sits
 * @param {'xs'|'sm'|'md'|'lg'} [closeSize='xs']  the close button's size
 * @param {boolean}       [closeHover=true]    the close button's hover fill
 * @param {boolean}       [grabber=false]      the phone's bottom rail: a handle to drag it down, and the header as a centred title
 * @param {ReactNode}     [nav]                a column of icons at its edge, such as a RailNav
 * @param {boolean}       [collapsed=false]    a docked rail, collapsed
 * @param {string}        [aria-label]         its name, for a docked rail
 * @param {Object}        [style]              on the rail, last
 * @param {string}        [className]          extra classes
 */
export const RAIL_ROLES = {
  patch: { key: 'p', side: 'right', variant: 'app', backdrop: false, edge: false, shadow: false, closeHover: false, phone: { side: 'bottom', height: '70dvh' } },
  page: { key: 'h', side: 'right', variant: 'app', backdrop: false, edge: false, shadow: false, closeHover: false, phone: { width: '100%' } },
  settings: { key: ',', side: 'right', variant: 'app', backdrop: true, edge: false, shadow: false, closeHover: false, phone: { width: '100%' } },
  bottom: { key: 'e', side: 'bottom', variant: 'app', resizable: true, height: '30dvh', minSize: 80, maxSize: 600, backdrop: false, edge: false, shadow: false, closeHover: false, phone: { height: '50dvh', resizable: false } },
}
const CODES = { ',': 'Comma' }
const typingIn = (t) => t instanceof HTMLElement && (t.isContentEditable || !!t.closest('input, textarea, select'))

/** useRailKey — A role's key toggles its rail, never with a modifier, while typing or on a held key: `useRailKey('patch', () => setOpen((v) => !v))`. */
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
  const phone = useMediaQuery('(max-width: 767px)')
  if (props.mode === 'docked') return <RailDocked {...props} />
  const r = role ? RAIL_ROLES[role] : null
  if (role && !r && import.meta.env?.DEV) console.warn(`Rail: no role "${role}" — patch · page · settings · bottom`)
  if (!r) return <RailShell {...props} />
  const { key: _k, phone: phoneRule, ...shell } = r
  const passed = Object.fromEntries(Object.entries(props).filter(([, v]) => v !== undefined))
  const merged = { ...shell, ...passed }
  if (phone) Object.assign(merged, phoneRule, phoneRule.side === 'bottom' ? { width: undefined, resizable: false } : {})
  return <RailShell {...merged} data-rail-role={role} />
}

const NO_TUNING = {}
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
  snapClose,
  storageKey,
  width,
  height,
  header,
  closeSide = 'end',
  backdrop = true,
  closeSize = 'xs',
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
  const [dragged, setDragged] = useState(() => {
    if (!storageKey || typeof localStorage === 'undefined') return null
    const v = parseFloat(localStorage.getItem(storageKey))
    return Number.isFinite(v) ? clamp(v, minSize, maxSize) : null
  })
  const [resizing, setResizing] = useState(false)
  const base = useRef(0)
  const reach = useRef(0)
  const sign = side === 'left' || side === 'top' ? 1 : -1
  const sizeNow = () => { const box = panelRef.current?.getBoundingClientRect(); return (vertical ? box?.height : box?.width) ?? 0 }
  const keep = (v) => { if (storageKey) try { localStorage.setItem(storageKey, String(Math.round(v))) } catch { return } }
  const setSize = (v) => { setDragged(v); onResize?.(v) }
  const grow = vertical ? (side === 'bottom' ? 'ArrowUp' : 'ArrowDown') : (side === 'right' ? 'ArrowLeft' : 'ArrowRight')
  const shrink = vertical ? (side === 'bottom' ? 'ArrowDown' : 'ArrowUp') : (side === 'right' ? 'ArrowRight' : 'ArrowLeft')
  const onKey = (e) => {
    if (e.key === 'Enter') { onClose?.(); return true }
    if (e.key !== grow && e.key !== shrink) return false
    const step = (e.shiftKey ? 64 : 16) * (e.key === grow ? 1 : -1)
    const next = clamp(sizeNow() + step, minSize, maxSize)
    setSize(next)
    keep(next)
    return true
  }
  const grab = resizable && (
    <ResizableHandle
      axis={vertical ? 'y' : 'x'}
      grab={NO_TUNING}
      label="Resize"
      value={dragged ?? sizeNow()}
      min={minSize}
      max={maxSize}
      onStart={() => { base.current = sizeNow(); reach.current = base.current; document.body.style.cursor = vertical ? 'row-resize' : 'col-resize'; document.body.style.userSelect = 'none'; setResizing(true) }}
      onDrag={(d) => { reach.current = base.current + d * sign; setSize(clamp(reach.current, minSize, maxSize)) }}
      onEnd={() => {
        document.body.style.cursor = ''
        document.body.style.userSelect = ''
        setResizing(false)
        const settled = settleRail(reach.current, minSize, maxSize, snapClose)
        if (settled == null) { onClose?.(); return }
        keep(settled)
      }}
      onKey={onKey}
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
          {footer != null && <div className={`kol-rail-foot shrink-0 -mx-[var(--kol-pad-rail)] px-[var(--kol-pad-rail)] pt-4 ${float ? '' : 'border-t border-[color:var(--kol-rail-rule,var(--kol-oq-08))]'}`}>{footer}</div>}
        </div>
      </div>
    )
  }

  if (!present || typeof document === 'undefined') return null

  const float = !grabber
  const slideOut = float
    ? ({ bottom: 'translate-y-[calc(100%+8px)]', top: '-translate-y-[calc(100%+8px)]', right: 'translate-x-[calc(100%+8px)]', left: '-translate-x-[calc(100%+8px)]' }[side] ?? '-translate-x-[calc(100%+8px)]')
    : ({ bottom: 'translate-y-full', top: '-translate-y-full', right: 'translate-x-full', left: '-translate-x-full' }[side] ?? '-translate-x-full')
  const motionPanel = reduced
    ? ''
    : `transition-transform duration-200 ease-out ${shown ? (vertical ? 'translate-y-0' : 'translate-x-0') : slideOut}`
  const place = float
    ? (vertical
      ? `inset-x-2 ${side === 'bottom' ? 'bottom-2' : 'top-2'} max-h-[calc(100%-16px)] overflow-hidden rounded-[var(--kol-radius-16)]`
      : `inset-y-2 max-w-[calc(100%-16px)] ${side === 'right' ? 'right-2' : 'left-2'} overflow-hidden rounded-[var(--kol-radius-16)] ${extent == null ? 'w-[calc(100%-16px)]' : ''}`)
    : vertical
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
          className={`fixed inset-0 z-[100] kol-overlay-scrim ${backdrop === 'dim' ? '' : '[--kol-overlay-scrim:var(--kol-rail-scrim)] backdrop-blur-sm'} ${motionBackdrop}`}
          onClick={onClose}
        />
      )}
      <div
        ref={panelRef}
        data-rail-role={roleAttr}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className={`fixed z-[200] flex ${grabber ? 'flex-col overflow-hidden rounded-t-[38px] bg-surface-secondary font-[family-name:var(--kol-font-family-sans)]' : `${nav != null ? 'flex-row' : 'flex-col p-[var(--kol-pad-rail)]'} bg-[var(--kol-rail-fill,var(--kol-surface-primary))]`} outline-none ${backdrop && shadow ? 'shadow-[var(--kol-modal-shadow)]' : ''} ${place} ${edge || float ? '' : lineCls} border-[color:var(--kol-rail-line,var(--kol-oq-08))] ${motionPanel} ${className}`}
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
            <Button variant={closeHover ? 'ghost' : 'text'} size={closeSize} iconOnly="x" aria-label="Close" onClick={onClose} className="shrink-0" />
          )}
          {header != null && <div className="min-w-0 flex-1">{header}</div>}
          {closeSide !== 'start' && (
            <Button variant={closeHover ? 'ghost' : 'text'} size={closeSize} iconOnly="x" aria-label="Close" onClick={onClose} className="ml-auto shrink-0" />
          )}
        </div>
        {header != null && <Divider className="mb-6" color="var(--kol-rail-rule, var(--kol-fg-08))" />}
        <div className="flex-1 overflow-y-auto pr-1" style={{ overflowAnchor: 'none' }}>
          {children}
        </div>
        {footer != null && <div className={`kol-rail-foot shrink-0 -mx-[var(--kol-pad-rail)] px-[var(--kol-pad-rail)] pt-4 ${float ? '' : 'border-t border-[color:var(--kol-rail-rule,var(--kol-oq-08))]'}`}>{footer}</div>}
        </div>
        )}
      </div>
    </>,
    document.body,
  )
}
