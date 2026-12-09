import { useEffect, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import Dropdown from '../molecules/Dropdown.jsx'
import FieldPair from '../molecules/FieldPair.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'

/* taxonomy-ok: organism — composes PopoverPanel, OptionRow, Input, Dropdown, FieldPair and ColorInputRow */
/**
 * PopoverStyles — the style picker beside a rail, from kol-fxr's `editor/shell/properties/Styles.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.12): Figma's style picker. The file's color styles (a swatch and the name) or text
 * styles ("Ag" in the style's font, the name, its size and line height), the one in use checked; a press applies it,
 * the plus saves the section's current value as a new style, a row's edit button opens it here (its name, its value,
 * Delete style). It holds no style: every change is the host's (kol-fxr writes its file's styles).
 *
 * @param {string}   kind  'color' | 'text'
 * @param {Object[]} styles  color: { id, name, color, shown (the colour as drawn), opacity }; text: { id, name,
 *                   value { family, size, weight, lineHeight, tracking }, font (the "Ag" style) }
 * @param {string}   [current]  the id of the style in use (checked)
 * @param {Function} onApply  (style) a row pressed; the popover closes
 * @param {Function} [onCreate]  () saves the section's value as a new style and returns its id (absent: no plus)
 * @param {string}   [editId]  opens on that style's settings
 * @param {Function} onChange  (id, patch) a style's edit: { name }, { color }, { opacity } (0 to 1) or { value }
 * @param {Function} onDelete  (id)
 * @param {Object[]} [families]  the text style's font list, Dropdown options
 * @param {Function} [picker]  the colour picker the style's ColorInputRow opens
 */
const swatch = (s) => <span aria-hidden className="size-4 shrink-0 rounded-xs ring-1 ring-ui-line" style={{ background: s.shown ?? s.color, opacity: s.opacity ?? 1 }} />
const textMeta = (v) => `${Math.round(v.size ?? 0)}/${Math.round((v.lineHeight ?? 1) * 100)}%`
const num = (raw) => { const n = parseFloat(raw); return Number.isFinite(n) ? n : null }

/* a number cell: its value with the unit written onto it; Enter or leaving commits, text that is not a number is dropped */
function Field({ value, onCommit, lead, icon, trailing, ...rest }) {
  const glued = trailing && value !== '' && value != null
  return <Input variant="kolbox" prefix={lead} iconLeft={icon} {...(glued ? {} : trailing ? { suffix: trailing } : {})}
    value={glued ? `${value}${trailing}` : value} onCommit={(text) => { const n = num(text); if (n != null) onCommit?.(n) }} className="w-full" hug {...rest} />
}

/* one style row: the press applies (the one in use selected), the edit button opens it */
function StyleRow({ kind, style, on, onApply, onEdit }) {
  return (
    <div className="flex items-center gap-1 pr-2" data-style-row={style.name}>
      <OptionRow as="button" size="xs" onClick={onApply} aria-pressed={on} selected={on} className="min-w-0 flex-1"
        leading={kind === 'text'
          ? <span className="w-4 shrink-0 text-center" style={style.font}>Ag</span>
          : swatch(style)}
        label={style.name} hint={kind === 'text' ? textMeta(style.value) : undefined} />
      <Button variant="kolbox" iconOnly="sliders-rows" aria-label={`Edit ${style.name}`} onClick={onEdit} className="size-4! rounded-xs" />
    </div>
  )
}

/* a style's own settings: its name, its value, Delete style */
function StyleEdit({ kind, style, families, picker, onChange, onDelete, onBack }) {
  const v = style.value ?? {}
  const setText = (patch) => onChange(style.id, { value: { ...v, ...patch } })
  return (
    <div className="flex flex-col gap-2 px-4 pb-4" data-style-edit={style.name}>
      <Input variant="kolbox" aria-label="Style name" value={style.name} className="w-full" onCommit={(t) => { const n = String(t).trim(); if (n) onChange(style.id, { name: n }) }} />
      {kind === 'color' && (
        <ColorInputRow variant="kolbox" picker={picker} label="Style color"
          value={style.shown ?? style.color} resolved={style.shown}
          onChange={(c) => onChange(style.id, { color: c })}
          opacity={(style.opacity ?? 1) * 100} onOpacity={(n) => onChange(style.id, { opacity: n / 100 })} />
      )}
      {kind === 'text' && (
        <>
          <Dropdown variant="kolbox" ariaLabel="Style font" className="w-full" value={v.family} options={families} onChange={(id) => setText({ family: id })} />
          <FieldPair variant="kolbox"
            first={<Field aria-label="Style size" lead="S" value={Math.round(v.size ?? 0)} onCommit={(n) => setText({ size: Math.max(1, Math.round(n)) })} />}
            second={<Field aria-label="Style weight" lead="W" value={Math.round(v.weight ?? 400)} onCommit={(n) => setText({ weight: Math.round(n) })} />} />
          <FieldPair variant="kolbox"
            first={<Field aria-label="Style line height" icon="line-height" trailing="%" value={Math.round((v.lineHeight ?? 1) * 100)} onCommit={(n) => setText({ lineHeight: Math.round(n) / 100 })} />}
            second={<Field aria-label="Style letter spacing" icon="letter-spacing" trailing="%" value={Math.round((v.tracking ?? 0) * 1000) / 10} onCommit={(n) => setText({ tracking: Math.round(n / 100 / 0.005) * 0.005 })} />} />
        </>
      )}
      <span className="flex items-center justify-between gap-2">
        <Button variant="kolbox" onClick={onBack}>Done</Button>
        <Button variant="kolbox" onClick={() => { onDelete(style.id); onBack() }}>Delete style</Button>
      </span>
    </div>
  )
}

export default function PopoverStyles({ kind, anchor, open, onClose, styles = [], current = null, onApply, onCreate, editId = null, onChange, onDelete, families, picker }) {
  const [editing, setEditing] = useState(null)
  useEffect(() => { if (open) setEditing(editId) }, [open, editId])
  const edited = styles.find((s) => s.id === editing)
  const close = () => { setEditing(null); onClose() }
  return (
    <PopoverPanel variant="kolbox" anchor={anchor} open={open} onClose={close} width="var(--spacing-pane, 240px)"
      title={edited ? edited.name : kind === 'text' ? 'Text styles' : 'Color styles'}
      leading={edited ? <Button variant="kolbox" iconOnly="arrow-left" aria-label="Back to styles" onClick={() => setEditing(null)} /> : undefined}
      actions={!edited && onCreate ? <Button variant="kolbox" iconOnly="plus" aria-label="Create style" onClick={() => setEditing(onCreate())} /> : undefined}>
      {edited
        ? <StyleEdit kind={kind} style={edited} families={families} picker={picker} onChange={onChange} onDelete={onDelete} onBack={() => setEditing(null)} />
        : (
          <div className="flex flex-col pb-2" data-styles-list={kind}>
            {styles.length === 0 && <p className="px-4 pb-2 text-[11px] leading-[15px] text-oq-64">No styles in this file. The plus saves this one.</p>}
            {styles.map((s) => (
              <StyleRow key={s.id} kind={kind} style={s} on={s.id === current}
                onApply={() => { onApply(s); close() }} onEdit={() => setEditing(s.id)} />
            ))}
          </div>
        )}
    </PopoverPanel>
  )
}
