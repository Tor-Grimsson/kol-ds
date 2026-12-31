import { isValidElement, useRef, useState } from 'react'
import Divider from '../atoms/Divider.jsx'
import useDragResize from '../hooks/useDragResize.js'
import useMobile from '../hooks/useMobile.js'
import { RULER } from '../hooks/canvasViewport.js'
import useRailKeys, { EDITOR_RAIL_KEYS } from '../hooks/useRailKeys.js'
import RailResize from './RailResize.jsx'

/**
 * ChassisEditor: the two-rail editor layout frame.
 *
 *   ┌──────────────── topbar ──────────────────────┐
 *   ├────────┬──────────────────────────┬──────────┤
 *   │  left  │  [canvasHeader]          │  right   │
 *   │  rail  │  children (canvas)       │  rail    │
 *   │        │  [canvasFooter]          │          │
 *   └────────┴──────────────────────────┴──────────┘
 *
 * Rails flank a fluid canvas column, all under an optional topbar. Hairlines
 * between regions are composed from the DS `Divider`. Headers and footers
 * render only when their slot is filled, so an unused one contributes no
 * border or gap (the source's `:empty` collapse, expressed as a conditional
 * render instead of a CSS rule).
 *
 * Ported from kol-fxr's editor with the app couplings dropped (per lobby
 * spec): the panel-registry + `panelsForSlot`/`SLOTS` indirection is replaced
 * by plain ReactNode slots; the `MenuTop` / `ShortcutsOverlay` imports become
 * the `topbar` / `overlays` slots; the editor stylesheet import is gone; the
 * `#0E0E11` dark canvas is a `canvasBg` prop. `data-editor-keep-selection`
 * stays as an opt-in click-away hook, not baked behavior.
 *
 * THREE GAPS CLOSED 2026-09-03 (`editor-set-is-behind-its-source`, kol-fxr,
 * which adopted this and reverted):
 *
 * 1. **The rails are CSS-width now.** `railWidth` was a px number written
 *    straight onto the element, so a consumer stylesheet had nothing to target
 *    and the rail could not follow a breakpoint. Each rail's width now reads
 *    `var(--kol-editor-{side}-w, {railWidth}px)`, so the prop is the default
 *    and CSS: a media query, a consumer's own rule, a drag, wins over it.
 * 2. **`resizable` gives both rails the estate's grab gesture** through
 *    `useDragResize`, the same hook `SideNav` and kol-shell's `NavRail` wear
 *    (that hook moved from kol-framework to kol-component in this same pass:
 *    a component-tier shell cannot import framework, ARCHITECTURE §3). Each
 *    rail owns its own token, so the two never drag together.
 * 3. **The `.kol-editor-*` class hooks are emitted**, which is what a
 *    consumer's stylesheet targets (fxr's `kol-labs.css` styles this frame by
 *    name). They are HOOKS, not styling: the layout stays here in Tailwind, so
 *    a consumer without those rules renders identically.
 *
 * Footer slots (`leftFooter`, `rightFooter`, `canvasFooter`) also came back:
 * the source fills all three and the port had none.
 *
 * @param {ReactNode} topbar       top bar spanning the full width (optional)
 * @param {ReactNode} leftHeader   left rail header (optional; renders a hairline when set)
 * @param {ReactNode} left         left rail body (scrolls independently)
 * @param {ReactNode} leftFooter   left rail footer, pinned under the scrolling body (optional). Nothing with `docked`: there the rail is whole, so give `LeftRail` or `Rail` its own `footer`
 * @param {ReactNode} canvasHeader sub-bar spanning only the canvas column, e.g. a tool palette (optional)
 * @param {ReactNode} children     the canvas region (fills the fluid column)
 * @param {ReactNode} canvasFooter bar under the canvas, e.g. a timeline or a status line (optional)
 * @param {ReactNode} rightHeader  right rail header (optional)
 * @param {ReactNode} right        right rail body (scrolls independently)
 * @param {ReactNode} rightFooter  right rail footer (optional). Nothing with `docked`: give `EditorRightRail` or `Rail` its own `footer`
 * @param {ReactNode} toolbar      docked: the dock, floating at the canvas's foot. The canvas sets `--kol-canvas-dock` to the height it
 *                                 covers (the bar's 48 and the 12 under it), `0px` with no `toolbar` and on a phone, so a picture fits
 *                                 with `pb-(--kol-canvas-dock)`. The `canvasFooter` is not in this token and has no token of its own
 * @param {ReactNode} overlays     floating overlays rendered above the frame (optional)
 * @param {number}    railWidth    DEFAULT rail width in px (default 320): the fallback in `var(--kol-editor-{side}-w, …)`, so CSS and a drag both outrank it
 * @param {boolean}   resizable    give both rails the drag-resize grab edge (default false). With `docked` the frame wraps `left` in
 *                                 `RailResize token="kol-kolbox-rail-left"` and `right` in `RailResize token="kol-kolbox-rail-right"`;
 *                                 a rail you hand over already in a `RailResize` is left as it is, and a phone has no edge
 * @param {string}    canvasBg     canvas column background (default var(--kol-surface-primary)); docked, the canvas is on `--kol-ui-canvas` and this replaces it, so an app paints no ground of its own
 * @param {string|number} height   shell height (default '100dvh'; pass a bounded value to embed)
 * @param {string}    className    extra classes merged onto the shell root
 * @param {boolean}   docked       the docked build below: whole Rails, a floating `toolbar` and `canvasFooter`, phone stacking
 * @param {false|{ left?: string|false, right?: string|false }} [railKeys]  the frame's own keys: `[` hides or shows the left
 *                                 rail, `]` the right (the Chassis law, 29-chassis.md § Rail keys). The frame owns the two hidden
 *                                 states and remembers them (localStorage `kol-editor-rails`). `false` turns the keys off; an
 *                                 object rebinds either. A key with no rail on its side does nothing.
 * @param {boolean}   [leftHidden]   the left rail's hidden state, when the caller owns it (with `onLeftHidden`)
 * @param {Function}  [onLeftHidden] `(hidden) => void`; given, the frame asks the caller and keeps no state for that side
 * @param {boolean}   [rightHidden]  the same for the right rail
 * @param {Function}  [onRightHidden]
 * @param {boolean}   rulers       docked: the canvas's rulers show, so the canvas sets `--kol-canvas-ruler` to their size (18) and
 *                                 the minimized UI (RailPill, RailPillRight) sits 12 inside them; unset, 12 from the canvas's edge
 */
const RAILS_KEY = 'kol-editor-rails'
const readRails = () => { try { return JSON.parse(localStorage.getItem(RAILS_KEY)) ?? {} } catch { return {} } }
const writeRails = (v) => { try { localStorage.setItem(RAILS_KEY, JSON.stringify(v)) } catch { } }

function useRailsHidden({ left, right, railKeys, leftHidden, onLeftHidden, rightHidden, onRightHidden }) {
  const [own, setOwn] = useState(readRails)
  const hidden = { left: onLeftHidden ? !!leftHidden : !!own.left, right: onRightHidden ? !!rightHidden : !!own.right }
  const live = useRef(null)
  live.current = { left: !!left, right: !!right, hidden, hands: { left: onLeftHidden, right: onRightHidden } }
  const flip = (side) => () => {
    const had = live.current[side]
    if (!had) return
    setTimeout(() => {
      const now = live.current
      if (now[side] !== had) return
      const next = !now.hidden[side]
      if (now.hands[side]) now.hands[side](next)
      else setOwn((v) => { const all = { ...v, [side]: next }; writeRails(all); return all })
    }, 0)
  }
  useRailKeys(railKeys === false ? false : { ...EDITOR_RAIL_KEYS, ...(railKeys && typeof railKeys === 'object' ? railKeys : null) },
    { onLeft: flip('left'), onRight: flip('right') })
  return hidden
}

function ChassisEditorDefault({
  topbar,
  leftHeader,
  left,
  leftFooter,
  canvasHeader,
  children,
  canvasFooter,
  rightHeader,
  right,
  rightFooter,
  overlays,
  railWidth = 320,
  resizable = false,
  canvasBg = 'var(--kol-surface-primary)',
  height = '100dvh',
  className = '',
  hidden = {},
}) {
  return (
    <div
      data-editor-keep-selection
      className={`kol-editor-shell flex flex-col overflow-hidden bg-surface-primary ${className}`.trim()}
      style={{ height }}
    >
      {topbar && (
        <>
          <div className="shrink-0">{topbar}</div>
          <Divider />
        </>
      )}

      <div className="kol-editor-grid flex flex-1 min-h-0">
        {!hidden.left && (
          <>
            <Rail side="left" header={leftHeader} footer={leftFooter} width={railWidth} resizable={resizable}>
              {left}
            </Rail>
            <Divider variant="vertical" />
          </>
        )}

        <div className="kol-editor-canvas-column flex flex-col flex-1 min-w-0 min-h-0">
          {canvasHeader && (
            <>
              <div className="kol-editor-canvas-header shrink-0">{canvasHeader}</div>
              <Divider />
            </>
          )}
          <main
            className="kol-editor-canvas flex-1 min-h-0 select-none"
            style={{ background: canvasBg }}
          >
            {children}
          </main>
          {canvasFooter && (
            <>
              <Divider />
              <div className="kol-editor-canvas-footer shrink-0">{canvasFooter}</div>
            </>
          )}
        </div>

        {!hidden.right && (
          <>
            <Divider variant="vertical" />
            <Rail side="right" header={rightHeader} footer={rightFooter} width={railWidth} resizable={resizable}>
              {right}
            </Rail>
          </>
        )}
      </div>

      {overlays}
    </div>
  )
}

function Rail({ side, header, footer, width, resizable, children }) {
  const railRef = useRef(null)
  const { grabProps } = useDragResize(railRef, {
    token: `kol-editor-${side}`,
    side,
  })

  return (
    <aside
      ref={railRef}
      className={`kol-editor-${side} relative flex flex-col min-h-0 shrink-0`}
      style={{ width: `var(--kol-editor-${side}-w, ${typeof width === 'number' ? `${width}px` : width})` }}
    >
      {header && (
        <>
          <div className="kol-editor-rail-header shrink-0">{header}</div>
          <Divider />
        </>
      )}
      <div className="kol-editor-rail-body flex-1 min-h-0 overflow-y-auto">{children}</div>
      {footer && (
        <>
          <Divider />
          <div className="kol-editor-rail-footer shrink-0">{footer}</div>
        </>
      )}
      {resizable && <div {...grabProps} className={`kol-rail-grab kol-rail-grab--${side}`} />}
    </aside>
  )
}

const DOCK = 'calc(var(--kol-spacing-8) + var(--kol-spacing-2) * 2 + var(--kol-spacing-3))'
const sized = (rail, side) => (!rail || (isValidElement(rail) && rail.type === RailResize) ? rail : <RailResize token={`kol-kolbox-rail-${side}`} side={side}>{rail}</RailResize>)

function ChassisEditorDocked({ topbar, left, right, canvasFooter, toolbar, rulers = false, resizable = false, canvasBg, children, className = '', hidden = {} }) {
  const phone = useMobile()
  const canvas = (
    <main className="kol-editor-canvas--docked relative min-w-0 flex-1 overflow-hidden" style={{ ...(rulers && { '--kol-canvas-ruler': `${RULER}px` }), '--kol-canvas-dock': toolbar && !phone ? DOCK : '0px', ...(canvasBg && { background: canvasBg }) }} data-canvas>
      {children}
      {toolbar && !phone && <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center pb-3 *:pointer-events-auto" data-toolbar>{toolbar}</div>}
      {canvasFooter && !phone && <div className="absolute inset-x-0 bottom-0 z-20" data-timeline>{canvasFooter}</div>}
    </main>
  )
  return (
    <div className={`kol-editor-shell--docked relative flex h-full flex-col overflow-hidden ${className}`.trim()} data-shell>
      {topbar}
      {phone ? (
        <>
          {canvas}
          {toolbar && <div className="kol-editor-canvas--docked flex shrink-0 justify-center px-2 pb-2" data-toolbar>{toolbar}</div>}
          {canvasFooter && <div className="shrink-0 overflow-x-auto" data-timeline><div className="w-[768px]">{canvasFooter}</div></div>}
          {(left || right) && <div className="max-h-[50dvh] shrink-0 overflow-y-auto" data-shell-rails>{right}{left}</div>}
        </>
      ) : (
        <div className="flex min-h-0 flex-1">
          {!hidden.left && (resizable ? sized(left, 'left') : left)}
          {canvas}
          {!hidden.right && (resizable ? sized(right, 'right') : right)}
        </div>
      )}
    </div>
  )
}

export default function ChassisEditor(props) {
  const hidden = useRailsHidden(props)
  return props.docked ? <ChassisEditorDocked {...props} hidden={hidden} /> : <ChassisEditorDefault {...props} hidden={hidden} />
}
