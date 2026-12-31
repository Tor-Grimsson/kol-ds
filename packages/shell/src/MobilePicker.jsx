import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, PhoneWindowRail } from '@kolkrabbi/kol-component'
import { PhoneCaption, PhoneListRow } from './PhoneListRow.jsx'
import { PhonePress } from './PhoneScreen.jsx'

/* taxonomy-ok: organism, one press on mobile that opens a list in a rail */

/**
 * MobilePicker: A press on mobile that opens a list in a rail. A pick closes it.
 *
 * @param {string}   [icon]     the press is this icon alone; without it the press is as wide as its row and says what is picked, with that option's icon
 * @param {string}   label      the rail's title, and the name of the press
 * @param {Array}    [options]  `{ value, label, icon }` for each row
 * @param {string}   [value]    the one that is picked
 * @param {Function} [onPick]   `(value) => void`
 * @param {Array}    [groups]   several lists in the one rail, in place of `options`: `{ title, options, value, onPick }` for each
 */
export default function MobilePicker({ icon, label, options = [], value, onPick, groups, ...rest }) {
  const [open, setOpen] = useState(false)
  const lists = groups ?? [{ options, value, onPick }]
  const picked = lists[0]?.options.find((o) => o.value === lists[0].value)
  const press = { 'aria-haspopup': 'dialog', 'aria-expanded': open, onClick: () => setOpen(true), ...rest }
  return (
    <>
      {icon
        ? <Button variant="ghost" iconOnly={icon} aria-label={label} {...press} />
        : <PhonePress field icon={picked?.icon} aria-label={picked ? `${label}: ${picked.label}` : label} {...press}>{picked?.label ?? label}</PhonePress>}
      {open && createPortal(
        <PhoneWindowRail title={label} onClose={() => setOpen(false)} flush>
          {lists.map((g, i) => (
            <div key={g.title ?? i} role="group" aria-label={g.title ?? label}>
              {g.title && <PhoneCaption>{g.title}</PhoneCaption>}
              {g.options.map((o) => <PhoneListRow key={o.value} icon={o.icon} label={o.label} lit={o.value === g.value} onClick={() => { g.onPick?.(o.value); setOpen(false) }} />)}
            </div>
          ))}
        </PhoneWindowRail>, document.body)}
    </>
  )
}
