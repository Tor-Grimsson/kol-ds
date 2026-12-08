import { useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { PopoverPanel, Tooltip, usePopover } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { Menu } from './Menu.jsx'

/* taxonomy-ok: molecule — two Buttons (atoms) and a divider, the ⌄ opening a PopoverPanel (utility) of rows */

/**
 * ButtonSplit — A main action with a menu of others. the main action, a 1px divider and a ⌄ that opens a menu of the other actions (plan-2026-11-12-one-header
 * W4.1; the user: *"its basically 4 exports and 1 open, isnt that just 2 buttons with menufloat?"*). The app's square Buttons at `size`, the menu a plain list (SplitToolButton's rows).
 *
 * `tone` is the Buttons' ground (Button's tones).
 *
 * @param {ReactNode} children       the main action's label
 * @param {string}    [icon]         the main action's glyph
 * @param {Function}  onClick        the main action
 * @param {Array}     [items]        `[{ label, icon?, onPress, disabled? }]` — the menu's rows
 * @param {Function}  [menu]         `(close) => ReactNode` — the menu's content instead of `items`
 * @param {Array}     [groups]       `Menu`'s groups (`[[row], { title, rows }]`, rows with `check`, `shortcut`, …): the ⌄
 *                                  opens the one `Menu` under it instead of the plain rows, in every shape that opens its
 *                                  own menu (ButtonSplitMenuGroups, kol-fxr 2026-12-03: fxr's Preview menu)
 * @param {Function}  [onSelect]     `(row) => void` — a pick from `groups`
 * ONE SPLIT, THREE SHAPES (plan-2026-11-29-one-set-fold W3 run 2), picked by what the caller passes, never by a theme:
 *   - the menu its own (the default): `items` (or `menu`) open under the ⌄ in a PopoverPanel at `placement`
 *     (`bottom-end`, the list's right edge under the split's right edge)
 *   - `onMenu` (kolbox's SplitButton): the host opens its own menu, the ⌄'s press is `onMenu`; the action and a narrow ⌄
 *     are two Buttons of one tone 1px apart, square where they meet, the hovered half the fg-04 hover over its fill, the
 *     ghost tone filling both halves on hover or `is-open` (kol-theme `.kol-btn-split--narrow`, its fill
 *     `--kol-btn-split-fill`). A hover on either half lights BOTH, the half under the pointer one step more (his
 *     2026-12-08, Figma's file title); `menuOpen` draws the ⌄ in the accent tint while the host's menu is open;
 *     `onRename` makes the main half's press a rename: the split becomes one field in the accent line, Enter or a
 *     press outside commits, Escape leaves it
 *   - `iconOnly` (a glyph name, the tool dock's slot): a 32 tile and a 16 by 32 ⌄, 1 apart; `pressed` the armed look,
 *     `tooltip` the main half's tooltip label, `aria-label` the main half's name, `menuOpen` the ⌄'s menu is open (its
 *     quiet fill); the ⌄ is `onMenu`, else it opens `items` as above (`.kol-btn-split--icon`). `size="sm"` the 24 step: a
 *     24 tile and a 16 by 24 ⌄, the 16 glyph (SelectionHeadSplitAndFigmaGaps, kol-fxr 2026-12-05; any other size the 32).
 *     `tooltipPlacement` both halves' tooltip side (Tooltip's `placement`, its values; unset the Tooltip's own, and kolbox
 *     sets bottom with `--kol-tooltip-placement`). `iconSize` the main glyph's box (22, 16 at sm); `filled` the split's fill at rest on both halves, one step stronger on hover (over a picture;
 *     ButtonControlSize32 amendment, kol-fxr 2026-12-03). Two hovers, both in use (his ruling 2026-12-03), as `variant`:
 *     `tool` (the default) Figma's dock, the hovered half fills alone; `action` fxr's SplitButton (Figma's Present), a
 *     hover on either half fills both, outer corners 5 and square where they meet, open the ⌄ in the accent tint and the
 *     main half unfilled (`.kol-btn-split--action`)
 * @param {Function}  [onMenu]       the ⌄'s press when the host opens its menu
 * @param {Function}  [onRename]     `(name) => void`, with `onMenu`: the main half's press renames instead of `onClick`
 * @param {string}    [renameValue]  the name the field starts on (unset: `children` when it is a string)
 * @param {'tool'|'action'|'kolbox'|'folio'} [variant]  with `iconOnly`: `tool` (default) or `action`, above. The old
 *                                  theme words, accepted (on the retirement ledger): `kolbox` draws the `onMenu` shape,
 *                                  `folio` the default; with `iconOnly` both draw `tool`. Folio's own split (its line, its green) is in `_tmp/2026-11-29-one-set-fold/`
 * @param {string}    [tone]         · {'xs'|'sm'|'md'|'lg'} [size='md']  (the host-menu shape reads `size` too, since 2026-12-08)
 * @param {boolean}   [disabled]     the main action off; the menu still opens
 * @param {string}    [menuLabel='More actions']  the ⌄'s aria-label
 * @param {string}    [placement='bottom-end'] · {string} [className]
 * @param {'primary'|'secondary'} [accent='primary']  the theme's accent the split draws (data-accent, kol-color.css)
 */
/* the old theme words: `kolbox` the host-menu shape, `folio` the default (W3 run 2, on the retirement ledger) */
const THEME_WORDS = ['kolbox', 'folio']

export default function ButtonSplit({ children, icon, onClick, items = [], menu, groups, onSelect, variant, tone, size = 'md', disabled = false, menuLabel = 'More actions', placement = 'bottom-end', className = '', accent, onMenu, menuOpen, onRename, renameValue, iconOnly, iconSize, filled = false, pressed, tooltip, tooltipPlacement, 'aria-label': ariaLabel }) {
  const [open, setOpen] = useState(false)
  /* the rename field (`onRename`): `renamed` keeps Enter and the blur it causes from committing twice */
  const [renaming, setRenaming] = useState(false)
  const renamed = useRef(false)
  const popover = usePopover({ open: open && !groups, onOpenChange: setOpen, placement, offset: 6, role: 'menu' })
  const dataAccent = accent === 'secondary' ? accent : undefined
  const close = () => setOpen(false)
  const pick = (it) => () => { if (it.disabled) return; it.onPress?.(); close() }
  /* `groups`: the one Menu, anchored under the ⌄; the ⌄'s press toggles it */
  const anchor = useRef(null)
  const menuOfGroups = groups ? (
    <Menu aria-label={menuLabel} anchor={anchor} placement={placement} open={open} onOpenChange={setOpen} onSelect={onSelect} groups={groups} />
  ) : null
  /* the menu its own: the rows of `items` (or `menu`) in a PopoverPanel under the ⌄ */
  const panel = (
    <PopoverPanel popover={popover} panel={false} focus={false}
      className="w-max bg-surface-secondary border border-ui-line rounded shadow-lg">
      {menu ? menu(close) : items.map((it) => (
          <button key={it.label} type="button" disabled={it.disabled} onClick={pick(it)}
            className="w-full kol-helper-12 px-3 h-8 flex items-center gap-2 text-body hover:text-emphasis disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-body text-left">
            <span className="flex-1 truncate">{it.label}</span>
          </button>
        ))}
    </PopoverPanel>
  )
  /* the icon-only form (the tool dock's slot with a fold), Figma's dock as measured 2026-11-20 (W16.3): two boxes 1
   * apart, no divider and no joined half. The tool a 32 tile with the 22 glyph (Figma's draw 16 to 18, W2), rounded on all
   * four corners, solid accent while `pressed`; the ⌄ its own 16 by 32 button, no fill at rest (pressed or not), the quiet
   * fill on hover and while its menu is open (`menuOpen`); `tooltip` names the main half */
  if (iconOnly) {
    /* the 24 step (`size="sm"`, Figma's selection head): a 24 tile with the 16 glyph and a 16 by 24 ⌄; else the 32 */
    const sm = size === 'sm'
    const main = (
      <button type="button" aria-label={ariaLabel} aria-pressed={!!pressed} disabled={disabled} onClick={onClick}
        className={`kol-btn-split-main inline-flex ${sm ? 'size-6' : 'size-8'} shrink-0 items-center justify-center outline-none focus-visible:outline-solid focus-visible:outline-1`}>
        <IconLoader name={iconOnly} size={iconSize ?? (sm ? 16 : 22)} className="kol-icon-hairline shrink-0" />
      </button>
    )
    const lit = menuOpen ?? (!onMenu && open)
    const action = variant === 'action'
    const chevron = (
      <button type="button" aria-label={menuLabel} aria-expanded={!!lit} onClick={onMenu}
        className={`kol-btn-split-menu${lit ? ' is-open' : ''} inline-flex ${sm ? 'h-6' : 'h-8'} w-4 shrink-0 items-center justify-center outline-none focus-visible:outline-solid focus-visible:outline-1`}>
        <IconGlyph name="chevron-down" />
      </button>
    )
    return (
      <div data-accent={dataAccent} className={`kol-btn-split--narrow kol-btn-split--icon${action ? ' kol-btn-split--action' : ''}${action && lit ? ' is-open' : ''}${pressed ? ' is-pressed' : ''}${filled ? ' is-filled' : ''} inline-flex shrink-0 gap-px ${className}`.trim()}>
        {tooltip ? <Tooltip label={tooltip} placement={tooltipPlacement}>{main}</Tooltip> : main}
        {onMenu
          ? <Tooltip asChild label={menuLabel} placement={tooltipPlacement}>{chevron}</Tooltip>
          : groups
            ? <span ref={anchor} className="inline-flex" onClick={() => setOpen((o) => !o)}><Tooltip asChild label={menuLabel} placement={tooltipPlacement}>{chevron}</Tooltip></span>
            : <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex"><Tooltip asChild label={menuLabel} placement={tooltipPlacement}>{chevron}</Tooltip></span>}
        {!onMenu && (menuOfGroups ?? panel)}
      </div>
    )
  }
  /* the host opens its menu (kolbox's SplitButton, W31.2 batch 3, 2026-11-18; the ⌄ the icon button's square since
   * plan-2026-12-06-media-window-fold 1.4, fxr's "Untitled" split, was a 20 wide label button): the action and its ⌄ as two Buttons of one
   * tone, 1px apart, square where they meet; the hovered half takes the fg-04 hover over its own fill (kol-theme
   * `.kol-btn-split--narrow`). `onMenu` is the ⌄'s press. */
  if (onMenu || variant === THEME_WORDS[0]) {
    const name = renameValue ?? (typeof children === 'string' ? children : '')
    const finish = (next) => {
      if (renamed.current) return
      renamed.current = true
      setRenaming(false)
      if (next != null && next.trim() && next.trim() !== name) onRename(next.trim())
    }
    /* renaming, the halves keep their box (invisible) and the field lies over them, so the split never changes size */
    const hide = renaming ? ' invisible' : ''
    return (
      <div data-accent={dataAccent} className={`kol-btn-split--narrow${menuOpen ? ' is-open' : ''} relative inline-flex shrink-0 ${className}`}>
        <Button tone={tone} size={size} iconLeft={icon} onClick={onRename ? () => { renamed.current = false; setRenaming(true) } : onClick} className={`rounded-r-none${hide}`}>{children}</Button>
        <Tooltip asChild label={menuLabel}><Button tone={tone} size={size} iconOnly="chevron-down" onClick={onMenu} aria-label={menuLabel} aria-expanded={menuOpen == null ? undefined : !!menuOpen} className={`kol-btn-split-menu rounded-l-none${hide}`} /></Tooltip>
        {renaming && (
          <input autoFocus defaultValue={name} aria-label="Rename" onFocus={(e) => e.target.select()}
            onBlur={(e) => finish(e.target.value)}
            onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Enter') finish(e.currentTarget.value); else if (e.key === 'Escape') finish(null) }}
            className="absolute inset-0 size-full min-w-0 rounded-(--kol-radius-4) bg-transparent px-2 kol-mono-12 text-(--kol-surface-on-primary) outline-solid outline-1 -outline-offset-1 outline-(--kol-accent-primary)" />
        )}
      </div>
    )
  }
  const shared = { tone, size }
  return (
    <div data-accent={dataAccent} className={`kol-btn-split inline-flex items-stretch ${className}`.trim()}>
      <Button {...shared} iconLeft={icon} iconSize={12} disabled={disabled} onClick={onClick} className="flex-1 min-w-0 rounded-r-none">{children}</Button>
      <span aria-hidden="true" className="w-px shrink-0 bg-ui-field-strong" />
      <span ref={groups ? anchor : popover.refs.setReference} {...(groups ? { onClick: () => setOpen((o) => !o) } : popover.getReferenceProps())} className="inline-flex">
        <Button {...shared} iconOnly="chevron-down" iconSize={12} pressed={open} aria-label={menuLabel}
          className="rounded-l-none" />
      </span>
      {menuOfGroups ?? panel}
    </div>
  )
}
