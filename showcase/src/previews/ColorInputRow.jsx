import { useState } from 'react'
import { ColorInputRow, ColorPickerPopover } from '@kolkrabbi/kol-component'

export const stage = 'md'

const KOL_RAMP = [
  { value: '#FFCF33', label: 'Yellow 300', hex: '#FFCF33' },
  { value: '#AD5038', label: 'Red 200', hex: '#AD5038' },
  { value: '#222D3D', label: 'Blue 400', hex: '#222D3D' },
  { value: '#DF760B', label: 'Orange 300', hex: '#DF760B' },
  { value: '#49A0A2', label: 'Teal 300', hex: '#49A0A2' },
  { value: '#F5EBD8', label: 'Cream 300', hex: '#F5EBD8' },
]

const PALETTE_REFS = [
  { value: 'palette:primary',   label: 'Primary' },
  { value: 'palette:secondary', label: 'Secondary' },
  { value: 'palette:light',     label: 'Light' },
  { value: 'palette:dark',      label: 'Dark' },
  { value: 'palette:accent',    label: 'Accent' },
  { value: 'palette:bg',        label: 'Background' },
]

const PALETTE = {
  'palette:primary':   '#222D3D',
  'palette:secondary': '#49A0A2',
  'palette:light':     '#F5EBD8',
  'palette:dark':      '#131316',
  'palette:accent':    '#FFCF33',
  'palette:bg':        '#FCFBFB',
}
const resolveRef = (value) => PALETTE[value] ?? null

export const sizes = ['sm', 'xs', 'md']

export const variants = ['default', 'joined', 'readonly']

export default function ColorInputRowPreview({ size = 'sm', variant = 'default' }) {
  if (variant === 'readonly') return <FolioRow />
  if (variant === 'joined') return (
    <div className="flex w-56"><ColorInputRow joined label="Fill" value="#d65d0e" opacity={100} onChange={() => {}} onOpacity={() => {}} picker={ColorPickerPopover} /></div>
  )
  const [fill, setFill] = useState('#49A0A2')

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ColorInputRow size={size} label="Fill" value={fill} onChange={setFill} />
    </div>
  )
}

export function examples({ size = 'sm', variant = 'default' }) {
  const [ref, setRef] = useState('palette:accent')
  const [accent, setAccent] = useState('#FFCF33')
  const [slot, setSlot] = useState('#AD5038')
  const [locked, setLocked] = useState(true)
  const [paint, setPaint] = useState('palette:primary')
  const [labs, setLabs] = useState('#F5EBD8')
  const [bar, setBar] = useState('#D65D0E')
  if (variant !== 'default') return null

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ColorInputRow size={size} label="Accent" value={accent} onChange={setAccent} refs={KOL_RAMP} />

      <ColorInputRow
        size={size}
        label="Stroke"
        value={ref}
        onChange={setRef}
        refs={PALETTE_REFS}
        resolveRef={resolveRef}
        autoValue="var(--kol-fg-96)"
        transparentTone="error"
      />

      <ColorInputRow
        size={size}
        label="Paint"
        value={paint}
        onChange={setPaint}
        picker={ColorPickerPopover}
        refs={PALETTE_REFS}
        resolveRef={resolveRef}
        autoValue="var(--kol-fg-96)"
      />

      <ColorInputRow size={size} inline label="Background" value={labs} onChange={setLabs} picker={ColorPickerPopover} refs={PALETTE_REFS} resolveRef={resolveRef} />

      <ColorInputRow size={size} inline hideLabel label="Fill" value={bar} onChange={setBar} picker={ColorPickerPopover} refs={PALETTE_REFS} resolveRef={resolveRef} />

      <ColorInputRow
        size={size}
        label="Primary"
        tokenName="--kol-color-red-200"
        value={slot}
        onChange={setSlot}
        locked={locked}
        onToggleLock={() => setLocked((l) => !l)}
      />

      <ColorInputRow
        size={size}
        label="Tertiary"
        tokenName="--kol-color-slot-3"
        value={null}
        unused
        onToggleLock={() => {}}
      />
    </div>
  )
}

const FOLIO_SWATCHES = [['ink', '#121215'], ['slate', '#2B2F36'], ['moss', '#3A4A3F'], ['paper', '#F4F1EA']]
function FolioRow() {
  const [v, setV] = useState('#121215')
  return <div className="flex w-60"><ColorInputRow variant="readonly" picker={ColorPickerPopover} label="Fill" value={v} swatches={FOLIO_SWATCHES} onChange={setV} /></div>
}
