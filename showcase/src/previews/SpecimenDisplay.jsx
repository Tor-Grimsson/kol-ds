import { SpecimenDisplay } from '../specimen/index.js'
import { INTER } from '../demo-data/specimen.js'

export const stage = 'full'

export default function SpecimenDisplayPreview() {
  return (
    <div className="flex flex-col gap-8 overflow-x-auto">
      <SpecimenDisplay font={INTER} />
    </div>
  )
}

export function examples() {
  return (
    <div className="flex flex-col gap-8 overflow-x-auto">
      <SpecimenDisplay ramp font={INTER} />
    </div>
  )
}
