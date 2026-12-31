import { useState } from 'react'
import { OverlayName, SelectionOverlay } from '@kolkrabbi/kol-component'
import { ZoomStage } from '../../samples/zoom-stage.jsx'

export const title = 'A name over the box'
export const text = '`OverlayName` draws the name above the corner, in the accent while the box is picked. A double click renames it. It keeps one size at every zoom.'
export const height = 560

const BOX = { x: 20, y: 30, w: 110, h: 80 }

export default function Example() {
  const [name, setName] = useState('Poster')
  const [picked, setPicked] = useState(true)
  return (
    <ZoomStage>
      {(zoom) => (
        <>
          <div className="absolute bg-fg-08" style={{ left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h }} onClick={() => setPicked((p) => !p)} />
          {picked && <SelectionOverlay variant="corners" box={BOX} scale={zoom} />}
          <OverlayName name={name} picked={picked} onRename={setName} x={BOX.x} y={BOX.y} scale={zoom} />
        </>
      )}
    </ZoomStage>
  )
}
