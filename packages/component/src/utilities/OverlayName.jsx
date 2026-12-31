import { useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'

/* taxonomy-ok: utility, canvas chrome beside SelectionOverlay; holds one Input while it is renamed */
/**
 * OverlayName: The name over a box on a canvas. Plain words above the box's top left corner, in the accent while the
 * box is picked, at one size on the screen at any zoom. A double click turns it into a field: Enter or a press outside
 * keeps the text, Escape drops it, and the text is selected on focus. Put it in the layer that holds the box.
 *
 * @param {string}   [name]                 the name; empty shows `placeholder`
 * @param {boolean}  [picked=false]         the box is picked: the name is in the accent
 * @param {string}   [placeholder='Frame']  shown for an empty name, and in the empty field
 * @param {Function} [onRename]             `(text) => void`; without it the name is not renamed
 * @param {number}   [x=0]                  the box's left edge, in the layer
 * @param {number}   [y=0]                  the box's top edge, in the layer
 * @param {number}   [scale=1]              the layer's zoom; the name is drawn at 1 / scale
 * @param {string}   [className]            extra classes
 */
export default function OverlayName({ name, picked = false, placeholder = 'Frame', onRename, x = 0, y = 0, scale = 1, className = '', style, ...rest }) {
  const [renaming, setRenaming] = useState(false)
  const cancel = useRef(false)
  const k = 1 / (scale || 1)
  const commit = (value) => {
    if (!cancel.current) onRename?.(value)
    cancel.current = false
    setRenaming(false)
  }
  return (
    <div {...rest} data-overlay-name data-picked={picked || renaming ? '' : undefined}
      onDoubleClick={onRename ? (e) => { e.stopPropagation(); setRenaming(true) } : undefined}
      className={`kol-overlay-name absolute flex h-4.5 origin-top-left cursor-default items-center whitespace-nowrap py-0.5 select-none ${className}`.trim()}
      style={{ left: x, top: y - 22 * k, transform: `scale(${k})`, ...style }}>
      {renaming ? (
        <Input variant="bare" autoFocus aria-label="Name" defaultValue={name ?? ''} placeholder={placeholder}
          onFocus={(e) => e.target.select()} onMouseDown={(e) => e.stopPropagation()} onBlur={(e) => commit(e.target.value)}
          onKeyDown={(e) => {
            e.stopPropagation()
            if (e.key === 'Enter') e.currentTarget.blur()
            else if (e.key === 'Escape') { cancel.current = true; e.currentTarget.blur() }
          }}
          style={{ font: 'inherit', color: 'inherit', userSelect: 'text' }} />
      ) : (name || placeholder)}
    </div>
  )
}
