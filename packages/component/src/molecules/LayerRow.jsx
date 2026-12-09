import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import IconToggle from '../atoms/IconToggle.jsx'
import Input from '../atoms/Input.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import TreeRow from './TreeRow.jsx'

/* taxonomy-ok: molecule — TreeRow (molecule) + Button, IconToggle, Input (atoms) + kol-icons's Icon. */

/**
 * LayerRow — A layer row with visibility and lock toggles. A layer in a layers list: its lead, name, eye and lock.
 *
 * The row (kol-fxr's layer row, LayersList.jsx, carried 2026-12-09 for plan-2026-12-08-ds-owns-the-ui 3.7: fxr keeps
 * the store and the drag, the row is KOL's) is `TreeRow list tree` at 24: a 36 lead (the 12 chevron at its left when
 * `expanded` is defined, the 16 type glyph at its right), 24 of indent per `depth`, the row's own lead 0 (the list's 8
 * inset is the list's). `selected` is the selected fill (`--kol-ui-selected`) with the name at the row weight; a
 * selected row with its children open (`expanded`) squares its bottom onto the tint below. `tinted` is that tint, the
 * selected fill at 60%, carried up through the list's 8 gap by a shadow (rows 8 apart). A hidden layer (`visible`
 * false) dims its lead and name. `glyph` (a 16 node, a shape's outline) takes the icon's place.
 *
 * The eye (`visible`, `onToggleVisible`) and the lock (`locked`, `onToggleLock`), each drawn only when its handler is
 * given, are 2xs accent IconToggles at the row's end, shown while the pointer is over the row; a hidden layer keeps its
 * eye and a locked one its lock without hover.
 *
 * `onRename` turns on rename in place: a double click swaps the name for a bare Input (Enter or leaving the field
 * commits, Escape cancels, its keys stop at the field); `onRename(value)` gets the trimmed value ('' when emptied).
 * `placeholder` is the name shown when `name` is empty, and the field's placeholder.
 *
 * `hovered` and `onHover(bool)` share the hover with something else (a canvas): `hovered` draws the hover fill on a row
 * that is not selected. `drop` ('above', 'below' or 'into') draws the drop marker, `dragging` dims the lifted row; the
 * drag itself is the host's (`onPointerDown`, not called while renaming). `onContextMenu` is the right click. `onClick`
 * gets the event, so a host reads shift and ⌘ to add to the selection. Other props land on the row's wrapper (a host's
 * data attributes, `onClickCapture`).
 *
 * `variant="head"` is the same part as the selected object's line at the top of an inspector (PropertyRail's `selected`,
 * plan-2026-11-12-float-rails-figma W8.1, the user: *"'select' why is this not a component?!?!"*; decided for his review):
 * no row inset and no lift, the 18 glyph at oq-64, the name in `kol-app-panel` at the emphasis ink, the eye and the lock
 * float ghost sm Buttons.
 *
 * @param {'row'|'head'} [variant='row']
 * @param {string}    [icon='layers']
 * @param {ReactNode} [glyph]        row: a 16 node in the icon's place (a shape's outline)
 * @param {ReactNode} name
 * @param {string}    [placeholder]  row: the name when `name` is empty; the rename field's placeholder
 * @param {boolean}   [selected]
 * @param {boolean}   [visible=true]
 * @param {Function}  [onToggleVisible]
 * @param {boolean}   [locked=false]
 * @param {Function}  [onToggleLock]
 * @param {number}    [depth=0]
 * @param {boolean}   [expanded]     row: defined → the chevron; true = open
 * @param {Function}  [onToggle]     row: the chevron's press
 * @param {boolean}   [tinted]       row: under an open selected row
 * @param {Function}  [onRename]     row: `(value) => void`; turns on the double click
 * @param {boolean}   [hovered]      row: hovered elsewhere
 * @param {Function}  [onHover]      row: `(bool) => void`
 * @param {'above'|'below'|'into'} [drop] row: the drop marker
 * @param {boolean}   [dragging]     row: the lifted row, dimmed
 * @param {Function}  [onPointerDown] row: the host's drag
 * @param {Function}  [onContextMenu] row: the right click
 * @param {Function}  [onClick]      `(event) => void`
 * @param {string}    [className]
 */
export default function LayerRow({ variant = 'row', icon = 'layers', glyph, name, placeholder, selected = false, visible = true, onToggleVisible, locked = false, onToggleLock, depth = 0, expanded, onToggle, tinted = false, onRename, hovered = false, onHover, drop, dragging = false, onPointerDown, onContextMenu, onClick, className = '', ...rest }) {
  if (variant === 'head') {
    const btn = (label, glyph, on, fn) => <Button tone="ghost" size="sm" iconOnly={glyph} aria-label={label} aria-pressed={on} onClick={fn} />
    return (
      <div className={`flex items-center gap-2 ${className}`.trim()}>
        <IconLoader name={icon} size={18} className="shrink-0 text-oq-64" />
        <span className="kol-app-panel text-emphasis min-w-0 flex-1 truncate">{name}</span>
        {onToggleVisible && btn(visible ? 'Hide' : 'Show', visible ? 'eye-on' : 'eye-off', visible, onToggleVisible)}
        {onToggleLock && btn(locked ? 'Unlock' : 'Lock', locked ? 'lock' : 'unlock', locked, onToggleLock)}
      </div>
    )
  }
  return <LayerRowList {...{ icon, glyph, name, placeholder, selected, visible, onToggleVisible, locked, onToggleLock, depth, expanded, onToggle, tinted, onRename, hovered, onHover, drop, dragging, onPointerDown, onContextMenu, onClick, className, rest }} />
}

/* the eye and the lock: the 2xs accent IconToggle (20 in the 24 row, a 12 glyph), shown on the row's hover unless pinned */
function Toggle({ icon, label, pinned, on, onClick }) {
  return <IconToggle size="2xs" tone="accent" icon={icon} label={label} pressed={!!on} onClick={onClick} className={pinned ? 'focus-visible:opacity-100' : 'opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100'} />
}

function LayerRowList({ icon, glyph, name, placeholder, selected, visible, onToggleVisible, locked, onToggleLock, depth, expanded, onToggle, tinted, onRename, hovered, onHover, drop, dragging, onPointerDown, onContextMenu, onClick, className, rest }) {
  const [renaming, setRenaming] = useState(false)
  const cancel = useRef(false)
  const hidden = !visible
  const hover = hovered && !selected
  const toggles = onToggleVisible || onToggleLock
  const commit = (value) => {
    if (!cancel.current) onRename(value.trim())
    cancel.current = false
    setRenaming(false)
  }
  return (
    <div
      {...rest}
      onPointerDown={renaming ? undefined : onPointerDown}
      onContextMenu={onContextMenu}
      onPointerEnter={onHover && (() => onHover(true))}
      onPointerLeave={onHover && (() => onHover(false))}
      data-hover={hover || undefined}
      className={`group/row relative rounded-(--kol-radius-4) ${tinted && !selected ? 'rounded-none! [--kol-layer-tint:color-mix(in_srgb,var(--kol-ui-selected)_60%,transparent)] bg-(--kol-layer-tint) shadow-[0_-8px_0_var(--kol-layer-tint)]' : ''} ${dragging ? 'opacity-40' : ''}
        ${drop === 'above' ? 'before:absolute before:inset-x-1 before:-top-px before:z-10 before:h-0.5 before:bg-accent-primary' : ''}
        ${drop === 'below' ? 'after:absolute after:inset-x-1 after:-bottom-px after:z-10 after:h-0.5 after:bg-accent-primary' : ''}
        ${drop === 'into' ? 'outline-1 -outline-offset-1 outline-accent-primary outline-solid' : ''}`.replace(/\s+/g, ' ').trim()}
    >
      {renaming ? (
        /* the field in the row's own place: the lead kept, the name a field; its keys stop here */
        <div className="flex h-6 items-center gap-2 rounded-(--kol-radius-4) bg-ui-field pr-2" style={{ paddingLeft: `calc(var(--kol-spacing-1) + ${depth} * var(--kol-spacing-6))` }}>
          <span className="relative h-4 w-8 shrink-0">{glyph ? <span className="absolute top-0 right-0 flex">{glyph}</span> : <IconGlyph name={icon} className="absolute top-0 right-0" />}</span>
          <Input
            variant="bare"
            autoFocus
            aria-label="Layer name"
            defaultValue={typeof name === 'string' ? name : ''}
            placeholder={placeholder}
            onFocus={(e) => e.target.select()}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              e.stopPropagation()
              if (e.key === 'Enter') e.currentTarget.blur()
              else if (e.key === 'Escape') { cancel.current = true; e.currentTarget.blur() }
            }}
            className="kol-ui-section min-w-0 flex-1 text-surface-on-primary"
            inputClassName="placeholder:text-oq-64"
          />
        </div>
      ) : (
        <TreeRow
          list
          tree
          icon={glyph ? undefined : icon}
          label={name || placeholder}
          depth={depth}
          expanded={expanded}
          onToggle={onToggle}
          active={selected}
          dimmed={hidden}
          className={`h-6! [--kol-tree-row-title-weight:var(--kol-ui-list-row-weight)] [--kol-tree-row-field:var(--kol-ui-selected)] ${selected && expanded ? 'rounded-b-none!' : ''} ${hover ? 'bg-ui-field' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
          style={{ paddingLeft: `calc(${depth} * var(--kol-spacing-6))` }}
          onClick={onClick}
          onDoubleClick={onRename && (() => setRenaming(true))}
          trailing={toggles && <span className="w-10 shrink-0" />}
        />
      )}
      {!renaming && glyph && (
        /* the glyph in TreeRow's type place: the lead (36 wide, the 16 glyph at its right) after the row's indent */
        <span className={`pointer-events-none absolute top-1 flex ${selected ? 'text-surface-on-primary' : 'text-oq-48'} ${hidden ? 'opacity-40' : ''}`} style={{ left: `calc(${depth} * var(--kol-spacing-6) + 20px)` }}>
          {glyph}
        </span>
      )}
      {!renaming && toggles && (
        <span className="absolute inset-y-0 right-0.5 flex items-center">
          {onToggleVisible && <Toggle icon={hidden ? 'eye-off' : 'eye-on'} label={hidden ? 'Show' : 'Hide'} on={false} pinned={hidden} onClick={onToggleVisible} />}
          {onToggleLock && <Toggle icon={locked ? 'lock' : 'unlock'} label={locked ? 'Unlock' : 'Lock'} on={locked} pinned={locked} onClick={onToggleLock} />}
        </span>
      )}
    </div>
  )
}
