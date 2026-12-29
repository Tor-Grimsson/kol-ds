import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { fileAgo } from '../molecules/ContentCard.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'

/* taxonomy-ok: organism, a whole list of files: head, rows, Buttons and Tooltips. */

/**
 * FileTable: A list of files. kolbox's FileList with its FileListHeader and FileListRow (Figma `FileList`), carried
 * from apps/kolbox/src/home (plan-2026-11-18-kolbox-system W31.2 batch 5); Table's `variant="kolbox"` file list until
 * plan-2026-11-29-one-set-fold W5, its own export since. 20 under the title row, the head row (39), then one row per
 * file, 48 high, touching. Opens on a double click or Enter.
 *
 * Columns (measured: plan-2026-11-23 W6): the star's 33, Name at half the row, then Last modified,
 * Created and Active in file (and Size) sharing the rest; the head 39, the cells full height; the row inset 32 at the
 * right as a margin, so its hover ends there; on mobile Created and Active in file give way. The look is kol-theme
 * `.kol-table--list`, the one Table's list look.
 *
 * @param {Array}    rows        the files: { id, name, modified, created, size, starred, icon, iconColor }; `icon` a
 *                               glyph name or a drawn node (a kind's tile), `iconColor` the glyph's ink (a folder's)
 * @param {Array}    [columns]   `{ accessor, header, width, phone, sortable, render }` for each column, drawn exactly and in
 *                               this order; absent, Name, Last modified, Created, Active in file, and Size with
 *                               `onSettings` or `onRemove`. Those five accessors bring their own header and drawing, and a
 *                               key beside them replaces it. `width` in px, else a share; `phone: false` hides it under
 *                               768; `render(file)` draws the cell, else `file[accessor]` as text; an empty value is a dash
 * @param {string}   [sort]      the sorted column's `accessor`: its name in the ink with its arrow
 * @param {Function} [onSort]    `(accessor) => void`; a head is pressed, on every column but one with `sortable: false`
 *                               (a column of your own needs `sortable`); you hold the sort and pass the rows sorted
 * @param {Function} [onOpen]    (file) on a double click or Enter
 * @param {Function} [onStar]    (file) the star, FolderCard's: hidden at rest, the outline on row hover and focus (always
 *                               where there is no hover), `star-solid` in `--kol-status-starred` while `file.starred`;
 *                               absent, the column is empty
 * @param {Function} [onSettings] (file) the cog; with it or `onRemove`, the Size column (without `columns`), and the actions gutter (with
 *                               `onMenu` too, the gutter on a coarse pointer only)
 * @param {Function} [onRemove]  (file) the trash
 * @param {Function} [onMenu]    (file, event) right click
 * @param {string}   [className] on the list
 */
const GRID = 'grid grid-cols-(--kol-table-cols) ml-2 mr-8 mobile:grid-cols-(--kol-table-cols-phone) mobile:mr-4'
const SHARE = 'minmax(0,1fr)'

const FILE_COLUMNS = {
  name: { header: 'Name', sortable: true, track: '50%', phoneTrack: SHARE },
  modified: { header: 'Last modified', sortable: true, value: (file) => fileAgo(file.modified) },
  created: { header: 'Created', sortable: true, phone: false, value: (file) => fileAgo(file.created) },
  active: { header: 'Active in file', sortable: true, phone: false, value: (file) => fileAgo(file.active) },
  size: { header: 'Size', sortable: true, phoneTrack: '64px' },
}
const DEFAULT_COLUMNS = ['name', 'modified', 'created', 'active'].map((accessor) => ({ accessor }))
const DEFAULT_COLUMNS_SIZE = [...DEFAULT_COLUMNS, { accessor: 'size' }]

const trackOf = (c) => (c.width ? `${c.width}px` : c.track ?? SHARE)
const phoneTrackOf = (c) => (c.width ? `${c.width}px` : c.phoneTrack ?? '104px')
const gridOf = (tracks, actions) => ['25px', ...tracks, ...(actions ? ['64px'] : [])].join(' ')
const hideOf = (c) => (c.phone === false ? 'mobile:hidden' : '')

function FileTableHead({ columns, sort, onSort, actions = false }) {
  return (
    <div role="row" className={`kol-table-head ${GRID} h-9.75 shrink-0`} data-file-list-header>
      <span role="columnheader" aria-label="Star" className="self-center" />
      {columns.map((c) => {
        const label = <>{c.header}{sort === c.accessor && <IconGlyph name="arrow-down" size={12} />}</>
        return (
          <span key={c.accessor} role="columnheader" className={`flex items-center gap-1 whitespace-nowrap ${c.accessor === 'name' ? '' : 'pl-2'} ${sort === c.accessor ? 'is-sorted' : ''} ${hideOf(c)}`}>
            {onSort && c.sortable
              ? <button type="button" onClick={() => onSort(c.accessor)} className="flex items-center gap-1 outline-none hover:text-(--kol-surface-on-primary) focus-visible:outline-solid focus-visible:outline-1">{label}</button>
              : label}
          </span>
        )
      })}
      {actions && <span role="columnheader" aria-label="Actions" />}
    </div>
  )
}

function FileTableCell({ file, column }) {
  const { accessor, render, value } = column
  if (accessor === 'name' && !render) {
    return (
      <span role="cell" className={`flex min-w-0 items-center gap-3 pl-2 ${hideOf(column)}`}>
        {file.icon != null && typeof file.icon !== 'string' ? file.icon
          : <span className="contents" style={file.iconColor ? { color: file.iconColor } : undefined}><IconGlyph name={file.icon ?? 'file'} className={file.iconColor ? '' : 'kol-table-icon'} /></span>}
        <span className="kol-table-name truncate">{file.name || '–'}</span>
      </span>
    )
  }
  const drawn = render ? render(file) : value ? value(file) : file[accessor]
  const shown = drawn == null || drawn === '' ? '–' : drawn
  return (
    <span role="cell" className={`flex min-w-0 items-center pl-2 ${accessor === 'size' ? 'kol-table-size' : ''} ${hideOf(column)}`}>
      {typeof shown === 'object' ? shown : <span className="truncate">{shown}</span>}
    </span>
  )
}

function FileTableRow({ file, columns, onOpen, actions = false, onStar, onSettings, onRemove, onMenu }) {
  const stop = (fn) => (e) => { e.stopPropagation(); fn(file, e) }
  return (
    <div
      role="row"
      tabIndex={0}
      aria-label={file.name}
      onDoubleClick={() => onOpen?.(file)}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onOpen?.(file) }}
      onContextMenu={onMenu ? (e) => { e.preventDefault(); onMenu(file, e) } : undefined}
      className={`kol-table-row group ${GRID} h-12 shrink-0 cursor-default rounded-(--kol-radius-4) outline-none`}
      data-file-row={file.id}
    >
      <span role="cell" className="flex items-center justify-center">
        {onStar && <Toggle variant="plain" icon="star" iconOn="star-solid" label="Star" title={file.starred ? 'Unstar' : 'Star'} color="starred" pressed={!!file.starred} onChange={() => onStar(file)} onDoubleClick={(e) => e.stopPropagation()} className={file.starred ? '' : 'invisible group-hover:visible group-focus-within:visible [@media(hover:none)]:visible'} />}
      </span>
      {columns.map((c) => <FileTableCell key={c.accessor} file={file} column={c} />)}
      {actions && (
        <span role="cell" className="flex items-center justify-end" onDoubleClick={(e) => e.stopPropagation()}>
          {onSettings && <Tooltip label="Settings"><Button iconOnly="settings-01" aria-label="Settings" onClick={stop(onSettings)} /></Tooltip>}
          {onRemove && <Tooltip label="Delete"><Button iconOnly="trash" aria-label="Delete" onClick={stop(onRemove)} /></Tooltip>}
        </span>
      )}
    </div>
  )
}

export default function FileTable({ rows = [], columns, sort, onSort, onOpen, onStar, onSettings, onRemove, onMenu, className = '' }) {
  const fine = useMediaQuery('(pointer: fine)')
  const size = !!(onSettings || onRemove)
  const actions = size && !(onMenu && fine)
  const drawn = (columns ?? (size ? DEFAULT_COLUMNS_SIZE : DEFAULT_COLUMNS)).map((c) => ({ ...FILE_COLUMNS[c.accessor], ...c }))
  const tracks = {
    '--kol-table-cols': gridOf(drawn.map(trackOf), actions),
    '--kol-table-cols-phone': gridOf(drawn.filter((c) => c.phone !== false).map(phoneTrackOf), actions),
  }
  return (
    <div role="table" className={`kol-table--list min-h-0 flex-1 overflow-y-auto pt-5 mobile:flex-none mobile:overflow-visible mobile:pb-28 ${className}`.trim()} style={tracks} data-file-list>
      <FileTableHead columns={drawn} sort={sort} onSort={onSort} actions={actions} />
      {rows.map((f) => <FileTableRow key={f.id} file={f} columns={drawn} onOpen={onOpen} actions={actions} onStar={onStar} onSettings={onSettings} onRemove={onRemove} onMenu={onMenu} />)}
    </div>
  )
}
