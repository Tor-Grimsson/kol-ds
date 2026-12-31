import { Fragment, useState } from 'react'
import TreeRow, { TREE_ROW } from './TreeRow.jsx'

const ids = (items, out = []) => {
  for (const item of items) if (item.children) { out.push(item.id); ids(item.children, out) }
  return out
}

/**
 * Tree: A list drawn as a tree. Its rows, each step in, and the arrow that opens a row, as deep as the list goes.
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
 * @param {boolean}             [guides=false]  a thin line down each open folder's step, under its arrow
 * @param {Function}            [renderRow]     `(item, row) => node`, draw a row yourself; `row` holds `depth`, `expanded`, `onToggle`, `active` and `onClick`
 * @param {Object[][]}          [groups]        in place of `items`: lists of rows to press or drag, `[[{ id, label, icon }]]`, 16 apart, none of them lit
 * @param {string}              [dragType]      with `groups`: each row can be dragged, and a drop reads its id under this data type
 * @param {string}              [as='div']      the list's element; `ul` when `renderRow` draws `li`
 * @param {string}              [className]     on the list
 */
function Groups({ groups, onSelect, dragType, size, className }) {
  const drag = (id) => (dragType ? { draggable: true, onDragStart: (e) => { e.dataTransfer.setData(dragType, id); e.dataTransfer.effectAllowed = 'copy' } } : {})
  return (
    <div className={`flex min-w-0 flex-col gap-4 p-2 in-[.kol-section--rail]:px-0 ${className}`.trim()}>
      {groups.map((rows, i) => (
        <div key={rows[0]?.id ?? i} className="flex min-w-0 flex-col gap-2" data-tree-group>
          {rows.map(({ id, ...row }) => (
            <TreeRow key={id} size={size} {...drag(id)} {...row} onClick={() => onSelect?.({ id, ...row })} data-insert={id}
              className="[--kol-tree-row-title-weight:var(--kol-ui-list-row-weight)]" />
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Tree({ groups, dragType, ...props }) {
  if (groups) return <Groups groups={groups} dragType={dragType} onSelect={props.onSelect} size={props.size ?? 'xs'} className={props.className ?? ''} />
  return <Branches {...props} />
}

function Branches({ items = [], selected, onSelect, open, defaultOpen = [], onOpenChange, size = 'xs', guides = false, renderRow, as: List = 'div', className = '' }) {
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
        {expanded && (guides ? (
          <div className="relative flex min-w-0 flex-col">
            {draw(children, depth + 1)}
            <span aria-hidden="true" data-tree-guide className="pointer-events-none absolute inset-y-0 w-px bg-ui-line"
              style={{ left: `calc(${(TREE_ROW[size] ?? TREE_ROW.xs).lead} + ${depth} * var(--kol-spacing-6) + 6px - var(--kol-rail-row-out, 0px))` }} />
          </div>
        ) : draw(children, depth + 1))}
      </Fragment>
    )
  })
  return <List className={`flex min-w-0 flex-col p-2 in-[.kol-section--rail]:px-0 in-data-rail-group:p-0 ${className}`.trim()}>{draw(items, 0)}</List>
}
