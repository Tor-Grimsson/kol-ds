import { useMemo } from 'react'
import { SpecimenRamp } from '@kolkrabbi/kol-styleguide'
import { INTER, interTracking } from '../demo-data/specimen.js'

export const stage = 'full'

/* Nothing here is typed in by hand — each row renders its type class and reads
 * its own getComputedStyle, so the printed size / leading / tracking always
 * match the theme's real tokens (and re-measure once the webfonts land). */
const SPECS = [
  { className: 'kol-sans-heading-01', sample: 'Kolkrabbi foundry' },
  { className: 'kol-sans-heading-03', sample: 'Eight arms, one system' },
  { className: 'kol-sans-body-02', sample: 'The quick brown fox jumps over the lazy dog, then reads its own computed style.' },
  { className: 'kol-mono-12', sample: 'fontUrl: /fonts/tg-typefaces/TGRotVF.ttf, wght 100–900' },
]

/* all 48 steps, each row measuring its own sample; then the same steps in every weight (`weights`, the panel a
 * sheet's aside holds); then type classes in place of steps (`rows`) */
export default function SpecimenRampPreview() {
  const font = useMemo(() => ({ ...INTER, tracking: interTracking() }), [])
  return (
    <div className="flex flex-col gap-16 overflow-x-auto">
      <SpecimenRamp font={font} />
      <SpecimenRamp weights font={font} />
      <SpecimenRamp rows={[{ row: 'Type ramp, measured live', steps: SPECS }]} />
    </div>
  )
}
