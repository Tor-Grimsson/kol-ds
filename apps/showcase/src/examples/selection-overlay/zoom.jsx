import { SelectionOverlay } from '@kolkrabbi/kol-component'
import { ZoomStage } from '../../samples/zoom-stage.jsx'

export const title = 'Zoom'
export const text = 'In a zoomed and panned layer, with `variant="corners"` and the layer\'s `scale`. The line and the squares land on whole pixels at every zoom.'
export const height = 560

const BOX = { x: 20.4, y: 16.7, w: 110.3, h: 95.6 }

export default function Example() {
  return (
    <ZoomStage>
      {(zoom) => (
        <>
          <div className="absolute bg-fg-08" style={{ left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h }} />
          <SelectionOverlay variant="corners" box={BOX} scale={zoom} />
        </>
      )}
    </ZoomStage>
  )
}
