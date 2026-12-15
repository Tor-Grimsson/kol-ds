import { useMemo, useState } from 'react'
import { createMediaClient } from '@kolkrabbi/kol-media-client'
import { MediaPicker, Button } from '@kolkrabbi/kol-component'

export const stage = 'md'

export const variants = ['default']

export default function MediaPickerPreview({ variant = 'default' }) {
  return <ModalPicker />
}

function ModalPicker() {
  const client = useMemo(() => createMediaClient(), [])
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(null)

  return (
    <div className="flex flex-col items-center gap-4">
      <Button onClick={() => setOpen(true)}>Open picker</Button>
      {picked && <p className="kol-mono-12 text-meta max-w-full truncate">{picked}</p>}
      <MediaPicker
        open={open}
        client={client}
        onClose={() => setOpen(false)}
        accept={() => true}
        onSelect={(url) => setPicked(url)}
      />
    </div>
  )
}
