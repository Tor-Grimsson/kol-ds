import { useMemo } from 'react'
import { SpecimenRampSection } from '@kolkrabbi/kol-styleguide'
import { INTER, interTracking } from '../demo-data/specimen.js'

export const stage = 'full'

/* a row of the ramp, then a row in every weight (`weights`) */
export default function SpecimenRampSectionPreview() {
  const font = useMemo(() => ({ ...INTER, tracking: interTracking() }), [])
  return (
    <div className="flex flex-col gap-16 overflow-x-auto">
      <SpecimenRampSection row="Heading" font={font} />
      <SpecimenRampSection weights row="Text" font={INTER} />
    </div>
  )
}
