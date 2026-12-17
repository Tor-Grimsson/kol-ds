import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { MenuDivider } from './MenuItem.jsx'
import { MenuList, MenuLabel } from './MenuList.jsx'
import { PopoverPanel, usePopover, spend, OVERLAY } from '../utilities/Popover.jsx'
import { TONE_VARS } from '../utilities/tone.js'

const MORE = <IconLoader name="more-vertical" size={16} />

/**
 * MenuTrigger — The button that opens a menu.
 *
 * @param {boolean} [open=false] pressed while its menu is open
 * @param {boolean|string} [iconOnly] an icon alone; `true` is the more icon
 * @param {string} [icon] an icon before the text
 * @param {ElementType} [iconComponent] draws the icons in place of IconLoader
 * @param {ReactNode} [leading] a node before the text, such as an Avatar, in place of `icon`
 * @param {boolean} [chevron=false] a small chevron after the text
 * @param {boolean} [filled=false] a grey fill at rest, for a button that stands on the page
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the button's height
 */
export function MenuTrigger({ open = false, iconOnly, icon, iconComponent, leading, chevron = false, filled = false, variant, size = 'xs', children, ...rest }) {
  const look = filled ? 'tab-filled' : 'tab'
  if (iconOnly) {
    return <Button variant={look} size={size} pressed={open} iconOnly={iconOnly === true ? 'more-vertical' : iconOnly} iconComponent={iconOnly === true ? MORE : iconComponent} {...rest} className={`kol-menu-trigger ${rest.className ?? ''}`.trim()} />
  }
  const body = leading != null
    ? <span className="kol-menu-trigger-body inline-flex min-w-0 items-center">{leading}<span className="min-w-0 truncate">{children}</span></span>
    : chevron ? <span className="min-w-0 truncate">{children}</span> : children
  const cls = `kol-menu-trigger kol-menu-trigger--quiet${leading != null ? ' kol-menu-trigger--lead' : ''}${chevron ? ' kol-menu-trigger--chevron' : ''} ${rest.className ?? ''}`.trim()
  return <Button variant={look} size={size} pressed={open} iconLeft={leading != null ? undefined : icon} iconRight={chevron ? 'chevron-down' : undefined} iconComponent={iconComponent} {...rest} className={cls}>{body}</Button>
}

/** MenuHead — A menu's head with avatar and label. a menu's head (Menu's `head`): the avatar centred, the label under it; static, not in the arrow keys. */
export const MenuHead = ({ avatar, label, className = '' }) => (
  <div className={`flex flex-col items-center gap-2 py-2 ${className}`.trim()}>
    {avatar}
    {label != null && <span className="kol-menu-head-label max-w-full truncate">{label}</span>}
  </div>
)

export const MenuPanel = ({ className = '', children, ...rest }) => (
  <div className={`kol-menu-panel flex flex-col gap-[var(--kol-spacing-0-5)] ${className}`.replace(/\s+/g, ' ').trim()} {...rest}>{children}</div>
)

export { MenuLabel }

/**
 * MenuScroll — The foot that scrolls a tall menu. the foot of a menu taller than the window (Menu family, W31.2 batch 4; Figma 288:8017): the full panel
 * width, 24 high, the 12 chevron-down centred in oq-64. While the pointer is on it the panel scrolls down, 4 px a frame,
 * until the end or the pointer leaves. It sits sticky on the menu's own fill so the rows pass under it. `Menu` draws it on
 * its own when its panel scrolls (the theme gives the panel a height cap: kolbox's, the window less 16); `panel` is the
 * scrolling panel's ref.
 */
export function MenuScroll({ panel }) {
  const run = useRef(0)
  const stop = () => cancelAnimationFrame(run.current)
  const go = () => {
    const p = panel.current
    if (!p) return
    p.scrollTop += 4
    run.current = requestAnimationFrame(go)
  }
  useEffect(() => stop, [])
  return (
    <div data-menu-more="" aria-hidden onPointerEnter={go} onPointerLeave={stop}
      className="kol-menu-scroll sticky flex h-6 shrink-0 items-center justify-center">
      <IconGlyph name="chevron-down" />
    </div>
  )
}

const itemsOfGroups = (groups) => groups.flatMap((g, gi) => {
  const { title, rows = [] } = Array.isArray(g) ? { rows: g } : g
  return [
    ...(gi > 0 ? [{ divider: true, key: `d${gi}` }] : []),
    ...(title ? [{ heading: title, key: `h${gi}` }] : []),
    ...rows.map((r, ri) => ({ key: `${gi}.${ri}`, label: r.label, icon: r.icon, check: r.check, kbd: r.shortcut || undefined, tag: r.tag, disabled: r.disabled, highlighted: r.highlighted, inset: r.inset, items: r.submenu ? itemsOfGroups(r.submenu) : undefined, row: r })),
  ]
})
const anchorOf = (anchor) => (anchor && typeof anchor === 'object' && 'current' in anchor ? anchor.current : anchor)
const pointRect = (x, y) => ({ getBoundingClientRect: () => ({ x, y, left: x, right: x, top: y, bottom: y, width: 0, height: 0 }) })
const later = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
const themeNum = (el, name, d) => { const v = parseFloat(getComputedStyle(el).getPropertyValue(name)); return Number.isFinite(v) ? v : d }
const PLACE = { 'bottom-start': 'bottom-start', 'bottom-end': 'bottom-end', 'left-start': 'left-start', 'right-start': 'right-start', over: 'bottom-start', flyout: 'right-start' }
const GAP = { 'left-start': 8, 'right-start': 8 }

/**
 * Menu — A list of actions that opens from a button.
 *
 * Every list that floats over a trigger is this one: Dropdown, Combobox, ContextMenu and MenuBar draw it. Its look is
 * the theme's. Keys: the arrows move the lit row, Enter picks or opens a submenu, ArrowRight and ArrowLeft open and
 * close a submenu, a letter jumps to the next row that starts with it, Escape closes the top menu.
 *
 * @param {Function} [trigger] `({ open, props })`, the button that opens it; spread `props` on it
 * @param {Element|Object} [anchor] in place of a trigger: an element, a ref, or a point `{ x, y }`
 * @param {Array} [items] the rows: `{ label, onClick, icon, kbd, checked, indicator, disabled, tooltip, tone, items }`, `{ heading }`, `{ divider: true }`; a row with `items` opens a submenu
 * @param {Array} [groups] rows in groups, `[[row], { title, rows }]`, in place of `items`
 * @param {Function} [onSelect] `(row)` on any pick
 * @param {'bottom-start'|'bottom-end'|'left-start'|'right-start'|'over'} [placement=bottom-start] where it opens from an anchor
 * @param {'start'|'end'} [align=start] which edge it keeps with its trigger
 * @param {number} [offset=4] the gap to the trigger
 * @param {number} [minWidth] the least width
 * @param {Object} [search] `{ placeholder, empty }`: a field above the rows that filters them
 * @param {ReactNode} [head] a node above the rows that stays while they scroll, such as `MenuHead`
 * @param {boolean} [open] open, when you keep the state
 * @param {boolean} [defaultOpen=false] opens on mount
 * @param {Function} [onOpenChange] `(open)`
 * @param {Function} [onClose] on every close
 * @param {boolean} [closeOnSelect=true] `false` keeps it open while rows are picked
 * @param {boolean} [stayOpen=false] an outside press does not close it
 * @param {boolean} [fused=false] the list continues its trigger, at its width
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the rows' height and text, as the trigger's of that size: 24 for `xs`, 28 for `sm`, 32 for `md`, 40 for `lg`
 * @param {string} [panelClassName] on the list
 * @param {Object} [panelStyle] on the list
 * @param {string} [aria-label] names the list
 * @param {ReactNode|Function} [children] above the rows; a function gets `{ close }`
 */
export function Menu({
  items, groups, onSelect, trigger, anchor, placement, align = 'start', minWidth, offset, defaultOpen = false,
  open: openProp, onOpenChange, onClose, stayOpen = false, closeOnSelect = true, fused = false, search, role = 'menu',
  panelClassName = '', panelStyle, rootClassName, className = '', 'aria-label': ariaLabel, nested = false, head, size,
  children,
}) {
  const [own, setOwn] = useState(defaultOpen)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : own
  const setOpen = (v) => { if (!controlled) setOwn(v); onOpenChange?.(v); if (!v) onClose?.() }
  const rows = useMemo(() => (groups ? itemsOfGroups(groups) : items), [groups, items])

  const a = anchorOf(anchor)
  const point = !trigger && a && typeof a === 'object' && !(a instanceof Element) && typeof a.getBoundingClientRect !== 'function' && a.x != null
  const where = trigger ? (align === 'end' ? 'bottom-end' : 'bottom-start') : placement ?? 'bottom-start'
  const panel = useRef(null)
  const popover = usePopover({
    open,
    onOpenChange: setOpen,
    clampHeight: true,
    shiftCross: where === 'flyout',
    placement: PLACE[where] ?? where,
    offset: where === 'over' ? (({ rects, elements }) => {
      const row = elements.floating.querySelector('[data-chosen]')
      if (!row) return -rects.reference.height
      const top = row.getBoundingClientRect().top - elements.floating.getBoundingClientRect().top
      return -rects.reference.height / 2 - (top + row.offsetHeight / 2)
    }) : where === 'flyout' ? (({ placement: side }) => {
      const p = a?.closest?.('[data-menu-panel]')
      if (!p) return 4
      const pr = p.getBoundingClientRect(), rr = a.getBoundingClientRect()
      const onRow = themeNum(p, '--kol-menu-flyout-on-row', 1)
      return {
        mainAxis: (side.startsWith('right') ? pr.right - rr.right : rr.left - pr.left) + themeNum(p, '--kol-menu-flyout-gap', 0),
        crossAxis: (onRow ? 0 : pr.top - rr.top) + themeNum(p, '--kol-menu-flyout-dy', -5),
      }
    }) : offset ?? (fused ? -1 : GAP[where] ?? 4),
    flip: !fused && where !== 'over',
    matchReferenceWidth: fused,
    click: !!trigger,
    role,
    dismiss: {
      escapeKey: false,
      outsidePress: stayOpen ? false : (e) => {
        const me = panel.current, t = e.target
        const hit = t?.closest?.(OVERLAY)
        if (me && hit && hit !== me && later(me, hit)) return false
        if (a instanceof Element && a.contains(t)) return false
        if (t?.closest?.('[data-canvas]')) spend(e)
        return true
      },
    },
  })

  const { setReference, setPositionReference } = popover.refs
  const here = useRef(null)
  useLayoutEffect(() => {
    if (trigger || !open) return
    if (!a) { const host = here.current?.parentElement; if (host) setReference(host); return }
    if (a instanceof Element) setReference(a)
    else if (point) setPositionReference(pointRect(a.x, a.y))
    else setPositionReference(a)
  }, [open, trigger, a, point ? a.x : null, point ? a.y : null]) // eslint-disable-line react-hooks/exhaustive-deps

  const rootRef = useRef(null)
  const [ambient, setAmbient] = useState(null)
  useLayoutEffect(() => {
    if (!open || !rootRef.current) return
    const cs = getComputedStyle(rootRef.current.firstElementChild ?? rootRef.current)
    const vars = {}
    for (const v of TONE_VARS) {
      const val = cs.getPropertyValue(v).trim(); if (val) vars[v] = val
    }
    setAmbient(vars)
  }, [open])

  const wasOpen = useRef(open)
  useLayoutEffect(() => {
    if (wasOpen.current && !open && trigger) {
      const f = document.activeElement
      if (!f || f === document.body) {
        const t = rootRef.current?.querySelector('button, [href], [tabindex]:not([tabindex="-1"])')
        t?.focus({ preventScroll: true })
      }
    }
    wasOpen.current = open
  }, [open, trigger])

  useEffect(() => {
    if (!open) return undefined
    const esc = (e) => {
      if (e.key !== 'Escape' || !panel.current) return
      const all = document.querySelectorAll(OVERLAY)
      if (all[all.length - 1] === panel.current) setOpen(false)
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }) // eslint-disable-line react-hooks/exhaustive-deps

  const [more, setMore] = useState(false)
  const measure = useCallback(() => { const p = panel.current; if (p) setMore(p.scrollHeight - p.scrollTop - p.clientHeight > 1) }, [])
  const mount = useCallback((node) => { panel.current = node; if (node) { node.focus({ preventScroll: true }); requestAnimationFrame(measure) } }, [measure])

  const lit = useRef(null)
  const light = (el, keys) => {
    if (lit.current && lit.current !== el) lit.current.removeAttribute('data-active')
    lit.current = el
    if (el) { el.setAttribute('data-active', ''); if (keys) el.scrollIntoView({ block: 'nearest' }) }
    panel.current?.toggleAttribute('data-keys', !!keys)
  }
  const liveRows = () => [...(panel.current?.querySelectorAll('[data-menu-row]') ?? [])].filter((el) => !el.disabled && el.getAttribute('aria-disabled') !== 'true' && el.closest('[data-menu-panel]') === panel.current)
  const onPointerMove = (e) => {
    const row = e.target.closest?.('[data-menu-row]')
    if (row && row !== lit.current && liveRows().includes(row)) light(row, false)
  }
  const onKeyDown = (e) => {
    if (e.key === 'Escape') return
    e.stopPropagation()
    if (e.key === 'ArrowLeft' && nested) { e.preventDefault(); setOpen(false); return }
    const live = liveRows()
    if (!live.length) return
    const at = live.indexOf(lit.current)
    const chosen = live.find((el) => el.hasAttribute('data-chosen'))
    if (e.key === 'ArrowDown') { e.preventDefault(); light(at < 0 && chosen ? chosen : live[(at + 1) % live.length], true) }
    if (e.key === 'ArrowUp') { e.preventDefault(); light(live[at < 0 ? live.length - 1 : (at - 1 + live.length) % live.length], true) }
    const row = live[at]
    if (row && e.key === 'ArrowRight' && row.getAttribute('aria-haspopup')) { e.preventDefault(); if (row.getAttribute('aria-expanded') !== 'true') row.click() }
    if (row && e.key === 'Enter' && e.target.tagName !== 'INPUT') { e.preventDefault(); if (row.getAttribute('aria-expanded') !== 'true') row.click() }
    if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey && e.target.tagName !== 'INPUT') {
      const k = e.key.toLowerCase()
      const next = [...live.slice(at + 1), ...live.slice(0, at + 1)].find((el) => el.textContent.trim().toLowerCase().startsWith(k))
      if (next) light(next, true)
    }
  }

  const close = () => setOpen(false)
  return (
    <>
      {trigger ? (
        <span ref={(el) => { rootRef.current = el; popover.refs.setReference(el) }} className={rootClassName ?? `inline-flex align-middle ${className}`.trim()}>
          {trigger({ open, props: { ...popover.getReferenceProps(), 'aria-pressed': undefined } })}
        </span>
      ) : !a && <span ref={here} hidden />}
      {open && (
        <PopoverPanel popover={popover} panel={false} focus={false} lockScroll panelRef={mount}
          className={`kol-menu-panel${fused ? ' kol-menu-panel--fused' : ' w-max'}${size === 'md' || size === 'lg' ? ` kol-menu-panel--${size}` : ''} outline-none ${panelClassName}`.replace(/\s+/g, ' ').trim()}
          style={{ ...ambient, ...(minWidth ? { minWidth } : null), ...panelStyle }}
          floatingProps={{
            tabIndex: -1, 'aria-label': ariaLabel, 'data-menu-panel': '', 'data-overlay': 'menu', 'data-kolbox-overlay': 'menu', 'data-kolbox-menu': '',
            onKeyDown, onPointerMove, onScroll: measure,
          }}>
          <div role="none" className="flex flex-col gap-[var(--kol-menu-gap,var(--kol-spacing-0-5))] min-h-0" onClick={(e) => { if (closeOnSelect && e.target.closest('[data-menu-item]')) close() }}>
            {head != null && <div data-menu-head="" className="kol-menu-head sticky z-[1] shrink-0">{head}</div>}
            <MenuList items={rows} search={search} onSelect={onSelect}>
              {typeof children === 'function' ? children({ close }) : children}
            </MenuList>
            {more && <MenuScroll panel={panel} />}
          </div>
        </PopoverPanel>
      )}
    </>
  )
}

/**
 * MenuFilter — A menu of filter categories and their fields. category rows (`groups`: `{ key, label, icon, fields: [{ key, label }], more, disabled: 'why' }` or
 * `{ divider: true }`). A group with one field is a plain row that opens it; a `more` group with 2+ fields opens a flyout
 * of them; a `more` group with none is disabled with ›; a disabled group shows its reason. `onPick({ group, field? })`.
 * `active` (`[{ key, label, group, field? }]`) — metric Round 6 (user: *"dont put this tag there, it breaks the layout"*):
 * the active filters live INSIDE the menu, an "Active" section on top (a row's click is `onPick` to edit it, its × is
 * `onRemove(f)`, "Clear all" at 2+ is `onClear`), and the trigger holds its pressed ground while any is set. No count.
 */
export function MenuFilter({ groups = [], onPick, active = [], onRemove, onClear, label = 'Filter', icon = 'filter-lines', align = 'end', minWidth = 224, variant }) {
  const items = groups.map((g) => {
    if (g.divider) return g
    const one = g.fields?.length === 1 && !g.disabled
    return {
      key: g.key, label: g.label, icon: g.icon, disabled: !!g.disabled, tooltip: g.disabled || undefined,
      trailing: g.more && g.disabled ? 'chevron-right' : undefined, trailingSize: 12,
      items: g.more && !g.disabled && !one ? g.fields.map((f) => ({ key: f.key, label: f.label, onClick: () => onPick?.({ group: g.key, field: f.key }) })) : undefined,
      onClick: () => onPick?.({ group: g.key }),
    }
  })
  const rowCls = 'kol-menu-row kol-helper-12'
  return (
    <Menu align={align} minWidth={minWidth} offset={8} items={items}
      trigger={({ open, props }) => <MenuTrigger open={open || active.length > 0} icon={icon} variant={variant} {...props}>{label}</MenuTrigger>}>
      {active.length > 0 && (
        <>
          <MenuLabel>Active</MenuLabel>
          {active.map((f) => (
            <div key={f.key} className="flex items-center">
              <div className="flex-1 min-w-0">
                <MenuList items={[{ key: f.key, rowClass: rowCls, label: f.label, onClick: () => onPick?.({ group: f.group, field: f.field }) }]} />
              </div>
              <Button variant="ghost" size="xs" iconOnly="x" aria-label={`Remove filter: ${f.label}`} onClick={() => onRemove?.(f)} />
            </div>
          ))}
          {active.length > 1 && onClear && <MenuList items={[{ key: 'clear', rowClass: rowCls, label: 'Clear all', onClick: onClear }]} />}
          <MenuDivider className="kol-menu-rule" />
        </>
      )}
    </Menu>
  )
}

/** MenuMore — The more chip and its menu rows. the ⋮ chip and its rows (`items`, as `Menu`'s); `label` names it for a screen reader. */
export function MenuMore({ label, items = [], align = 'end', minWidth = 224, defaultOpen, stayOpen, variant }) {
  return (
    <Menu align={align} minWidth={minWidth} offset={8} items={items} defaultOpen={defaultOpen} stayOpen={stayOpen}
      trigger={({ open, props }) => <MenuTrigger open={open} iconOnly aria-label={label} variant={variant} {...props} />} />
  )
}

/** @deprecated 2026-11-29 → Menu (plan-2026-11-29-one-set-fold W3): kolbox's menu is the one Menu, its look the theme's */
export const MenuKolbox = Menu
/** @deprecated 2026-11-29 → Menu (plan-2026-11-29-one-set-fold W3): Folio wears the kolbox theme */
export const MenuFolio = Menu
