import { useState } from 'react'
import { ColorPickerPopover, ColorSwatch, Button } from '@kolkrabbi/kol-component'

export const sizes = ['xs', 'sm']
export const variants = ['default', 'footer', 'panel', 'swatches']

const PALETTE = ['#1E1E1E', '#E74C3C', '#F2C14E', '#3C8CE7', '#F5F5F0']

export default function ColorPickerPopoverPreview({ size = 'xs', variant = 'default' }) {
  if (variant === 'swatches') return <SwatchesPicker />
  if (variant === 'panel') return <PanelPicker />
  const [a, setA] = useState('#E74C3C')
  return (
    <div className="flex items-center gap-4 kol-mono-12 text-fg-64">
      <span className="flex items-center gap-2">
        <ColorPickerPopover color={a} onChange={setA} defaultValue="#E74C3C" size={size} footer={footerFor(variant, setA)} />
        {a}
      </span>
    </div>
  )
}

export function examples({ size = 'xs', variant = 'default' }) {
  if (variant === 'swatches' || variant === 'panel') return null
  return <ExampleRows size={size} variant={variant} />
}

function ExampleRows({ size, variant }) {
  const [b, setB] = useState('#3C8CE780')
  const [c, setC] = useState('transparent')
  return (
    <div className="flex items-center gap-4 kol-mono-12 text-fg-64">
      {[[b, setB, '#3C8CE780'], [c, setC, 'transparent']].map(([v, set, d], i) => (
        <span key={i} className="flex items-center gap-2">
          <ColorPickerPopover color={v} onChange={set} defaultValue={d} size={size} footer={footerFor(variant, set)} />
          {v}
        </span>
      ))}
    </div>
  )
}

function footerFor(variant, set) {
  return variant === 'footer' ? ({ close }) => (
    <div className="flex flex-col gap-2">
      <div className="flex gap-1">
        {PALETTE.map((p) => (
          <button key={p} type="button" aria-label={p} className="border-0 bg-transparent p-0" onClick={() => { set(p); close() }}>
            <ColorSwatch hex={p} size={16} hoverable={false} />
          </button>
        ))}
      </div>
      <Button size="xs" variant="ghost" onClick={() => { set('transparent'); close() }}>None</Button>
    </div>
  ) : undefined
}

export function Card() {
  const [v, setV] = useState('#E74C3C')
  return <ColorPickerPopover color={v} onChange={setV} size="sm" />
}

function PanelPicker() {
  const [el, setEl] = useState(null)
  const [open, setOpen] = useState(false)
  return (
    <div className="flex min-h-[520px] w-full items-start justify-center pt-4">
      <span ref={setEl} className="inline-flex"><Button onClick={() => setOpen((o) => !o)}>Color</Button></span>
      <ColorPickerPopover variant="panel" anchor={el} open={open} onClose={() => setOpen(false)} placement="bottom-start" color="#D65D0E" />
    </div>
  )
}

const SWATCHES = [['ink', '#121215'], ['slate', '#2B2F36'], ['moss', '#3A4A3F'], ['paper', '#F4F1EA']]
function SwatchesPicker() {
  const [v, setV] = useState('#121215')
  return <ColorPickerPopover variant="swatches" label="Background" color={v} swatches={SWATCHES} onChange={setV} />
}
