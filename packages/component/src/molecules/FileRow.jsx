import useCoarsePointer from '../hooks/useCoarsePointer.js'
import Button from '../atoms/Button.jsx'
import TreeRow, { TREE_ROW } from './TreeRow.jsx'

/** The width of the column a row's `lead` stands in. A head over the rows keeps the same column. */
export const FILE_ROW_LEAD = 25

/**
 * FileRow: One folder or file in a list. Tree's row with the file's columns in it and its controls beside it. Files
 * draws its tree with it and FilesList its list, so the pressed area, its hover, its focus, its corner and its text are
 * one row's in both.
 *
 * Every folder is solid. The row is the press and the drag; the space around it starts a marquee. The `lead` and the
 * `actions` stand over the row's two ends, beside the pressed area and never inside it, and the row stays lit under them.
 *
 * @param {ReactNode}           name             the folder's or file's name
 * @param {boolean}             [folder=false]   a folder: solid, and an arrow when `onToggle` is set
 * @param {ReactNode}           [thumb]          a small picture in the icon's place
 * @param {string|ReactNode}    [icon]           the icon, by name or drawn; `folder-solid` or `file` when unset
 * @param {'xs'|'sm'|'md'|'lg'|'xl'} [size='xs'] the row's height: 24, 28, 32, 40 or 48
 * @param {number}              [depth=0]        how deep in the tree
 * @param {boolean}             [tree=true]      keeps the arrow's place before the icon, so a tree's icons line up; off in a
 *                                               flat list, where no row has an arrow
 * @param {boolean}             [expanded]       a folder that is open
 * @param {Function}            [onToggle]       the arrow pressed
 * @param {ReactNode}           [lead]           a control before the name, as a star, in a column of its own 25 wide; `''`
 *                                               keeps the column and leaves it empty
 * @param {Array}               [columns]        `[{ text, width, phone, className }]` after the name, as a date and a size.
 *                                               `text` is text or a drawn node; `phone: false` hides it under 768;
 *                                               `className` is its type, the tree's count when unset
 * @param {boolean}             [tracks=false]   the columns stand on tracks the list sets, to line up with its head, and
 *                                               take no `width`: `--kol-file-row-cols` is their grid columns and
 *                                               `--kol-file-row-cells` their whole width, each with a `-phone` twin for
 *                                               under 768. The list is the container the widths are read from
 * @param {ReactNode}           [actions]        controls at the row's end, over it. Given, even as `false`, they take the
 *                                               menu button's place
 * @param {boolean}             [selected=false] the picked row
 * @param {boolean}             [current=false]  the folder the picked file is in
 * @param {Function}            [onClick]        the row pressed
 * @param {Function}            [onDoubleClick]  the row pressed twice; `onOpen` when unset
 * @param {Function}            [onOpen]         the row opened: a double click, or Enter on it
 * @param {Function}            [onContextMenu]  the right click and, on a touch screen, the menu button; unset, no menu button
 * @param {string}              [markKey]        the key a marquee reports
 * @param {Object}              [hit]            props for the pressed row, as `draggable` and `onDragStart`, or `as` and
 *                                               `role` where the row is not a button
 * @param {boolean}             [flush=false]    one picked file in a rail section: the picture stands on the section's own
 *                                               edge, `actions` stand after the name, and nothing lights under the pointer
 * @param {string}              [className]      on the line
 */
export default function FileRow({ name, folder = false, thumb, icon, size = 'xs', depth = 0, tree = true, expanded, onToggle, lead, columns, tracks = false, actions, selected = false, current = false, onClick, onDoubleClick, onOpen, onContextMenu, markKey, hit, flush = false, className = '', ...rest }) {
  const touch = useCoarsePointer()
  const pressed = Boolean(onClick || onDoubleClick || onOpen)
  const style = {
    ...(lead != null && { paddingLeft: `calc(${FILE_ROW_LEAD}px + var(--kol-spacing-2) + ${depth} * var(--kol-spacing-6))` }),
    ...(tracks && { paddingRight: 0 }),
    ...(flush && { paddingLeft: 0, paddingRight: 0, gap: 'var(--kol-spacing-2)', ...(!pressed && { cursor: 'default' }) }),
  }
  const onTracks = `grid self-stretch w-(--kol-file-row-cells) grid-cols-(--kol-file-row-cols) mobile:w-(--kol-file-row-cells-phone) mobile:grid-cols-(--kol-file-row-cols-phone) ${TREE_ROW[size]?.gap === 'gap-3' ? '-ml-3' : '-ml-2'}`
  return (
    <li {...rest} onContextMenu={onContextMenu} data-marquee-key={markKey} data-hit-zone className={`kol-file-row relative flex min-w-0 items-center gap-3 ${className}`.trim()}>
      <div className="min-w-0 flex-1">
        <TreeRow
          {...(flush && { hover: false, ...(!pressed && { as: 'div' }) })}
          {...hit}
          {...(onOpen && { onKeyDown: (e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onOpen(e) } })}
          data-hit
          tree={tree}
          size={size}
          depth={depth}
          style={style}
          icon={thumb ?? icon ?? (folder ? 'folder-solid' : 'file')}
          label={<span className="kol-file-row-name">{name}</span>}
          expanded={folder && onToggle ? !!expanded : undefined}
          onToggle={onToggle}
          active={selected}
          onClick={onClick}
          onDoubleClick={onDoubleClick ?? onOpen}
          className={current && !selected ? 'bg-(--kol-row-fill)' : ''}
          leading={lead != null ? <span className="kol-file-row-lead -ml-1 flex w-6.25 justify-center">{lead}</span> : undefined}
          trailing={columns?.length > 0 && (
            <span className={`${tracks ? onTracks : 'flex gap-3'} shrink-0 items-center`}>
              {columns.map((c, i) => <span key={i} role={tracks ? 'cell' : undefined} className={`${c.className ?? 'kol-tree-row-count--list'} ${tracks ? 'min-w-0 pl-2' : 'shrink-0'} truncate ${c.phone === false ? 'mobile:hidden' : ''}`.trim()} style={tracks ? undefined : { width: c.width }}>{c.text}</span>)}
            </span>
          )}
        />
      </div>
      {actions && <span className={`kol-file-row-actions ${flush ? 'shrink-0' : 'absolute inset-y-0 right-0'} flex items-center justify-end`}>{actions}</span>}
      {touch && onContextMenu && actions === undefined && <Button variant="ghost" iconOnly="more" aria-label="More actions" onClick={onContextMenu} className="shrink-0 -my-1 -mr-1" />}
    </li>
  )
}
