import { Children, useRef } from 'react'
import useDragResize from '../hooks/useDragResize.js'

export function useRailResize(token, side) {
  const ref = useRef(null)
  const vertical = side === 'top' || side === 'bottom'
  const { grabProps } = useDragResize(ref, { token, side, persistWidth: true, variant: 'line' })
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
