import { useRef, useState } from 'react'
import ButtonSplit from './ButtonSplit.jsx'
import { Menu } from './Menu.jsx'

/* taxonomy-ok: molecule — composes ButtonSplit and Menu. */
/* THE BUCKET PICKER (plan-2026-12-06-media-window-fold 1.4 and 6.3): fxr's split, the fill at rest, both halves open a plain
 * Menu of icon rows (the database glyph; `icon` per option overrides it). The Media window's and the explorer's one control (the page's
 * since plan-2026-12-06-media-explorer-back 10.5; its own file so the page and the window both import it). */
export default function BucketSplit({ label, options, onChange, className = '' }) {
  const anchor = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <span ref={anchor} className={`kol-bucket-split inline-flex shrink-0 ${className}`.trim()}>
      <ButtonSplit tone="secondary" size="sm" onClick={() => setOpen((o) => !o)} onMenu={() => setOpen((o) => !o)} menuOpen={open} menuLabel="Buckets">{label}</ButtonSplit>
      <Menu aria-label="Buckets" anchor={anchor} placement="bottom-start" open={open} onOpenChange={setOpen}
        groups={[options.map((o) => ({ icon: 'database', ...o }))]}
        onSelect={(row) => { onChange(row.value); setOpen(false) }} />
    </span>
  )
}
