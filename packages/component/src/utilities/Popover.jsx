import { cloneElement, createContext, forwardRef, isValidElement, useContext, useEffect, useId, useLayoutEffect, useRef, useState, version as reactVersion } from 'react'
import { createPortal } from 'react-dom'
import { toneClass, TONE_VARS } from './tone.js'
import { floatMotion } from './motion.js'
import useFloatPresence from '../hooks/useFloatPresence.js'
import Button from '../atoms/Button.jsx'
import { openLayer, subscribeLayers, layerCovers } from './layerStack.js'
import {
  useFloating,
  autoUpdate,
  offset as offsetMw,
  flip as flipMw,
  shift as shiftMw,
  size as sizeMw,
  hide as hideMw,
  FloatingPortal,
  FloatingFocusManager,
  useClick,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
} from '@floating-ui/react'

/**
 * Popover — anchored floating-element primitive built on @floating-ui/react.
 * Two surfaces:
 *
 *   1. `usePopover({ open, onOpenChange, ... })` — full hook. Returns refs +
 *      `getReferenceProps` / `getFloatingProps` so the consumer wires the
 *      anchor and the floater explicitly. Use when the trigger is non-trivial
 *      (custom component, span wrapper, anchor on something other than a
 *      button).
 *
 *      const popover = usePopover({ open, onOpenChange })
 *      <button ref={popover.refs.setReference} {...popover.getReferenceProps()} />
 *      <PopoverPanel popover={popover}>...</PopoverPanel>
 *
 *   2. `<PopoverPanel popover={...}>` — renders the floater into a
 *      `FloatingPortal` (escapes overflow:hidden ancestors), wraps in
 *      `FloatingFocusManager` (focus trap + return-focus), applies the
 *      `.kol-popover` panel chrome.
 *
 * Position middleware: `offset` (gap), `flip` (auto-flip on overflow),
 * `shift` (slide along the cross-axis to stay in viewport), optional
 * `size` (clamp to available width/height). `autoUpdate` keeps everything
 * synced on scroll / resize / layout shift.
 *
 * Interaction defaults: click toggles, outside-click + Esc dismiss, role
 * defaults to `dialog` (use `role: 'menu' | 'listbox' | 'tooltip'` for
 * other shapes — also drives the right ARIA attrs on the reference).
 */
export function usePopover({
  open,
  onOpenChange,
  placement = 'bottom-start',
  offset = 6,
  flip = true,
  flipPadding = 8,
  shiftPadding = 8,
  matchReferenceWidth = false,
  clampHeight = false,
  shiftCross = false,
  click = true,
  hover = false,
  hoverDelay = { open: 400, close: 100 },
  focus = false,
  dismiss = true,
  role = 'dialog',
  referenceElement = null,
} = {}) {
  const middleware = [offsetMw(offset)]
  if (flip) middleware.push(flipMw({ padding: flipPadding }))
  middleware.push(shiftMw({ padding: shiftPadding, crossAxis: shiftCross }))
  if (clampHeight && !matchReferenceWidth) middleware.push(sizeMw({ padding: 8, apply({ elements, availableHeight }) { elements.floating.style.maxHeight = `${Math.max(0, Math.floor(availableHeight))}px` } }))
  if (matchReferenceWidth) {
    middleware.push(
      sizeMw({
        padding: 8,
        apply({ rects, elements, availableHeight }) {
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`,
            maxHeight: `${Math.max(0, Math.floor(availableHeight))}px`,
          })
        },
      })
    )
  }

  middleware.push(hideMw({ strategy: 'referenceHidden' }))
  const data = useFloating({
    open,
    onOpenChange,
    placement,
    middleware,
    whileElementsMounted: autoUpdate,
    elements: referenceElement ? { reference: referenceElement } : undefined,
  })

  const hidden = data.middlewareData.hide?.referenceHidden
  const floatingStyles = hidden ? { ...data.floatingStyles, visibility: 'hidden' } : data.floatingStyles

  const interactions = useInteractions([
    useClick(data.context, { enabled: click }),
    useHover(data.context, { enabled: hover, delay: hoverDelay, move: false, mouseOnly: true }),
    useFocus(data.context, { enabled: focus }),
    useDismiss(data.context, typeof dismiss === 'object' && dismiss ? { enabled: true, ...dismiss } : { enabled: dismiss }),
    useRole(data.context, { role }),
  ])

  return { ...data, floatingStyles, ...interactions, open }
}

const anchorEl = (anchor) => (anchor && 'current' in anchor ? anchor.current : anchor)
const later = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)

export const OVERLAY = '[data-overlay], [data-kolbox-overlay]'
export function spend(e) {
  if (e.cancelBubble) return
  e.stopPropagation(); e.preventDefault()
  const stop = (ev) => { ev.stopPropagation(); ev.preventDefault() }
  const kinds = ['mousedown', 'mousemove', 'mouseup', 'click', 'pointermove', 'pointerup']
  kinds.forEach((k) => window.addEventListener(k, stop, true))
  const end = () => setTimeout(() => kinds.forEach((k) => window.removeEventListener(k, stop, true)))
  window.addEventListener('pointerup', end, { capture: true, once: true })
  window.addEventListener('pointercancel', end, { capture: true, once: true })
}
export function PopoverLayer({ anchor, open, onClose, placement = 'bottom-start', kind, blocking = true, container, children }) {
  const ref = useRef(null)
  const [pos, setPos] = useState(null)

  useLayoutEffect(() => {
    if (!open) return setPos(null)
    if (placement === 'center') return setPos({})
    const place = () => {
      const a = anchorEl(anchor), box = ref.current
      if (!a || !box) return
      const r = a.getBoundingClientRect(), w = box.offsetWidth
      const panel = (placement === 'left-start' || placement === 'right-start') ? box.firstElementChild : null
      if (panel) panel.style.maxHeight = ''
      let h = box.offsetHeight
      const vw = window.innerWidth, vh = window.innerHeight
      if (panel && r.top + h > vh - 8) {
        const top = Math.max(8, Math.min(r.top, vh - 8 - 160))
        h = Math.min(h, vh - 8 - top)
        panel.style.maxHeight = `${h}px`
      }
      let x, y
      if (placement === 'bottom-start' || placement === 'bottom-end') { x = placement === 'bottom-end' ? r.right - box.getBoundingClientRect().width : r.left; y = r.bottom + 4; if (y + h > vh - 8) y = r.top - h - 4 }
      else if (placement === 'left-start') { x = r.left - w - 8; y = r.top; if (x < 8) x = r.right + 8 }
      else if (placement === 'beside') { x = r.right + 4; y = r.top; if (x + w > vw - 8) x = r.left - w - 4 }
      else if (placement === 'over') {
        const row = box.querySelector('[data-chosen]'), list = box.querySelector('[data-menu-panel]')
        x = r.left; y = r.top
        if (x + w > vw - 4) x = r.right - w
        if (row && list) {
          list.style.maxHeight = ''; list.scrollTop = 0
          const rr = row.getBoundingClientRect(), lt = list.getBoundingClientRect().top
          y = r.top + r.height / 2 - (rr.top - lt + rr.height / 2)
          if (list.scrollHeight > vh - 8) {
            const top = Math.max(4, Math.min(y, vh - 4 - 160))
            h = vh - 4 - top
            list.style.maxHeight = `${h}px`
            list.scrollTop = top - y
            y = top
          }
        }
      }
      else { x = r.right + 8; y = r.top; if (x + w > vw - 8) x = r.left - w - 8 }
      const m = placement === 'over' ? 4 : 8
      setPos({ x: Math.max(m, Math.min(x, vw - w - m)), y: Math.max(m, Math.min(y, vh - h - m)) })
    }
    place()
    const scrolled = (e) => { if (!ref.current?.contains(e.target)) place() }
    window.addEventListener('resize', place)
    window.addEventListener('scroll', scrolled, true)
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', scrolled, true) }
  }, [open, anchor, placement])

  useEffect(() => {
    if (!open) return
    const down = (e) => {
      const me = ref.current, hit = e.target.closest?.(OVERLAY)
      if (!me || placement === 'center' || (hit && hit !== me && later(me, hit))) return
      if (me.contains(e.target) || anchorEl(anchor)?.contains?.(e.target)) return
      if (kind === 'popover' && e.target.closest?.('[data-canvas]')) {
        if (!e.target.closest('[data-layer-id]')) spend(e)
        return
      }
      onClose?.()
      if (e.target.closest?.('[data-canvas]')) spend(e)
    }
    const key = (e) => {
      const all = document.querySelectorAll(OVERLAY)
      if (e.key === 'Escape' && all[all.length - 1] === ref.current && !document.querySelector('.kol-popover-float')) onClose?.()
    }
    window.addEventListener('pointerdown', down, true)
    document.addEventListener('keydown', key)
    return () => { window.removeEventListener('pointerdown', down, true); document.removeEventListener('keydown', key) }
  }, [open, anchor, onClose, placement, kind])

  useEffect(() => (open && ref.current ? openLayer(ref.current) : undefined), [open])

  if (!open) return null
  return createPortal(
    <div
      ref={ref}
      data-overlay={kind}
      data-kolbox-overlay={kind}
      className={placement !== 'center' ? 'fixed z-50' : `kol-popover-layer-center ${container ? 'absolute' : 'fixed'} inset-0 flex items-center justify-center ${blocking ? 'kol-popover-layer-dim' : 'pointer-events-none [&>*]:pointer-events-auto'}`}
      onClick={placement === 'center' && blocking ? (e) => e.target === e.currentTarget && onClose?.() : undefined}
      style={placement === 'center' ? undefined : { left: pos?.x ?? 0, top: pos?.y ?? 0, opacity: pos ? 1 : 0 }}
    >
      {children}
    </div>,
    (placement === 'center' && container) || document.body,
  )
}

const FloatDepth = (globalThis[Symbol.for('@kolkrabbi/kol-component/FloatDepth')] ??= createContext(0))

/**
 * Tooltip — A short label floating beside a control. THE tooltip (plan-2026-11-29-one-set-fold 1.1): the measured tip kolbox built (W31.2 batch 4, W23.2,
 * KolboxTooltipDelayAndSize 2026-11-28) for everyone. Its look is the theme's (`--kol-tooltip-*`, kol-theme
 * `.kol-tooltip`): the default theme draws KOL's mono plate, `data-theme-variant="kolbox"` a dark tip with its
 * point. `variant` ("kolbox", "folio") is accepted and does nothing (the folio CSS-only tip went to
 * `_tmp/2026-11-29-one-set-fold/`).
 *
 *   <Tooltip label="Pattern" shortcut="P" placement="bottom">
 *     <Button iconOnly="ptrn-checker" ... />
 *   </Tooltip>
 *
 * Portalled to <body>, fixed, placed from the trigger's box, so no overflow-hidden parent cuts it. It opens after the
 * trigger has held the pointer or the keyboard focus `delay` ms (unset: the theme's `--kol-tooltip-delay`), at once
 * when another tip closed under 500 ms ago, and closes at once on leave, press, blur or Escape. A touch never opens it.
 *
 *   placement  unset: under the trigger, centred, over it when there is no room under; inside a rail (`[data-rail]`)
 *              level with the trigger at its left, so it never sits over a section's divider, and a tip too long for
 *              the rail wraps to its width; in a rail's head (`[data-rail-head]`: RailHeader, a section's head row)
 *              under again, where buttons stand side by side and a tip at the left covers the neighbour (2026-12-06). 'top' | 'bottom' | 'left' | 'right' (a `-start` / `-end` suffix is read as
 *              its side): that side, flipped to the other when there is no room. Kept 8 inside the window. Unset, a
 *              theme may name it where the trigger sits (`--kol-tooltip-placement`, the same values).
 *   offset     the gap to the trigger (6)
 *   shortcut   a key chip after the label (`.kol-tooltip-key`)
 *   asChild    no wrapper: the tip hangs on its one child element, whose own ref and handlers are kept (React 18: a
 *              component only if it forwards its ref). Use when the trigger's box IS the layout.
 *   triggerClassName  the wrapper's class (unset: inline, filling its row when the trigger is `w-full`)
 *   disabled   stays mounted, never opens (a jack mid-patch: dropping the label would remount the trigger)
 * No label: no tooltip, the children as they are. A tooltip inside another's trigger hides the outer one while it is
 * open. The trigger's resolved `--kol-tone-*` ride onto the portalled tip, so a tip in a `kol-tone-*` wrapper wears
 * that tone in the default theme.
 */
const TIP_EDGE = 8
const TIP_WARM = 500
let tipClosedAt = -Infinity
export const InTooltip = (globalThis[Symbol.for('@kolkrabbi/kol-component/InTooltipKolbox')] ??= createContext(false))
/** @deprecated 2026-11-29 → InTooltip (plan-2026-11-29-one-set-fold 1.1) */
export const InTooltipKolbox = InTooltip
const TooltipNest = (globalThis[Symbol.for('@kolkrabbi/kol-component/TooltipNest')] ??= createContext(null))
const childRefOf = (el) => ('ref' in (el.props ?? {}) ? el.props.ref : reactVersion.startsWith('18') ? el.ref : undefined)
const tipDelay = (el) => {
  const v = el ? getComputedStyle(el).getPropertyValue('--kol-tooltip-delay').trim() : ''
  const n = parseFloat(v)
  return Number.isFinite(n) ? (/[^m]s$/.test(v) ? n * 1000 : n) : 400
}

export function Tooltip({ variant, ...props }) { // eslint-disable-line no-unused-vars
  if (props.label == null || props.label === '') return props.children
  return <TooltipOn {...props} />
}

function TooltipOn({ label, shortcut, placement, offset = 6, delay, children, triggerClassName, asChild = false, disabled = false }) {
  const wrap = useRef(null)
  const tip = useRef(null)
  const timer = useRef(null)
  const [open, setOpenState] = useState(false)
  const [covered, setCovered] = useState(false)
  const [pos, setPos] = useState(null)
  const [ambient, setAmbient] = useState(null)
  const parent = useContext(TooltipNest)
  const depth = useContext(FloatDepth)
  const id = useId()
  const show = open && !covered && !disabled
  const shown = useRef(false); shown.current = show
  const held = () => {
    const el = wrap.current
    return !!el && (layerCovers(el) || el.matches('[aria-expanded="true"]') || !!el.querySelector('[aria-expanded="true"]'))
  }
  const setOpen = (v) => {
    clearTimeout(timer.current)
    if (!v) { if (shown.current) tipClosedAt = performance.now(); setOpenState(false); parent?.(false); return }
    const go = () => { if (held()) return; setOpenState(true); parent?.(true) }
    if (performance.now() - tipClosedAt < TIP_WARM) return go()
    timer.current = setTimeout(go, delay ?? tipDelay(wrap.current))
  }
  useEffect(() => () => { clearTimeout(timer.current); if (shown.current) tipClosedAt = performance.now() }, [])
  useEffect(() => (open ? subscribeLayers(() => held() && setOpen(false)) : undefined), [open]) // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (!show) return setPos(null)
    const t = tip.current, w0 = wrap.current
    if (!t || !w0) return
    const toned = asChild ? w0.parentElement : w0
    if (toned) {
      const cs = getComputedStyle(toned), vars = {}
      for (const v of TONE_VARS) { const val = cs.getPropertyValue(v).trim(); if (val) vars[v] = val }
      setAmbient(vars)
    }
    const r = w0.getBoundingClientRect()
    const vw = window.innerWidth, vh = window.innerHeight
    t.style.maxWidth = ''; t.style.whiteSpace = ''; t.style.height = ''
    let w = t.offsetWidth, h = t.offsetHeight
    let x, y, wrapped = null
    const place = placement || getComputedStyle(w0).getPropertyValue('--kol-tooltip-placement').trim() || undefined
    let side = place ? place.split('-')[0] : 'bottom'
    if (place) {
      if (side === 'top' || side === 'bottom') {
        x = r.left + r.width / 2 - w / 2
        y = side === 'bottom' ? r.bottom + offset : r.top - offset - h
        if (side === 'bottom' && y + h > vh - TIP_EDGE) { y = r.top - offset - h; side = 'top' }
        else if (side === 'top' && y < TIP_EDGE) { y = r.bottom + offset; side = 'bottom' }
      } else {
        y = r.top + r.height / 2 - h / 2
        x = side === 'right' ? r.right + offset : r.left - offset - w
        if (side === 'right' && x + w > vw - TIP_EDGE) { x = r.left - offset - w; side = 'left' }
        else if (side === 'left' && x < TIP_EDGE) { x = r.right + offset; side = 'right' }
      }
    } else {
      const railEl = w0.closest('[data-rail]')
      const inHead = !!w0.closest('[data-rail-head], [data-rail-header]')
      const rail = railEl?.getBoundingClientRect()
      if (rail && !inHead && r.left - offset - w >= rail.left + TIP_EDGE) { x = r.left - offset - w; y = r.top + r.height / 2 - h / 2; side = 'left' }
      else {
        if (rail && w > rail.width - 2 * TIP_EDGE) {
          wrapped = rail.width - 2 * TIP_EDGE
          Object.assign(t.style, { maxWidth: `${wrapped}px`, whiteSpace: 'normal', height: 'auto' })
          w = t.offsetWidth; h = t.offsetHeight
        }
        const lo = (rail ? rail.left : 0) + TIP_EDGE, hi = (rail ? rail.right : vw) - TIP_EDGE - w
        x = Math.max(lo, Math.min(r.left + r.width / 2 - w / 2, hi))
        y = r.bottom + offset
        if (y + h > vh - TIP_EDGE) { y = r.top - offset - h; side = 'top' }
      }
    }
    x = Math.max(TIP_EDGE, Math.min(x, vw - TIP_EDGE - w))
    y = Math.max(TIP_EDGE, Math.min(y, vh - TIP_EDGE - h))
    setPos({ x, y, wrapped, side, point: Math.max(10, Math.min(r.left + r.width / 2 - x, w - 10)) })
  }, [show, label, shortcut, placement, offset]) // eslint-disable-line react-hooks/exhaustive-deps

  const tipNode = show && typeof document !== 'undefined' && createPortal(
    <span
      ref={tip}
      id={id}
      role="tooltip"
      data-side={pos?.side}
      className="kol-tooltip pointer-events-none fixed"
      style={{ ...ambient, left: pos?.x ?? 0, top: pos?.y ?? 0, opacity: pos ? 1 : 0, '--kol-tip-point': pos ? `${pos.point}px` : undefined, ...(depth ? { '--kol-float-depth': depth } : null), ...(pos?.wrapped ? { maxWidth: pos.wrapped, whiteSpace: 'normal', height: 'auto', paddingTop: 'var(--kol-spacing-1)', paddingBottom: 'var(--kol-spacing-1)' } : null) }}
    >
      {label}
      {shortcut && <span className="kol-tooltip-key">{shortcut}</span>}
    </span>,
    document.body,
  )
  const on = {
    onPointerEnter: (e) => e.pointerType !== 'touch' && setOpen(true),
    onPointerLeave: () => setOpen(false),
    onPointerDown: () => setOpen(false),
    onFocus: (e) => e.target.matches?.(':focus-visible') && setOpen(true),
    onBlur: () => setOpen(false),
    onKeyDown: (e) => e.key === 'Escape' && shown.current && setOpen(false),
  }
  const described = show ? id : undefined
  if (asChild && isValidElement(children)) {
    const own = children.props
    const chain = (k) => (e) => { own[k]?.(e); on[k](e) }
    const theirs = childRefOf(children)
    const ref = (node) => { wrap.current = node; if (typeof theirs === 'function') theirs(node); else if (theirs) theirs.current = node }
    return (
      <>
        <TooltipNest.Provider value={setCovered}>
          {cloneElement(children, { ref, 'aria-describedby': described ?? own['aria-describedby'], ...Object.fromEntries(Object.keys(on).map((k) => [k, chain(k)])) })}
        </TooltipNest.Provider>
        {tipNode}
      </>
    )
  }
  return (
    <span ref={wrap} data-kol-tooltip="" aria-describedby={described} className={triggerClassName ?? 'relative inline-flex has-[>.w-full]:flex has-[>.w-full]:w-full'} {...on}>
      <TooltipNest.Provider value={setCovered}>
        <InTooltip.Provider value>{children}</InTooltip.Provider>
      </TooltipNest.Provider>
      {tipNode}
    </span>
  )
}

/**
 * PanelShell — The window every popover and dialog draws. THE panel shell (plan-2026-11-29-one-set-fold 1.3; kolbox's PopoverShell, W31.2 batch 4, for everyone):
 * the window every popover window, ModalDialog and useModal prompt draws. Header: a `leading` slot (tabs, or an icon and
 * a name), the `title`, the `actions`, the close (only with `onClose`: a dialog with none cannot be dismissed). The body
 * is the children and scrolls; `footer`, when given, is a row of buttons under it. `width` any CSS length (unset: the
 * theme's `--kol-popover-w`). Its look is the theme's (`--kol-modal-*`, kol-theme `.kol-panel-shell`). Other props
 * (role, aria-*, data-*, style, handlers) and the ref go on the dialog. `KolboxShell` is its old name.
 */
export const PanelShell = forwardRef(function PanelShell({ onClose, title, leading, actions, footer, edges, width, className = '', children, ...rest }, ref) {
  return (
    <section
      ref={ref}
      role="dialog"
      aria-label={typeof title === 'string' ? title : undefined}
      data-panel-shell=""
      data-kolbox-popover=""
      className={`kol-panel-shell flex flex-col overflow-hidden${edges ? ' relative' : ''} ${className}`}
      style={width ? { width } : undefined}
      {...rest}
    >
      <header className="flex shrink-0 items-center gap-1 py-2 pr-2 pl-4">
        {leading}
        {title && <h2 className="kol-panel-shell-title min-w-0 flex-1 truncate">{title}</h2>}
        {!title && <span className="flex-1" />}
        {actions}
        {onClose && <Button size="sm" tone="ghost" iconOnly="x" aria-label="Close" onClick={onClose} />}
      </header>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</div>
      {footer && <footer className="flex shrink-0 items-center justify-end gap-2 px-4 pb-4">{footer}</footer>}
      {edges}
    </section>
  )
})
/** @deprecated 2026-11-29 → PanelShell (plan-2026-11-29-one-set-fold 1.3) */
export const KolboxShell = PanelShell

function PopoverWindow({ anchor, open, onClose, placement = 'left-start', variant, ...shell }) { // eslint-disable-line no-unused-vars
  return (
    <PopoverLayer anchor={anchor} open={open} onClose={onClose} placement={placement} kind="popover">
      <PanelShell onClose={onClose} {...shell} />
    </PopoverLayer>
  )
}

/**
 * PopoverPanel — A floating panel in a portal. renders the floater into a portal with default panel chrome.
 *
 * Props:
 *   popover         — the value returned from `usePopover`
 *   panel           — apply default `.kol-popover` chrome (default: true)
 *   modal           — focus modality (default: false — non-modal popover)
 *   focus           — wrap in FloatingFocusManager (default: true)
 *   className       — extra classes on the panel
 *   style           — extra inline styles merged with floatingStyles
 *   motion          — the float card's enter and leave (FloatActionStatesAndMotion, 2026-11-04): unset, the panel
 *                     mounts and unmounts as it always has; `true` · `{ duration, ease }` fades it in and out from its
 *                     trigger's side (`.kol-float-motion`, `--kol-float-*`), held in the tree while it leaves; `false`
 *                     the same card with no motion
 */

export function PopoverPanel(props) {
  if (!props.popover) return <PopoverWindow {...props} />
  return <PopoverPanelOn {...props} />
}

function PopoverPanelOn({
  popover,
  children,
  panel = true,
  modal = false,
  focus = true,
  tone,
  motion,
  className = '',
  style: extraStyle,
  floatingProps,
  panelRef,
}) {
  const depth = useContext(FloatDepth)
  const fm = motion == null ? null : floatMotion(motion)
  const presence = useFloatPresence(popover.open, fm?.ms ?? 0)
  const shown = fm ? presence.mounted : popover.open
  const floatingEl = popover.elements?.floating
  useEffect(() => (shown && floatingEl ? openLayer(floatingEl) : undefined), [shown, floatingEl])
  if (!shown) return null

  const { refs, floatingStyles, context, getFloatingProps } = popover
  const cls = ['kol-popover-float', panel && 'kol-popover', tone && toneClass(tone), fm && 'kol-float-motion', className].filter(Boolean).join(' ')

  const node = (
    <div
      ref={panelRef ? (n) => { refs.setFloating(n); panelRef(n) } : refs.setFloating}
      style={{ ...floatingStyles, ...(depth ? { '--kol-float-depth': depth } : null), ...fm?.style, ...extraStyle }}
      className={cls}
      data-editor-keep-selection
      data-side={fm ? popover.placement?.split('-')[0] : undefined}
      data-exit={fm && presence.exiting ? '' : undefined}
      {...getFloatingProps(floatingProps)}
    >
      <FloatDepth.Provider value={depth + 1}>{children}</FloatDepth.Provider>
    </div>
  )

  return (
    <FloatingPortal>
      {focus
        ? <FloatingFocusManager context={context} modal={modal}>{node}</FloatingFocusManager>
        : node}
    </FloatingPortal>
  )
}

export default PopoverPanel
