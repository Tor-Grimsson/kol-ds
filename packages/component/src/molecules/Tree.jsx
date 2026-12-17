import { Fragment, useState } from 'react'
import TreeRow from './TreeRow.jsx'

const ids = (items, out = []) => {
  for (const item of items) if (item.children) { out.push(item.id); ids(item.children, out) }
  return out
}

/**
 * Tree — A list drawn as a tree: its rows, each step in, and the arrow that opens a row, as deep as the list goes.
 *
 * A row with `children` is a folder: solid, with an arrow. Pressing a row picks it; its arrow opens it. The rows stand 8 in
 * from the list's edges, so the lit one shows its corners of 4.
 *
 * @param {Array}               items           `[{ id, label, icon, count, children }]`, any other key goes to the row
 * @param {string}              [selected]      the id of the picked row; unset, the tree keeps its own
 * @param {Function}            [onSelect]      `(item) => void`, a row pressed
 * @param {string[]}            [open]          the ids of the open rows; unset, the tree keeps its own
 * @param {string[]|boolean}    [defaultOpen]   the rows open at the start; true opens every one
 * @param {Function}            [onOpenChange]  `(ids) => void`, an arrow pressed
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']     the rows' height
 * @param {Function}            [renderRow]     `(item, row) => node`, draw a row yourself; `row` holds `depth`, `expanded`, `onToggle`, `active` and `onClick`
 * @param {string}              [as='div']      the list's element; `ul` when `renderRow` draws `li`
 * @param {string}              [className]     on the list
 */
export default function Tree({ items = [], selected, onSelect, open, defaultOpen = [], onOpenChange, size = 'xs', renderRow, as: List = 'div', className = '' }) {
  const [ownOpen, setOwnOpen] = useState(() => (defaultOpen === true ? ids(items) : defaultOpen))
  const [ownPick, setOwnPick] = useState(null)
  const opened = open ?? ownOpen
  const picked = selected !== undefined ? selected : ownPick
  const toggle = (id) => {
    const next = opened.includes(id) ? opened.filter((x) => x !== id) : [...opened, id]
    if (open === undefined) setOwnOpen(next)
    onOpenChange?.(next)
  }
  const pick = (item) => {
    if (selected === undefined) setOwnPick(item.id)
    onSelect?.(item)
  }
  const draw = (list, depth) => list.map((item) => {
    const { id, label, icon, count, children, ...rest } = item
    const expanded = children ? opened.includes(id) : undefined
    const row = { depth, expanded, onToggle: children ? () => toggle(id) : undefined, active: picked === id, onClick: () => pick(item) }
    return (
      <Fragment key={id}>
        {renderRow ? renderRow(item, row) : <TreeRow {...rest} {...row} tree size={size} label={label} count={count} icon={icon ?? (children ? 'folder-solid' : 'file')} />}
        {expanded && draw(children, depth + 1)}
      </Fragment>
    )
  })
  return <List className={`flex min-w-0 flex-col p-2 ${className}`.trim()}>{draw(items, 0)}</List>
}
