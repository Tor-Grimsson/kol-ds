import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import Divider from '../atoms/Divider.jsx'
import { MenuList, MenuLabel } from './MenuList.jsx'
import { PopoverPanel, usePopover, spend, OVERLAY } from '../utilities/Popover.jsx'
import { TONE_VARS } from '../utilities/tone.js'

const MORE = <IconLoader name="more-vertical" size={16} />

let lastPress = { at: 0, button: null }
if (typeof document !== 'undefined') document.addEventListener('click', (e) => { lastPress = { at: performance.now(), button: e.target.closest?.('button, [role="button"]') ?? null } }, true)

/** FilledTriggers: Fills every MenuTrigger under it. A context: `<FilledTriggers.Provider value>` around a row of them; a trigger's own `filled` comes first. */
export const FilledTriggers = (globalThis[Symbol.for('@kolkrabbi/kol-component/FilledTriggers')] ??= createContext(false))

/**
 * MenuTrigger: The button that opens a menu.
 *
 * @param {boolean} [open=false] pressed while its menu is open; with a chevron only the chevron turns
 * @param {boolean|string} [iconOnly] an icon alone; `true` is the more icon
 * @param {string} [icon] an icon before the text
 * @param {ElementType} [iconComponent] draws the icons in place of IconLoader
 * @param {ReactNode} [leading] a node before the text, such as an Avatar, in place of `icon`
 * @param {boolean} [chevron=false] a small chevron after the text
 * @param {boolean} [filled] a grey fill at rest, for a button that stands on the page; unset, what `FilledTriggers` says
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the button's height
 */
export function MenuTrigger({ open = false, iconOnly, icon, iconComponent, leading, chevron = false, filled, size = 'xs', children, ...rest }) {
  const host = useContext(FilledTriggers)
  const look = (filled ?? host) ? 'kol-btn-tab-filled' : 'kol-btn-tab'
  const lit = open ? ' kol-btn-pressed' : ''
  if (iconOnly) {
    return <Button size={size} aria-expanded={open} iconOnly={iconOnly === true ? 'more-vertical' : iconOnly} iconComponent={iconOnly === true ? MORE : iconComponent} {...rest} className={`${look} kol-menu-trigger${lit} ${rest.className ?? ''}`.trim()} />
  }
  const body = leading != null
    ? <span className="kol-menu-trigger-body inline-flex min-w-0 items-center">{leading}<span className="min-w-0 truncate">{children}</span></span>
    : chevron ? <span className="min-w-0 truncate">{children}</span> : children
  const cls = `${look} kol-menu-trigger kol-menu-trigger--quiet${leading != null ? ' kol-menu-trigger--lead' : ''}${chevron ? ' kol-menu-trigger--chevron' : lit} ${rest.className ?? ''}`.trim()
  return <Button size={size} aria-expanded={open} iconLeft={leading != null ? undefined : icon} iconRight={chevron ? 'chevron-down' : undefined} iconComponent={iconComponent} {...rest} className={cls}>{body}</Button>
}

/** MenuHead: A menu's head with avatar and label. a menu's head (Menu's `head`): the avatar centred, the label under it; static, not in the arrow keys. */
export const MenuHead = ({ avatar, label, className = '' }) => (
  <div className={`flex flex-col items-center gap-2 py-2 ${className}`.trim()}>
    {avatar}
    {label != null && <span className="kol-menu-head-label max-w-full truncate">{label}</span>}
  </div>
)

/**
 * MenuPanel: The box a MenuList stands in. Its ground, corners, shadow and inside space.
 *
 * @param {'tertiary'|'sunken'|'primary'|'secondary'} [ground] the menu's ground, one of four surfaces; unset, the trigger's fill
 * @param {string} [className] on the box
 */
export const MenuPanel = ({ ground, className = '', children, ...rest }) => (
  <div className={`kol-menu-panel flex flex-col gap-[var(--kol-spacing-0-5)] ${ground ? `kol-menu-panel--${ground}` : ''} ${className}`.replace(/\s+/g, ' ').trim()} {...rest}>{children}</div>
)

export { MenuLabel }

/**
 * MenuScroll: The foot that scrolls a tall menu. the foot of a menu taller than the window (Menu family, W31.2 batch 4; Figma 288:8017): the full panel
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
    ...rows.map((r, ri) => ({ ...r, key: r.key ?? `${gi}.${ri}`, kbd: r.shortcut || r.kbd || undefined, shortcut: undefined, items: r.submenu ? itemsOfGroups(r.submenu) : r.items, row: r })),
  ]
})
/** A radio group `{ group, value, onChange, rows }` becomes its heading and its radio rows, so search and the mark column see them. */
export const flatGroups = (rows) => rows?.flatMap((it, gi) => {
  if (!it || !Array.isArray(it.rows) || it.group === undefined) return [it]
  return [
    ...(it.group ? [{ heading: it.group, key: it.key ?? `g${gi}` }] : []),
    ...it.rows.map((r, ri) => ({
      ...r, key: r.key ?? `g${gi}.${ri}`, type: 'radio', checked: r.value === it.value,
      onClick: (e) => { it.onChange?.(r.value); r.onClick?.(e) },
    })),
  ]
})
/** The menu at the top of a chain of submenus: how to close all of it, and whether its picks close it. */
const Root = (globalThis[Symbol.for('@kolkrabbi/kol-component/MenuRoot')] ??= createContext(null))
const Shown = (globalThis[Symbol.for('@kolkrabbi/kol-component/MenuShown')] ??= { close: null })
/** One menu at a time: opening one closes the one that is open. `off` leaves a menu out, such as a submenu. */
export function useOneMenu(open, close, off = false) {
  const latest = useRef(close)
  latest.current = close
  useLayoutEffect(() => {
    if (!open || off) return undefined
    const mine = () => latest.current()
    const before = Shown.close
    Shown.close = mine
    before?.()
    return () => { if (Shown.close === mine) Shown.close = null }
  }, [open, off])
}
const typed = (el) => ['menuitemcheckbox', 'menuitemradio'].includes(el?.getAttribute('role'))
const anchorOf = (anchor) => (anchor && typeof anchor === 'object' && 'current' in anchor ? anchor.current : anchor)
const pointRect = (x, y) => ({ getBoundingClientRect: () => ({ x, y, left: x, right: x, top: y, bottom: y, width: 0, height: 0 }) })
const later = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
const themeNum = (el, name, d) => { const v = parseFloat(getComputedStyle(el).getPropertyValue(name)); return Number.isFinite(v) ? v : d }
const PLACE = { 'bottom-start': 'bottom-start', 'bottom-end': 'bottom-end', 'left-start': 'left-start', 'right-start': 'right-start', over: 'bottom-start', flyout: 'right-start' }
const GAP = { 'left-start': 8, 'right-start': 8 }

/**
 * Menu: Actions in a list that a button opens. A list of actions that opens from a button.
 *
 * Every list that floats over a trigger is this one: MenuDropdown, InputSuggest, ContextMenu and MenuBar draw it. Its look is
 * the theme's. Keys: the arrows move the lit row, Enter picks or opens a submenu, ArrowRight and ArrowLeft open and
 * close a submenu, a letter jumps to the next row that starts with it, Escape closes the top menu.
 *
 * @param {Function} [trigger] `({ open, props })`, the button that opens it; spread `props` on it
 * @param {Element|Object} [anchor] in place of a trigger: an element, a ref, or a point `{ x, y }`
 * @param {Array} [items] the rows: `{ label, onClick, icon, kbd, checked, indicator, mark, disabled, tooltip, tone, items }`, `{ heading }`, `{ divider: true }`; a row with `items` opens a submenu; `mark` is a small node right after the name.
 *   `type: 'checkbox'` with `checked` (true, false or 'mixed') ticks on its own; `{ group, value, onChange, rows }` is a radio group under a heading.
 *   Checkbox and radio rows keep the menu open on a press and on Space; Enter picks and closes; a row's `closeOnSelect` overrides
 * @param {Array} [groups] rows in groups, `[[row], { title, rows }]`, in place of `items`
 * @param {Function} [onSelect] `(row)` on any pick
 * @param {'bottom-start'|'bottom-end'|'left-start'|'right-start'|'over'} [placement=bottom-start] where it opens from an anchor
 * @param {'start'|'end'} [align=start] which edge it keeps with its trigger
 * @param {number} [offset=4] the gap to the trigger
 * @param {number} [minWidth] the least width
 * @param {Object} [search] `{ placeholder, empty }`: a field above the rows that filters them
 * @param {boolean} [beside=true] a submenu opens beside its row; `false` opens it in place of the rows, for a menu with no room at its side
 * @param {boolean|Object} [motion] the list's enter and leave, as PopoverPanel's
 * @param {'end'|'start'|'checkbox'} [tickVariant=end] where ticked rows draw their tick: at the end, before the name as in a settings menu, or as a checkbox at the end as in a filter
 * @param {Object} [foot] `{ label, onClick, disabled }`: one button under the rows that stays while they scroll, such as Clear all; the menu stays open
 * @param {ReactNode} [head] a node above the rows that stays while they scroll, such as `MenuHead`
 * @param {boolean} [open] open, when you keep the state
 * @param {boolean} [defaultOpen=false] opens on mount
 * @param {Function} [onOpenChange] `(open)`
 * @param {Function} [onClose] on every close
 * @param {boolean} [closeOnSelect=true] `false` keeps it open while rows are picked
 * @param {boolean} [stayOpen=false] an outside press does not close it
 * @param {boolean} [fused=false] the list continues its trigger, at its width
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the rows' height and text, as the trigger's of that size: 24 for `xs`, 28 for `sm`, 32 for `md`, 40 for `lg`
 * @param {'tertiary'|'sunken'|'primary'|'secondary'} [ground] the menu's ground, one of four surfaces; unset, the trigger's fill
 * @param {string} [panelClassName] on the list
 * @param {Object} [panelStyle] on the list
 * @param {string} [aria-label] names the list
 * @param {ReactNode|Function} [children] above the rows; a function gets `{ close }`
 */
export function Menu({
  items, groups, onSelect, trigger, anchor, placement, align = 'start', minWidth, offset, defaultOpen = false,
  open: openProp, onOpenChange, onClose, stayOpen = false, closeOnSelect = true, fused = false, search, role = 'menu',
  panelClassName = '', panelStyle, rootClassName, className = '', 'aria-label': ariaLabel, nested = false, head, foot, tickVariant, size, ground, beside, motion,
  children,
}) {
  const [own, setOwn] = useState(defaultOpen)
  const controlled = openProp !== undefined
  const open = controlled ? openProp : own
  const setOpen = (v) => { if (!controlled) setOwn(v); onOpenChange?.(v); if (!v) onClose?.() }
  const rows = useMemo(() => flatGroups(groups ? itemsOfGroups(groups) : items), [groups, items])
  const root = useContext(Root)
  useOneMenu(open, () => setOpen(false), !!root || nested || stayOpen)

  const a = anchorOf(anchor)
  const point = !trigger && a && typeof a === 'object' && !(a instanceof Element) && typeof a.getBoundingClientRect !== 'function' && a.x != null
  const where = trigger ? (align === 'end' ? 'bottom-end' : 'bottom-start') : placement ?? 'bottom-start'
  const panel = useRef(null)
  const opener = useRef(null)
  useLayoutEffect(() => {
    if (!open || trigger || nested || stayOpen) return undefined
    const button = performance.now() - lastPress.at < 500 ? lastPress.button : null
    if (!button || button.closest('[data-menu-panel]')) return undefined
    opener.current = button
    const again = (e) => {
      if (!button.contains(e.target)) return
      e.preventDefault(); e.stopPropagation(); setOpen(false)
    }
    document.addEventListener('click', again, true)
    return () => { document.removeEventListener('click', again, true); opener.current = null }
  }, [open]) // eslint-disable-line react-hooks/exhaustive-deps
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
    flip: where !== 'over',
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
        if (opener.current?.contains(t) || (trigger && rootRef.current?.contains(t))) return false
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
  const [density, setDensity] = useState()
  useLayoutEffect(() => {
    if (!open) return
    const from = rootRef.current ?? (a instanceof Element ? a : here.current)
    setDensity(from?.closest('[data-density="phone"]') ? 'phone' : undefined)
    if (!rootRef.current) return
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
  const typing = useRef('')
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
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('[data-menu-foot]')) return
    const back = e.key === 'ArrowLeft' && e.target.tagName !== 'INPUT' && panel.current?.querySelector('[data-menu-back] > button')
    if (back) { e.preventDefault(); back.click(); return }
    if (e.key === 'ArrowLeft' && nested) { e.preventDefault(); setOpen(false); return }
    const live = liveRows()
    if (!live.length) return
    const at = live.indexOf(lit.current)
    const chosen = live.find((el) => el.hasAttribute('data-chosen'))
    if (e.key === 'ArrowDown') { e.preventDefault(); light(at < 0 && chosen ? chosen : live[(at + 1) % live.length], true) }
    if (e.key === 'ArrowUp') { e.preventDefault(); light(live[at < 0 ? live.length - 1 : (at - 1 + live.length) % live.length], true) }
    const row = live[at]
    if (row && e.key === 'ArrowRight' && row.getAttribute('aria-haspopup')) { e.preventDefault(); if (row.getAttribute('aria-expanded') !== 'true') row.click() }
    const field = e.target.tagName === 'INPUT'
    if (row && e.key === 'Enter' && !field) {
      e.preventDefault()
      if (row.getAttribute('aria-expanded') === 'true') return
      row.click()
      if (typed(row) && (root ? root.closes : closeOnSelect)) (root ? root.close : close)()
    }
    if (row && e.key === ' ' && !field && typed(row)) { e.preventDefault(); row.click() }
    if (!field && (e.key === 'Home' || e.key === 'End')) { e.preventDefault(); light(e.key === 'Home' ? live[0] : live[live.length - 1], true) }
    if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey && !field) {
      const now = Date.now()
      typing.current = now - typing.at < 500 ? typing.current + e.key.toLowerCase() : e.key.toLowerCase()
      typing.at = now
      const k = typing.current
      const from = k.length > 1 ? at : at + 1
      const next = [...live.slice(Math.max(from, 0)), ...live.slice(0, Math.max(from, 0))].find((el) => el.textContent.trim().toLowerCase().startsWith(k))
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
      {(open || motion) && (
        <Root.Provider value={root ?? { close, closes: closeOnSelect }}>
        <PopoverPanel popover={popover} panel={false} focus={false} motion={motion} lockScroll={!stayOpen} panelRef={mount}
          className={`kol-menu-panel${fused ? ' kol-menu-panel--fused' : ' w-max'}${size === 'sm' || size === 'md' || size === 'lg' ? ` kol-menu-panel--${size}` : ''}${ground ? ` kol-menu-panel--${ground}` : ''} outline-none ${panelClassName}`.replace(/\s+/g, ' ').trim()}
          style={{ ...ambient, ...(minWidth ? { minWidth } : null), ...panelStyle }}
          floatingProps={{
            tabIndex: -1, 'aria-label': ariaLabel, 'data-menu-panel': '', 'data-density': density, 'data-side': popover.placement?.split('-')[0], 'data-overlay': 'menu', 'data-kolbox-overlay': 'menu', 'data-kolbox-menu': '',
            onKeyDown, onPointerMove, onScroll: measure,
          }}>
          <div role="none" className="flex flex-col gap-[var(--kol-menu-gap,var(--kol-spacing-0-5))] min-h-0" onClick={(e) => { const item = e.target.closest('[data-menu-item]'); if (!item || item.hasAttribute('data-stay')) return; if (item.hasAttribute('data-close') || closeOnSelect) close() }}>
            {head != null && <div data-menu-head="" className="kol-menu-head sticky z-[1] shrink-0">{head}</div>}
            <MenuList items={rows} beside={beside} tickVariant={tickVariant} search={search} onSelect={onSelect}>
              {typeof children === 'function' ? children({ close }) : children}
            </MenuList>
            {more && !foot && <MenuScroll panel={panel} />}
            {foot && (
              <div data-menu-foot="" className="kol-menu-foot sticky z-[1] shrink-0">
                {more && <MenuScroll panel={panel} />}
                <Divider ink="oq" className="kol-menu-rule" />
                <Button variant="outline" size={size} className="w-full" disabled={foot.disabled} onClick={(e) => { foot.onClick?.(e); panel.current?.focus({ preventScroll: true }) }}>{foot.label}</Button>
              </div>
            )}
          </div>
        </PopoverPanel>
        </Root.Provider>
      )}
    </>
  )
}

/**
 * MenuFilter: A menu of filter categories and their fields. category rows (`groups`: `{ key, label, icon, fields: [{ key, label }], more, disabled: 'why' }` or
 * `{ divider: true }`). A group with one field is a plain row that opens it; a `more` group with 2+ fields opens a flyout
 * of them; a `more` group with none is disabled with ›; a disabled group shows its reason. `onPick({ group, field? })`.
 * `active` (`[{ key, label, group, field? }]`): metric Round 6 (user: *"dont put this tag there, it breaks the layout"*):
 * the active filters live INSIDE the menu, an "Active" section on top (a row's click is `onPick` to edit it, its × is
 * `onRemove(f)`, "Clear all" at 2+ is `onClear`), and the trigger holds its pressed ground while any is set. No count. `filled` gives the trigger a grey fill at rest, as `MenuTrigger`'s.
 */
export function MenuFilter({ groups = [], onPick, active = [], onRemove, onClear, label = 'Filter', icon = 'filter-lines', align = 'end', minWidth = 224, filled }) {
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
      trigger={({ open, props }) => <MenuTrigger open={open || active.length > 0} icon={icon} filled={filled} {...props}>{label}</MenuTrigger>}>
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
          <Divider ink="oq" className="kol-menu-rule" />
        </>
      )}
    </Menu>
  )
}

/** MenuMore: The more chip and its menu rows. the ⋮ chip and its rows (`items`, as `Menu`'s); `label` names it for a screen reader; `filled` is `MenuTrigger`'s. */
export function MenuMore({ label, items = [], align = 'end', minWidth = 224, defaultOpen, stayOpen, filled }) {
  return (
    <Menu align={align} minWidth={minWidth} offset={8} items={items} defaultOpen={defaultOpen} stayOpen={stayOpen}
      trigger={({ open, props }) => <MenuTrigger open={open} iconOnly filled={filled} aria-label={label} {...props} />} />
  )
}

