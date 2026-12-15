import { useMemo } from 'react'
import { SpecimenRampSection } from '../specimen/index.js'
import { INTER, interTracking } from '../demo-data/specimen.js'

export const stage = 'full'

export default function SpecimenRampSectionPreview() {
  const font = useMemo(() => ({ ...INTER, tracking: interTracking() }), [])
  return (
    <div className="flex flex-col gap-16 overflow-x-auto">
      <SpecimenRampSection row="Heading" font={font} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex flex-col gap-16 overflow-x-auto">
      <SpecimenRampSection weights row="Text" font={INTER} />
    </div>
  )
}
