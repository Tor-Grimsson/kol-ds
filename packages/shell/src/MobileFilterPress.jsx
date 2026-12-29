import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, PhoneWindowRail } from '@kolkrabbi/kol-component'
import { PhoneCaption, PhoneListRow } from './PhoneListRow.jsx'

/* taxonomy-ok: organism, one press on mobile for a list's filters and order, which open in a rail */

export default function MobileFilterPress({ filters = [], sort }) {
  const [open, setOpen] = useState(false)
  if (!filters.length && !sort) return null
  const groups = [
    ...filters.map((f) => ({ title: f.label, rows: f.options.map((o) => ({ label: o.label, lit: o.value === f.value, run: () => f.onChange(o.value) })) })),
    ...(sort ? [{ title: 'Sort by', rows: sort.options.map((o) => ({ label: o.label, lit: o.value === sort.value, run: () => { if (o.value !== sort.value) sort.onChange(o.value) } })) }] : []),
    ...(sort?.orders?.length ? [{ title: 'Order', rows: sort.orders.map(([d, label]) => ({ label, lit: d === sort.dir, run: () => sort.onDir(d) })) }] : []),
  ]
  return (
    <>
      <Button variant="ghost" iconOnly="filter" aria-label="Filter and sort" aria-expanded={open} onClick={() => setOpen(true)} data-home-filter />
      {open && createPortal(
        <PhoneWindowRail title="Filter and sort" onClose={() => setOpen(false)} flush>
          {groups.map((g) => (
            <div key={g.title} role="group" aria-label={g.title}>
              <PhoneCaption>{g.title}</PhoneCaption>
              {g.rows.map((r) => <PhoneListRow key={r.label} label={r.label} lit={r.lit} onClick={() => { r.run(); setOpen(false) }} />)}
            </div>
          ))}
        </PhoneWindowRail>, document.body)}
    </>
  )
}
