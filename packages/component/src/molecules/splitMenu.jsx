import { useRef, useState } from 'react'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'
import { Menu } from './Menu.jsx'

/** The menu under a split's chevron: `open`, the props of the chevron's wrapper, the ref of what it lines up with, and the menu. */
export function useSplitMenu({ items = [], menu, groups, onSelect, label, placement, disabled }) {
  const [open, setOpen] = useState(false)
  const anchor = useRef(null)
  const rows = groups ?? (menu ? null : [items])
  const popover = usePopover({ open: open && !rows, onOpenChange: setOpen, placement, offset: 6, role: 'menu' })
  const press = rows ? { onClick: () => setOpen((o) => !o) } : { ref: popover.refs.setReference, ...popover.getReferenceProps() }
  return {
    open,
    close: () => setOpen(false),
    anchor: rows ? anchor : undefined,
    trigger: disabled ? {} : press,
    panel: rows
      ? <Menu aria-label={label} anchor={anchor} placement={placement} open={open} onOpenChange={setOpen} onSelect={groups ? onSelect : (row) => row.onPress?.()} groups={rows} />
      : (
        <PopoverPanel popover={popover} panel={false} focus={false} lockScroll
          className="w-max bg-surface-secondary border border-ui-line rounded shadow-[var(--kol-menu-shadow)]">
          {menu(() => setOpen(false))}
        </PopoverPanel>
      ),
  }
}
