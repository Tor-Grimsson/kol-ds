import { useState } from 'react'
import { ZoomBar } from '@kolkrabbi/kol-component'

export default function Example() {
  const [zoom, setZoom] = useState(1)
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex h-40 items-center justify-center overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
        <div className="size-20 rounded-(--kol-radius-8) bg-ui-field-strong" style={{ transform: `scale(${zoom})` }} />
      </div>
      <ZoomBar value={zoom} onChange={setZoom} />
    </div>
  )
}
