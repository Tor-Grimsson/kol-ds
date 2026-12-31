import { useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import ButtonGrip from '../atoms/ButtonGrip.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'
import usePointerSort from '../hooks/usePointerSort.js'
import NavRow from './NavRow.jsx'

/**
 * StepList: A numbered list put in order by hand. One row is open, a row can be taken away, and one more added.
 *
 * Drag a row by its grip, also by touch, or use the arrows. Rows can carry a colour, an eye, a control and buttons.
 *
 * @param {Array} items  the rows, `[{ id, label, swatch, shown, control, actions, below }]`; leave out what a row has not
 * @param {number} [activeIndex]  the open row
 * @param {'grab'|'arrows'} [reorder='grab']  `grab` is a grip to drag, `arrows` two buttons that move a row one place
 * @param {boolean} [readOnly=false]  no grip, arrows, remove or add
 * @param {'xs'|'sm'|'md'|'lg'} [size='xs']  the size of the buttons
 * @param {Function} onSelect  `(index) => void`, a row pressed
 * @param {Function} [onRemove]  `(index) => void`, its remove button
 * @param {Function} [onMove]  `(from, to) => void`, after a drop or an arrow
 * @param {Function} [onToggleShown]  `(index) => void`, a row's eye
 * @param {Function} [onAdd]  `() => void`, the add row
 * @param {ReactNode} [addLabel='Add a step']  the add row's words
 * @param {'rail'|'labs'} [variant]  `rail` is a rail's steps, the whole row dragged and Alt with the arrows, its words under the section's name on a phone too; `labs` a grip, a colour, buttons and an eye per row
 * @param {string} [className]  on the list
 */
export default function StepList({
  items = [],
  activeIndex = null,
  reorder = 'grab',
  readOnly = false,
  size = 'xs',
  onSelect,
  onRemove,
  onMove,
  onToggleShown,
  onAdd,
  addLabel = 'Add a step',
  className = '',
  variant,
}) {
  const listRef = useRef(null)
  const { drag, startDrag } = usePointerSort(readOnly ? null : onMove)
  const grab = !readOnly && reorder === 'grab' && !!onMove
  const arrows = !readOnly && reorder === 'arrows' && !!onMove
  const rows = () => listRef.current?.querySelectorAll('.kol-step-list-item')
  if (variant === 'rail') return <StepListKolbox items={items} activeIndex={activeIndex} onSelect={onSelect} onRemove={onRemove} onMove={onMove} />
  if (variant === 'labs') return <StepListLabs items={items} activeIndex={activeIndex} onSelect={onSelect} onMove={onMove} onToggleShown={onToggleShown} className={className} />

  return (
    <ul ref={listRef} className={`kol-step-list flex flex-col gap-1 ${className}`.trim()}>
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
            {mark && <span aria-hidden="true" className={`absolute left-2 right-2 h-px ${mark}`} style={{ background: 'var(--kol-accent-primary)' }} />}
            {grab && (
              <ButtonGrip label={`Reorder step ${i + 1}`} onPointerDown={(e) => startDrag(e, i, rows())}
                onMove={(d) => { const to = i + d; if (to >= 0 && to < items.length) onMove(i, to) }} />
            )}
            {arrows && (
              <span className="flex shrink-0 items-center">
                <Button variant="ghost" iconOnly="chevron-up" size={size} aria-label={`Move step ${i + 1} up`} disabled={i === 0} onClick={(e) => { e.stopPropagation(); onMove(i, i - 1) }} />
                <Button variant="ghost" iconOnly="chevron-down" size={size} aria-label={`Move step ${i + 1} down`} disabled={i === items.length - 1} onClick={(e) => { e.stopPropagation(); onMove(i, i + 1) }} />
              </span>
            )}
            <span className="kol-helper-10 text-meta tabular-nums w-4 shrink-0">{i + 1}</span>
            {it.swatch !== undefined && (
              <span aria-hidden="true" className="size-4 shrink-0 rounded-sm" style={{ background: it.swatch ?? 'var(--kol-oq-08)' }} />
            )}
            {it.shown !== undefined && (
              <Button variant="ghost" iconOnly={it.shown ? 'eye-on' : 'eye-off'} size={size} aria-pressed={it.shown}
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
              <Button key={a.label} variant="ghost" iconOnly={a.icon} size={size} aria-label={a.label}
                aria-hidden={a.hidden || undefined} tabIndex={a.hidden ? -1 : undefined}
                className={a.hidden ? 'invisible pointer-events-none' : undefined}
                onClick={(e) => { e.stopPropagation(); if (!a.hidden) a.onClick?.() }} />
            ))}
            {!readOnly && onRemove && (
              <Button variant="ghost" iconOnly="x" size={size} aria-label={`Remove step ${i + 1}`} onClick={(e) => { e.stopPropagation(); onRemove(i) }} />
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
      className={`relative flex touch-none items-center gap-1 select-none in-data-phone-body:[--kol-rail-row-out:var(--kol-spacing-2)] ${drag?.i === i ? 'z-10 cursor-grabbing' : 'cursor-grab'}`}
      style={drag?.i === i ? { transform: `translateY(${drag.dy}px)` } : undefined}
    >
      <span className="min-w-0 flex-1"><NavRow size="xs" label={`${i + 1} ${it.label}`} selected={activeIndex === i} onClick={() => !swallow.current && onSelect?.(i)} /></span>
      <span data-remove><Button iconOnly="minus" aria-label="Remove step" onClick={() => onRemove?.(i)}/></span>
    </div>
  ))
}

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
              <span className="w-4 shrink-0 font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[10px] leading-[14px] text-oq-64">{i + 1}</span>
              {it.swatch && <span className="size-3 shrink-0 rounded-sm" style={{ background: it.swatch }} />}
              <span className="min-w-0 flex-1 truncate">{it.label}</span>
              {it.actions?.map((a) => (
                <Button key={a.label} iconOnly={a.icon} aria-label={a.label} onClick={(e) => { e.stopPropagation(); a.onClick?.() }}/>
              ))}
              {it.shown !== undefined && onToggleShown && (
                <Button iconOnly={it.shown ? 'eye-on' : 'eye-off'} aria-label={`${it.shown ? 'Hide' : 'Show'} row ${i + 1}`} onClick={(e) => { e.stopPropagation(); onToggleShown(i) }}/>
              )}
            </div>
            {it.below}
          </div>
        )
      })}
    </div>
  )
}
