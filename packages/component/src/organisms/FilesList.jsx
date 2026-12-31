import { memo, useMemo } from 'react'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { fileAgo } from '../molecules/ContentCard.jsx'
import FileRow, { FILE_ROW_LEAD } from '../molecules/FileRow.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'

/* taxonomy-ok: organism, a whole list of files: head, rows, Buttons and Tooltips. */

/**
 * FilesList: A list of files. kolbox's FileList with its FileListHeader and FileListRow (Figma `FileList`), carried
 * from apps/kolbox/src/home (plan-2026-11-18-kolbox-system W31.2 batch 5); Table's `variant="kolbox"` file list until
 * plan-2026-11-29-one-set-fold W5, its own export since. 20 under the title row, the head row (39), then one row per
 * file, 48 high, touching. Opens on a double click or Enter.
 *
 * A row is `FileRow`, the row `Files` draws its tree with (plan-2026-12-30 7.2): this file holds the head and the
 * column maths and no row markup. It hands each row its star as the `lead`, its dates as `columns` on the head's
 * tracks, and the cog and the trash as `actions`.
 *
 * Columns (measured: plan-2026-11-23 W6): the star's 33, Name at half the row, then Last modified,
 * Created and Active in file (and Size) sharing the rest; the head 39; the rows inset 32 at the right, so a row's hover
 * ends there; on mobile Created and Active in file give way. Name is the row's own, so it stands first whatever its
 * place in `columns`. The look is kol-theme `.kol-table--list`: the tree row's, with the list's type on it.
 *
 * A row whose file is the same object as before is not drawn again, while `columns` and the verbs are the same ones too.
 *
 * @param {Array}    rows        the files: { id, name, modified, created, size, starred, icon, iconColor }; `icon` a
 *                               glyph name or a drawn node (a kind's tile), `iconColor` the glyph's ink (a folder's)
 * @param {Array}    [columns]   `{ accessor, header, width, phone, sortable, render }` for each column, drawn exactly and in
 *                               this order after Name; absent, Name, Last modified, Created, Active in file, and Size with
 *                               `onSettings` or `onRemove`. Those five accessors bring their own header and drawing, and a
 *                               key beside them replaces it. `width` in px, else a share; `phone: false` hides it under
 *                               768; `render(file)` draws the cell, else `file[accessor]` as text; an empty value is a dash
 * @param {string}   [sort]      the sorted column's `accessor`: its name in the ink with its arrow
 * @param {Function} [onSort]    `(accessor) => void`; a head is pressed, on every column but one with `sortable: false`
 *                               (a column of your own needs `sortable`); you hold the sort and pass the rows sorted
 * @param {Function} [onOpen]    (file) on a double click or Enter
 * @param {Function} [onStar]    (file) the star in its square (Toggle `boxed`): hidden at rest, the outline on row hover and focus (always
 *                               where there is no hover), `star-solid` in `--kol-status-starred` while `file.starred`;
 *                               absent, the column is empty
 * @param {Function} [onSettings] (file) the cog; with it or `onRemove`, the Size column (without `columns`), and the actions gutter (with
 *                               `onMenu` too, the gutter on a coarse pointer only)
 * @param {Function} [onRemove]  (file) the trash
 * @param {Function} [onMenu]    (file, event) right click
 * @param {Object}   [hold]      `{ over, under }` in px: the place kept over and under the rows, for a host that hands only
 *                               the rows near the screen
 * @param {string}   [className] on the list
 */
const INSET = 'ml-2 mr-8 mobile:mr-4'
const SHARE = 'minmax(0,1fr)'
const LEAD = `${FILE_ROW_LEAD}px`
const ACTIONS = '64px'

const FILE_COLUMNS = {
  name: { header: 'Name', sortable: true, track: '50%', phoneTrack: SHARE },
  modified: { header: 'Last modified', sortable: true, value: (file) => fileAgo(file.modified) },
  created: { header: 'Created', sortable: true, phone: false, value: (file) => fileAgo(file.created) },
  active: { header: 'Active in file', sortable: true, phone: false, value: (file) => fileAgo(file.active) },
  size: { header: 'Size', sortable: true, phoneTrack: '64px', className: 'kol-table-size' },
}
const DEFAULT_COLUMNS = ['name', 'modified', 'created', 'active'].map((accessor) => ({ accessor }))
const DEFAULT_COLUMNS_SIZE = [...DEFAULT_COLUMNS, { accessor: 'size' }]

const trackOf = (c) => (c.width ? `${c.width}px` : c.track ?? SHARE)
const phoneTrackOf = (c) => (c.width ? `${c.width}px` : c.phoneTrack ?? '104px')
const hideOf = (c) => (c.phone === false ? 'mobile:hidden' : '')
const shown = (v) => (v == null || v === '' ? '–' : v)
const textOf = (file, { accessor, render, value }) => shown(render ? render(file) : value ? value(file) : file[accessor])

function tracksOf(name, rest, actions) {
  const end = actions ? [ACTIONS] : []
  const phone = rest.filter((c) => c.phone !== false)
  const after = [...rest.map(trackOf), ...end]
  const afterPhone = [...phone.map(phoneTrackOf), ...end]
  const nameTrack = name ? trackOf(name).replace('%', 'cqw') : '0px'
  return {
    '--kol-table-cols': [LEAD, ...(name ? [trackOf(name)] : []), ...after].join(' '),
    '--kol-table-cols-phone': [LEAD, ...(name ? [phoneTrackOf(name)] : []), ...afterPhone].join(' '),
    '--kol-file-row-cols': after.join(' ') || 'none',
    '--kol-file-row-cols-phone': afterPhone.join(' ') || 'none',
    '--kol-file-row-cells': `calc(100cqw - ${LEAD} - ${nameTrack})`,
    '--kol-file-row-cells-phone': name?.width ? `calc(100cqw - ${LEAD} - ${name.width}px)` : `calc(${afterPhone.join(' + ') || '0px'})`,
  }
}

function FilesListHead({ columns, sort, onSort, actions = false }) {
  return (
    <div role="row" className={`kol-table-head grid grid-cols-(--kol-table-cols) mobile:grid-cols-(--kol-table-cols-phone) ${INSET} h-9.75 shrink-0`} data-file-list-header>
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

const FilesRow = memo(function FilesRow({ file, name, rest, actions, onOpen, onStar, onSettings, onRemove, onMenu }) {
  const stop = (fn) => (e) => { e.stopPropagation(); fn(file, e) }
  return (
    <FileRow
      role="none"
      className="group"
      size="xl"
      tree={false}
      tracks
      hit={{ as: 'div', role: 'row', tabIndex: 0, 'aria-label': file.name, 'data-file-row': file.id }}
      name={name ? (name.render ? shown(name.render(file)) : file.name || '–') : ''}
      icon={file.iconColor && typeof (file.icon ?? '') === 'string' ? <span className="contents" style={{ color: file.iconColor }}><IconGlyph name={file.icon ?? 'file'} /></span> : file.icon ?? 'file'}
      lead={onStar ? <Toggle variant="boxed" icon="star" iconOn="star-solid" label="Star" title={file.starred ? 'Unstar' : 'Star'} color="starred" pressed={!!file.starred} onChange={() => onStar(file)} onDoubleClick={(e) => e.stopPropagation()} className={file.starred ? '' : 'invisible group-hover:visible group-focus-within:visible [@media(hover:none)]:visible'} /> : ''}
      columns={rest.map((c) => ({ text: textOf(file, c), phone: c.phone, className: c.className ?? '' }))}
      actions={actions && (
        <>
          {onSettings && <Tooltip label="Settings"><Button iconOnly="settings-01" aria-label="Settings" onClick={stop(onSettings)} /></Tooltip>}
          {onRemove && <Tooltip label="Delete"><Button iconOnly="trash" aria-label="Delete" onClick={stop(onRemove)} /></Tooltip>}
        </>
      )}
      onOpen={() => onOpen?.(file)}
      onContextMenu={onMenu ? (e) => { e.preventDefault(); onMenu(file, e) } : undefined}
    />
  )
})

const holdRow = (height) => height > 0 && <li aria-hidden style={{ height }} data-file-hold />

export default function FilesList({ rows = [], columns, sort, onSort, onOpen, onStar, onSettings, onRemove, onMenu, hold, className = '' }) {
  const fine = useMediaQuery('(pointer: fine)')
  const size = !!(onSettings || onRemove)
  const actions = size && !(onMenu && fine)
  const { name, rest } = useMemo(() => {
    const drawn = (columns ?? (size ? DEFAULT_COLUMNS_SIZE : DEFAULT_COLUMNS)).map((c) => ({ ...FILE_COLUMNS[c.accessor], ...c }))
    const first = drawn.find((c) => c.accessor === 'name')
    return { name: first, rest: drawn.filter((c) => c !== first) }
  }, [columns, size])
  return (
    <div role="table" className={`kol-table--list min-h-0 flex-1 overflow-y-auto pt-5 mobile:flex-none mobile:overflow-visible mobile:pb-28 ${className}`.trim()} style={tracksOf(name, rest, actions)} data-file-list>
      <FilesListHead columns={name ? [name, ...rest] : rest} sort={sort} onSort={onSort} actions={actions} />
      <ul role="rowgroup" className={`@container ${INSET}`}>
        {holdRow(hold?.over)}
        {rows.map((file) => <FilesRow key={file.id} file={file} name={name} rest={rest} actions={actions} onOpen={onOpen} onStar={onStar} onSettings={onSettings} onRemove={onRemove} onMenu={onMenu} />)}
        {holdRow(hold?.under)}
      </ul>
    </div>
  )
}
