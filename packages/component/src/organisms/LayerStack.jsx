import { useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import { MenuFlyout } from '../molecules/MenuItem.jsx'
import { MenuList } from '../molecules/MenuList.jsx'
import { useOneMenu } from '../molecules/Menu.jsx'
import { usePopover, PopoverPanel, Tooltip } from '../utilities/Popover.jsx'
import LayerRow from '../molecules/LayerRow.jsx'
import Tree from '../molecules/Tree.jsx'
import { rowLabelForLayer, findLayerDeep } from '../hooks/layerTree.js'

const DEFAULT_TYPE_ICONS = {
  background: 'square',
  pattern:    'ptrn-dot',
  photo:      'image',
  shape:      'rectangle',
  text:       'type',
  group:      'square-dashed',
  bool:       'layers',
  loop:       'refresh',
  misc:       'refresh',
  kinetic:    'type',
}
const defaultIconFor = (type) => DEFAULT_TYPE_ICONS[type] ?? 'rectangle'

export const BLEND_MODES = [
  { value: 'normal',     label: 'Normal' },
  { value: 'multiply',   label: 'Multiply' },
  { value: 'screen',     label: 'Screen' },
  { value: 'overlay',    label: 'Overlay' },
  { value: 'soft-light', label: 'Soft light' },
  { value: 'difference', label: 'Difference' },
]

const branches = (list, out = []) => {
  for (const l of list) if (l.children) { out.push(l.id); branches(l.children, out) }
  return out
}
const topFirst = (list) => [...list].reverse().map((l) => (l.children ? { ...l, children: topFirst(l.children) } : l))
const parents = (list, parent = null, out = {}) => {
  for (const l of list) { out[l.id] = parent; if (l.children) parents(l.children, l.id, out) }
  return out
}

/**
 * LayerStack: The layers of a canvas as a tree. Add, pick, hide, lock, rename, group, and drag to reorder.
 *
 * The top row is the top layer. Drag a row to move it, also into or out of a group; double click a name to rename it.
 * Shift and click adds to the selection, and with two or more picked a Group button shows under the list. Its rows are
 * LayerRow, drawn by Tree.
 *
 * @param {Array} layers  the tree, bottom layer first: `[{ id, type, name, visible, locked, children }]`
 * @param {string[]} selectedIds  the picked ids; may hold `canvasId`
 * @param {string} [canvasId='canvas']  the id of the Canvas row at the top
 * @param {Function} onSelect  `(id) => void`, a row pressed
 * @param {Function} onToggleSelect  `(id) => void`, a row pressed with Shift
 * @param {Function} onSelectCanvas  `() => void`, the Canvas row pressed
 * @param {Function} onToggleVisible  `(id) => void`, the eye
 * @param {Function} onToggleLocked  `(id) => void`, the lock
 * @param {Function} onRename  `(id, name) => void`; `null` clears the name
 * @param {Function} onReorder  `(id, parentId, index) => void`, a row dropped; `index` is counted without the moved row
 * @param {Function} [onGroup]  `(ids) => void`, the Group button; unset, no button
 * @param {Array} [types]  the add button's menu, `[{ id, label, icon }]`; unset, no add button
 * @param {Object} [nested]  one type in that menu that opens its kinds beside it, `{ typeId, kinds: [{ id, label, icon, extras }] }`
 * @param {Function} [onAdd]  `(typeId, extras) => void`, a type picked from the add menu
 * @param {Function} [labelFor]  `(layer) => string`, a row's name when it has none
 * @param {Function} [iconFor]  `(type) => string`, a type's icon
 * @param {ElementType} [iconComponent]  your own icon for the add menu and the Group button
 * @param {string[]} [containerTypes]  the types that hold children; group and bool
 * @param {string} [className]  on the list
 */
export default function LayerStack({
  layers = [],
  selectedIds = [],
  canvasId = 'canvas',
  onSelect,
  onToggleSelect,
  onSelectCanvas,
  onToggleVisible,
  onToggleLocked,
  onRename,
  onReorder,
  onGroup,
  types,
  nested,
  onAdd,
  labelFor = rowLabelForLayer,
  iconFor = defaultIconFor,
  iconComponent: IconC = IconLoader,
  containerTypes = ['group', 'bool'],
  className = '',
}) {
  const isContainer = (l) => containerTypes.includes(l.type)
  const layerSelectedIds    = selectedIds.filter((id) => id !== canvasId)
  const layerSelectionCount = layerSelectedIds.length

  const [draggedId, setDraggedId]       = useState(null)
  const [dropTargetId, setDropTargetId] = useState(null)
  const [dropPosition, setDropPosition] = useState(null)
  const [shut, setShut] = useState(() => new Set())

  const shape = (list) => list.map((l) => (isContainer(l) ? { ...l, children: shape(l.children ?? []) } : { ...l, children: undefined }))
  const items = [{ id: canvasId, canvas: true, children: topFirst(shape(layers)) }]
  const parentOf = parents(layers)
  const lit = (id) => id === canvasId || id == null ? selectedIds.includes(canvasId) : selectedIds.includes(id) || lit(parentOf[id])
  const all = branches(items)
  const open = all.filter((id) => !shut.has(id))

  const onDragStart = (e, id) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', id)
    setDraggedId(id)
  }
  const isIntoOwnSubtree = (targetParentId) => {
    if (!draggedId || targetParentId == null) return false
    const dragged = findLayerDeep(layers, draggedId)
    return dragged != null && findLayerDeep([dragged], targetParentId) != null
  }
  const onDragOver = (e, targetId, targetParentId = null) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (!draggedId || draggedId === targetId || isIntoOwnSubtree(targetParentId)) {
      setDropTargetId(null)
      setDropPosition(null)
      return
    }
    const rect = e.currentTarget.getBoundingClientRect()
    setDropTargetId(targetId)
    setDropPosition((e.clientY - rect.top) < rect.height / 2 ? 'above' : 'below')
  }
  const clearDrag = () => {
    setDraggedId(null)
    setDropTargetId(null)
    setDropPosition(null)
  }
  const onDrop = (e, targetId, targetParentId = null) => {
    e.preventDefault()
    if (!draggedId || draggedId === targetId || isIntoOwnSubtree(targetParentId)) { clearDrag(); return }
    const container = targetParentId ? (findLayerDeep(layers, targetParentId)?.children ?? []) : layers
    const list = container.filter((l) => l.id !== draggedId)
    const targetIndex = list.findIndex((l) => l.id === targetId)
    if (targetIndex < 0) { clearDrag(); return }
    onReorder?.(draggedId, targetParentId, dropPosition === 'above' ? targetIndex + 1 : targetIndex)
    clearDrag()
  }

  const renderRow = (item, row) => {
    if (item.canvas) {
      return <LayerRow icon="maximize" name="Canvas" depth={0} expanded={row.expanded} onToggle={row.onToggle} selected={selectedIds.includes(canvasId)} onClick={() => onSelectCanvas?.()} />
    }
    const parentId = parentOf[item.id] ?? null
    return (
      <LayerRow
        data-layer-id={item.id}
        icon={iconFor(item.type)}
        name={item.name ?? ''}
        placeholder={labelFor({ ...item, name: null })}
        depth={row.depth}
        expanded={row.expanded}
        onToggle={row.onToggle}
        selected={selectedIds.includes(item.id)}
        tinted={lit(parentId)}
        visible={item.visible !== false}
        onToggleVisible={() => onToggleVisible?.(item.id)}
        locked={!!item.locked}
        onToggleLock={() => onToggleLocked?.(item.id)}
        onRename={(name) => onRename?.(item.id, name || null)}
        onClick={(e) => (e.shiftKey ? onToggleSelect?.(item.id) : onSelect?.(item.id))}
        dragging={draggedId === item.id}
        drop={dropTargetId === item.id ? dropPosition : undefined}
        draggable
        onDragStart={(e) => onDragStart(e, item.id)}
        onDragOver={(e) => onDragOver(e, item.id, parentId)}
        onDragLeave={() => setDropTargetId((cur) => (cur === item.id ? null : cur))}
        onDrop={(e) => onDrop(e, item.id, parentId)}
        onDragEnd={clearDrag}
      />
    )
  }

  return (
    <div className={`kol-layer-stack flex min-h-60 flex-col ${className}`.trim()} data-layer-stack="true">
      {types && (
        <div className="flex justify-end px-2 pt-2">
          <AddLayerButton types={types} nested={nested} onAdd={onAdd} iconFor={iconFor} iconComponent={IconC} />
        </div>
      )}
      <Tree items={items} open={open} onOpenChange={(next) => setShut(new Set(all.filter((id) => !next.includes(id))))} renderRow={renderRow} className="gap-2 p-2" />
      {onGroup && layerSelectionCount >= 2 && (
        <div className="mt-auto flex h-10 items-center gap-2 px-3">
          <Tooltip label={`Group ${layerSelectionCount} selected layers`}>
          <Button iconComponent={IconC} variant="primary" size="xs" iconLeft="square-dashed" onClick={() => onGroup(layerSelectedIds)}>
            Group {layerSelectionCount}
          </Button>
          </Tooltip>
        </div>
      )}
    </div>
  )
}

/**
 * AddLayerButton: LayerStack's add button: a plus that opens a menu of layer types. Give LayerStack `types` and `onAdd` in its place.
 *
 * @param {Array} types  the menu, `[{ id, label, icon }]`
 * @param {Object} [nested]  one type that opens its kinds beside it, `{ typeId, kinds: [{ id, label, icon, extras }] }`
 * @param {Function} onAdd  `(typeId, extras) => void`
 * @param {Function} [iconFor]  `(typeId) => string`, the icon of a row without one
 * @param {ElementType} [iconComponent]  your own icon
 * @param {number} [menuWidth=180]  the menu's width in px
 */
export function AddLayerButton({
  types = [],
  nested,
  onAdd,
  iconFor = defaultIconFor,
  iconComponent: IconC = IconLoader,
  menuWidth = 180,
}) {
  const [open, setOpen] = useState(false)
  const popover = usePopover({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-start',
    offset: 4,
    role: 'menu',
  })
  useOneMenu(open, () => setOpen(false))
  const pick = (id, extras) => { onAdd?.(id, extras); setOpen(false) }

  return (
    <>
      <span ref={popover.refs.setReference} {...popover.getReferenceProps()} className="inline-flex">
        <Tooltip label="Add layer">
        <Button iconComponent={IconC} variant="ghost" size="xs" iconOnly="plus" aria-label="Add layer" />
        </Tooltip>
      </span>
      <PopoverPanel popover={popover} panel={false} lockScroll className="kol-menu-panel" style={{ width: menuWidth }}>
        {types.map((t) => {
          if (nested && t.id === nested.typeId) {
            return (
              <MenuFlyout key={t.id} iconLeft={<IconC name={t.icon ?? iconFor(t.id)} size={12} />} label={t.label}>
                <MenuList items={nested.kinds.map((k) => ({ key: k.id, rowClass: null, iconLeft: <IconC name={k.icon ?? iconFor(t.id)} size={12} />, label: k.label, onClick: () => pick(t.id, k.extras) }))} />
              </MenuFlyout>
            )
          }
          return (
            <MenuList key={t.id} items={[{ key: t.id, rowClass: null, iconLeft: <IconC name={t.icon ?? iconFor(t.id)} size={12} />, label: t.label, onClick: () => pick(t.id) }]} />
          )
        })}
      </PopoverPanel>
    </>
  )
}
