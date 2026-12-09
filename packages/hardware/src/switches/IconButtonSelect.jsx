import IconButton from './IconButton.jsx'

/* ONE PICK FROM A GRID OF PANEL KEYS, from kol-fxr's `src/monitor/modules/parametric/IconSelect.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4), unchanged: a mode or type picked by its icon. */

/**
 * IconButtonSelect — A grid of icon-only panel keys; the picked one is lit.
 *
 * @param {string}   value           the picked item's value
 * @param {Function} onChange        (value)
 * @param {Array<{value:string, icon:string, label?:string}>} items  each key; `label` is its tooltip (default the value)
 * @param {number}   columns         (default 2)
 * @param {ElementType} iconComponent  icon renderer seam, handed to each `IconButton`
 */
export default function IconButtonSelect({ value, onChange, items, columns = 2, iconComponent }) {
  return (
    <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {items.map((item) => (
        <IconButton
          key={item.value}
          icon={item.icon}
          title={item.label || item.value}
          active={value === item.value}
          onClick={() => onChange(item.value)}
          iconComponent={iconComponent}
        />
      ))}
    </div>
  )
}
