import Button from '../atoms/Button.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { fileAgo } from '../molecules/ContentCard.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'

/* taxonomy-ok: organism — a whole list of files: head, rows, Buttons and Tooltips. */

/**
 * FileTable — A list of files. kolbox's FileList with its FileListHeader and FileListRow (Figma `FileList`), carried
 * from apps/kolbox/src/home (plan-2026-11-18-kolbox-system W31.2 batch 5); Table's `variant="kolbox"` file list until
 * plan-2026-11-29-one-set-fold W5, its own export since. 20 under the title row, the head row (39), then one row per
 * file, 48 high, touching. Opens on a double click or Enter.
 *
 * Columns (Figma's file list, measured: plan-2026-11-23 W6): the star's 33, Name at half the row, then Last modified,
 * Created and Active in file (and Size) sharing the rest; the head 39, the cells full height; the row inset 32 at the
 * right as a margin, so its hover ends there; under 768 Created and Active in file give way. The look is kol-theme
 * `.kol-table--list`, the one Table's list look.
 *
 * @param {Array}    rows        the files: { id, name, modified, created, size, starred, icon, iconColor }; `icon` a
 *                               glyph name or a drawn node (a kind's tile), `iconColor` the glyph's ink (a folder's)
 * @param {'modified'|'created'|'name'} [sort]  the sorted column's name in the ink with its arrow
 * @param {Function} [onOpen]    (file) on a double click or Enter
 * @param {Function} [onStar]    (file) the star, lit while `file.starred`; absent, the column is empty
 * @param {Function} [onSettings] (file) the cog; with it or `onRemove`, the Size column, and the actions gutter (with
 *                               `onMenu` too, the gutter on a coarse pointer only)
 * @param {Function} [onRemove]  (file) the trash
 * @param {Function} [onMenu]    (file, event) right click
 * @param {string}   [className] on the list
 */
/* the star's 25 and the row 8 in from the left, so its rounded hover lies inside the scroll box on both sides (kol-fxr's
   plan 90 3.4; was 33 and flush). Three track sets: plain, with Size, with Size and the actions gutter. */
const FILE_COLS = 'grid grid-cols-[25px_50%_repeat(3,minmax(0,1fr))] ml-2 mr-8 max-md:grid-cols-[25px_minmax(0,1fr)_104px] max-md:mr-4'
const FILE_COLS_SIZE = 'grid grid-cols-[25px_50%_repeat(4,minmax(0,1fr))] ml-2 mr-8 max-md:grid-cols-[25px_minmax(0,1fr)_104px_64px] max-md:mr-4'
const FILE_COLS_ACTIONS = 'grid grid-cols-[25px_50%_repeat(4,minmax(0,1fr))_64px] ml-2 mr-8 max-md:grid-cols-[25px_minmax(0,1fr)_104px_64px_64px] max-md:mr-4'
const colsOf = (size, actions) => (actions ? FILE_COLS_ACTIONS : size ? FILE_COLS_SIZE : FILE_COLS)
const PHONE_HIDDEN = 'max-md:hidden'

function FileTableHead({ sort, size = false, actions = false }) {
  const col = (key, label, pad = 'pl-2', hide = '') => (
    <span role="columnheader" className={`flex items-center gap-1 whitespace-nowrap ${pad} ${sort === key ? 'is-sorted' : ''} ${hide}`}>
      {label}{sort === key && <IconGlyph name="arrow-down" size={12} />}
    </span>
  )
  return (
    <div role="row" className={`kol-table-head ${colsOf(size, actions)} h-[39px] shrink-0`} data-file-list-header>
      <span role="columnheader" aria-label="Star" className="self-center" />
      {col('name', 'Name', '')}
      {col('modified', 'Last modified')}
      {col('created', 'Created', 'pl-2', PHONE_HIDDEN)}
      {col('active', 'Active in file', 'pl-2', PHONE_HIDDEN)}
      {size && col('size', 'Size')}
      {actions && <span role="columnheader" aria-label="Actions" />}
    </div>
  )
}

function FileTableRow({ file, onOpen, size = false, actions = false, onStar, onSettings, onRemove, onMenu }) {
  const stop = (fn) => (e) => { e.stopPropagation(); fn(file, e) }
  return (
    <div
      role="row"
      tabIndex={0}
      aria-label={file.name}
      onDoubleClick={() => onOpen?.(file)}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onOpen?.(file) }}
      onContextMenu={onMenu ? (e) => { e.preventDefault(); onMenu(file, e) } : undefined}
      className={`kol-table-row ${colsOf(size, actions)} h-12 shrink-0 cursor-default rounded-(--kol-radius-4) outline-none`}
      data-file-row={file.id}
    >
      <span role="cell" className="flex items-center justify-center">
        {onStar && <Tooltip label={file.starred ? 'Unstar' : 'Star'}><Button iconOnly="star" aria-label="Star" pressed={!!file.starred} onClick={stop(onStar)} onDoubleClick={(e) => e.stopPropagation()} /></Tooltip>}
      </span>
      <span role="cell" className="flex min-w-0 items-center gap-3 pl-2">
        {file.icon != null && typeof file.icon !== 'string' ? file.icon
          : <span className="contents" style={file.iconColor ? { color: file.iconColor } : undefined}><IconGlyph name={file.icon ?? 'file'} className={file.iconColor ? '' : 'kol-table-icon'} /></span>}
        <span className="kol-table-name truncate">{file.name}</span>
      </span>
      <span role="cell" className="flex min-w-0 items-center pl-2"><span className="truncate">{fileAgo(file.modified)}</span></span>
      <span role="cell" className={`flex min-w-0 items-center pl-2 ${PHONE_HIDDEN}`}><span className="truncate">{fileAgo(file.created)}</span></span>
      <span role="cell" className={PHONE_HIDDEN} />
      {size && <span role="cell" className="kol-table-size flex items-center pl-2">{file.size}</span>}
      {actions && (
        <span role="cell" className="flex items-center justify-end" onDoubleClick={(e) => e.stopPropagation()}>
          {onSettings && <Tooltip label="Settings"><Button iconOnly="settings-01" aria-label="Settings" onClick={stop(onSettings)} /></Tooltip>}
          {onRemove && <Tooltip label="Delete"><Button iconOnly="trash" aria-label="Delete" onClick={stop(onRemove)} /></Tooltip>}
        </span>
      )}
    </div>
  )
}

export default function FileTable({ rows = [], sort, onOpen, onStar, onSettings, onRemove, onMenu, className = '' }) {
  /* Size shows with either action; the cog and bin themselves draw on a coarse pointer only once `onMenu` holds them
     (a right-press menu), as the record card's do */
  const fine = useMediaQuery('(pointer: fine)')
  const size = !!(onSettings || onRemove)
  const actions = size && !(onMenu && fine)
  return (
    <div role="table" className={`kol-table--list min-h-0 flex-1 overflow-y-auto pt-5 max-md:flex-none max-md:overflow-visible max-md:pb-28 ${className}`.trim()} data-file-list>
      <FileTableHead sort={sort} size={size} actions={actions} />
      {rows.map((f) => <FileTableRow key={f.id} file={f} onOpen={onOpen} size={size} actions={actions} onStar={onStar} onSettings={onSettings} onRemove={onRemove} onMenu={onMenu} />)}
    </div>
  )
}
