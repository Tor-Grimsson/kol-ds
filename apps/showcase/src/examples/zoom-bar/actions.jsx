import { useState } from 'react'
import { Button, ZoomBar } from '@kolkrabbi/kol-component'

export const title = 'With actions'
export const text = 'Your own buttons go in `actions`, at the far end of the bar.'

export default function Example() {
  const [zoom, setZoom] = useState(1)
  return (
    <ZoomBar
      value={zoom}
      onChange={setZoom}
      className="w-full"
      actions={<Button variant="ghost" size="xs" iconOnly="save" aria-label="Save" />}
    />
  )
}
