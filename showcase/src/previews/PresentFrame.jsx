import { useState } from 'react'
import { Button, PresentFrame } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function PresentFramePreview() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="xs" aria-expanded={open} onClick={() => setOpen(true)}>Present</Button>
      {open && (
        <PresentFrame name="Poster draft" size={{ width: 640, height: 400 }} n={1} count={3} account={{ initial: 'K' }} onRestart={() => setOpen(false)}>
          <div className="h-full w-full bg-accent-primary" />
        </PresentFrame>
      )}
    </>
  )
}
