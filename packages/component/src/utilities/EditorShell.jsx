import { useRef } from 'react'
import Divider from '../atoms/Divider.jsx'
import useDragResize from '../hooks/useDragResize.js'
import useMediaQuery from '../hooks/useMediaQuery.js'

/**
 * EditorShell — the two-rail editor layout frame.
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
 *    and CSS — a media query, a consumer's own rule, a drag — wins over it.
 * 2. **`resizable` gives both rails the estate's grab gesture** through
 *    `useDragResize`, the same hook `SideNav` and kol-shell's `NavRail` wear
 *    (that hook moved from kol-framework to kol-component in this same pass —
 *    a component-tier shell cannot import framework, ARCHITECTURE §3). Each
 *    rail owns its own token, so the two never drag together.
 * 3. **The `.kol-editor-*` class hooks are emitted**, which is what a
 *    consumer's stylesheet targets (fxr's `kol-labs.css` styles this frame by
 *    name). They are HOOKS, not styling: the layout stays here in Tailwind, so
 *    a consumer without those rules renders identically.
 *
 * Footer slots (`leftFooter`, `rightFooter`, `canvasFooter`) also came back —
 * the source fills all three and the port had none.
 *
 * @param {ReactNode} topbar       top bar spanning the full width (optional)
 * @param {ReactNode} leftHeader   left rail header (optional; renders a hairline when set)
 * @param {ReactNode} left         left rail body (scrolls independently)
 * @param {ReactNode} leftFooter   left rail footer, pinned under the scrolling body (optional)
 * @param {ReactNode} canvasHeader sub-bar spanning only the canvas column, e.g. a tool palette (optional)
 * @param {ReactNode} children     the canvas region (fills the fluid column)
 * @param {ReactNode} canvasFooter bar under the canvas, e.g. a timeline or a status line (optional)
 * @param {ReactNode} rightHeader  right rail header (optional)
 * @param {ReactNode} right        right rail body (scrolls independently)
 * @param {ReactNode} rightFooter  right rail footer (optional)
 * @param {ReactNode} overlays     floating overlays rendered above the frame (optional)
 * @param {number}    railWidth    DEFAULT rail width in px (default 320) — the fallback in `var(--kol-editor-{side}-w, …)`, so CSS and a drag both outrank it
 * @param {boolean}   resizable    give both rails the drag-resize grab edge (default false)
 * @param {string}    canvasBg     canvas column background (default var(--kol-surface-primary))
 * @param {string|number} height   shell height (default '100dvh'; pass a bounded value to embed)
 * @param {string}    className    extra classes merged onto the shell root
 * @param {boolean}   docked       the docked build below: whole Rails, a floating `toolbar` and `canvasFooter`, phone stacking
 */
function EditorShellDefault({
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
        <Rail side="left" header={leftHeader} footer={leftFooter} width={railWidth} resizable={resizable}>
          {left}
        </Rail>
        <Divider variant="vertical" />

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

        <Divider variant="vertical" />
        <Rail side="right" header={rightHeader} footer={rightFooter} width={railWidth} resizable={resizable}>
          {right}
        </Rail>
      </div>

      {overlays}
    </div>
  )
}

/* Rail — an aside with an optional header (+ hairline) over a scrolling body,
 * and an optional footer pinned under it. `min-h-0` lets the body's overflow
 * scroll instead of stretching the whole shell.
 *
 * The width is a CSS custom property with the prop as its fallback, so the
 * cascade can move it; `useDragResize` writes that same property while
 * dragging. Each side carries its own token — `kol-editor-left` /
 * `kol-editor-right` — because two rails sharing one `:root` variable drag
 * together, which is the bug the hook's own docs record. */
function Rail({ side, header, footer, width, resizable, children }) {
  /* The hook measures the rail it resizes (`ref.current.getBoundingClientRect`
   * seeds the drag), so this is the element ref, not the handle's — the handle
   * gets its own from `grabProps`. */
  const railRef = useRef(null)
  const { grabProps } = useDragResize(railRef, {
    token: `kol-editor-${side}`,
    /* which EDGE the handle sits on: a left rail's handle faces the canvas on
     * its right, so rightward drag widens; a right rail inverts both. */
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
      {/* `.kol-rail-grab` is the drawing (kol-animation.css); the hook supplies
          the proximity wake and the travel. Rendered only when asked, so a
          static shell has no extra hit area over its rail edge. */}
      {resizable && <div {...grabProps} className={`kol-rail-grab kol-rail-grab--${side}`} />}
    </aside>
  )
}

/* ── docked (kolbox's Shell, plan-2026-11-18-kolbox-system W31.2 batch 5; a plain prop since plan-2026-11-29-one-set-fold
 * W4 run 2) ──────────────────────────────────────────────────────────────────────────────────────────────────────────
 * `docked`: kolbox's Shell (plan 3.1), carried from apps/kolbox/src/ui/Shell.jsx: `topbar`, then `left`, the canvas (children),
 * `right`; the rails are whole docked Rails (`Rail mode="docked"`) the caller passes, no gutters, the regions' own edge lines
 * shared. The rails are fixed, the canvas flexes. `canvasFooter` (the timeline) floats over the canvas's foot, the
 * canvas's width, under neither rail, out of the layout flow; `toolbar` (the tool dock or the transport) floats at the
 * canvas's bottom centre, 12 above (Figma's, W3) its foot, and an open canvasFooter covers it. Under 768: the canvas on
 * top, the toolbar under it in the column (never over its foot), the canvasFooter (its lanes keep 768 and slide
 * sideways), then both rails in one column, as tall as they hold up to half the display, the right rail first. Its look is the theme's (kol-theme `.kol-editor-shell--docked`). */
function EditorShellDocked({ topbar, left, right, canvasFooter, toolbar, children, className = '' }) {
  const phone = useMediaQuery('(max-width: 767px)')
  const canvas = (
    <main className="kol-editor-canvas--docked relative min-w-0 flex-1 overflow-hidden" data-canvas>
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
          {/* the toolbar in the column, under the canvas on its fill, never over its foot (EditorShellDockedPhone, kol-fxr's plan 79 1.1) */}
          {toolbar && <div className="kol-editor-canvas--docked flex shrink-0 justify-center px-2 pb-2" data-toolbar>{toolbar}</div>}
          {canvasFooter && <div className="shrink-0 overflow-x-auto" data-timeline><div className="w-[768px]">{canvasFooter}</div></div>}
          {(left || right) && <div className="max-h-[50dvh] shrink-0 overflow-y-auto" data-shell-rails>{right}{left}</div>}
        </>
      ) : (
        <div className="flex min-h-0 flex-1">
          {left}
          {canvas}
          {right}
        </div>
      )}
    </div>
  )
}

/* the old theme words: accepted, they draw `docked` (W4 run 2, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']

export default function EditorShell(props) {
  return props.docked || THEME_WORDS.includes(props.variant) ? <EditorShellDocked {...props} /> : <EditorShellDefault {...props} />
}
