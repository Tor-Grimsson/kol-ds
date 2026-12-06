import { useState } from 'react'
import { LoaderOverlay, Button } from '@kolkrabbi/kol-component'

/* LoaderOverlay is fixed and covers the viewport (FullscreenOverlay backdrop),
 * so it's mounted behind a toggle. Any children mount centered. The Default story
 * injected the foundry package's IntroLoader through the `loader` slot and retired with it
 * (2026-12-05, _local/retired/140-foundry-package/before/). */

export const CustomChildren = () => {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={() => setOpen(true)}>Open with custom content</Button>
      {open && (
        <LoaderOverlay>
          <div className="flex flex-col items-center gap-4">
            <span className="kol-mono-12 text-fg-inverse">Custom overlay content</span>
            <Button onClick={() => setOpen(false)}>Dismiss</Button>
          </div>
        </LoaderOverlay>
      )}
    </div>
  )
}
