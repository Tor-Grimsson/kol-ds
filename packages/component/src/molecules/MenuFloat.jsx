import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Header from './Header.jsx'
import ModalHeader from './ModalHeader.jsx'
import { usePopover, PopoverPanel } from '../utilities/Popover.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'

const Level = (globalThis[Symbol.for('@kolkrabbi/kol-shell/FloatMenuLevel')] ??= createContext(null))
const FLOAT_ROW = 'w-full justify-start kol-btn-float'

/* taxonomy-ok: molecule — a column of nav Buttons (moved from kol-shell 2026-11-12 so ButtonSplit's float menu is this one;
 * kol-shell re-exports both names) */

/**
 * MenuFloatRows — The large rows of a floating menu.
 *
 * 44 high, an icon each. The card around them is `.kol-more-sheet`, or the caller's.
 *
 * @param {Array} [actions=[]] `[{ label, icon, avatar, onPress, checked, disabled, sub }]`; `sub` opens a level under MenuFloat
 * @param {Array} [items=[]] `[{ path, label, icon }]`, the places to go
 * @param {string} [active] the path that is current
 * @param {Function} [onPick] `(row)` after the row's own press
 * @param {boolean} [itemsFirst=false] the places above the actions
 * @param {ElementType} [iconComponent] draws the icons in place of IconLoader
 */
export default function MenuFloatRows({ actions = [], items = [], active, onPick, itemsFirst = false, iconComponent }) {
  const rowCls = 'w-full justify-start h-11 gap-3'
  const level = useContext(Level)
  const glyph = 22
  const Glyph = iconComponent ?? IconLoader
  const acts = (
    <>
      {actions.map((a) => {
        const nests = level && a.sub?.length > 0
        if (a.avatar && !nests) return <ModalHeader key={a.label} avatar={a.avatar} title={a.label} onClick={() => { onPick?.(a); a.onPress?.() }} />
        return (
          <Button key={a.label} variant="ghost" size="lg" iconLeft={a.checked === undefined && !nests ? a.icon : undefined} iconSize={glyph} iconComponent={iconComponent} disabled={a.disabled}
            className={rowCls} style={nests ? { gap: 8 } : undefined}
            aria-haspopup={nests ? 'menu' : undefined} aria-expanded={nests ? level.isOpen(a) : undefined}
            onClick={(e) => { if (nests) { level.open(a, e.currentTarget); return } onPick?.(a); a.onPress?.() }}>
            {a.checked !== undefined && (
              <span className="inline-flex items-center justify-center shrink-0" style={{ width: 22, height: 22 }}>{a.checked && <IconLoader name="check" size={22} />}</span>
            )}
            {nests ? <>{a.icon && <Glyph name={a.icon} size={glyph} />}<span className="flex-1 text-left">{a.label}</span><IconLoader name="chevron-right" size={glyph} className="shrink-0 text-oq-48" /></> : a.label}
          </Button>
        )
      })}
    </>
  )
  const dests = (
    <>
      {items.map((i) => (
        <Button
          key={i.path ?? i.id ?? i.label}
          variant="ghost"
          size="lg"
          iconLeft={i.icon}
          iconSize={glyph}
          iconComponent={iconComponent}
          aria-current={i.path != null && i.path === active ? 'page' : undefined}
          className={rowCls}
          onClick={() => onPick?.(i)}
        >
          {i.label}
        </Button>
      ))}
    </>
  )
  return itemsFirst ? <>{dests}{acts}</> : <>{acts}{dests}</>
}

const rowKey = (r) => r.id ?? r.path ?? r.label

/**
 * MenuFloat — A floating menu whose rows open more levels.
 *
 * Wraps MenuFloatRows. A row with `sub` opens the next level, to any depth: beside its row, or in place of the rows
 * under a back row. Keys: the arrows move, ArrowRight or Enter opens a level, ArrowLeft goes back.
 *
 * @param {boolean} [beside=false] levels open beside their row, else in place of the rows
 * @param {string} [cardClass] the card of a level that opens beside
 * @param {Function} [onLeaf] `(row)` when a row with no level is picked; close the menu here
 * @param {ReactNode} [title] a header over the rows
 * @param {ReactNode} [titleActions] buttons in that header
 */
export function MenuFloat({ beside = false, cardClass = '', onLeaf, title, titleActions, children }) {
  const [trail, setTrail] = useState([])
  const at = (depth) => ({
    open: (row, el) => setTrail((t) => (t[depth] && rowKey(t[depth].row) === rowKey(row) ? t.slice(0, depth) : [...t.slice(0, depth), { row, el }])),
    isOpen: (row) => !!trail[depth] && rowKey(trail[depth].row) === rowKey(row),
  })
  const back = (depth) => { const parent = trail[depth - 1]?.el; setTrail((t) => t.slice(0, depth - 1)); if (beside) parent?.focus({ preventScroll: true }) }
  const keys = (depth) => (e) => {
    const rows = [...e.currentTarget.querySelectorAll('button')]
    const i = rows.indexOf(document.activeElement)
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length]?.focus()
    else if (e.key === 'ArrowRight' && e.target.getAttribute?.('aria-haspopup')) { if (e.target.getAttribute('aria-expanded') !== 'true') e.target.click() }
    else if (e.key === 'ArrowLeft' && depth > 0) back(depth)
    else return
    e.preventDefault()
    e.stopPropagation()
  }
  const level = (depth, rows, lead) => (
    <Level.Provider value={at(depth)}>
      <LevelRows key={`${depth}:${rowKey(trail[depth - 1].row)}`} onKeyDown={keys(depth)}>
        {lead}
        <MenuFloatRows actions={rows} onPick={onLeaf} />
      </LevelRows>
    </Level.Provider>
  )

  const head = title != null && title !== false && (
    <Header variant="property" title={title} end={titleActions} className={`pl-3 ${titleActions ? 'pr-1' : 'pr-3'} pt-1 pb-2`} />
  )
  if (!beside && trail.length) {
    const d = trail.length
    return <>{head}{level(d, trail[d - 1].row.sub, (
      <Button variant="ghost" size="lg" iconLeft="chevron-left" iconSize="var(--kol-app-ic)" className={FLOAT_ROW} onClick={() => back(d)}>{trail[d - 1].row.label}</Button>
    ))}</>
  }
  return (
    <Level.Provider value={at(0)}>
      {head}
      <div className="contents" onKeyDown={keys(0)}>{children}</div>
      {beside && trail.map((s, i) => (
        <Beside key={i} anchor={s.el} cardClass={cardClass}>{level(i + 1, s.row.sub)}</Beside>
      ))}
    </Level.Provider>
  )
}

function LevelRows({ onKeyDown, children }) {
  const ref = useRef(null)
  useEffect(() => { ref.current?.querySelector('button')?.focus({ preventScroll: true }) }, [])
  return <div ref={ref} className="contents" onKeyDown={onKeyDown}>{children}</div>
}

function Beside({ anchor, cardClass, children }) {
  const pop = usePopover({ open: true, placement: 'right-end', offset: { mainAxis: 18, crossAxis: 6 }, click: false, dismiss: false, role: 'menu', referenceElement: anchor })
  return <PopoverPanel popover={pop} panel={false} focus={false} className={`kol-float-level ${cardClass}`} style={{ minWidth: 220, maxWidth: 'calc(100vw - 24px)' }}>{children}</PopoverPanel>
}
