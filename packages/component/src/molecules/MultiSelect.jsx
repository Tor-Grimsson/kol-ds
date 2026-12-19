import { IconLoader } from '@kolkrabbi/kol-icons'
import { MenuList } from './MenuList.jsx'
import { Menu } from './Menu.jsx'
import { indicatorSize } from '../hooks/glyphLadders.js'

/**
 * MultiSelect — Several settings in one dropdown.
 *
 * Closed, the trigger reads every setting's value. Open, each setting is a column under its name, and the list stays
 * open while you pick across them.
 *
 * @param {Array} [groups=[]] `[{ id, label, options: [{ value, label }] }]`, one column each
 * @param {Object} [value={}] `{ [id]: value }`
 * @param {Function} [onChange] `(id, value)` when a row is picked
 * @param {ReactNode} [label] the trigger's text; unset, every value, joined
 * @param {'xs'|'sm'|'md'|'lg'} [size=xs] the trigger, the rows and the headings
 * @param {'start'|'end'} [align=start] which edge the list keeps with the trigger
 * @param {boolean} [defaultOpen=false] opens on mount
 * @param {string} [className] on the root
 */
const ROW = { xs: 'kol-control-xs px-2 h-[var(--kol-ctl-xs)]', sm: 'kol-control-sm px-2 h-[var(--kol-ctl-sm)]', md: 'kol-control-md px-3 h-[var(--kol-ctl-md)]', lg: 'kol-control-lg px-4 h-[var(--kol-ctl-lg)]' }

export default function MultiSelect({ groups = [], value = {}, onChange, label, size = 'xs', align = 'start', defaultOpen = false, className = '' }) {
  const labelOf = (g) => g.options.find((o) => o.value === value[g.id])?.label ?? value[g.id]
  return (
    <Menu
      align={align}
      size={size}
      role="dialog"
      defaultOpen={defaultOpen}
      closeOnSelect={false}
      rootClassName={`relative inline-flex align-top ${className}`.trim()}
      trigger={({ open, props }) => (
        <button
          {...props}
          type="button"
          className={`kol-btn kol-btn-${size} kol-dd-trigger`}
          aria-haspopup="dialog"
          aria-expanded={open}
          data-state={open ? 'open' : 'closed'}
        >
          <span className="kol-dd-label"><span>{label ?? groups.map(labelOf).filter(Boolean).join(', ')}</span></span>
          <IconLoader name="chevron-down" size={`var(--kol-dd-caret, ${indicatorSize(size)}px)`} className="kol-dd-caret" />
        </button>
      )}
    >
      <div className="flex gap-4">
        {groups.map((g) => (
          <div key={g.id} role="listbox" aria-label={g.label} className="flex min-w-32 flex-col">
            <div className="kol-menu-label flex shrink-0 items-center text-meta">{g.label}</div>
            <MenuList items={g.options.map((o) => ({ key: o.value, hover: false, size, rowClass: ROW[size] ?? ROW.xs,
              onClick: () => onChange?.(g.id, o.value), indicator: o.value === value[g.id] ? 'dot' : undefined, label: o.label ?? o.value }))} />
          </div>
        ))}
      </div>
    </Menu>
  )
}
