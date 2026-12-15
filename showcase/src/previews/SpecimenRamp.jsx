import { useMemo } from 'react'
import { SpecimenRamp } from '../specimen/index.js'
import { INTER, interTracking } from '../demo-data/specimen.js'

export const stage = 'full'

const SPECS = [
  { className: 'kol-sans-heading-01', sample: 'Kolkrabbi foundry' },
  { className: 'kol-sans-heading-03', sample: 'Eight arms, one system' },
  { className: 'kol-sans-body-02', sample: 'The quick brown fox jumps over the lazy dog, then reads its own computed style.' },
  { className: 'kol-mono-12', sample: 'fontUrl: /fonts/tg-typefaces/TGRotVF.woff2, wght 100–900' },
]

export default function SpecimenRampPreview() {
  const font = useMemo(() => ({ ...INTER, tracking: interTracking() }), [])
  return (
    <div className="flex flex-col gap-16 overflow-x-auto">
      <SpecimenRamp font={font} />
    </div>
  )
}

export function examples() {
  const font = useMemo(() => ({ ...INTER, tracking: interTracking() }), [])
  return (
    <div className="flex flex-col gap-16 overflow-x-auto">
      <SpecimenRamp weights font={font} />
      <SpecimenRamp rows={[{ row: 'Type ramp, measured live', steps: SPECS }]} />
    </div>
  )
}
