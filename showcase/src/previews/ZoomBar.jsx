import { useState } from 'react'
import { Button, ZoomBar } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function ZoomBarPreview() {
  const [zoom, setZoom] = useState(1)
  return <ZoomBar value={zoom} onChange={setZoom} className="w-full" actions={<Button variant="ghost" size="xs" iconOnly="save" aria-label="Save" />} />
}
