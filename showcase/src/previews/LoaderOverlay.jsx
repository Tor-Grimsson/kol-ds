import { useState } from 'react'
import { LoaderOverlay, Button } from '@kolkrabbi/kol-component'

export const stage = 'hug'

/**
 * LoaderOverlay is fixed and covers the whole viewport (via FullscreenOverlay).
 * Press Play to mount it over everything; its children mount centered, and
 * Dismiss unmounts the overlay (LoaderIntro, the curtain this preview injected
 * through the `loader` slot, retired with the foundry package 2026-12-05).
 */
export default function LoaderOverlayPreview() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={() => setOpen(true)}>Play overlay</Button>
      {open && (
        <LoaderOverlay>
          <div className="flex flex-col items-center gap-4">
            <span className="kol-mono-12 text-meta">Custom overlay content</span>
            <Button onClick={() => setOpen(false)}>Dismiss</Button>
          </div>
        </LoaderOverlay>
      )}
    </div>
  )
}
