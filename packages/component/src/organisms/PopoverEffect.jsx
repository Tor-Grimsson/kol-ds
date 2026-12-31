import { useRef, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import Switch from '../atoms/Switch.jsx'
import ColorInputRow from '../molecules/ColorInputRow.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { Menu, MenuTrigger } from '../molecules/Menu.jsx'
import ControlGroup from '../molecules/ControlGroup.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import { PopoverPanel } from '../utilities/Popover.jsx'
import IconGlyph from '../utilities/IconGlyph.jsx'

/**
 * PopoverEffect: An effect's settings beside the rail. an effect's settings beside the rail (from kol-fxr's `ui/PopoverEffect.jsx`, plan-2026-12-08-ds-owns-the-ui
 * 3.2): icon, name and chevron, more and close; then one labelled row per parameter, drawn from its type: range a ControlSlider
 * field, select or segmented a MenuDropdown, toggle a switch, color the colour row, text an Input; a range pair named "… X" and
 * "… Y" shares one row as two Inputs. Generic: it knows no effect.
 *
 *   params    `[{ key, label, type, min, max, step, options, default }]`; values `{ key: value }`; onChange(key, value)
 *   mixed     the keys whose value differs across the layers it was opened on: their field reads Mixed
 *   types, onType   the header's chevron opens a Menu of `types` (Menu groups), the picked row to onType
 *   onName          `() => void`: a press on the name calls it, to open a picker of your own; no menu opens, and `types` is not read
 *   more, onMore    the header's more opens a Menu of `more` rows the same way; without them the header is the icon and name
 *   head, foot      nodes above and after the rows; tabs, tab, onTab: a tab track under `head`
 *   footBleed the foot runs to the panel's sides and its bottom edge, for sections with an inset of their own
 *   width     the panel's, when the rows need more; dot(param): a node after a single row's control
 *   picker    the colour row's picker (ColorInputRow's `picker`)
 */
const opts = (p) => (p.options ?? []).map((o) => (typeof o === 'object' ? o : { value: o, label: String(o) }))
const num = (raw) => { const n = parseFloat(raw); return Number.isFinite(n) ? n : null }
const pairOf = (a, b) => a && b && a.type === 'range' && b.type === 'range' && / X$/.test(a.label) && b.label === a.label.replace(/X$/, 'Y')

function rowsOf(params) {
  const out = []
  for (let i = 0; i < params.length; i++) {
    if (pairOf(params[i], params[i + 1])) { out.push([params[i], params[i + 1]]); i++ } else out.push([params[i]])
  }
  return out
}

function Control({ p, value, onChange, mixed, picker }) {
  const v = value ?? p.default
  const set = (next) => onChange?.(p.key, next)
  if (p.type === 'range') return <ControlGroup aria-label={p.label} value={v} min={p.min} max={p.max} step={p.step} onChange={set} formatValue={mixed ? () => 'Mixed' : undefined} className="flex-1"><ControlSlider /></ControlGroup>
  if (p.type === 'select' || p.type === 'segmented') {
    const o = opts(p)
    return <MenuDropdown fused={false} ariaLabel={p.label} value={v} options={o} onChange={(s) => set(o.find((x) => String(x.value) === s)?.value ?? s)} className="flex-1" />
  }
  if (p.type === 'toggle') return <Switch variant="bare" aria-label={p.label} checked={!!v} onChange={set} />
  if (p.type === 'color') return <ColorInputRow variant="joined" picker={picker} label={p.label} value={mixed ? 'Mixed' : v} onChange={set} />
  return <Input size="xs" aria-label={p.label} defaultValue={mixed ? '' : v ?? ''} placeholder={mixed ? 'Mixed' : undefined} key={mixed ? 'mixed' : v} onBlur={(e) => e.target.value !== v && set(e.target.value)} className="flex-1" />
}

const Half = ({ p, lead, value, onChange, mixed }) => (
  <Input size="xs" key={mixed ? 'mixed' : value} prefix={lead} aria-label={p.label} defaultValue={mixed ? '' : value ?? p.default} placeholder={mixed ? 'Mixed' : undefined} className="flex-1" data-param={p.key}
    onBlur={(e) => { const n = num(e.target.value); if (n == null) e.target.value = mixed ? '' : value ?? p.default; else onChange?.(p.key, Math.min(p.max ?? n, Math.max(p.min ?? n, n))) }}
    onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
)

export default function PopoverEffect({ anchor, open, onClose, name = 'Effect', icon = 'sparkles', params = [], values = {}, mixed = [], onChange, types, onType, onName, more: moreRows, onMore, head, tabs, tab, onTab, foot, footBleed = false, width, dot, picker }) {
  const typeRef = useRef(null), moreRef = useRef(null)
  const [menu, setMenu] = useState(null)
  const canType = !onName && !!(types && onType), canMore = !!(moreRows && onMore)
  const type = (
    <span ref={typeRef} className="inline-flex min-w-0">
      <MenuTrigger open={menu === 'type'} icon={icon} chevron onClick={onName ? () => onName() : () => setMenu(menu === 'type' ? null : 'type')} aria-haspopup={onName ? 'dialog' : 'menu'} aria-expanded={onName ? undefined : menu === 'type'} aria-label={`${name}, change effect`}>{name}</MenuTrigger>
    </span>
  )
  const more = <span ref={moreRef} className="inline-flex"><Button iconOnly="more" aria-label="More" aria-expanded={menu === 'more'} onClick={() => setMenu(menu === 'more' ? null : 'more')} disabled={!canMore} /></span>
  return (
    <PopoverPanel
      anchor={anchor}
      open={open}
      onClose={onClose}
      aria-label={name}
      leading={<span className="mr-auto inline-flex min-w-0">{canType || onName ? type : (
        <span className="kol-ui-section flex h-(--kol-ctl) min-w-0 items-center gap-2 text-surface-on-primary">
          <IconGlyph name={icon} className="text-oq-64" />
          <span className="min-w-0 truncate">{name}</span>
        </span>
      )}</span>}
      actions={canMore ? more : null}
      width={width}
    >
      <div className="flex flex-col gap-2 px-4 pb-4" data-effect-params={params.length}>
        {head}
        {tabs && <TabsRow variant="track" fill className="w-full" tabs={tabs} value={tab} onChange={onTab} />}
        {rowsOf(params).map(([a, b]) => (
          <LabeledControl horizontal key={a.key} label={b ? a.label.replace(/ X$/, '') : a.label}>
            {b
              ? <><Half p={a} lead="X" value={values[a.key]} mixed={mixed.includes(a.key)} onChange={onChange} /><Half p={b} lead="Y" value={values[b.key]} mixed={mixed.includes(b.key)} onChange={onChange} /></>
              : <div className="flex min-w-0 flex-1 items-center" data-param={a.key}><Control p={a} value={values[a.key]} mixed={mixed.includes(a.key)} onChange={onChange} picker={picker} />{dot?.(a)}</div>}
          </LabeledControl>
        ))}
        {foot && footBleed ? <div className="-mx-4 -mb-4">{foot}</div> : foot}
      </div>
      {canType && <Menu aria-label="Change effect" anchor={typeRef} open={menu === 'type'} onClose={() => setMenu(null)} groups={types} onSelect={onType} />}
      {canMore && <Menu aria-label="More" anchor={moreRef} open={menu === 'more'} onClose={() => setMenu(null)} groups={moreRows} onSelect={onMore} />}
    </PopoverPanel>
  )
}
