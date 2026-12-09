import { useState } from 'react'
import { PatchCableOverlay } from '@kolkrabbi/kol-hardware'

export const stage = 'md'

const CABLES = [
  { from: { x: 30, y: 30 }, to: { x: 250, y: 40 } },
  { from: { x: 60, y: 90 }, to: { x: 200, y: 110 } },
]

/* Two cables hung between their ends and one still in the hand; the cables take the pointer here, so hover lights one. */
export default function PatchCableOverlayPreview() {
  const [hovered, setHovered] = useState(null)
  return (
    <div className="relative bg-surface-secondary" style={{ width: 280, height: 200 }}>
      <PatchCableOverlay
        cables={CABLES}
        pending={{ from: { x: 30, y: 150 }, to: { x: 240, y: 160 } }}
        interactive
        hovered={hovered}
        onCableEnter={setHovered}
        onCableLeave={() => setHovered(null)}
      />
    </div>
  )
}
