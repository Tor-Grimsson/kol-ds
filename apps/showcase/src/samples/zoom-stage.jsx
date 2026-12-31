import { useState } from 'react'
import { Button, ButtonGroup } from '@kolkrabbi/kol-component'

export const ZOOMS = [0.37, 0.8, 1, 1.33, 2.5, 3.7]
export const PAN = { x: 13.3, y: 7.7 }

export function ZoomStage({ start = 1.33, children }) {
  const [zoom, setZoom] = useState(start)
  return (
    <div className="flex w-full flex-col items-start gap-4">
      <ButtonGroup>
        {ZOOMS.map((z) => (
          <Button key={z} size="sm" variant={z === zoom ? 'secondary' : 'outline'} aria-pressed={z === zoom} onClick={() => setZoom(z)}>{`${Math.round(z * 100)}%`}</Button>
        ))}
      </ButtonGroup>
      <div data-stage className="relative h-112 w-full overflow-hidden">
        <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `translate(${PAN.x}px, ${PAN.y}px) scale(${zoom})` }}>
          {children(zoom)}
        </div>
      </div>
    </div>
  )
}
