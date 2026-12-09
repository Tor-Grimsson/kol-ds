import { Children, useRef } from 'react'
import useDragResize from '../hooks/useDragResize.js'

/* RailResize — a rail's size by a drag on its edge. Lifted from kol-fxr src/editor/app/RailResize.jsx and
   src/editor/nav/SectionSplit.jsx (plan-2026-12-08-ds-owns-the-ui 3.2), for the type lab's rails and its left bar's
   split. The kit's own gesture (useDragResize, its `line` handle), Figma's way: no line drawn, the pointer turns to the
   two arrows over the edge, a drag sizes it, a double press puts it back. The size lives in `--<token>-w` (or `-h`) on
   the root, with its floor `--<token>-snap` and its step and default beside it in the app's CSS (useDragResize's
   contract: missing tokens leave the gesture inert). Remembered across reloads.
   token: the name family; side: 'left' (the handle on the right edge), 'right' (on the left edge), 'top' (a section
   whose foot is the handle, growing downward) or 'bottom' (a rail under the canvas whose top edge is the handle). The
   size reaches the child through `--kol-rail-docked-w` for KOL's docked Rail, and `--kol-kolbox-rail-w`. */
export function useRailResize(token, side) {
  const ref = useRef(null)
  const vertical = side === 'top' || side === 'bottom'
  const { grabProps } = useDragResize(ref, { token, side, persistWidth: true, variant: 'line' })
  /* the hook's own Home key is its reset; a double press asks for it */
  const reset = () => grabProps.onKeyDown({ key: 'Home', preventDefault() {} })
  const handle = (
    <div {...grabProps} onDoubleClick={reset} aria-label={side === 'top' ? 'Resize Pages' : 'Resize rail'}
      className={`absolute z-20 outline-none ${vertical ? `inset-x-0 h-2 cursor-row-resize ${side === 'top' ? '-bottom-1' : '-top-1'}` : `inset-y-0 w-2 cursor-col-resize ${side === 'left' ? '-right-1' : '-left-1'}`}`}
      data-rail-edge={side} />
  )
  return { ref, handle }
}

export default function RailResize({ token, side, children }) {
  const { ref, handle } = useRailResize(token, side)
  return (
    <div ref={ref} className="relative flex h-full shrink-0" style={{ '--kol-rail-docked-w': `var(--${token}-w)`, '--kol-kolbox-rail-w': `var(--${token}-w)` }} data-rail-size={side}>
      {children}
      {handle}
    </div>
  )
}

/* RailResizeSplit — two stacked rail sections with a draggable boundary (fxr's SectionSplit): a drag sizes the top one,
   kept under `token` (`--<token>-h`, `-snap`, `-step`); the bottom takes the rest and scrolls on its own; neither goes
   under its head (the bottom stops at the 41 of a section's rule and head). A top section collapsed to its head
   (`data-collapsed`) drops the drag and its height. children: the top section, then the bottom one. */
export function RailResizeSplit({ token, children }) {
  const [top, bottom] = Children.toArray(children)
  const { ref, handle } = useRailResize(token, 'top')
  return (
    <div className="flex h-full min-h-0 flex-col" data-section-split={token}>
      <div ref={ref} style={{ height: `var(--${token}-h)` }}
        className="relative max-h-[calc(100%-41px)] shrink-0 has-[[data-collapsed]]:h-auto! [&:has([data-collapsed])>[data-rail-edge]]:hidden">
        <div className="h-full overflow-y-auto">{top}</div>
        {handle}
      </div>
      <div className="min-h-[41px] flex-1 basis-0 overflow-y-auto">{bottom}</div>
    </div>
  )
}
