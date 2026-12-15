import { useMemo, useState } from 'react'
import { createMediaClient } from '@kolkrabbi/kol-media-client'
import { MediaLibrary, MediaLibraryProvider, Button } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function MediaLibraryProviderPreview() {
  const client = useMemo(() => createMediaClient(), [])
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState(null)
  return (
    <MediaLibraryProvider client={client}>
      <div className="flex flex-col items-center gap-4">
        <Button onClick={() => setOpen(true)}>Open media</Button>
        {picked && <p className="kol-mono-12 text-meta max-w-full truncate">{picked}</p>}
        <MediaLibrary variant="modal" open={open} onClose={() => setOpen(false)} onSelect={(url) => setPicked(url)} />
      </div>
    </MediaLibraryProvider>
  )
}
