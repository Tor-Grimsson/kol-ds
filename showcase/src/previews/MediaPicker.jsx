import { useMemo, useState } from 'react'
import { createMediaClient } from '@kolkrabbi/kol-media-client'
import { MediaPicker, Button } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* kol-fxr's editor Media window (plan-2026-12-06-media-kolbox 3.1): the bucket, the crumbs, Search, columns, rows and
 * grid, the count line with the size Slider, Cancel and Use. onSelect(url, { key, bucket, contentType, kind }) then
 * closes. Any file is taken here, so Use lights on every pick. */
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
