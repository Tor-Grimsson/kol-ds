import Input from '../atoms/Input.jsx'
import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { MenuRow, MenuDivider } from './MenuItem.jsx'
import { Menu } from './Menu.jsx'
import { Tooltip } from '../utilities/Popover.jsx'

/**
 * MenuList — The rows of a menu, without the list around them.
 *
 * Menu draws it inside its list; put it in a `MenuPanel` to show rows that do not float.
 *
 * @param {Array} [items=[]] the rows, as Menu's `items`; a row may also carry `href`, `shortcut`, `trailing` and `current`,
 *   and `type: 'checkbox' | 'radio'` with `checked` (true, false or 'mixed'), which keeps the menu open on a pick unless the row says `closeOnSelect`
 * @param {Object} [search] `{ placeholder, empty }`: a field above the rows that filters them by label
 * @param {Function} [onSelect] `(row)` on a pick, before the row's own `onClick`
 * @param {string} [dividerClassName=kol-menu-rule] the rule's class
 * @param {string} [headingClassName] the heading's class
 * @param {ReactNode} [children] above the rows, under the search
 */

export const MenuLabel = ({ className = 'kol-menu-label kol-helper-12', children }) => <div className={className}>{children}</div>

const glyph = (icon, size) => (typeof icon === 'string' ? <IconLoader name={icon} size={size} /> : icon)
const checkOf = (it) => it.check ?? it.checked ?? (it.type === 'checkbox' || it.type === 'radio' ? false : undefined)
/** A typed row stays open on a pick unless it says `closeOnSelect`; an untyped row only stays when it says `closeOnSelect: false`. */
const stayOf = (it) => (it.closeOnSelect === true ? false : it.closeOnSelect === false ? true : it.type === 'checkbox' || it.type === 'radio' ? true : undefined)
const focusPanel = (el) => el?.closest('[data-menu-panel]')?.focus({ preventScroll: true })

export function MenuList({ items = [], search, onSelect, dividerClassName = 'kol-menu-rule', headingClassName, children }) {
  const [q, setQ] = useState('')
  const [flyout, setFlyout] = useState(null)
  const [rowEl, setRowEl] = useState(null)
  let rows = items
  if (search) {
    const s = q.toLowerCase()
    rows = rows.filter((it) => it.label == null || String(it.label).toLowerCase().includes(s))
    if (!rows.some((it) => it.label != null)) rows = [...rows, { key: 'empty', label: search.empty || 'Nothing matches', disabled: true }]
  }
  const lead = items.some((it) => !it.divider && !it.heading && checkOf(it) !== undefined)
  const shut = (el) => { if (flyout !== null) { setFlyout(null); focusPanel(el) } }
  return (
    <>
      {search && <div className="pb-1"><Input type="search" value={q} onChange={(e) => setQ(e.target?.value ?? e)} onClear={() => setQ('')} placeholder={search.placeholder || 'Search'} /></div>}
      {children}
      {rows.map((it, i) => {
        if (it.divider) return <MenuDivider key={it.key ?? `d${i}`} className={dividerClassName} />
        if (it.heading) return <MenuLabel key={it.key ?? `h${i}`} className={headingClassName}>{it.heading}</MenuLabel>
        const key = it.key ?? `r${i}`
        const icon = it.icon ? <span className="kol-menu-icon inline-flex">{glyph(it.icon, 16)}</span> : it.inset ? <span className="size-4" /> : null
        const cls = it.rowClass === null ? undefined : it.rowClass ?? `kol-menu-row kol-menu-row--kolbox kol-helper-12${it.current ? ' kol-menu-row--current' : ''}${it.tone === 'danger' ? ' kol-menu-row--danger' : ''}`
        const common = {
          rowClass: cls, iconLeft: it.iconLeft ?? icon, prefix: it.prefix, disabled: it.disabled, check: checkOf(it), lead, tag: it.tag,
          kind: it.type === 'radio' ? 'radio' : it.type === 'checkbox' ? 'checkbox' : undefined, stay: stayOf(it),
          chosen: it.highlighted, hover: it.hover, size: it.size, height: it.height, kbd: it.kbd, tone: it.tone,
        }
        const opens = it.items?.length && !it.disabled
        const open = opens && flyout === key
        const row = opens ? (
          <>
            <MenuRow {...common} flyout expanded={open} rowRef={open ? setRowEl : undefined}
              onPointerMove={(e) => { if (flyout !== key) { if (flyout !== null) focusPanel(e.currentTarget); setRowEl(e.currentTarget); setFlyout(key) } }}
              onClick={(e) => { setRowEl(e.currentTarget); setFlyout(open ? null : key) }}>
              {it.label}
            </MenuRow>
            {open && rowEl && (
              <Menu nested anchor={rowEl} open placement="flyout" aria-label={typeof it.label === 'string' ? it.label : undefined}
                items={it.items} onSelect={onSelect} panelClassName="kol-menu-flyout"
                onClose={() => { setFlyout(null); focusPanel(rowEl) }} />
            )}
          </>
        ) : (
          <MenuRow {...common} href={it.href} indicator={it.indicator}
            onClick={onSelect ? (e) => { onSelect(it.row ?? it); it.onClick?.(e) } : it.onClick}
            onPointerEnter={it.onPointerEnter} onPointerLeave={it.onPointerLeave}
            onPointerMove={flyout !== null ? (e) => shut(e.currentTarget) : undefined}
            shortcut={it.shortcut ?? (it.trailing ? <span className="text-oq-88 inline-flex">{glyph(it.trailing, it.trailingSize ?? 14)}</span> : undefined)}>
            {it.label}
          </MenuRow>
        )
        return it.tooltip
          ? <Tooltip key={key} label={it.tooltip} placement="left" triggerClassName="block w-full">{row}</Tooltip>
          : <div key={key}>{row}</div>
      })}
    </>
  )
}

export default MenuList
