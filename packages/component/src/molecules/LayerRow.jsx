import { useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import Input from '../atoms/Input.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import TreeRow from './TreeRow.jsx'

/* taxonomy-ok: molecule, TreeRow (molecule) + Button, Toggle, Input (atoms) + kol-icons's Icon. */

/**
 * LayerRow: One layer in a layers list. Its icon, its name, and an eye and a lock that show on hover.
 *
 * Double click the name to rename it when `onRename` is set. The drag is yours, started from `onPointerDown`.
 * `variant="head"` is the same layer as the line at the top of an inspector.
 *
 * @param {'row'|'head'} [variant='row']  `head` is the inspector's line: a larger icon and name, no fill
 * @param {string} [icon='layers']  the type's icon
 * @param {ReactNode} [glyph]  a 16 drawing in the icon's place, as a shape's outline
 * @param {ReactNode} name  the layer's name
 * @param {string} [placeholder]  shown when the name is empty
 * @param {boolean} [selected=false]  the picked layer, on the selected fill
 * @param {boolean} [visible=true]  off, the row is dimmed and its eye stays shown
 * @param {Function} [onToggleVisible]  the eye; unset, no eye
 * @param {boolean} [locked=false]  on, its lock stays shown
 * @param {Function} [onToggleLock]  the lock; unset, no lock
 * @param {number} [depth=0]  how far in it sits, 24 a step
 * @param {boolean} [expanded]  set, the row has a chevron; true is open
 * @param {Function} [onToggle]  the chevron pressed
 * @param {boolean} [tinted=false]  inside a picked group, on the weaker fill; the last one in a run closes the block's corners
 * @param {Function} [onRename]  `(name) => void`; turns on renaming
 * @param {boolean} [hovered=false]  hovered somewhere else, as on the canvas
 * @param {Function} [onHover]  `(over) => void`
 * @param {'above'|'below'|'into'} [drop]  where a dragged row would land
 * @param {boolean} [dragging=false]  the row being dragged, dimmed
 * @param {Function} [onPointerDown]  start your drag here
 * @param {Function} [onContextMenu]  the right click
 * @param {Function} [onClick]  `(event) => void`; read Shift and Command from the event
 * @param {string} [className]  on the row
 */
export default function LayerRow({ variant = 'row', icon = 'layers', glyph, name, placeholder, selected = false, visible = true, onToggleVisible, locked = false, onToggleLock, depth = 0, expanded, onToggle, tinted = false, onRename, hovered = false, onHover, drop, dragging = false, onPointerDown, onContextMenu, onClick, className = '', ...rest }) {
  if (variant === 'head') {
    const btn = (label, glyph, on, fn) => <Button variant="ghost" size="xs" iconOnly={glyph} aria-label={label} aria-pressed={on} onClick={fn} />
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

function RowToggle({ icon, label, pinned, on, onClick }) {
  return <Toggle variant="plain" size="2xs" color="accent" icon={icon} label={label} pressed={!!on} onClick={onClick} className={pinned ? 'focus-visible:opacity-100' : 'opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100'} />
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
      data-tinted={(tinted && !selected) || undefined}
      className={`group/row relative rounded-(--kol-radius-4) ${tinted && !selected ? 'rounded-t-none! has-[+[data-tinted]]:rounded-b-none! [--kol-layer-tint:color-mix(in_srgb,var(--kol-ui-selected)_60%,transparent)] bg-(--kol-layer-tint) shadow-[0_-8px_0_var(--kol-layer-tint)]' : ''} ${selected ? '[&_.kol-tree-row-chevron]:text-surface-on-primary!' : ''} ${dragging ? 'opacity-40' : ''}
        ${drop === 'above' ? 'before:absolute before:inset-x-1 before:-top-px before:z-10 before:h-0.5 before:bg-accent-primary' : ''}
        ${drop === 'below' ? 'after:absolute after:inset-x-1 after:-bottom-px after:z-10 after:h-0.5 after:bg-accent-primary' : ''}
        ${drop === 'into' ? 'outline-1 -outline-offset-1 outline-accent-primary outline-solid' : ''}`.replace(/\s+/g, ' ').trim()}
    >
      {renaming ? (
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
          size="xs"
          tree
          icon={glyph ? undefined : icon}
          label={name || placeholder}
          depth={depth}
          expanded={expanded}
          onToggle={onToggle}
          active={selected}
          dimmed={hidden}
          className={`[--kol-tree-row-title-weight:var(--kol-ui-list-row-weight)] ${selected ? 'bg-(--kol-ui-selected)! group-has-[+[data-tinted]]/row:rounded-b-none!' : ''} ${hover ? 'bg-ui-field' : ''} ${className}`.replace(/\s+/g, ' ').trim()}
          style={{ paddingLeft: `calc(${depth} * var(--kol-spacing-6))` }}
          onClick={onClick}
          onDoubleClick={onRename && (() => setRenaming(true))}
          trailing={toggles && <span className="w-10 shrink-0" />}
        />
      )}
      {!renaming && glyph && (
        <span className={`pointer-events-none absolute top-1 flex ${selected ? 'text-surface-on-primary' : 'text-oq-48'} ${hidden ? 'opacity-40' : ''}`} style={{ left: `calc(${depth} * var(--kol-spacing-6) + 20px)` }}>
          {glyph}
        </span>
      )}
      {!renaming && toggles && (
        <span className="absolute inset-y-0 right-0.5 flex items-center">
          {onToggleVisible && <RowToggle icon={hidden ? 'eye-off' : 'eye-on'} label={hidden ? 'Show' : 'Hide'} on={false} pinned={hidden} onClick={onToggleVisible} />}
          {onToggleLock && <RowToggle icon={locked ? 'lock' : 'unlock'} label={locked ? 'Unlock' : 'Lock'} on={locked} pinned={locked} onClick={onToggleLock} />}
        </span>
      )}
    </div>
  )
}
