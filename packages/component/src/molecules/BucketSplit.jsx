import { useRef, useState } from 'react'
import ButtonSplit from './ButtonSplit.jsx'
import { Menu } from './Menu.jsx'

/* taxonomy-ok: molecule — composes ButtonSplit and Menu. */
export default function BucketSplit({ label, options, onChange, className = '' }) {
  const anchor = useRef(null)
  const [open, setOpen] = useState(false)
  return (
    <span ref={anchor} className={`kol-bucket-split inline-flex shrink-0 ${className}`.trim()}>
      <ButtonSplit variant="primary" size="xs" onClick={() => setOpen((o) => !o)} onMenu={() => setOpen((o) => !o)} menuOpen={open} menuLabel="Buckets">{label}</ButtonSplit>
      <Menu aria-label="Buckets" anchor={anchor} placement="bottom-start" open={open} onOpenChange={setOpen}
        groups={[options.map((o) => ({ icon: 'database', ...o }))]}
        onSelect={(row) => { onChange(row.value); setOpen(false) }} />
    </span>
  )
}
