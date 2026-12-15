import { useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import SearchInput from '../molecules/SearchInput.jsx'
import ToggleCheckbox from '../atoms/ToggleCheckbox.jsx'
import Rail from './Rail.jsx'
import FieldRow, { StatusChip } from '../molecules/FieldRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import Table from './Table.jsx'
import MediaLibrary from './MediaLibrary.jsx'
import usePointerSort from '../hooks/usePointerSort.js'

const ToolbarIcon = ({ name, label, onClick, active = false, triggerClassName }) => (
  <Tooltip label={label} placement="bottom" triggerClassName={triggerClassName}>
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex cursor-pointer rounded-sm border-0 p-0.5 transition-colors duration-150 ${active ? 'bg-ui-field text-emphasis' : 'bg-transparent text-oq-64 hover:text-emphasis'}`}
    >
      <IconLoader name={name} size={20} />
    </button>
  </Tooltip>
)

/**
 * CollectionTable — A full-screen CMS record editor. full-screen CMS record surface (lobby: RecordManager,
 * reference: Framer CMS). A reorderable record table plus a slide-over detail
 * panel of FieldRows. Named `CollectionTable` 2026-12-13 (plan-2026-12-13-component-families 6.2: Framer's CMS calls
 * these collections); `RecordManager` stays an alias on the retirement ledger.
 *
 * Composes existing DS only: Table (with rowClassName), ShellDrawer as the
 * slide-over, FieldRow/StatusChip for the panel, MediaLibrary variant="modal"
 * as the media picker (client INJECTED via `mediaClient`, never imported —
 * ARCHITECTURE §3), ToggleCheckbox for row selection, SearchInput/Button for
 * the toolbar.
 *
 * Columns use Table's contract (accessor/header/render/sortable…), plus an
 * optional `type` this organism resolves before handing them down:
 *   'title'  → truncating cell + hover-reveal open affordance (opens the panel)
 *   'status' → StatusChip; column carries `options` + `onStatusChange(row, v)`
 *   'select' → Dropdown;   column carries `options` + `onSelectChange(row, v)`
 *   'thumb'  → small fixed-aspect thumbnail (row[accessor] = {thumb|url, name})
 *
 * Reorder is a ~50-line pointer sort (the brief's call: util before any
 * dependency): pointerdown on the ⠿ handle, row rects measured once, live
 * over-index on pointermove, onReorder(from, to) on release. The floating
 * "Reorder row N" label rides the existing .kol-tooltip chrome. Handles render
 * only when onReorder is passed.
 *
 * Fields follow FieldRow's contract: {key, label, type, options?, accept?,
 * placeholder?, hint? (value or fn(record))}. The open record's values come
 * from `value` (falling back to the row object); edits bubble through
 * onChange(key, next) — data is consumer-owned, this surface never fetches.
 *
 * Without `onChange` the surface is read-only (plan-2026-12-13-chess-ui-match 5.1): a click on a row opens its
 * record, and the Rail shows each field's value as text, no inputs.
 */
export default function CollectionTable({
  columns = [],
  rows = [],
  onReorder,
  onSelectRow,
  fields = [],
  value,
  onChange,
  onAdd,
  onSortToggle,
  onFilterToggle,
  query,
  onQueryChange,
  searchPlaceholder,
  onSelectionChange,
  saveState,
  onPublish,
  publishLabel = 'Publish',
  onPreview,
  onOverflow,
  mediaClient,
  reorderLabel = (n) => `Reorder row ${n}`,
  sortActive = false,
  filterActive = false,
  className = '',
}) {
  const wrapRef = useRef(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const { drag, startDrag: beginSort } = usePointerSort(onReorder)
  const [active, setActive] = useState(null)
  const [picker, setPicker] = useState(null)
  const [selected, setSelected] = useState(() => new Set())

  const rowId = (row, i) => row.id ?? i

  const [panelW, setPanelW] = useState(null)

  const openRecord = (row) => {
    const w = wrapRef.current?.getBoundingClientRect().width
    setPanelW(w ? Math.round(w * 0.6) : null)
    setActive(row)
    onSelectRow?.(row)
  }

  const updateSelection = (next) => {
    setSelected(next)
    onSelectionChange?.([...next])
  }

  const startDrag = (e, from) => beginSort(e, from, wrapRef.current?.querySelectorAll('.kol-table-row'))

  const builtColumns = useMemo(() => {
    const resolved = columns.map((col) => {
      if (col.type === 'title') {
        return {
          ...col,
          render: (row) => (
            <span className="flex items-center justify-between gap-2 min-w-0 max-w-full">
              <span className="truncate text-emphasis">{col.render ? col.render(row) : row[col.accessor]}</span>
              <Button
                tone="outline"
                size="sm"
                iconOnly="toggle-overlay"
                aria-label="Toggle overlay"
                onClick={() => openRecord(row)}
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
              />
            </span>
          ),
        }
      }
      if (col.type === 'status') {
        return {
          ...col,
          render: (row) => (
            <StatusChip
              value={row[col.accessor]}
              options={col.options ?? []}
              onChange={(next) => col.onStatusChange?.(row, next)}
            />
          ),
        }
      }
      if (col.type === 'select') {
        return {
          ...col,
          render: (row) => (
            <StatusChip
              value={row[col.accessor]}
              options={col.options ?? []}
              onChange={(next) => col.onSelectChange?.(row, next)}
            />
          ),
        }
      }
      if (col.type === 'thumb') {
        return {
          ...col,
          render: (row) => {
            const media = row[col.accessor]
            return media ? (
              <img src={media.thumb ?? media.url} alt={media.name ?? ''} className="h-6 w-12 rounded object-cover bg-ui-field" />
            ) : (
              <span className="kol-helper-10 text-meta">—</span>
            )
          },
        }
      }
      return col
    })

    const prefix = [{
      accessor: '__lead',
      header: (
        <span className="inline-flex items-center gap-2">
          {onReorder && <span className="w-4" aria-hidden="true" />}
          <ToggleCheckbox
            checked={rows.length > 0 && selected.size === rows.length}
            onChange={() =>
              updateSelection(selected.size === rows.length ? new Set() : new Set(rows.map(rowId)))
            }
          />
        </span>
      ),
      className: 'kol-table-cell-text w-14',
      render: (row) => {
        const i = rows.indexOf(row)
        const id = rowId(row, i)
        return (
          <span className="inline-flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {onReorder && (
              <button
                type="button"
                aria-label={reorderLabel(i + 1)}
                className="inline-flex w-4 cursor-grab touch-none justify-center border-0 bg-transparent p-0 text-oq-48 hover:text-emphasis"
                onPointerDown={(e) => startDrag(e, i)}
              >
                <IconLoader name="drag-handle" size={16} />
              </button>
            )}
            <ToggleCheckbox
              checked={selected.has(id)}
              onChange={() => {
                const next = new Set(selected)
                next.has(id) ? next.delete(id) : next.add(id)
                updateSelection(next)
              }}
            />
          </span>
        )
      },
    }]
    return [...prefix, ...resolved]
  }, [columns, rows, selected, onReorder, drag]) // eslint-disable-line react-hooks/exhaustive-deps

  const record = value ?? active
  const hasToolbar = onAdd || onSortToggle || onFilterToggle || onQueryChange

  return (
    <div ref={wrapRef} className={`flex flex-col min-w-0 ${className}`}>
      {hasToolbar && (
        <div className="flex items-center gap-2 pb-3">
          {onAdd && <ToolbarIcon name="plus" label="Add" onClick={onAdd} />}
          {onSortToggle && <ToolbarIcon name="arrows-vertical" label="Sort" active={sortActive} onClick={onSortToggle} />}
          {onFilterToggle && <ToolbarIcon name="filter-lines" label="Filter" active={filterActive} onClick={onFilterToggle} />}
          {onQueryChange && (searchOpen || query ? (
            <SearchInput
              autoFocus
              size="sm"
              className="w-56"
              value={query ?? ''}
              onChange={(e) => onQueryChange(e?.target ? e.target.value : e)}
              placeholder={searchPlaceholder}
              onClear={() => { onQueryChange(''); setSearchOpen(false) }}
              onBlur={() => { if (!query) setSearchOpen(false) }}
            />
          ) : (
            <ToolbarIcon name="search" label="Search" onClick={() => setSearchOpen(true)} />
          ))}
          {onOverflow && (
            <ToolbarIcon name="more" label="More" triggerClassName="ml-auto" onClick={() => onOverflow(null)} />
          )}
        </div>
      )}

      <Table
        columns={builtColumns}
        rows={rows}
        width="column"
        compact
        onOpen={onChange ? undefined : openRecord}
        rowClassName={(row, i) =>
          `group align-middle${drag && i === drag.from ? ' opacity-40' : ''}${
            drag && i === drag.over && drag.over !== drag.from ? ' bg-ui-field' : ''
          }`
        }
      />

      {drag &&
        createPortal(
          <div className="kol-tooltip fixed" style={{ left: drag.x + 12, top: drag.y + 12 }}>
            {reorderLabel(drag.from + 1)}
          </div>,
          document.body,
        )}

      <Rail
        open={!!active}
        onClose={() => setActive(null)}
        side="right"
        width={panelW ? `${panelW}px` : '50vw'}
        closeSide="start"
        backdrop={false}
        header={
          <div className="flex items-center justify-end gap-2 min-w-0">
            {onOverflow && (
              <ToolbarIcon name="more" label="More" onClick={() => onOverflow(record)} />
            )}
            {onPreview && (
              <ToolbarIcon name="play-solid" label="Preview" onClick={() => onPreview(record)} />
            )}
            {saveState != null && <span className="kol-helper-10 text-meta truncate leading-normal">{saveState}</span>}
            {onPublish && (
              <Button tone="accent" size="sm" onClick={() => onPublish(record)}>
                {publishLabel}
              </Button>
            )}
          </div>
        }
      >
        {record && (
          <div className="flex flex-col border-t border-ui-line">
            {fields.map((f) => (
              <FieldRow
                key={f.key}
                label={f.label}
                type={f.type}
                options={f.options}
                placeholder={f.placeholder}
                hint={typeof f.hint === 'function' ? f.hint(record) : f.hint}
                value={record[f.key]}
                onChange={onChange ? (next) => onChange(f.key, next) : undefined}
                onPick={
                  (f.type === 'media' || f.type === 'file') && mediaClient ? () => setPicker(f) : undefined
                }
                disabled={f.disabled}
              />
            ))}
          </div>
        )}
      </Rail>

      {picker && mediaClient && (
        <MediaLibrary
          variant="modal"
          open
          client={mediaClient}
          accept={picker.accept ?? 'all'}
          onClose={() => setPicker(null)}
          onSelect={(asset) => {
            onChange?.(picker.key, asset)
            setPicker(null)
          }}
        />
      )}
    </div>
  )
}
