import { useState } from 'react'
import { Button, MenuList, PopoverPanel, usePopover, floatMotion } from '@kolkrabbi/kol-component'
import { menuRows } from './menuRows.js'

/* taxonomy-ok: molecule — a round Button that opens a MenuList */

/**
 * FloatActionMenu — A round button and its menu of actions.
 *
 * The button is a round `Button` in its default look, size md. The menu is a `MenuList` that opens to its left, 12 off, with the
 * top edges on one line. A pick runs the row and closes the menu. HubHome draws it over its page.
 *
 * @param {Array}  actions the rows, `{ label, icon, avatar, checked, disabled, sub, onPress }`; `sub` holds a row's next level
 * @param {string} [icon=more] the button's icon; any other than `more` becomes a × while the menu is open
 * @param {'rotate'|'swap'} [iconMotion=rotate] how it becomes the ×: `rotate` turns the icon 45 degrees, so a plus reads as a ×; `swap` changes the icon
 * @param {boolean|Object} [motion=true] the button's and the menu's movement; `false` for none, or `{ duration, ease }`
 * @param {string} [className] on the box around the button
 */
export default function FloatActionMenu({ actions, icon = 'more', iconMotion = 'rotate', motion = true, className = '' }) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({ open, onOpenChange: setOpen, placement: 'left-start', offset: 12, role: 'menu' })
  const turn = icon !== 'more' && iconMotion === 'rotate'
  const glyph = icon === 'more' ? 'more' : open && !turn ? 'x' : icon
  return (
    <div className={className} style={floatMotion(motion).style}>
      <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex">
        <Button iconOnly={glyph} size="md" radius="full" aria-label={open ? 'Close' : 'Actions'} aria-expanded={open}
          className={`kol-float-action${turn ? ` kol-float-turn${open ? ' is-open' : ''}` : ''}`} />
      </span>
      <PopoverPanel popover={popover} panel={false} motion={motion} className="kol-menu-panel flex flex-col" style={{ minWidth: 220 }}>
        <MenuList items={menuRows(actions, () => setOpen(false))} />
      </PopoverPanel>
    </div>
  )
}
