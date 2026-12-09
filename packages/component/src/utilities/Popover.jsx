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
  /* `shiftCross` (kol-fxr 2026-12-09): also back on screen across its side, for a child menu on a phone, where neither
     side of its parent has room (it sat at x -71). It may then lie over its parent */
  middleware.push(shiftMw({ padding: shiftPadding, crossAxis: shiftCross }))
  /* `clampHeight` (kol-fxr 2026-12-09): the panel is never taller than the room it has where it opened; Menu's rows
     scroll inside. The theme's cap was the window less 16 whatever the panel's top, so a menu opened at 50 on a phone ran
     34 past the foot. */
  if (clampHeight && !matchReferenceWidth) middleware.push(sizeMw({ padding: 8, apply({ elements, availableHeight }) { elements.floating.style.maxHeight = `${Math.max(0, Math.floor(availableHeight))}px` } }))
  if (matchReferenceWidth) {
    middleware.push(
      sizeMw({
        padding: 8,
        apply({ rects, elements, availableHeight }) {
          /* FLOOR again, not exact (2026-08-09 evening, user: "if you have
           * to truncate 'centered' then its too narrow" — overrides the
           * morning's exact-width reading of the one-piece ruling for the
           * narrow case). The panel is never NARROWER than the trigger, and
           * grows when its rows carry chrome the trigger doesn't (the
           * selected row's check). Sole consumer is Dropdown. */
          /* EXACT width — the one-piece fusion restored (2026-08-09 night).
           * The truncation that briefly justified a floor is solved at the
           * TRIGGER instead: the ghost stack reserves the panel row's check
           * column (.kol-dd-ghost slack), so the one shared width fits every
           * row. Letting the panel size itself was the broken middle: an
           * abs-positioned float with auto width sizes against available
           * space, not content. Sole consumer is Dropdown. */
          /* VIEWPORT CLAMP (2026-08-09, kol-ds-fxr lobby ticket): flip is
           * off on Dropdown (fused edge), so a long list (the labs 30-item
           * "Add FX…" picker) otherwise renders past the viewport bottom.
           * Cap the panel to the space below the trigger; .kol-dd-list
           * scrolls inside (panel is a flex column in kol-theme). */
          Object.assign(elements.floating.style, {
            width: `${rects.reference.width}px`,
            maxHeight: `${Math.max(0, Math.floor(availableHeight))}px`,
          })
        },
      })
    )
  }

  /* `elements.reference` lets the consumer anchor the popover to an
   * external DOM node (e.g. a parent container ref) instead of wiring
   * `setReference` onto the trigger. Used by TypeBlockToolbar to anchor
   * to its TypeFrame parent. */
  middleware.push(hideMw({ strategy: 'referenceHidden' })) // last — it reads the final position
  const data = useFloating({
    open,
    onOpenChange,
    placement,
    middleware,
    whileElementsMounted: autoUpdate,
    elements: referenceElement ? { reference: referenceElement } : undefined,
  })

  /* A PANEL FOLLOWS ITS TRIGGER OUT OF SIGHT (2026-09-30 — docs/menus: an open menu painted over
   * the sticky header when its trigger scrolled under it, and floated at the page's foot when it
   * scrolled away). The panel is portalled to <body>, so no scroll container can clip it; `hide`
   * reports when the trigger is clipped, and the panel hides with it. */
  const hidden = data.middlewareData.hide?.referenceHidden
  const floatingStyles = hidden ? { ...data.floatingStyles, visibility: 'hidden' } : data.floatingStyles

  const interactions = useInteractions([
    useClick(data.context, { enabled: click }),
    /* `mouseOnly` — a hover is a mouse's (2026-10-05, found on labs' phone sheet). Touch has none:
     * a tap read as a hover that never ends, so a tooltip opened on the tap and stayed over the
     * next control. Only Tooltip opens on hover, and the keyboard still reaches it through `focus`. */
    useHover(data.context, { enabled: hover, delay: hoverDelay, move: false, mouseOnly: true }),
    useFocus(data.context, { enabled: focus }),
    /* `dismiss` may be an object of floating-ui's own options — `{ outsidePress: false }` keeps Esc
     * and drops the outside click (Dropdown `stayOpen`) */
    useDismiss(data.context, typeof dismiss === 'object' && dismiss ? { enabled: true, ...dismiss } : { enabled: dismiss }),
    useRole(data.context, { role }),
  ])

  return { ...data, floatingStyles, ...interactions, open }
}


/* ── the kolbox variant's layer (plan-2026-11-18-kolbox-system W31.2 batch 4, 2026-11-18) ──
 * kolbox's OverlayLayer carried line for line: the layer `Menu`, `PopoverPanel` and `ModalDialog` draw their kolbox look
 * in. Not floating-ui: its placements (`over`, a Dropdown's list lying over its field, 28.5; `beside`, a child menu
 * beside its parent panel) and its press-outside (on the window in the capture phase, 28.4) are kolbox's behavior and
 * belong to its variant only; KOL's default keeps usePopover.
 *
 * A portal to document.body (never inside a rail), fixed at its anchor (an element, a ref, or anything with
 * getBoundingClientRect), closing on a press outside it and its anchor, and on Escape. placement: bottom-start (a menu
 * dropped from its trigger; bottom-end the same on its right edge), left-start / right-start (a panel beside the rail), beside, over, or center (a Modal: the
 * layer is the dim, and a click on the dim closes it, on click so focus can go back to the trigger after the press;
 * `blocking={false}`: no dim, the layer lets every press and wheel through to what is under it, and only the window
 * itself takes them).
 * Unplaced, the layer is transparent, not hidden, so a Menu can take focus on its first frame. Nested layers: a layer
 * opened later (a Dropdown's Menu inside a Popover or Modal) sits after it in the body, so a press inside it is not
 * outside this one, and Escape closes only the last layer. Exported for a kolbox part that draws its own panel in it (the
 * search window, until it moves).
 * One set (plan-2026-11-29-one-set-fold 1.3): the layer every ModalDialog and PopoverPanel window sits in, whatever the
 * theme. The dim is the theme's (`.kol-popover-layer-dim`, `--kol-modal-dim`) and so is a centred layer's stacking
 * (`--kol-modal-z`). `container` (an Element): a centred layer portals there and fills it (`absolute`), as ModalDialog's
 * specimen boxes need. Escape is left to an open floating-ui float (`.kol-popover-float`) first. */
const anchorEl = (anchor) => (anchor && 'current' in anchor ? anchor.current : anchor)
const later = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)

/* an open layer of the stack (a menu, a popover, a window) carries `data-overlay="<kind>"`. Retirement alias
   (plan-2026-11-29-one-set-fold W6; drop `data-kolbox-overlay` after 2026-12-29): the layers still stamp the old name too,
   and the stack still counts a host's own layer that carries only the old one (kol-fxr's rail file and modals) */
export const OVERLAY = '[data-overlay], [data-kolbox-overlay]'
/* spend a press: stop it here, and swallow the mouse events and the click it raises until the press ends. Several
   layers may close on one press; the first spends it, the rest find it stopped and do nothing more. Menu's press outside
   spends a press on the canvas the same way (plan-2026-11-29-one-set-fold W3). */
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
      /* a panel beside its anchor keeps its top on the anchor: one too tall for the room under it shrinks, and its body
         scrolls, rather than moving up (160 at least, then it moves up as far as it must) */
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
      /* under the anchor, 4 apart, over it when there is no room under; `bottom-end` puts the right edges together */
      if (placement === 'bottom-start' || placement === 'bottom-end') { x = placement === 'bottom-end' ? r.right - box.getBoundingClientRect().width : r.left; y = r.bottom + 4; if (y + h > vh - 8) y = r.top - h - 4 }
      else if (placement === 'left-start') { x = r.left - w - 8; y = r.top; if (x < 8) x = r.right + 8 }
      /* a child menu: the anchor is the parent PANEL; the child stands 4 off its right edge (its left when the window
         ends), its top level with the parent's top, moved up only as far as it must to fit */
      else if (placement === 'beside') { x = r.right + 4; y = r.top; if (x + w > vw - 8) x = r.left - w - 4 }
      /* over (28.5): the list opens OVER its field, its left edge on the field's, the chosen row (`data-chosen`) lying on
         the field. A list that fits the window moves only as far as it must at an edge. A list taller than the window
         starts where its rows would start, runs to the window's foot (160 at least) and scrolls its rows so the chosen
         one still lies on the field */
      else if (placement === 'over') {
        const row = box.querySelector('[data-chosen]'), list = box.querySelector('[data-menu-panel]')
        x = r.left; y = r.top
        /* past the right edge the menu flips to the field's right edge; the window margin is 4 */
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
    /* a scroll inside the overlay (a long list) never moves it */
    const scrolled = (e) => { if (!ref.current?.contains(e.target)) place() }
    window.addEventListener('resize', place)
    window.addEventListener('scroll', scrolled, true)
    return () => { window.removeEventListener('resize', place); window.removeEventListener('scroll', scrolled, true) }
  }, [open, anchor, placement])

  /* A press outside closes (28.4). On the window in the capture phase: an editor's canvas may stop its own presses, so
     a listener on the document never hears them. A press on the canvas (`[data-canvas]`) that closes an overlay is
     spent on closing: it goes no further and the mouse events and click it would raise are swallowed, so the canvas
     neither deselects nor starts a drag. */
  useEffect(() => {
    if (!open) return
    const down = (e) => {
      const me = ref.current, hit = e.target.closest?.(OVERLAY)
      if (!me || placement === 'center' || (hit && hit !== me && later(me, hit))) return
      if (me.contains(e.target) || anchorEl(anchor)?.contains?.(e.target)) return
      /* a window beside the rail (kind "popover") holds through a press on the canvas; it closes by its close, Escape or
         its caller's toggle. A press on a layer goes on to the canvas (it selects, and a window on the old selection
         goes with it); a press on the empty canvas is spent, so it does not drop the selection the window edits */
      if (kind === 'popover' && e.target.closest?.('[data-canvas]')) {
        if (!e.target.closest('[data-layer-id]')) spend(e)
        return
      }
      onClose?.()
      if (e.target.closest?.('[data-canvas]')) spend(e)
    }
    const key = (e) => {
      const all = document.querySelectorAll(OVERLAY)
      /* a floating-ui float open over this layer (a default Dropdown's list in a dialog) takes its own Escape first */
      if (e.key === 'Escape' && all[all.length - 1] === ref.current && !document.querySelector('.kol-popover-float')) onClose?.()
    }
    window.addEventListener('pointerdown', down, true)
    document.addEventListener('keydown', key)
    return () => { window.removeEventListener('pointerdown', down, true); document.removeEventListener('keydown', key) }
  }, [open, anchor, onClose, placement, kind])

  /* an open layer: no tooltip outside it opens (layerStack.js) */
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

/* how many floats this one is opened from inside — context crosses portals, the DOM order does not */
const FloatDepth = (globalThis[Symbol.for('@kolkrabbi/kol-component/FloatDepth')] ??= createContext(0))

/**
 * Tooltip — A short label floating beside a control. THE tooltip (plan-2026-11-29-one-set-fold 1.1): the measured tip kolbox built (W31.2 batch 4, W23.2,
 * KolboxTooltipDelayAndSize 2026-11-28) for everyone. Its look is the theme's (`--kol-tooltip-*`, kol-theme
 * `.kol-tooltip`): the default theme draws KOL's mono plate, `data-theme-variant="kolbox"` Figma's dark tip with its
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
/* a tip asked for within TIP_WARM ms of the last one closing opens at once, so moving along a toolbar reads each name
   without the wait */
const TIP_WARM = 500
let tipClosedAt = -Infinity
/* true inside a tooltip's trigger: an icon-only Button there leaves the tip to it (Button.jsx). The symbol keeps its
   old name so two copies of the package still share one context. */
export const InTooltip = (globalThis[Symbol.for('@kolkrabbi/kol-component/InTooltipKolbox')] ??= createContext(false))
/** @deprecated 2026-11-29 → InTooltip (plan-2026-11-29-one-set-fold 1.1) */
export const InTooltipKolbox = InTooltip
/* A tooltip inside a tooltip's trigger (a disabled switch's reason inside its row's hint) hides the outer one while it
 * is open, and hands it back on leave — the innermost wins, as the native `title` it replaced behaved. */
const TooltipNest = (globalThis[Symbol.for('@kolkrabbi/kol-component/TooltipNest')] ??= createContext(null))
const childRefOf = (el) => ('ref' in (el.props ?? {}) ? el.props.ref : reactVersion.startsWith('18') ? el.ref : undefined)
/* the theme's open delay, read where the trigger sits (`400ms`, `1s`); 400 when nothing says */
const tipDelay = (el) => {
  const v = el ? getComputedStyle(el).getPropertyValue('--kol-tooltip-delay').trim() : ''
  const n = parseFloat(v)
  return Number.isFinite(n) ? (/[^m]s$/.test(v) ? n * 1000 : n) : 400
}

export function Tooltip({ variant, ...props }) { // eslint-disable-line no-unused-vars
  /* no label → no tooltip: several call sites pass an optional hint, and an empty plate is worse than none. A separate
   * component so the hooks below never run conditionally. */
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
  /* NOT OVER AN OPEN LAYER (TooltipUnderOpenLayer, kol-fxr 2026-11-29): no tip while a menu, a list, a popover or a
   * dialog that does not hold the trigger is open over it, nor on a trigger whose own menu is open (`aria-expanded`) */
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
  /* a layer opened while the tip is up closes it */
  useEffect(() => (open ? subscribeLayers(() => held() && setOpen(false)) : undefined), [open]) // eslint-disable-line react-hooks/exhaustive-deps

  useLayoutEffect(() => {
    if (!show) return setPos(null)
    const t = tip.current, w0 = wrap.current
    if (!t || !w0) return
    /* THE TONE OF WHERE IT IS (user, 2026-09-26: "tooltip should probably use same tone as dropdowns and buttons"): the
     * surroundings' resolved `--kol-tone-*` (an `asChild` trigger's parent: the trigger may be a variant button with
     * its own) ride onto the portalled tip; no tone in effect, nothing is copied */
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
    /* unset, the theme may name the side (`--kol-tooltip-placement` where the trigger sits; kolbox's ButtonSplit iconOnly: bottom) */
    const place = placement || getComputedStyle(w0).getPropertyValue('--kol-tooltip-placement').trim() || undefined
    let side = place ? place.split('-')[0] : 'bottom'
    if (place) {
      /* the side asked for, flipped to the other when the window ends */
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
      /* a rail's head is marked either way (a section's `data-rail-head`, HomeRail's and folio's `data-rail-header`) */
      const inHead = !!w0.closest('[data-rail-head], [data-rail-header]')
      const rail = railEl?.getBoundingClientRect()
      /* inside a rail the tip stands level with its trigger, at its left, so it never sits over a section's divider */
      if (rail && !inHead && r.left - offset - w >= rail.left + TIP_EDGE) { x = r.left - offset - w; y = r.top + r.height / 2 - h / 2; side = 'left' }
      else {
        /* a tip too long for the rail wraps to the rail's width */
        if (rail && w > rail.width - 2 * TIP_EDGE) {
          wrapped = rail.width - 2 * TIP_EDGE
          Object.assign(t.style, { maxWidth: `${wrapped}px`, whiteSpace: 'normal', height: 'auto' })
          w = t.offsetWidth; h = t.offsetHeight
        }
        const lo = (rail ? rail.left : 0) + TIP_EDGE, hi = (rail ? rail.right : vw) - TIP_EDGE - w
        x = Math.max(lo, Math.min(r.left + r.width / 2 - w / 2, hi))
        /* under the trigger, centred; no room under: over it */
        y = r.bottom + offset
        if (y + h > vh - TIP_EDGE) { y = r.top - offset - h; side = 'top' }
      }
    }
    x = Math.max(TIP_EDGE, Math.min(x, vw - TIP_EDGE - w))
    y = Math.max(TIP_EDGE, Math.min(y, vh - TIP_EDGE - h))
    /* the point stays on the trigger's centre when the box was shifted inside the window */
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
    /* the child's own ref is kept beside the tip's */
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
    /* a trigger that fills its row (w-full) makes the wrapper fill it too, so wrapping a control never narrows it */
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

/* A window beside its anchor: PanelShell in `PopoverLayer` — `anchor`, `open`, `onClose`, `placement` (left-start by
 * default, beside the right rail), and the shell's `title`, `leading`, `actions`, `footer`, `width`, `aria-label`,
 * `className`, `children`. */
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

/* Two APIs, one look each, never a theme's: with `popover` (usePopover's) it is the floating primitive above; without
 * one it is a window beside `anchor` (PopoverWindow). `variant` ("kolbox") is accepted and does nothing. */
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
  /* THE FLOATING SURFACE'S GROUND (editor-chrome-review, kol-fxr 2026-09-03 —
   * the user on the Editor / Labs / Randomiser list: *"can we change it border
   * oq-04 and background as tone prop?"*). The panel painted
   * `surface-secondary` unconditionally, which in dark is LIGHTER than the bar
   * it drops from, so the layering read inverted. Unset it still does exactly
   * that, so nothing existing moves; a tone paints that tone's ground instead,
   * through the same `toneClass` every other control uses. */
  tone,
  motion,
  className = '',
  style: extraStyle,
  /* Menu's panel (plan-2026-11-29-one-set-fold W3): its own attributes and handlers on the floating node, and its ref */
  floatingProps,
  panelRef,
}) {
  const depth = useContext(FloatDepth)
  const fm = motion == null ? null : floatMotion(motion)
  const presence = useFloatPresence(popover.open, fm?.ms ?? 0)
  const shown = fm ? presence.mounted : popover.open
  /* an open layer: no tooltip outside it opens (layerStack.js) */
  const floatingEl = popover.elements?.floating
  useEffect(() => (shown && floatingEl ? openLayer(floatingEl) : undefined), [shown, floatingEl])
  if (!shown) return null

  const { refs, floatingStyles, context, getFloatingProps } = popover
  /* kol-popover-float rides every floating node (panel chrome or not): it
   * carries the stacking guarantee — floats must top overlay chrome
   * (.kol-overlay z-100), or a dropdown inside a FullscreenOverlay renders
   * under the sheet and its options can't be clicked. */
  const cls = ['kol-popover-float', panel && 'kol-popover', tone && toneClass(tone), fm && 'kol-float-motion', className].filter(Boolean).join(' ')

  /* `data-editor-keep-selection` mirrors the marker on the EditorShell
   * root. Popovers render via FloatingPortal (mounted on <body>, outside
   * the shell), so the editor's document-level click-away handler would
   * otherwise treat clicks on popover content as "outside the editor"
   * and deselect. Tagging the panel here keeps that handler happy for
   * every popover — color picker, dropdowns, menus, tooltips. Harmless
   * for non-editor consumers since they ignore the attr. */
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
