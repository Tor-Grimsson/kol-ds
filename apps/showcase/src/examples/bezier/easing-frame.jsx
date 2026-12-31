import { useRef, useState } from 'react'
import { Bezier, Button, Input, MenuDropdown, PopoverPanel, TabsRow, springAt } from '@kolkrabbi/kol-component'

export const title = 'An easing frame'
export const text = 'The curve in a window, with its number under it and a list of presets. `controls={false}` leaves the box alone. The Spring tab is `variant="spring"`: one number, the bounce, and one handle that goes up for more.'
export const height = 480

const INSET = 0.22
const SPAN = 1 - INSET * 2
const PRESETS = [
  { value: 'linear', name: 'Linear', curve: [0, 0, 1, 1] },
  { value: 'in', name: 'Ease in', curve: [0.42, 0, 1, 1] },
  { value: 'out', name: 'Ease out', curve: [0, 0, 0.58, 1] },
  { value: 'in-out', name: 'Ease in and out', curve: [0.42, 0, 0.58, 1] },
  { value: 'back', name: 'Ease out back', curve: [0.45, 1.45, 0.8, 1] },
]
const SPRINGS = [
  { value: 'smooth', name: 'Smooth', bounce: 0 },
  { value: 'gentle', name: 'Gentle', bounce: 0.2 },
  { value: 'bouncy', name: 'Bouncy', bounce: 0.5 },
  { value: 'loose', name: 'Loose', bounce: 0.75 },
]
const KINDS = [{ value: 'curve', label: 'Curve' }, { value: 'spring', label: 'Spring' }]
const round = (v) => Math.round(v * 100) / 100 + 0
const unit = (v) => Math.min(1, Math.max(0, v))
const toPoints = ([x1, y1, x2, y2]) => [
  { x: INSET, y: 1 - INSET, hr: { x: x1 * SPAN, y: -y1 * SPAN } },
  { x: 1 - INSET, y: INSET, hl: { x: (x2 - 1) * SPAN, y: (1 - y2) * SPAN } },
]
const toCurve = ([a, b], [a0, b0]) => {
  const out = a.x === a0.x && a.y === a0.y ? { x: a.x + a.hr.x, y: a.y + a.hr.y } : a
  const into = b.x === b0.x && b.y === b0.y ? { x: b.x + b.hl.x, y: b.y + b.hl.y } : b
  return [out, into].flatMap((p) => [round(unit((p.x - INSET) / SPAN)), round((1 - INSET - p.y) / SPAN)])
}
const parse = (text) => {
  const list = text.replace(/[^\d.,\s-]/g, '').split(/[\s,]+/).filter(Boolean).map(Number)
  return list.length === 4 && list.every(Number.isFinite) ? [unit(list[0]), list[1], unit(list[2]), list[3]] : null
}

const curveD = ([x1, y1, x2, y2]) => `M0 12C${x1 * 12} ${12 - y1 * 12} ${x2 * 12} ${12 - y2 * 12} 12 0`
const springD = (bounce) => Array.from({ length: 25 }, (_, i) => `${i ? 'L' : 'M'}${i / 2} ${(12 - springAt(i / 24, bounce) * 7).toFixed(2)}`).join('')

function Preset({ name, d }) {
  return (
    <span className="inline-flex items-center gap-2 align-middle">
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 overflow-visible">
        <path d={d} fill="none" stroke="currentColor" />
      </svg>
      {name}
    </span>
  )
}

export default function Example() {
  const anchor = useRef(null)
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('curve')
  const [curve, setCurve] = useState([0.42, 0, 1, 1])
  const [bounce, setBounce] = useState(0.5)
  const spring = kind === 'spring'
  const points = toPoints(curve)
  const preset = spring ? SPRINGS.find((p) => p.bounce === bounce) : PRESETS.find((p) => String(p.curve) === String(curve))
  const custom = spring ? { value: 'custom', name: 'Custom spring', bounce } : { value: 'custom', name: 'Custom bezier', curve }
  const options = [...(spring ? SPRINGS : PRESETS), ...(preset ? [] : [custom])].map((p) => ({ value: p.value, label: <Preset name={p.name} d={spring ? springD(p.bounce) : curveD(p.curve)} /> }))
  const pick = (id) => (spring ? setBounce(SPRINGS.find((p) => p.value === id)?.bounce ?? bounce) : setCurve(PRESETS.find((p) => p.value === id)?.curve ?? curve))
  return (
    <>
      <span ref={anchor} className="inline-flex"><Button variant="outline" onClick={() => setOpen(!open)}>{spring ? `spring(${bounce})` : `cubic-bezier(${curve.join(', ')})`}</Button></span>
      <PopoverPanel anchor={anchor} open={open} onClose={() => setOpen(false)} placement="bottom-start" width="240px" aria-label="Easing"
        title={<MenuDropdown variant="outline" className="w-full" ariaLabel="Preset" value={preset?.value ?? 'custom'} onChange={pick} options={options} />}>
        <div className="flex flex-col gap-3 px-4 pt-2 pb-4">
          <TabsRow variant="track" choice fill ariaLabel="Kind" value={kind} onChange={setKind} tabs={KINDS} />
          {spring
            ? <Bezier variant="spring" controls={false} aspect={1} value={bounce} onChange={setBounce} className="[--kol-tone-bg:var(--kol-ui-field)]" />
            : <Bezier controls={false} aspect={1} value={points} onChange={(next) => next.length === 2 && setCurve(toCurve(next, points))} className="[--kol-tone-bg:var(--kol-ui-field)]" />}
          {spring
            ? <Input aria-label="Bounce" iconLeft="bezier" width="100%" value={String(bounce)} onCommit={(text) => { const next = parseFloat(text.replace(',', '.')); if (Number.isFinite(next)) setBounce(unit(next)) }} />
            : <Input aria-label="Curve" iconLeft="bezier" width="100%" value={curve.join(', ')} onCommit={(text) => { const next = parse(text); if (next) setCurve(next) }} />}
        </div>
      </PopoverPanel>
    </>
  )
}
