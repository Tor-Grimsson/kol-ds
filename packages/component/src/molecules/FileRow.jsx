import useCoarsePointer from '../hooks/useCoarsePointer.js'
import Button from '../atoms/Button.jsx'
import TreeRow from './TreeRow.jsx'

/**
 * FileRow — One folder or file in a list. One folder or file in a list of files: Tree's row with the file's columns in it and its menu beside it.
 *
 * Every folder is solid. The row is the press and the drag; the space around it starts a marquee.
 *
 * @param {string}              name             the folder's or file's name
 * @param {boolean}             [folder=false]   a folder: solid, and an arrow when `onToggle` is set
 * @param {ReactNode}           [thumb]          a small picture in the icon's place
 * @param {string}              [icon]           the icon; `folder-solid` or `file` when unset
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']      the row's height
 * @param {number}              [depth=0]        how deep in the tree
 * @param {boolean}             [expanded]       a folder that is open
 * @param {Function}            [onToggle]       the arrow pressed
 * @param {Array}               [columns]        `[{ text, width }]` after the name, as a date and a size
 * @param {boolean}             [selected=false] the picked row
 * @param {boolean}             [current=false]  the folder the picked file is in
 * @param {Function}            [onClick]        the row pressed
 * @param {Function}            [onDoubleClick]  the row opened
 * @param {Function}            [onContextMenu]  the right click and the menu button; unset, no menu button
 * @param {string}              [markKey]        the key a marquee reports
 * @param {Object}              [hit]            props for the pressed row, as `draggable` and `onDragStart`
 * @param {string}              [className]      on the line
 */
export default function FileRow({ name, folder = false, thumb, icon, size = 'xs', depth = 0, expanded, onToggle, columns, selected = false, current = false, onClick, onDoubleClick, onContextMenu, markKey, hit, className = '', ...rest }) {
  const touch = useCoarsePointer()
  return (
    <li {...rest} onContextMenu={onContextMenu} data-marquee-key={markKey} data-hit-zone className={`kol-file-row flex min-w-0 items-center gap-3 ${className}`.trim()}>
      <div className="min-w-0 flex-1">
        <TreeRow
          {...hit}
          data-hit
          tree
          size={size}
          depth={depth}
          icon={thumb ?? icon ?? (folder ? 'folder-solid' : 'file')}
          label={name}
          expanded={folder && onToggle ? !!expanded : undefined}
          onToggle={onToggle}
          active={selected}
          onClick={onClick}
          onDoubleClick={onDoubleClick}
          className={current && !selected ? 'bg-ui-field' : ''}
          trailing={columns?.length > 0 && (
            <span className="flex shrink-0 items-center gap-3">
              {columns.map((c, i) => <span key={i} className="kol-tree-row-count--list shrink-0 truncate" style={{ width: c.width }}>{c.text}</span>)}
            </span>
          )}
        />
      </div>
      {touch && onContextMenu && <Button variant="ghost" iconOnly="more" aria-label="More actions" onClick={onContextMenu} className="shrink-0 -my-1 -mr-1" />}
    </li>
  )
}
