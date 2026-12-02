import { useState } from 'react'
import { Button, ShortcutsOverlay } from '@kolkrabbi/kol-component'

export const frame = 520

export const variants = ['overlay', 'search']

const SHORTCUTS = [
  { section: 'Navigation', items: [{ id: 'search', label: 'Search', combo: '⌘K' }, { id: 'rails', label: 'Hide both rails', combo: '\\' }] },
  { section: 'Page', items: [{ id: 'fm', label: 'Frontmatter', combo: 'F' }, { id: 'fold', label: 'Fold categories', combo: 'C' }] },
]

/* The keyboard-shortcut sheet over its scrim; Esc or a click on the scrim closes it. */
export default function ShortcutsOverlayPreview({ variant = 'overlay' }) {
  const [open, setOpen] = useState(true)
  /* search (Folio on kolbox, 2026-11-22): the S sheet in the search modal, the sections as folds */
  if (variant === 'search') return (
    <div className="flex min-h-dvh items-center justify-center">
      <Button onClick={() => setOpen(true)}>Show shortcuts</Button>
      {open && <ShortcutsOverlay variant="search" shortcuts={SHORTCUTS} onClose={() => setOpen(false)} />}
    </div>
  )
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <Button onClick={() => setOpen(true)}>Show shortcuts</Button>
      {open && <ShortcutsOverlay shortcuts={SHORTCUTS} onClose={() => setOpen(false)} />}
    </div>
  )
}
