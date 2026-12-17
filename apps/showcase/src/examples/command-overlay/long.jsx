import { useState } from 'react'
import { Button, CommandOverlay } from '@kolkrabbi/kol-component'

export const title = 'A long list'
export const text = 'Many rows in their groups; the list scrolls, and the arrow keys bring the lit row into view.'

const FONTS = ['Inter', 'TG Rot Mono', 'Right Grotesk', 'JetBrains Mono', 'Fraunces', 'IBM Plex Sans', 'Söhne', 'GT America', 'Untitled Sans', 'Space Grotesk', 'Neue Montreal', 'Satoshi']
const ROWS = [
  ...FONTS.map((f) => ({ id: `font-${f}`, label: f, group: 'Fonts', icon: 'type' })),
  ...['Black', 'White', 'Ink', 'Paper', 'Accent', 'Error', 'Success', 'Warning'].map((c) => ({ id: `color-${c}`, label: c, group: 'Colors', icon: 'palette' })),
]

export default function CommandOverlayLong() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const q = query.toLowerCase()
  return (
    <>
      <Button size="md" variant="secondary" iconLeft="search" onClick={() => setOpen(true)}>Find a style</Button>
      <CommandOverlay open={open} onClose={() => { setOpen(false); setQuery('') }} query={query} onQueryChange={setQuery}
        suggestions={ROWS} results={ROWS.filter((r) => r.label.toLowerCase().includes(q))} onSelect={() => {}} placeholder="Search fonts and colors" />
    </>
  )
}
