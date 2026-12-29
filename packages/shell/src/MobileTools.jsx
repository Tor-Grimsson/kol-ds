import { useRef, useState } from 'react'
import { Menu, ToggleGroup } from '@kolkrabbi/kol-component'

/* taxonomy-ok: organism, a mobile screen's joined tools with the menus they open */

/**
 * MobileTools: A screen's tools on mobile, joined in one round bar. Each is an icon, a word or both. One can open a menu.
 *
 * @param {Array}  tools        `[{ icon, label, text?, onPress, pressed?, disabled?, menu? }]`: `label` is its accessible name, `text` stands beside the icon, `menu` is groups of `{ label, icon?, run }`
 * @param {string} [ariaLabel='Tools']
 * @param {string} [className]
 */
export default function MobileTools({ tools = [], ariaLabel = 'Tools', className = '' }) {
  const at = useRef(null)
  const [open, setOpen] = useState(null)
  const on = tools.filter((t) => t.pressed || t.label === open).map((t) => t.label)
  const press = (next) => {
    const t = tools.find((x) => next.includes(x.label) !== on.includes(x.label))
    if (!t) return
    if (t.menu) { setOpen((o) => (o === t.label ? null : t.label)); return }
    setOpen(null)
    t.onPress?.()
  }
  const menu = tools.find((t) => t.label === open)?.menu
  const anchor = () => at.current?.querySelectorAll('button')[tools.findIndex((t) => t.label === open)]
  return (
    <span ref={at} className={`inline-flex shrink-0 ${className}`.trim()} data-mobile-tools>
      <ToggleGroup variant="multiple" ariaLabel={ariaLabel} value={on} onChange={press}
        options={tools.map((t) => ({ value: t.label, icon: t.icon, label: t.text, ariaLabel: t.label, disabled: t.disabled }))} />
      {menu && <Menu key={open} aria-label={open} anchor={anchor()} open placement="bottom-end" size="lg" onClose={() => setOpen(null)} onSelect={(row) => row.run?.()} groups={menu} />}
    </span>
  )
}
