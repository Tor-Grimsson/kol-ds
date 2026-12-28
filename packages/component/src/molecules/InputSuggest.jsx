import { useState } from 'react'
import Input from '../atoms/Input.jsx'
import { MenuList } from './MenuList.jsx'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'

/**
 * InputSuggest: A field with a list that filters. A field with a list under it that filters as you type. Was `Combobox` until 2026-12-20.
 *
 * The field is `Input`; the list is the Menu's panel at the field's width, under it, or above it when there is no room below. Rows match on label or value, up to 50.
 *
 * @param {string} value the field's text
 * @param {Function} onChange `(text)` as you type, and `(value)` when a row is picked
 * @param {Function} [onCommit] `(text)`: Enter hands over the typed text and a picked row its value, and the field is the caller's to clear
 * @param {Array} [options=[]] `[{ value, label }]`
 * @param {string} [placeholder] the empty field's text
 * @param {string} [ariaLabel] names the field for a screen reader
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the field's height, and its list's rows and text, as MenuDropdown's
 * @param {'tertiary'|'sunken'|'primary'|'secondary'} [ground] the menu's ground, one of four surfaces; unset, the trigger's fill, for its list
 * @param {string} [className] on the root
 */

export default function InputSuggest({ value, onChange, onCommit, options = [], placeholder, ariaLabel, className = '', size = 'xs', ground }) {
  const [open, setOpen] = useState(false)
  const [lit, setLit] = useState(-1)
  const popover = usePopover({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-start',
    offset: -1,
    flip: true,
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
      <PopoverPanel popover={popover} panel={false} focus={false} lockScroll floatingProps={{ 'data-side': popover.placement?.split('-')[0] }} className={`kol-menu-panel kol-menu-panel--fused${size === 'xs' ? '' : ` kol-menu-panel--${size}`}${ground ? ` kol-menu-panel--${ground}` : ''}`} style={{ '--kol-dd-max-rows': 8, '--kol-dd-row-h': `var(--kol-ctl-${size})` }}>
        <div className="kol-dd-div" />
        <div className="kol-dd-list" role="listbox">
          <MenuList items={shown.map((o, i) => ({ key: o.value, label: o.label, hover: false, highlighted: i === lit, size, onClick: () => pick(o) }))} />
          {!shown.length && <div className="flex h-(--kol-dd-row-h) items-center px-2 text-meta">No matches</div>}
        </div>
      </PopoverPanel>
    </div>
  )
}
