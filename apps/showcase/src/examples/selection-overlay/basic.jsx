import { SelectionOverlay } from '@kolkrabbi/kol-component'

const BOX = { x: 60, y: 40, w: 200, h: 120 }

export default function Example() {
  return (
    <div className="relative h-56 w-80">
      <div className="absolute bg-fg-08" style={{ left: BOX.x, top: BOX.y, width: BOX.w, height: BOX.h }} />
      <SelectionOverlay box={BOX} />
    </div>
  )
}
