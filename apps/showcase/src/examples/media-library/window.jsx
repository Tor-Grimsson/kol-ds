import { useState } from 'react'
import { Button, MediaPicker } from '@kolkrabbi/kol-component'
import { mediaClient } from '../../samples/media.js'

export const title = 'Window'
export const text = 'MediaPicker over the page you are on. It hands back the address of one file and closes.'

export default function Example() {
  const [open, setOpen] = useState(false)
  const [picked, setPicked] = useState('')
  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-4">
      <Button iconLeft="image" onClick={() => setOpen(true)}>Choose a file</Button>
      <span className="kol-ui-help max-w-full truncate text-oq-64">{picked || 'Nothing picked yet.'}</span>
      <MediaPicker open={open} onClose={() => setOpen(false)} client={mediaClient} onSelect={(url) => setPicked(url)} />
    </div>
  )
}
