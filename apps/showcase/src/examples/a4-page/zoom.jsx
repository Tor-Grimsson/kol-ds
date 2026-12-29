import { useState } from 'react'
import { A4Canvas, A4Page, ZoomBar } from '@kolkrabbi/kol-component'

export const title = 'Zoom'
export const text = 'The zoom kept by you, with a ZoomBar beside the canvas.'
export const height = 480

export default function Example() {
  const [zoom, setZoom] = useState(null)
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="h-84 overflow-hidden rounded-(--kol-radius-8)">
        <A4Canvas zoom={zoom} onZoom={setZoom}>
          <A4Page label="Page 1 of 1" data-theme="light">
            <h2 className="kol-sans-heading-03 text-emphasis">One page</h2>
          </A4Page>
        </A4Canvas>
      </div>
      <ZoomBar value={zoom ?? 1} max={4} onChange={setZoom} />
    </div>
  )
}
