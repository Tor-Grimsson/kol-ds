import { useState } from 'react'
import SearchInput from './SearchInput.jsx'
import { MenuList } from './MenuList.jsx'
import { PopoverPanel, usePopover } from '../utilities/Popover.jsx'

/**
 * Combobox — A searchable field that filters a list. A searchable value field: type to filter, pick a row. (MetricDashboardUpstream, kol-website 2026-10-31 —
 * metric's filter-value picker, plausible.io's.) Built from the parts, never a fork of them: the field is `SearchInput`
 * (outline, sm) and the list is `Dropdown`'s own panel (`kol-dd-panel` · `kol-dd-div` · `kol-dd-list`, rows
 * `MenuRow` at Dropdown's sm row), matched to the field's width and hung 1px under it.
 *
 *   <Combobox value={q} onChange={setQ} options={[{ value: '/blog', label: '/blog' }]} placeholder="Select a value" />
 *
 * `value` is the field's text; picking a row hands its `value` to `onChange`. Rows match on label or value, capped at 50.
 * `onCommit(text)` (additive, plan-2026-12-06-media-kolbox 7.6): Enter commits the typed text, and a picked row commits its
 * `value` instead of setting the field; the caller clears the field. Without it, Enter does nothing, as before.
 */

/* the row Dropdown sets at sm (Dropdown.jsx ROW.sm) */
const ROW_SM = 'kol-mono-12 px-2 h-[var(--kol-ctl-sm)]'

export default function Combobox({ value, onChange, onCommit, options = [], placeholder, ariaLabel, className = '', size = 'sm' }) {
  const [open, setOpen] = useState(false)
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
  return (
    <div ref={popover.refs.setReference} className={`kol-combobox relative ${className}`}>
      <SearchInput
        className="w-full"
        variant="outline"
        size={size}
        value={value}
        placeholder={placeholder}
        aria-label={ariaLabel}
        onFocus={() => setOpen(true)}
        onChange={(e) => { onChange(e.target?.value ?? e); setOpen(true) }}
        onClear={() => onChange('')}
        onKeyDown={onCommit ? (e) => { if (e.key === 'Enter' && value.trim()) { e.preventDefault(); onCommit(value); setOpen(false) } } : undefined}
      />
      <PopoverPanel popover={popover} panel={false} focus={false} className="kol-menu-panel kol-menu-panel--fused" style={{ '--kol-dd-max-rows': 8, '--kol-dd-row-h': 'var(--kol-ctl-sm)' }}>
        <div className="kol-dd-div" />
        <div className="kol-dd-list" role="listbox">
          {/* the rows are MenuList's, as every menu's (plan-2026-12-06-media-kolbox 8.2) */}
          <MenuList items={shown.map((o) => ({ key: o.value, label: o.label, hover: false, size: 'sm', rowClass: ROW_SM, onClick: () => { if (onCommit) onCommit(o.value); else onChange(o.value); setOpen(false) } }))} />
          {!shown.length && <div className={`${ROW_SM} flex items-center text-meta`}>No matches</div>}
        </div>
      </PopoverPanel>
    </div>
  )
}
