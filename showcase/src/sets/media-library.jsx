import { useMemo, useState } from 'react'
import { createMediaClient } from '@kolkrabbi/kol-media-client'
import { MediaLibrary, MediaPicker, Button } from '@kolkrabbi/kol-component'

export const meta = {
  title: 'Media library',
  description: 'The media bucket as picker and browser',
  category: 'editor',
  featured: true,
  type: 'reference',
  status: 'active',
  updated: '2026-08-01',
  tags: ['domain/files', 'domain/forms', 'domain/media', 'pattern/blocks'],
}
export const stage = 'full'

export default function MediaLibrarySet() {
  const client = useMemo(() => createMediaClient(), [])
  const [pickerOpen, setPickerOpen] = useState(false)
  const [picked, setPicked] = useState(null)

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <header className="flex shrink-0 items-center gap-4 border-b border-fg-08 px-5 py-3">
        <Button size="xs" onClick={() => setPickerOpen(true)}>Open picker</Button>
        <span className="kol-helper-12 text-meta">
          The modal view. The page below is the same body without the shell.
        </span>
        {picked && <span className="kol-mono-12 text-meta ml-auto truncate">picked: {picked}</span>}
      </header>

      <div className="min-h-0 flex-1 px-5 py-4">
        <MediaLibrary variant="browse" client={client} title="KOL-MEDIA" />
        <MediaLibrary variant="library" client={client} title="KOL-MEDIA" header={false} />
      </div>

      <MediaPicker
        open={pickerOpen}
        client={client}
        onClose={() => setPickerOpen(false)}
        onPick={(url) => setPicked(url)}
      />
    </div>
  )
}
