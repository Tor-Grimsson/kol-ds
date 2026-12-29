import { useState } from 'react'
import { Button, FullscreenOverlay } from '@kolkrabbi/kol-component'

export const title = 'FullscreenOverlay'
export const text = 'A sheet over the whole page, for a picture or a long read.'

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="md" variant="primary" onClick={() => setOpen(true)}>Show it big</Button>
      <FullscreenOverlay open={open} onClose={() => setOpen(false)} scrim>
        <div className="flex h-[60vh] w-[min(640px,calc(100vw-48px))] items-center justify-center rounded-[var(--kol-radius-16)] bg-ui-field p-6 text-body">Press Escape or outside to close.</div>
      </FullscreenOverlay>
    </>
  )
}
