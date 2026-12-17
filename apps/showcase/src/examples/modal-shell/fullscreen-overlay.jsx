import { useState } from 'react'
import { Button, FullscreenOverlay } from '@kolkrabbi/kol-component'

export const title = 'FullscreenOverlay'
export const text = 'A sheet over the whole page, for a picture or a long read.'

export default function ModalShellFullscreen() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="md" variant="secondary" onClick={() => setOpen(true)}>Show it big</Button>
      <FullscreenOverlay open={open} onClose={() => setOpen(false)} scrim>
        <div className="flex h-[60vh] items-center justify-center rounded-[var(--kol-radius-16)] bg-ui-field text-body">Press Escape or outside to close.</div>
      </FullscreenOverlay>
    </>
  )
}
