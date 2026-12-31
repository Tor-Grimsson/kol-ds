import { OverlayCaret } from '@kolkrabbi/kol-component'
import { ZoomStage } from '../../samples/zoom-stage.jsx'

export const title = 'A caret'
export const text = '`OverlayCaret` in a zoomed layer: its height follows the layer and its width stays one pixel on the screen. The second is `variant="type"`, a type editor\'s caret.'
export const height = 560

export default function Example() {
  return (
    <ZoomStage>
      {(zoom) => (
        <>
          <div className="absolute bg-fg-08" style={{ left: 20, top: 20, width: 48, height: 64 }} />
          <OverlayCaret x={72} y={16} height={72} scale={zoom} />
          <div className="absolute bg-fg-08" style={{ left: 120, top: 20, width: 48, height: 64 }} />
          <OverlayCaret variant="type" x={176} y={16} height={72} scale={zoom} />
        </>
      )}
    </ZoomStage>
  )
}
