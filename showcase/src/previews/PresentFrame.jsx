import { useState } from 'react'
import { Button, PresentFrame } from '@kolkrabbi/kol-component'

/* The editor's Present (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.17): a played frame on black; here a plain 640 by
   400 frame stands in for the host's player. Restart closes the preview */
export const stage = 'md'

export default function PresentFramePreview() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="sm" pressed={open} onClick={() => setOpen(true)}>Present</Button>
      {open && (
        <PresentFrame name="Poster draft" size={{ width: 640, height: 400 }} n={1} count={3} account={{ initial: 'K' }} onRestart={() => setOpen(false)}>
          <div className="h-full w-full bg-accent-primary" />
        </PresentFrame>
      )}
    </>
  )
}
