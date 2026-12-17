import { useState } from 'react'
import Input from '../atoms/Input.jsx'
import { MenuList } from './MenuList.jsx'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'

/**
 * Combobox — A field that filters a list as you type.
 *
 * The field is `Input`; the list hangs under it at its width. Rows match on label or value, up to 50.
 *
 * @param {string} value the field's text
 * @param {Function} onChange `(text)` as you type, and `(value)` when a row is picked
 * @param {Function} [onCommit] `(text)`: Enter hands over the typed text and a picked row its value, and the field is the caller's to clear
 * @param {Array} [options=[]] `[{ value, label }]`
 * @param {string} [placeholder] the empty field's text
 * @param {string} [ariaLabel] names the field for a screen reader
 * @param {'xs'|'sm'|'md'} [size=xs] the field's height, 24, 28 or 32, and its list's rows and text
 * @param {string} [className] on the root
 */

const ROW_SM = 'kol-mono-12 px-2 h-[var(--kol-ctl-xs)]'

export default function Combobox({ value, onChange, onCommit, options = [], placeholder, ariaLabel, className = '', size = 'xs' }) {
  const [open, setOpen] = useState(false)
  const [lit, setLit] = useState(-1)
  const popover = usePopover({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-start',
    offset: -1,
    flip: false,
    matchReferenceWidth: true,
    click: false,
    role: 'listbox',
  })
  const q = value.toLowerCase()
  const shown = options.filter((o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)).slice(0, 50)
  const pick = (o) => { if (onCommit) onCommit(o.value); else onChange(o.value); setOpen(false); setLit(-1) }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      setOpen(true)
      if (!shown.length) return
      const by = e.key === 'ArrowDown' ? 1 : -1
      setLit((i) => (i < 0 ? (by > 0 ? 0 : shown.length - 1) : (i + by + shown.length) % shown.length))
    } else if (e.key === 'Enter') {
      if (open && lit >= 0 && shown[lit]) { e.preventDefault(); pick(shown[lit]) }
      else if (onCommit && value.trim()) { e.preventDefault(); onCommit(value); setOpen(false) }
    } else if (e.key === 'Escape' && open) {
      e.stopPropagation()
      setOpen(false)
      setLit(-1)
    }
  }
  return (
    <div ref={popover.refs.setReference} className={`kol-combobox relative flex ${className}`}>
      <Input
        className="w-full"
        size={size}
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel}
        onFocus={() => setOpen(true)}
        onChange={(e) => { onChange(e.target?.value ?? e); setOpen(true); setLit(-1) }}
        onClear={() => onChange('')}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
      />
      <PopoverPanel popover={popover} panel={false} focus={false} lockScroll className={`kol-menu-panel kol-menu-panel--fused${size === 'md' || size === 'lg' ? ` kol-menu-panel--${size}` : ''}`} style={{ '--kol-dd-max-rows': 8, '--kol-dd-row-h': 'var(--kol-ctl-xs)' }}>
        <div className="kol-dd-div" />
        <div className="kol-dd-list" role="listbox">
          <MenuList items={shown.map((o, i) => ({ key: o.value, label: o.label, hover: false, highlighted: i === lit, size: 'xs', rowClass: ROW_SM, onClick: () => pick(o) }))} />
          {!shown.length && <div className={`${ROW_SM} flex items-center text-meta`}>No matches</div>}
        </div>
      </PopoverPanel>
    </div>
  )
}
