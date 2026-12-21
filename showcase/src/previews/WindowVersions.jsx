import { useState } from 'react'
import { Button, WindowVersions } from '@kolkrabbi/kol-component'

export const stage = 'md'

const THUMB = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="hsl(20 45% 55%)"/></svg>')
const ROWS = [
  { key: 'v1', thumb: THUMB, name: 'Poster', when: 'just now' },
  { key: 'v2', thumb: null, name: '', when: '13 min ago' },
  { key: 'v3', thumb: THUMB, name: 'Poster', when: 'Nov 3, 02:20 PM' },
]

export default function WindowVersionsPreview() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button size="xs" aria-expanded={open} onClick={() => setOpen(!open)}>Version history</Button>
      {open && <WindowVersions saved rows={ROWS} onRestore={() => {}} onClose={() => setOpen(false)} />}
    </>
  )
}
