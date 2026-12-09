import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import ButtonGrip from '../atoms/ButtonGrip.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import usePointerSort from '../hooks/usePointerSort.js'
import NavRow from './NavRow.jsx'

/**
 * StepList — A numbered list of slots ordered by hand. the Morph rail's steps in kol-fxr (each row a
 * generator preset, the morph tweening from row 1 to row N), generic enough for any ordered slots —
 * a playlist, a chain of stages (lobby: StepList, kol-fxr 2026-10-09). One row is active, × removes
 * a row, the dashed last row adds one.
 *
 *   <StepList items={steps} activeIndex={i} onSelect={setI} onRemove={remove} onMove={move} onAdd={add} />
 *
 * Reorder is `usePointerSort` — the pointer sort `RecordManager` runs — not the HTML drag the brief
 * named from `LayerStack`: HTML drag does nothing under a finger, and fxr runs on a phone. The
 * `arrows` variant is the keyboard path.
 *
 * ITEMLIST ROWS (lobby ItemList, kol-fxr 2026-10-31 — fxr's Layers sections, Soft forms' forms and Penrose's
 * colour roles, drew one stopgap `LayerRow`). Every key is optional and absent keys draw nothing, so a plain
 * step list is unchanged. A row reads number · swatch · eye · name · control · actions · ×:
 *   `swatch`   a colour chip (null = an empty chip; undefined = none)
 *   `shown`    true / false draws the eye (eye-on / eye-off), pressed calls `onToggleShown(i)`; undefined = none
 *   `control`  a node after the name — an inline control (a slider, a field); the name narrows to make room
 *   `actions`  `[{ icon, label, onClick, hidden }]` quiet icon buttons; a `hidden` one keeps its slot, never shows disabled
 * The whole row selects (a click anywhere off a control); the name is the keyboard stop.
 *
 * @param {{ id: string|number, label: import('react').ReactNode, swatch?: string|null, shown?: boolean, control?: import('react').ReactNode, actions?: { icon: string, label: string, onClick: Function, hidden?: boolean }[] }[]} items  the rows, in order
 * @param {number|null} activeIndex  the highlighted (editing) row
 * @param {'grab'|'arrows'} reorder  `grab`: a ⠿ handle and a pointer drag (touch too) · `arrows`: ↑ ↓ quiet buttons, one slot a press
 * @param {boolean} readOnly  no handle or arrows, no ×, no add row; the body does not open
 * @param {'xs'|'sm'|'md'|'lg'} size  the control step the × and the arrows ride
 * @param {(index: number) => void} onSelect  the body pressed
 * @param {(index: number) => void} onRemove  ×
 * @param {(from: number, to: number) => void} onMove  after a drop or an arrow press
 * @param {(index: number) => void} onToggleShown  a row's eye pressed
 * @param {() => void} onAdd  the dashed row
 * @param {import('react').ReactNode} addLabel  the dashed row's words — the consumer's copy
 * @param {string} className  on the list
 * @param {'kolbox'|'labs'} variant  `kolbox`: the editor rail's steps, from kol-fxr's Morph (`editor/pages/Morph.jsx` StepRows, kol-ds-ui
 *   plan-2026-12-09-fxr-forks-home 3.17): a NavRow per step, "N label", its minus ("Remove step"); the whole row drags
 *   (it follows the pointer and lands on the nearest row) and Alt+Up / Alt+Down moves it. No add row, no grip.
 *   `labs`: kol-fxr labs' lists (`editor/labs/Parts.jsx` StepRow, Soft Forms' forms and Penrose's layers, kol-ds-ui
 *   plan-2026-12-09-fxr-forks-home 3.17), the kolbox kit's row: the grip and its drag (with `onMove`), the number, the
 *   `swatch`, the label, the `actions` (`[{ icon, label, onClick }]`), the eye (`shown`, `onToggleShown`), then the item's
 *   `below` node under the row; the active row takes the field fill. `className` spaces the rows (`gap-2`).
 */
export default function StepList({
  items = [],
  activeIndex = null,
  reorder = 'grab',
  readOnly = false,
  size = 'sm',
  onSelect,
  onRemove,
  onMove,
  onToggleShown,
  onAdd,
  addLabel = 'Add a step',
  className = '',
  accent,
  variant,
}) {
  const listRef = useRef(null)
  const { drag, startDrag } = usePointerSort(readOnly ? null : onMove)
  const grab = !readOnly && reorder === 'grab' && !!onMove
  const arrows = !readOnly && reorder === 'arrows' && !!onMove
  const rows = () => listRef.current?.querySelectorAll('.kol-step-list-item')
  if (variant === 'kolbox') return <StepListKolbox items={items} activeIndex={activeIndex} onSelect={onSelect} onRemove={onRemove} onMove={onMove} />
  if (variant === 'labs') return <StepListLabs items={items} activeIndex={activeIndex} onSelect={onSelect} onMove={onMove} onToggleShown={onToggleShown} className={className} />

  return (
    <ul data-accent={accent === 'secondary' ? accent : undefined} ref={listRef} className={`flex flex-col gap-1 ${className}`.trim()}>
      {items.map((it, i) => {
        const active = i === activeIndex
        const dragging = drag && drag.from === i
        const over = drag && drag.over === i && drag.over !== drag.from
        const mark = over ? (drag.over > drag.from ? 'bottom-0' : 'top-0') : null
        return (
          <li
            key={it.id}
            className={`kol-step-list-item relative flex items-center gap-2 rounded px-2 py-1${readOnly ? '' : ' cursor-pointer'}${active ? ' bg-ui-field' : ''}${dragging ? ' opacity-40' : ''}`}
            onClick={readOnly ? undefined : () => onSelect?.(i)}
          >
            {/* the drop mark: a 1px accent line above or below the row under the pointer */}
            {mark && <span aria-hidden="true" className={`absolute left-2 right-2 h-px ${mark}`} style={{ background: 'var(--kol-accent-primary)' }} />}
            {/* the one grip (ButtonGrip, 2026-12-03): the pointer drag, and ArrowUp / ArrowDown move the row by one */}
            {grab && (
              <ButtonGrip label={`Reorder step ${i + 1}`} onPointerDown={(e) => startDrag(e, i, rows())}
                onMove={(d) => { const to = i + d; if (to >= 0 && to < items.length) onMove(i, to) }} />
            )}
            {arrows && (
              <span className="flex shrink-0 items-center">
                <Button tone="ghost" quiet iconOnly="chevron-up" size={size} aria-label={`Move step ${i + 1} up`} disabled={i === 0} onClick={(e) => { e.stopPropagation(); onMove(i, i - 1) }} />
                <Button tone="ghost" quiet iconOnly="chevron-down" size={size} aria-label={`Move step ${i + 1} down`} disabled={i === items.length - 1} onClick={(e) => { e.stopPropagation(); onMove(i, i + 1) }} />
              </span>
            )}
            <span className="kol-helper-10 text-meta tabular-nums w-4 shrink-0">{i + 1}</span>
            {it.swatch !== undefined && (
              <span aria-hidden="true" className="size-4 shrink-0 rounded-sm" style={{ background: it.swatch ?? 'var(--kol-oq-08)' }} />
            )}
            {it.shown !== undefined && (
              <Button tone="ghost" quiet iconOnly={it.shown ? 'eye-on' : 'eye-off'} size={size} aria-pressed={it.shown}
                aria-label={`${it.shown ? 'Hide' : 'Show'} row ${i + 1}`} onClick={(e) => { e.stopPropagation(); onToggleShown?.(i) }} />
            )}
            <button
              type="button"
              className={`flex min-w-0 items-center border-0 bg-transparent p-0 text-left ${it.control ? 'w-20 shrink-0' : 'flex-1'}`}
              disabled={readOnly}
            >
              <span className="kol-mono-12 text-emphasis truncate">{it.label}</span>
            </button>
            {it.control && <div className="flex-1 min-w-0" onClick={(e) => e.stopPropagation()}>{it.control}</div>}
            {it.actions?.map((a) => (
              <Button key={a.label} tone="ghost" quiet iconOnly={a.icon} size={size} aria-label={a.label}
                aria-hidden={a.hidden || undefined} tabIndex={a.hidden ? -1 : undefined}
                className={a.hidden ? 'invisible pointer-events-none' : undefined}
                onClick={(e) => { e.stopPropagation(); if (!a.hidden) a.onClick?.() }} />
            ))}
            {!readOnly && onRemove && (
              <Button tone="ghost" quiet iconOnly="x" size={size} aria-label={`Remove step ${i + 1}`} onClick={(e) => { e.stopPropagation(); onRemove(i) }} />
            )}
          </li>
        )
      })}
      {!readOnly && onAdd && (
        <li>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded border border-dashed border-ui-line px-2 py-1 text-meta hover:text-body hover:border-ui-line-strong"
            onClick={onAdd}
          >
            <span className="kol-helper-10 tabular-nums w-4 shrink-0">{items.length + 1}</span>
            <IconLoader name="plus" size={12} className="text-oq-48" />
            <span className="kol-mono-12">{addLabel}</span>
          </button>
        </li>
      )}
    </ul>
  )
}

/* variant="kolbox": kol-fxr's Morph StepRows, word for word */
function StepListKolbox({ items, activeIndex, onSelect, onRemove, onMove }) {
  const rows = useRef([])
  const [drag, setDrag] = useState(null)
  const swallow = useRef(false)
  const focusAt = useRef(null)
  useEffect(() => {
    if (focusAt.current == null) return
    rows.current[focusAt.current]?.querySelector('button')?.focus()
    focusAt.current = null
  })
  const down = (i) => (e) => {
    if (e.button !== 0 || e.target.closest('[data-remove]')) return
    const y0 = e.clientY
    const mids = rows.current.slice(0, items.length).map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 })
    let moved = false
    const move = (ev) => {
      if (!moved && Math.abs(ev.clientY - y0) < 4) return
      moved = true
      setDrag({ i, dy: ev.clientY - y0 })
    }
    const up = (ev) => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      setDrag(null)
      if (!moved) return
      swallow.current = true
      setTimeout(() => { swallow.current = false }, 0)
      const y = mids[i] + ev.clientY - y0
      const to = mids.reduce((best, m, k) => (Math.abs(m - y) < Math.abs(mids[best] - y) ? k : best), 0)
      onMove?.(i, to)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  const key = (i) => (e) => {
    if (!e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return
    const to = i + (e.key === 'ArrowUp' ? -1 : 1)
    if (to < 0 || to >= items.length) return
    e.preventDefault()
    focusAt.current = to
    onMove?.(i, to)
  }
  return items.map((it, i) => (
    <div
      key={i}
      ref={(el) => { rows.current[i] = el }}
      data-step-row={i}
      onPointerDown={down(i)}
      onKeyDown={key(i)}
      className={`relative flex touch-none items-center gap-1 select-none ${drag?.i === i ? 'z-10 cursor-grabbing' : 'cursor-grab'}`}
      style={drag?.i === i ? { transform: `translateY(${drag.dy}px)` } : undefined}
    >
      <span className="min-w-0 flex-1"><NavRow size="xs" label={`${i + 1} ${it.label}`} selected={activeIndex === i} onClick={() => !swallow.current && onSelect?.(i)} /></span>
      <span data-remove><Button variant="kolbox" iconOnly="minus" aria-label="Remove step" onClick={() => onRemove?.(i)}/></span>
    </div>
  ))
}

/* variant="labs": kol-fxr labs' StepRow, word for word; one pointer sort for the list, the rows read off the column */
const LABS_LABEL = 'text-[length:var(--kol-kolbox-text)] leading-[var(--kol-kolbox-text-lh)] tracking-[var(--kol-kolbox-text-ls)] font-[var(--kol-kolbox-label-weight,500)]'
function StepListLabs({ items, activeIndex, onSelect, onMove, onToggleShown, className }) {
  const { startDrag } = usePointerSort(onMove)
  return (
    <div className={`flex flex-col ${className}`.trim()}>
      {items.map((it, i) => {
        const selected = activeIndex === i
        return (
          <div key={it.id ?? i} className={`flex flex-col gap-1 rounded-sm ${selected ? 'bg-ui-field' : ''}`} data-step-row={i}>
            <div className={`flex h-(--kol-kolbox-ctl) items-center gap-1 pr-1 ${LABS_LABEL} ${onSelect ? 'cursor-pointer' : ''} ${selected ? 'text-surface-on-primary' : 'text-oq-64 hover:text-surface-on-primary'}`} onClick={onSelect ? () => onSelect(i) : undefined}>
              {onMove && (
                <ButtonGrip label={`Reorder step ${i + 1}`} onMove={(d) => onMove(i, i + d)}
                  onPointerDown={(e) => { const row = e.currentTarget.closest('[data-step-row]'); startDrag(e, i, row.parentElement.querySelectorAll(':scope > [data-step-row]')) }} />
              )}
              <span className="w-4 shrink-0 font-mono text-[10px] leading-[14px] text-oq-64">{i + 1}</span>
              {it.swatch && <span className="size-3 shrink-0 rounded-sm" style={{ background: it.swatch }} />}
              <span className="min-w-0 flex-1 truncate">{it.label}</span>
              {it.actions?.map((a) => (
                <Button key={a.label} variant="kolbox" iconOnly={a.icon} aria-label={a.label} onClick={(e) => { e.stopPropagation(); a.onClick?.() }}/>
              ))}
              {it.shown !== undefined && onToggleShown && (
                <Button variant="kolbox" iconOnly={it.shown ? 'eye-on' : 'eye-off'} aria-label={`${it.shown ? 'Hide' : 'Show'} row ${i + 1}`} onClick={(e) => { e.stopPropagation(); onToggleShown(i) }}/>
              )}
            </div>
            {it.below}
          </div>
        )
      })}
    </div>
  )
}
